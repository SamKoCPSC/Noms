-- NOMS-019 cheesecake walkthrough for the visual flow guide. Use a disposable local database.
BEGIN;
INSERT INTO users (username, display_name, email)
VALUES ('penguini','Penguini','penguini@example.test')
ON CONFLICT (username) DO NOTHING;
INSERT INTO recipes (id,user_id,title,description,ingredients,instructions,visibility,servings)
SELECT '19acfa41-7289-48b0-ae50-68495593bdbe', id,
'Classic vanilla cheesecake','A creamy vanilla filling on a buttery cracker crust.',
'[
  {"id":"01000000-0000-4000-8000-000000000001","amount":"180","unit":"g","name":"Cracker crumbs"},
  {"id":"01000000-0000-4000-8000-000000000002","amount":"75","unit":"g","name":"Butter"},
  {"id":"01000000-0000-4000-8000-000000000003","amount":"900","unit":"g","name":"Cream cheese"},
  {"id":"01000000-0000-4000-8000-000000000004","amount":"200","unit":"g","name":"Sugar"},
  {"id":"01000000-0000-4000-8000-000000000005","amount":"180","unit":"g","name":"Sour cream"},
  {"id":"01000000-0000-4000-8000-000000000006","amount":"10","unit":"g","name":"Vanilla"},
  {"id":"01000000-0000-4000-8000-000000000007","amount":"200","unit":"g","name":"Eggs"}
]',
'[
  {"id":"01000000-0000-4000-8000-000000000101","text":"Mix the crumbs, butter and sugar. Press into the pan.","sub_steps":[],"inputs":[{"type":"ingredient","id":"01000000-0000-4000-8000-000000000001"},{"type":"ingredient","id":"01000000-0000-4000-8000-000000000002"},{"type":"ingredient","id":"01000000-0000-4000-8000-000000000004","allocation":{"type":"amount","value":"40"}}]},
  {"id":"01000000-0000-4000-8000-000000000102","text":"Beat the cream cheese and sugar until smooth.","sub_steps":[],"inputs":[{"type":"ingredient","id":"01000000-0000-4000-8000-000000000003"},{"type":"ingredient","id":"01000000-0000-4000-8000-000000000004","allocation":{"type":"remaining"}}]},
  {"id":"01000000-0000-4000-8000-000000000103","text":"Blend in the sour cream and vanilla.","sub_steps":[],"inputs":[{"type":"step","id":"01000000-0000-4000-8000-000000000102"},{"type":"ingredient","id":"01000000-0000-4000-8000-000000000005"},{"type":"ingredient","id":"01000000-0000-4000-8000-000000000006"}]},
  {"id":"01000000-0000-4000-8000-000000000104","text":"Beat in the eggs one at a time.","sub_steps":[],"inputs":[{"type":"step","id":"01000000-0000-4000-8000-000000000103"},{"type":"ingredient","id":"01000000-0000-4000-8000-000000000007"}]},
  {"id":"01000000-0000-4000-8000-000000000105","text":"Pour the filling over the crust.","sub_steps":[],"inputs":[{"type":"step","id":"01000000-0000-4000-8000-000000000104"},{"type":"step","id":"01000000-0000-4000-8000-000000000101"}]},
  {"id":"01000000-0000-4000-8000-000000000106","text":"Bake at 160°C for 60 minutes.","sub_steps":[],"inputs":[{"type":"step","id":"01000000-0000-4000-8000-000000000105"}]}
]',
'public',8 FROM users WHERE username='penguini';
INSERT INTO recipe_versions (recipe_id,version_number,snapshot,notes)
SELECT id, 1, jsonb_build_object('title',title,'description',description,'servings',servings,'ingredients',ingredients,'instructions',instructions,'equipment',equipment,'images',images,'tags','[]'::jsonb), 'First bake'
FROM recipes WHERE id='19acfa41-7289-48b0-ae50-68495593bdbe';
COMMIT;
