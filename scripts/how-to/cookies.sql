-- Seed an empty disposable local Noms database before capturing the feature guide.
BEGIN;
INSERT INTO users (username, display_name, email)
VALUES ('penguini','Penguini','penguini@example.test')
ON CONFLICT (username) DO NOTHING;
INSERT INTO recipes (id,user_id,title,description,ingredients,instructions,visibility,servings)
SELECT 'a14f2cb8-7014-4e5b-8ddd-d310d130f9ac', id,
'Brown-butter chocolate chip cookies','Nutty brown butter, a soft middle, and crisp golden edges.',
'[{"id":"00000000-0000-4000-8000-000000000001","amount":"200","unit":"g","name":"butter"},{"id":"00000000-0000-4000-8000-000000000002","amount":"300","unit":"g","name":"flour"},{"id":"00000000-0000-4000-8000-000000000003","amount":"180","unit":"g","name":"brown sugar"},{"id":"00000000-0000-4000-8000-000000000004","amount":"2","name":"eggs","unit":""},{"id":"00000000-0000-4000-8000-000000000005","amount":"160","unit":"g","name":"chocolate chips"}]',
'[{"id":"00000000-0000-4000-8000-000000000101","text":"Brown the butter gently in a pan, then let it cool.","sub_steps":[]},{"id":"00000000-0000-4000-8000-000000000102","text":"Mix in the sugar and eggs. Fold in the flour and chocolate chips.","sub_steps":[]},{"id":"00000000-0000-4000-8000-000000000103","text":"Shape twelve cookies. Bake at 180 °C until the edges are golden.","sub_steps":[]}]',
'public',12 FROM users WHERE username='penguini';
INSERT INTO recipe_versions (recipe_id,version_number,snapshot,notes)
SELECT id, 1, jsonb_build_object('title',title,'description',description,'servings',servings,'ingredients',ingredients,'instructions',instructions,'equipment',equipment,'images',images,'tags','[]'::jsonb), 'First bake'
FROM recipes WHERE id='a14f2cb8-7014-4e5b-8ddd-d310d130f9ac';
INSERT INTO recipe_versions (recipe_id,version_number,snapshot,notes)
SELECT recipe_id,2,snapshot,'Brown the butter for a nuttier flavour' FROM recipe_versions
WHERE recipe_id='a14f2cb8-7014-4e5b-8ddd-d310d130f9ac' AND version_number=1;
UPDATE recipe_versions SET snapshot=jsonb_set(snapshot,'{instructions,0,text}','"Melt the butter gently in a pan, then let it cool."')
WHERE recipe_id='a14f2cb8-7014-4e5b-8ddd-d310d130f9ac' AND version_number=1;
COMMIT;
