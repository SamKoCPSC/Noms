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
    SELECT s.*, ' ' || lower(s.label) || ' ' AS phrase, i.digest,
           CASE WHEN i.id IS NULL THEN 'missing' ELSE 'published' END AS status
    FROM subjects s LEFT JOIN vocabulary_icons i ON i.id=s.icon_id
), scoped AS MATERIALIZED (
    SELECT * FROM catalog WHERE ($3='' OR category=$3) AND matches
), visible AS (
    SELECT * FROM scoped WHERE ($4='' OR status=$4)
    ORDER BY status DESC, lower(label), category, id
    LIMIT $5 OFFSET $6
), cards AS (
    SELECT v.category, v.id, v.label, v.icon_id, v.status, i.svg AS published,
           ARRAY(SELECT c.label FROM catalog c
                 WHERE v.icon_id IS NOT NULL AND c.icon_id=v.icon_id
                   AND (c.category,c.id)<>(v.category,v.id) ORDER BY 1) AS shared,
           ARRAY(SELECT c.label FROM catalog c
                 WHERE v.digest IS NOT NULL AND c.digest=v.digest AND c.icon_id<>v.icon_id
                 ORDER BY 1 LIMIT 10) AS duplicates,
           ARRAY(SELECT c.label FROM catalog c WHERE c.id<>v.id AND c.category=v.category
                 AND (strpos(c.phrase,v.phrase)>0 OR strpos(v.phrase,c.phrase)>0)
                 ORDER BY length(c.label), c.label LIMIT 4) AS similar
    FROM visible v LEFT JOIN vocabulary_icons i ON i.id=v.icon_id
)
SELECT jsonb_build_object(
    'total', count(*), 'published', count(icon_id), 'missing', count(*) - count(icon_id),
    'items', coalesce((SELECT jsonb_agg(cards ORDER BY status DESC,lower(label),category,id) FROM cards),'[]')
) FROM scoped
