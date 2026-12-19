//! Fixed recipe-search queries.
//!
//! This module deliberately exposes no generic query language. Every SQL fragment is selected
//! from a closed set below and every request value is passed through `QueryBuilder::push_bind`.

use sqlx::{PgPool, Postgres, QueryBuilder, Row};
use uuid::Uuid;

use super::DbError;
use crate::search::{normalize_search_tag, validate_recipe_search_request};
use crate::types::{
    AdvancedRecipeSearchCriteria, IntegerRange, IntegerRangeFacetBucket, RecipeSearchFacets,
    RecipeSearchRequest, RecipeSearchResponse, RecipeSearchSort, RecipeSearchVisibility,
    RecipeVisibilityFacetValue, SearchResult, SearchSuggestion, SearchSuggestionKind,
    TextCriterion, TextMatchMode, VisibilityFacetBucket,
};

const TITLE_WORDS: &str = "(r.title::pdb.simple('alias=recipe_title_words'))";
pub(super) const TITLE_PARTIAL: &str = "(r.title::pdb.ngram(2, 15, 'alias=recipe_title_partial'))";
const DESCRIPTION_WORDS: &str = "(r.description::pdb.simple('alias=recipe_description_words'))";
const DESCRIPTION_PARTIAL: &str =
    "(r.description::pdb.ngram(2, 15, 'alias=recipe_description_partial'))";
// ParadeDB needs the same expression as idx_recipes_search in migrations/schema.sql.
pub(crate) const INGREDIENTS_WORDS: &str = r#"(jsonb_path_query_array(
    r.ingredients || jsonb_path_query_array(r.ingredients, '$[*].substitutes[*]'),
    'strict $[*].keyvalue() ? (@.key == "name" || @.key == "amount" || @.key == "unit" ||
                               @.key == "text_before" || @.key == "text_after").value'
)::pdb.simple('alias=recipe_ingredients_words'))"#;
const INSTRUCTIONS_WORDS: &str = "(jsonb_path_query_array(r.instructions, \
    'strict $.**.text')::pdb.simple('alias=recipe_instructions_words'))";

#[derive(Clone, Copy)]
enum RecipeTextField {
    Title,
    Description,
    Ingredients,
    Instructions,
}

impl RecipeTextField {
    fn word_expression(self) -> &'static str {
        match self {
            Self::Title => TITLE_WORDS,
            Self::Description => DESCRIPTION_WORDS,
            Self::Ingredients => INGREDIENTS_WORDS,
            Self::Instructions => INSTRUCTIONS_WORDS,
        }
    }

    fn partial_expression(self) -> Option<&'static str> {
        match self {
            Self::Title => Some(TITLE_PARTIAL),
            Self::Description => Some(DESCRIPTION_PARTIAL),
            Self::Ingredients | Self::Instructions => None,
        }
    }

    fn weight(self) -> i32 {
        match self {
            Self::Title => 3,
            Self::Description => 2,
            Self::Ingredients | Self::Instructions => 1,
        }
    }
}

#[derive(Clone, Copy, Default)]
struct OmittedFilter {
    visibility: bool,
    total_time: bool,
    servings: bool,
}

/// Search public recipes and the optional viewer's own recipes.
pub async fn search_recipes(
    pool: &PgPool,
    resolved_user_id: impl Into<Option<Uuid>>,
    request: &RecipeSearchRequest,
) -> Result<RecipeSearchResponse, DbError> {
    let resolved_user_id = resolved_user_id.into();
    // Server functions validate before entering the DB layer. Keeping this check here protects
    // internal callers as well and prevents invalid pagination arithmetic or unbounded requests.
    validate_recipe_search_request(request)
        .map_err(|error| DbError::InvalidSearchRequest(error.to_string()))?;

    let positive_text = has_positive_text(request);
    let results = fetch_results(pool, resolved_user_id, request, positive_text).await?;
    let (total_count, facets) = fetch_summary(pool, resolved_user_id, request).await?;

    let response = RecipeSearchResponse {
        results,
        total_count,
        facets,
    };
    crate::search::validate_search_response(&response)
        .map_err(|error| DbError::InvalidSearchRequest(error.to_string()))?;
    Ok(response)
}

/// Fetch the lightweight recipe section used by grouped search.
///
/// This deliberately skips recipe facets, which are not part of the grouped response.
pub(super) async fn search_recipe_section(
    pool: &PgPool,
    resolved_user_id: Option<Uuid>,
    text: &str,
    limit: u32,
) -> Result<(Vec<SearchResult>, i64), DbError> {
    let request = RecipeSearchRequest {
        text: Some(text.to_owned()),
        page_size: limit,
        ..RecipeSearchRequest::default()
    };
    validate_recipe_search_request(&request)
        .map_err(|error| DbError::InvalidSearchRequest(error.to_string()))?;

    let positive_text = has_positive_text(&request);
    let results = fetch_results(pool, resolved_user_id, &request, positive_text).await?;
    let total_count = fetch_count(pool, resolved_user_id, &request).await?;
    Ok((results, total_count))
}

pub(super) async fn autocomplete_recipes(
    pool: &PgPool,
    resolved_user_id: Option<Uuid>,
    text: &str,
    limit: u32,
) -> Result<Vec<SearchSuggestion>, DbError> {
    let request = RecipeSearchRequest {
        text: Some(text.trim().to_owned()),
        ..RecipeSearchRequest::default()
    };
    let mut query = QueryBuilder::<Postgres>::new(
        "SELECT r.id, r.title, u.username FROM recipes r \
         JOIN users u ON u.id = r.user_id WHERE ",
    );
    push_criteria(
        &mut query,
        resolved_user_id,
        &request,
        OmittedFilter::default(),
    );
    query
        .push(" ORDER BY pdb.score(r.id) DESC, r.id ASC LIMIT ")
        .push_bind(i64::from(limit));
    let rows = query
        .build_query_as::<(Uuid, String, String)>()
        .fetch_all(pool)
        .await
        .map_err(DbError::Query)?;
    Ok(rows
        .into_iter()
        .map(|(id, title, author_username)| SearchSuggestion {
            kind: SearchSuggestionKind::Recipe,
            id,
            label: title,
            secondary_text: Some(author_username),
        })
        .collect())
}

/// Read the maintained title index, filter visibility before deduplication and
/// return eight distinct query strings. No candidate LIMIT can let duplicates
/// crowd out other matching titles. The API applies the normal search deadline.
pub async fn suggest_recipe_titles(
    pool: &PgPool,
    viewer: Option<Uuid>,
    text: &str,
) -> Result<Vec<String>, DbError> {
    crate::search::validate_autocomplete_text(text)
        .map_err(|error| DbError::InvalidSearchRequest(error.to_string()))?;
    title_suggestion_query(viewer, text)
        .build_query_scalar::<String>()
        .fetch_all(pool)
        .await
        .map_err(DbError::Query)
}

fn title_suggestion_query(viewer: Option<Uuid>, text: &str) -> QueryBuilder<'static, Postgres> {
    let text = text.split_whitespace().collect::<Vec<_>>().join(" ");
    let key = text.to_lowercase();
    let terms: Vec<String> = key.split_whitespace().map(str::to_owned).collect();
    let mut query = QueryBuilder::<Postgres>::new(
        "WITH matches AS MATERIALIZED (SELECT r.title, pdb.score(r.id)::real AS score \
         FROM recipes r WHERE (r.visibility = 'public'",
    );
    if let Some(viewer) = viewer {
        query.push(" OR r.user_id = ").push_bind(viewer);
    }
    query.push(")");
    for term in text.split_whitespace() {
        query.push(" AND (");
        push_field_term(&mut query, RecipeTextField::Title, term, true);
        query.push(")");
    }
    query.push(
        "), normalized AS (\
           SELECT btrim(regexp_replace(title, '[[:space:]]+', ' ', 'g')) AS title, score FROM matches\
         ), ranked AS (\
           SELECT title, lower(title) AS key, score, \
             row_number() OVER (PARTITION BY lower(title) ORDER BY score DESC, title COLLATE \"C\") AS position \
           FROM normalized\
         ) SELECT title FROM ranked WHERE position = 1 \
         ORDER BY CASE WHEN key = ",
    ).push_bind(key.clone()).push(" THEN 0 WHEN starts_with(key, ")
        .push_bind(key).push(") THEN 1 WHEN NOT EXISTS (SELECT 1 FROM unnest(")
        .push_bind(terms).push(
            "::text[]) AS q(term) WHERE NOT EXISTS (\
               SELECT 1 FROM string_to_table(key, ' ') AS word(value) \
               WHERE starts_with(word.value, q.term)\
             )) THEN 2 ELSE 3 END, score DESC, key COLLATE \"C\" ASC LIMIT ",
        )
        .push_bind(crate::search::MAX_AUTOCOMPLETE_SUGGESTIONS as i64);
    query
}

#[cfg(test)]
#[path = "recipe_title_tests.rs"]
mod title_tests;

#[cfg(test)]
#[path = "recipe_search_tests.rs"]
mod tests;

async fn fetch_results(
    pool: &PgPool,
    user_id: Option<Uuid>,
    request: &RecipeSearchRequest,
    positive_text: bool,
) -> Result<Vec<SearchResult>, DbError> {
    let mut query = QueryBuilder::<Postgres>::new("SELECT ");
    query
        .push(super::recipe_card_read_columns("r", "u"))
        .push(", ");
    if positive_text {
        query.push("pdb.score(r.id)::real AS relevance ");
    } else {
        query.push("NULL::real AS relevance ");
    }
    query
        .push("FROM recipes r ")
        .push(super::recipe_card_read_joins("r", "u"))
        .push(" WHERE ");
    push_criteria(&mut query, user_id, request, OmittedFilter::default());
    push_sort(&mut query, request.sort, positive_text);
    let offset = (request.page - 1) * request.page_size;
    query
        .push(" LIMIT ")
        .push_bind(i64::from(request.page_size))
        .push(" OFFSET ")
        .push_bind(i64::from(offset));

    query
        .build()
        .fetch_all(pool)
        .await
        .map_err(DbError::Query)?
        .into_iter()
        .map(|row| {
            Ok(SearchResult {
                recipe: super::recipe_card_from_row(&row).map_err(DbError::Query)?,
                relevance: row.try_get("relevance").map_err(DbError::Query)?,
            })
        })
        .collect()
}

async fn fetch_count(
    pool: &PgPool,
    user_id: Option<Uuid>,
    request: &RecipeSearchRequest,
) -> Result<i64, DbError> {
    let mut query = QueryBuilder::<Postgres>::new("SELECT COUNT(*) FROM recipes r WHERE ");
    push_criteria(&mut query, user_id, request, OmittedFilter::default());
    query
        .build_query_scalar::<i64>()
        .fetch_one(pool)
        .await
        .map_err(DbError::Query)
}

/// Plan and execute the indexed match once for all counts. Facets omit only
/// their own selected filter; authorization, text, tags and dates always apply.
fn summary_query(
    user_id: Option<Uuid>,
    request: &RecipeSearchRequest,
) -> QueryBuilder<'static, Postgres> {
    let mut query = QueryBuilder::<Postgres>::new(
        "WITH candidates AS MATERIALIZED (SELECT r.id, r.visibility, r.servings, \
         CASE WHEN r.prep_time_minutes IS NULL AND r.cook_time_minutes IS NULL THEN NULL \
         ELSE COALESCE(r.prep_time_minutes, 0) + COALESCE(r.cook_time_minutes, 0) END AS total_time, (",
    );
    match request.visibility {
        RecipeSearchVisibility::AllVisible => query.push("TRUE"),
        RecipeSearchVisibility::MineOnly => query.push("r.user_id = ").push_bind(user_id),
        RecipeSearchVisibility::PublicOnly => query.push("r.visibility = 'public'"),
    };
    query.push(") AS visibility_matches, (");
    push_selected_range(
        &mut query,
        request.total_time,
        "(r.prep_time_minutes IS NOT NULL OR r.cook_time_minutes IS NOT NULL)",
        "(COALESCE(r.prep_time_minutes, 0) + COALESCE(r.cook_time_minutes, 0))",
    );
    query.push(") AS time_matches, (");
    push_selected_range(
        &mut query,
        request.servings,
        "r.servings IS NOT NULL",
        "r.servings",
    );
    query.push(") AS servings_matches FROM recipes r WHERE ");
    push_criteria(
        &mut query,
        user_id,
        request,
        OmittedFilter {
            visibility: true,
            total_time: true,
            servings: true,
        },
    );
    query.push(
        ") SELECT COUNT(*) FILTER (WHERE visibility_matches AND time_matches AND servings_matches) AS total_count, \
         (SELECT COALESCE(jsonb_agg(jsonb_build_object('tag', tag, 'count', count) \
             ORDER BY count DESC, tag ASC), '[]'::jsonb) FROM (\
             SELECT rt.tag, COUNT(*) AS count FROM candidates c \
             JOIN recipe_tags rt ON rt.recipe_id = c.id \
             WHERE c.visibility_matches AND c.time_matches AND c.servings_matches \
             GROUP BY rt.tag ORDER BY count DESC, rt.tag ASC LIMIT 50\
         ) AS tags) AS tags, ARRAY[",
    );
    for (index, visibility) in ["private", "unlisted", "public"].into_iter().enumerate() {
        if index > 0 {
            query.push(", ");
        }
        query
            .push("COUNT(*) FILTER (WHERE time_matches AND servings_matches AND visibility = ")
            .push_bind(visibility.to_owned())
            .push(")");
    }
    query.push("] AS visibility, ");
    for (index, facet) in [IntegerFacet::TotalTime, IntegerFacet::Servings]
        .into_iter()
        .enumerate()
    {
        if index > 0 {
            query.push(", ");
        }
        query.push("ARRAY[");
        let (column, retained_filters) = match facet {
            IntegerFacet::TotalTime => ("total_time", "visibility_matches AND servings_matches"),
            IntegerFacet::Servings => ("servings", "visibility_matches AND time_matches"),
        };
        for (index, &(lower, upper)) in facet.buckets().iter().enumerate() {
            if index > 0 {
                query.push(", ");
            }
            query
                .push("COUNT(*) FILTER (WHERE ")
                .push(retained_filters)
                .push(" AND ")
                .push(column)
                .push(" >= ")
                .push_bind(lower);
            if let Some(upper) = upper {
                query
                    .push(" AND ")
                    .push(column)
                    .push(" < ")
                    .push_bind(upper);
            }
            query.push(")");
        }
        query.push("] AS ").push(column);
    }
    query.push(" FROM candidates");
    query
}

fn push_selected_range(
    query: &mut QueryBuilder<'_, Postgres>,
    range: Option<IntegerRange>,
    known: &'static str,
    expression: &'static str,
) {
    if let Some(range) = range {
        query.push(known);
        push_integer_range(query, expression, range);
    } else {
        query.push("TRUE");
    }
}

async fn fetch_summary(
    pool: &PgPool,
    user_id: Option<Uuid>,
    request: &RecipeSearchRequest,
) -> Result<(i64, RecipeSearchFacets), DbError> {
    let row = summary_query(user_id, request)
        .build()
        .fetch_one(pool)
        .await
        .map_err(DbError::Query)?;
    let visibility: Vec<i64> = row.try_get("visibility").map_err(DbError::Query)?;
    let total_time: Vec<i64> = row.try_get("total_time").map_err(DbError::Query)?;
    let servings: Vec<i64> = row.try_get("servings").map_err(DbError::Query)?;
    let tags: serde_json::Value = row.try_get("tags").map_err(DbError::Query)?;
    Ok((
        row.try_get("total_count").map_err(DbError::Query)?,
        RecipeSearchFacets {
            tags: serde_json::from_value(tags).map_err(DbError::SerdeJson)?,
            visibility: [
                RecipeVisibilityFacetValue::Private,
                RecipeVisibilityFacetValue::Unlisted,
                RecipeVisibilityFacetValue::Public,
            ]
            .into_iter()
            .zip(visibility)
            .map(|(visibility, count)| VisibilityFacetBucket { visibility, count })
            .collect(),
            total_time: IntegerFacet::TotalTime.counts(total_time),
            servings: IntegerFacet::Servings.counts(servings),
        },
    ))
}

#[derive(Clone, Copy)]
enum IntegerFacet {
    TotalTime,
    Servings,
}

impl IntegerFacet {
    fn buckets(self) -> &'static [(i32, Option<i32>)] {
        match self {
            Self::TotalTime => &[(0, Some(30)), (30, Some(60)), (60, Some(120)), (120, None)],
            Self::Servings => &[(1, Some(3)), (3, Some(5)), (5, Some(9)), (9, None)],
        }
    }

    fn counts(self, counts: Vec<i64>) -> Vec<IntegerRangeFacetBucket> {
        self.buckets()
            .iter()
            .zip(counts)
            .map(|(&(lower, upper), count)| IntegerRangeFacetBucket {
                lower_inclusive: Some(lower),
                upper_exclusive: upper,
                count,
            })
            .collect()
    }
}

fn push_criteria(
    query: &mut QueryBuilder<'_, Postgres>,
    user_id: Option<Uuid>,
    request: &RecipeSearchRequest,
    omitted: OmittedFilter,
) {
    // Authorization is invariant and is applied before every result, count, and facet variant.
    query
        .push("(r.user_id = ")
        .push_bind(user_id)
        .push(" OR r.visibility = 'public')");

    if !omitted.visibility {
        match request.visibility {
            RecipeSearchVisibility::AllVisible => {}
            RecipeSearchVisibility::MineOnly => {
                query.push(" AND r.user_id = ").push_bind(user_id);
            }
            RecipeSearchVisibility::PublicOnly => {
                query.push(" AND r.visibility = 'public'");
            }
        }
    }

    if let Some(text) = request.text.as_deref() {
        for token in text.split_whitespace() {
            query.push(" AND (");
            push_simple_token(query, token);
            query.push(")");
        }
    }

    if let Some(advanced) = &request.advanced {
        push_advanced_text(query, advanced);
        push_tag_any(query, &advanced.tags_any);
        for tag in normalized_tags(&advanced.tags_excluded) {
            query
                .push(
                    " AND NOT EXISTS (SELECT 1 FROM recipe_tags excluded_tag WHERE \
                    excluded_tag.recipe_id = r.id AND excluded_tag.tag = ",
                )
                .push_bind(tag)
                .push(")");
        }
        push_timestamp_range(query, "r.created_at", advanced.created_at);
        push_timestamp_range(query, "r.updated_at", advanced.updated_at);
    }

    for tag in normalized_tags(&request.tags_all) {
        query
            .push(
                " AND EXISTS (SELECT 1 FROM recipe_tags required_tag WHERE \
                required_tag.recipe_id = r.id AND required_tag.tag = ",
            )
            .push_bind(tag)
            .push(")");
    }

    if !omitted.total_time {
        if let Some(range) = request.total_time {
            query.push(" AND (r.prep_time_minutes IS NOT NULL OR r.cook_time_minutes IS NOT NULL)");
            push_integer_range(
                query,
                "(COALESCE(r.prep_time_minutes, 0) + COALESCE(r.cook_time_minutes, 0))",
                range,
            );
        }
    }
    if !omitted.servings {
        if let Some(range) = request.servings {
            query.push(" AND r.servings IS NOT NULL");
            push_integer_range(query, "r.servings", range);
        }
    }
}

fn push_simple_token(query: &mut QueryBuilder<'_, Postgres>, token: &str) {
    for (index, field) in [
        RecipeTextField::Title,
        RecipeTextField::Description,
        RecipeTextField::Ingredients,
        RecipeTextField::Instructions,
    ]
    .into_iter()
    .enumerate()
    {
        if index > 0 {
            query.push(" OR ");
        }
        push_field_term(query, field, token, true);
    }
}

fn push_advanced_text(
    query: &mut QueryBuilder<'_, Postgres>,
    advanced: &AdvancedRecipeSearchCriteria,
) {
    for (field, criteria) in [
        (RecipeTextField::Title, &advanced.title),
        (RecipeTextField::Description, &advanced.description),
        (RecipeTextField::Ingredients, &advanced.ingredients),
        (RecipeTextField::Instructions, &advanced.instructions),
    ] {
        if let Some(include) = &criteria.include {
            query.push(" AND (");
            push_text_criterion(query, field, include, true);
            query.push(")");
        }
        for exclusion in &criteria.exclude {
            query.push(" AND NOT (");
            push_text_criterion(query, field, exclusion, false);
            query.push(")");
        }
    }
}

fn push_text_criterion(
    query: &mut QueryBuilder<'_, Postgres>,
    field: RecipeTextField,
    criterion: &TextCriterion,
    score: bool,
) {
    match criterion.mode {
        TextMatchMode::ExactPhrase => {
            query
                .push(field.word_expression())
                .push(" @@@ pdb.phrase(")
                .push_bind(criterion.text.trim().to_owned())
                .push(")");
            if score {
                query.push("::pdb.boost(").push(field.weight()).push(")");
            }
        }
        TextMatchMode::AllTerms => {
            for (index, term) in criterion.text.split_whitespace().enumerate() {
                if index > 0 {
                    query.push(" AND ");
                }
                query.push("(");
                push_field_term(query, field, term, score);
                query.push(")");
            }
        }
        TextMatchMode::AnyTerm => {
            for (index, term) in criterion.text.split_whitespace().enumerate() {
                if index > 0 {
                    query.push(" OR ");
                }
                query.push("(");
                push_field_term(query, field, term, score);
                query.push(")");
            }
        }
    }
}

fn push_field_term(
    query: &mut QueryBuilder<'_, Postgres>,
    field: RecipeTextField,
    term: &str,
    score: bool,
) {
    query
        .push(field.word_expression())
        .push(" @@@ pdb.match_conjunction(")
        .push_bind(term.to_owned())
        .push(")");
    if score {
        query.push("::pdb.boost(").push(field.weight()).push(")");
    }
    if let Some(partial) = field.partial_expression() {
        query
            .push(" OR ")
            .push(partial)
            .push(" @@@ pdb.match_conjunction(")
            .push_bind(term.to_owned())
            .push(")");
        if score {
            query.push("::pdb.boost(").push(field.weight()).push(")");
        }
    }
}

fn push_tag_any(query: &mut QueryBuilder<'_, Postgres>, tags: &[String]) {
    let tags = normalized_tags(tags);
    if tags.is_empty() {
        return;
    }
    query
        .push(
            " AND EXISTS (SELECT 1 FROM recipe_tags any_tag WHERE \
            any_tag.recipe_id = r.id AND any_tag.tag = ANY(",
        )
        .push_bind(tags)
        .push("))");
}

fn normalized_tags(tags: &[String]) -> Vec<String> {
    let mut normalized: Vec<_> = tags.iter().map(|tag| normalize_search_tag(tag)).collect();
    normalized.sort();
    normalized.dedup();
    normalized
}

fn push_integer_range(
    query: &mut QueryBuilder<'_, Postgres>,
    expression: &'static str,
    range: IntegerRange,
) {
    if let Some(lower) = range.lower_inclusive {
        query
            .push(" AND ")
            .push(expression)
            .push(" >= ")
            .push_bind(lower);
    }
    if let Some(upper) = range.upper_exclusive {
        query
            .push(" AND ")
            .push(expression)
            .push(" < ")
            .push_bind(upper);
    }
}

fn push_timestamp_range(
    query: &mut QueryBuilder<'_, Postgres>,
    expression: &'static str,
    range: Option<crate::types::TimestampRange>,
) {
    if let Some(range) = range {
        if let Some(lower) = range.lower_inclusive {
            query
                .push(" AND ")
                .push(expression)
                .push(" >= ")
                .push_bind(lower);
        }
        if let Some(upper) = range.upper_exclusive {
            query
                .push(" AND ")
                .push(expression)
                .push(" < ")
                .push_bind(upper);
        }
    }
}

fn push_sort(
    query: &mut QueryBuilder<'_, Postgres>,
    requested_sort: RecipeSearchSort,
    positive_text: bool,
) {
    let sort = if requested_sort == RecipeSearchSort::Relevance && !positive_text {
        RecipeSearchSort::UpdatedNewest
    } else {
        requested_sort
    };
    match sort {
        RecipeSearchSort::Relevance => query.push(" ORDER BY relevance DESC, r.id ASC"),
        RecipeSearchSort::UpdatedNewest => query.push(" ORDER BY r.updated_at DESC, r.id ASC"),
        RecipeSearchSort::UpdatedOldest => query.push(" ORDER BY r.updated_at ASC, r.id ASC"),
        RecipeSearchSort::TitleAscending => query.push(" ORDER BY lower(r.title) ASC, r.id ASC"),
        RecipeSearchSort::TitleDescending => query.push(" ORDER BY lower(r.title) DESC, r.id ASC"),
        RecipeSearchSort::Quickest => query.push(
            " ORDER BY (r.prep_time_minutes IS NULL AND r.cook_time_minutes IS NULL) ASC, \
             (COALESCE(r.prep_time_minutes, 0) + COALESCE(r.cook_time_minutes, 0)) ASC, r.id ASC",
        ),
        RecipeSearchSort::Longest => query.push(
            " ORDER BY (r.prep_time_minutes IS NULL AND r.cook_time_minutes IS NULL) ASC, \
             (COALESCE(r.prep_time_minutes, 0) + COALESCE(r.cook_time_minutes, 0)) DESC, r.id ASC",
        ),
    };
}

fn has_positive_text(request: &RecipeSearchRequest) -> bool {
    request
        .text
        .as_deref()
        .is_some_and(|text| !text.trim().is_empty())
        || request.advanced.as_ref().is_some_and(|advanced| {
            advanced.title.include.is_some()
                || advanced.description.include.is_some()
                || advanced.ingredients.include.is_some()
                || advanced.instructions.include.is_some()
        })
}
