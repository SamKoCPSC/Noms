\set ON_ERROR_STOP on
SELECT current_user AS runtime_role, current_database() AS runtime_database \gset
\set verify_runtime_only true
\ir runtime-grants.sql

DO $verify$
BEGIN
    IF has_schema_privilege(current_user, 'public', 'CREATE')
       OR has_database_privilege(current_user, current_database(), 'CREATE')
       OR NOT has_table_privilege(current_user, 'public.recipes', 'SELECT')
       OR NOT has_table_privilege(current_user, 'public.recipes', 'INSERT')
       OR NOT has_table_privilege(current_user, 'public.recipes', 'UPDATE')
       OR NOT has_table_privilege(current_user, 'public.recipes', 'DELETE')
       OR EXISTS (
           SELECT FROM unnest(ARRAY['public.vocabulary_icons', 'public.vocabulary_ingredient_icons',
                                    'public.vocabulary_equipment_icons']) AS icons(relation_name)
           WHERE NOT has_table_privilege(current_user, relation_name, 'SELECT')
              OR has_table_privilege(current_user, relation_name, 'INSERT,UPDATE,DELETE,TRUNCATE')
       )
       OR has_table_privilege(current_user, 'public.vocabulary_entries', 'INSERT,UPDATE,DELETE,TRUNCATE')
    THEN
        RAISE EXCEPTION 'unexpected application privileges; check database preparation';
    END IF;
    IF to_regclass('public.idx_recipes_search') IS NULL OR NOT EXISTS (
        SELECT FROM public.vocabulary_entries WHERE dimension = 'ingredient' AND status = 'active'
    ) THEN
        RAISE EXCEPTION 'recipe search or maintained vocabulary is not ready';
    END IF;
END
$verify$;
