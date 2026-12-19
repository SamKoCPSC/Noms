-- A new seed can change or retire a subject while its inspector is open.
-- Bind decisions and downloads to the same published base as the gallery.
WITH current_review AS (
    SELECT r.* FROM artwork_reviews r
    LEFT JOIN vocabulary_ingredient_icons m ON r.category='ingredient' AND m.entry_id=r.subject_id
    LEFT JOIN vocabulary_equipment_icons t ON r.category<>'ingredient' AND t.equipment_id=r.subject_id
    LEFT JOIN vocabulary_icons i ON i.id=coalesce(m.icon_id,t.icon_id)
    WHERE r.revision=$1 AND r.digest=$2 AND r.base_digest=coalesce(i.digest,'')
      AND CASE WHEN r.category='ingredient' THEN EXISTS (
          SELECT FROM vocabulary_entries e WHERE e.id=r.subject_id AND e.status='active'
      ) ELSE EXISTS (
          SELECT FROM jsonb_to_recordset($3::jsonb->'entries') x(id uuid, scope text)
          WHERE x.id=r.subject_id AND x.scope=r.category
      ) END
)
