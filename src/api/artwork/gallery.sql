-- Only the visible page fetches SVG content. Category adapters provide
-- subject identity, name, published artwork and alias matching.
WITH subjects AS (
    SELECT 'ingredient' AS category, e.id, e.label, m.icon_id,
           ($1 = '' OR strpos(e.normalized_label, $1) > 0 OR e.id IN (
               SELECT entry_id FROM vocabulary_aliases WHERE strpos(normalized_alias, $1) > 0
           )) AS matches
    FROM vocabulary_entries e LEFT JOIN vocabulary_ingredient_icons m ON m.entry_id=e.id
    WHERE e.status='active' AND e.dimension='ingredient'
    UNION ALL
    SELECT t.scope, t.id, t.label, m.icon_id,
           ($1 = '' OR strpos(lower(t.label), $1) > 0 OR EXISTS (
               SELECT FROM unnest(t.aliases) a WHERE strpos(lower(a), $1) > 0
           ))
    FROM jsonb_to_recordset($2::jsonb->'entries') AS t(id uuid, label text, scope text, aliases text[])
    LEFT JOIN vocabulary_equipment_icons m ON m.equipment_id=t.id
), catalog AS MATERIALIZED (
    SELECT s.*, ' ' || lower(s.label) || ' ' AS phrase, coalesce(i.digest,'') AS base_digest, r.revision, r.digest,
           coalesce(r.status, CASE WHEN i.id IS NULL THEN 'missing' ELSE 'published' END) AS status
    FROM subjects s
    LEFT JOIN vocabulary_icons i ON i.id=s.icon_id
    LEFT JOIN artwork_reviews r ON r.category=s.category AND r.subject_id=s.id
                               AND r.base_digest=coalesce(i.digest,'')
), scoped AS MATERIALIZED (
    SELECT * FROM catalog WHERE ($3='' OR category=$3) AND matches
), visible AS (
    SELECT *, CASE status WHEN 'pending' THEN 1 WHEN 'approved' THEN 2
                      WHEN 'published' THEN 3 ELSE 4 END AS priority
    FROM scoped WHERE ($4='' OR status=$4)
    ORDER BY priority, lower(label), category, id
    LIMIT $5 OFFSET $6
), cards AS (
    SELECT v.*, i.svg AS published, r.svg AS proposal,
           ARRAY(SELECT c.label FROM catalog c WHERE v.icon_id IS NOT NULL AND c.icon_id=v.icon_id AND c.id<>v.id ORDER BY 1) AS shared,
           ARRAY(SELECT c.label FROM catalog c
                 WHERE v.digest IS NOT NULL AND c.id<>v.id AND (v.digest=c.digest OR v.digest=c.base_digest)
                 ORDER BY 1 LIMIT 10) AS duplicates,
           ARRAY(SELECT c.label FROM catalog c WHERE c.id<>v.id AND c.category=v.category
                 AND (strpos(c.phrase,v.phrase)>0 OR strpos(v.phrase,c.phrase)>0)
                 ORDER BY length(c.label), c.label LIMIT 4) AS similar
    FROM visible v LEFT JOIN vocabulary_icons i ON i.id=v.icon_id
    LEFT JOIN artwork_reviews r ON r.revision=v.revision
)
SELECT jsonb_build_object(
    'total', count(*), 'covered', count(icon_id),
    'pending', count(*) FILTER (WHERE status='pending'),
    'approved', count(*) FILTER (WHERE status='approved'),
    'missing', count(*) FILTER (WHERE status='missing'),
    'rejected', count(*) FILTER (WHERE status='rejected'),
    'published', count(*) FILTER (WHERE status='published'),
    'items', coalesce((SELECT jsonb_agg(cards ORDER BY priority,lower(label),category,id) FROM cards),'[]')
) FROM scoped
