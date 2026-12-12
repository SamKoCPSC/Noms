-- Each action owns its actor, reason and timestamp. Current state alone would
-- lose the original decision when a moderator lifts or reverses it.
WITH restrictions AS (
    SELECT 'account' AS kind, id, user_id, applied_at, applied_by, reason, ends_at, lifted_at, lifted_by, lift_reason FROM account_restrictions
    UNION ALL
    SELECT 'commenting', id, user_id, applied_at, applied_by, reason, ends_at, lifted_at, lifted_by, lift_reason FROM commenting_restrictions
    UNION ALL
    SELECT 'publishing', id, user_id, applied_at, applied_by, reason, ends_at, lifted_at, lifted_by, lift_reason FROM recipe_publishing_restrictions
), events (at, action, event_id, actor_id, subject_id, reason, ends_at, comment_case, recipe_report) AS (
    SELECT step.at, r.kind || step.suffix, r.id, step.actor_id, r.user_id, step.reason, step.deadline, NULL::bigint, NULL::bigint
    FROM restrictions r
    CROSS JOIN LATERAL (VALUES
        (r.applied_at, '_applied', r.applied_by, r.reason, r.ends_at),
        (r.lifted_at, '_lifted', r.lifted_by, r.lift_reason, NULL)
    ) step(at, suffix, actor_id, reason, deadline)
    WHERE step.at IS NOT NULL

    UNION ALL
    SELECT o.opened_at, 'comment_opened', o.case_id, o.moderator_id, o.author_id, o.reason, NULL, o.case_id, NULL
    FROM comment_case_openings o

    UNION ALL
    SELECT e.created_at, 'comment_' || replace(e.action, ' ', '_'), e.id, e.actor_id,
        -- Use the evidence, not the live comment or the reporter. One case can
        -- have multiple reports, including after a moderator opened it.
        COALESCE(o.author_id, (SELECT r.reported_author_id FROM comment_reports r
            WHERE r.case_id=e.case_id AND r.reported_author_id IS NOT NULL ORDER BY r.id LIMIT 1)),
        e.rationale, NULL, e.case_id, NULL
    FROM comment_review_events e
    LEFT JOIN comment_case_openings o ON o.case_id=e.case_id

    UNION ALL
    SELECT step.at, step.action, r.id, step.actor_id, v.author_id, step.reason, NULL, NULL, r.id
    FROM recipe_reports r
    JOIN recipe_report_versions v ON v.id=r.evidence_id
    CROSS JOIN LATERAL (VALUES
        (CASE WHEN r.moderator_opened THEN r.reported_at END, 'recipe_opened', r.opened_by, r.reason),
        (r.resolved_at, CASE WHEN r.hid_recipe THEN 'recipe_hidden' ELSE 'recipe_' || r.status END, r.reviewer_id, r.rationale),
        (r.restored_at, 'recipe_restored', r.restored_by, r.restoration_reason)
    ) step(at, action, actor_id, reason)
    WHERE step.at IS NOT NULL
), page AS (
    SELECT * FROM events e
    WHERE ($1::uuid IS NULL OR e.actor_id=$1)
      AND ($2::uuid IS NULL OR e.subject_id=$2)
      AND ($3::text='' OR e.action=$3)
      AND ($4::timestamptz IS NULL OR e.at >= $4)
      AND ($5::timestamptz IS NULL OR e.at < $5)
      AND ($6::timestamptz IS NULL OR (e.at, e.action COLLATE "C", e.event_id) < ($6, $7::text, $8::bigint))
    -- An action identifies its source, so even equal timestamps and ids across tables are distinct.
    ORDER BY e.at DESC, e.action COLLATE "C" DESC, e.event_id DESC
    LIMIT $9
)
SELECT p.*, a.username AS actor, u.username AS subject,
       COALESCE(recipe.title, v.snapshot->>'title') AS title
FROM page p
LEFT JOIN users a ON a.id=p.actor_id
LEFT JOIN users u ON u.id=p.subject_id
LEFT JOIN comment_review_cases c ON c.id=p.comment_case
LEFT JOIN recipes recipe ON recipe.id=c.recipe_id
LEFT JOIN recipe_reports r ON r.id=p.recipe_report
LEFT JOIN recipe_report_versions v ON v.id=r.evidence_id
ORDER BY p.at DESC, p.action COLLATE "C" DESC, p.event_id DESC
