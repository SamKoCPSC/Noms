-- Check both the published version and the last proposal in one statement.
WITH subject AS (
    SELECT m.icon_id FROM vocabulary_entries e
    LEFT JOIN vocabulary_ingredient_icons m ON m.entry_id=e.id
    WHERE $1='ingredient' AND e.status='active' AND e.id=$2
    UNION ALL
    SELECT m.icon_id FROM jsonb_to_recordset($8::jsonb->'entries') t(id uuid, scope text)
    LEFT JOIN vocabulary_equipment_icons m ON m.equipment_id=t.id
    WHERE t.scope=$1 AND t.id=$2
)
INSERT INTO artwork_reviews AS old
(category,subject_id,base_digest,revision,svg,digest,status,submitted_by)
SELECT $1,$2,$3,gen_random_uuid(),$5,$6,'pending',$7
FROM subject s LEFT JOIN vocabulary_icons i ON i.id=s.icon_id
WHERE coalesce(i.digest,'')=$3
ON CONFLICT (category,subject_id) DO UPDATE SET
    base_digest=excluded.base_digest,revision=excluded.revision,svg=excluded.svg,
    digest=excluded.digest,status='pending',submitted_by=excluded.submitted_by,
    submitted_at=now(),reviewed_by=NULL,reviewed_at=NULL
WHERE old.revision=$4 OR (old.base_digest<>excluded.base_digest AND $4 IS NULL)
