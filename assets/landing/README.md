# Landing-page imagery

The kitchen journal landing page implements the approved proposal 6 revision.
`table.webp` and `cooking.webp` are generated kitchen photography. The app
screenshots show local synthetic recipes and the example cook Robert
McRobertson. Their food thumbnails use the real photographs listed below,
cropped and composited into the original screenshots.

| Photo | Source and license |
| --- | --- |
| Butter croissants | [Freshly Baked Artisan Croissants in Berlin Bakery](https://www.pexels.com/photo/freshly-baked-artisan-croissants-in-berlin-bakery-30853716/), Pexels |
| Chocolate layer cake | [Sliced chocolate on a ceramic plate](https://www.pexels.com/photo/close-up-photo-of-sliced-chocolate-on-a-ceramic-plate-4110007/), Pexels |
| Korean fried chicken | [Yangnyeom-chikin 1 by anokarina](https://commons.wikimedia.org/wiki/File:Yangnyeom-chikin_1.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), cropped |
| Mushroom burger | [Gourmet cheeseburger with mushrooms](https://www.pexels.com/photo/delicious-gourmet-cheeseburger-with-mushrooms-31138240/), Pexels |
| Chili garlic oil noodles | [You Po Mian by syctown](https://commons.wikimedia.org/wiki/File:You_Po_Mian%EF%BC%88_Oil_poured_noodles%EF%BC%89.webp), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped |
| Mushroom ramen | [Japanese ramen noodle bowl with toppings](https://www.pexels.com/photo/delicious-japanese-ramen-noodle-bowl-with-toppings-29519810/), Pexels |
| Cookies in Explore, version 1, and the Test Kitchen laptop | [Close-up of chocolate chip cookies](https://www.pexels.com/photo/a-close-up-shot-of-chocolate-chip-cookies-14133096/), Pexels |
| Cookies in version 2 | [Cookies on a white ceramic plate](https://www.pexels.com/photo/brown-cookies-on-white-ceramic-plate-14133098/), Pexels |
| Fish tacos | [Fish tacos with herbs and pickled onions by Betsai Ekmeiro](https://www.pexels.com/photo/filling-of-tacos-with-herbs-15434303/), Pexels |

Pexels photos are used under the [Pexels license](https://www.pexels.com/license/).
The chicken and noodle photo crops retain their respective CC BY-SA licenses.
The image editor and Collections previews use the fish taco photograph. The
Collections preview uses three sample albums with covers drawn from the photos
listed above.

`calculator-checklist.webp` composes captures of the actual calculator and mobile
ingredient checklist: chili garlic oil noodles scaled from two to four servings,
with two ingredients checked. `cook-1.webp` through `cook-3.webp` are successive
steps in the real mobile cooking view for miso mushroom ramen. On the landing
page, `features/ingredient-checklist.mp4` and `cook-mobile.mp4` (recorded via
`scripts/landing/record_cooking_videos.py`) and `features/pantry.mp4`,
`features/grocery-list.mp4`, `features/servings.mp4`, and
`features/image-editor.mp4` (recorded via
`scripts/landing/record_feature_videos.py`) provide looping video previews with
their `.webp` screenshots kept as posters and reduced-motion/error fallbacks.

The desktop and mobile discussion images show five comments on a public skillet
hot dog recipe in the local app. Juniper’s review about replacing every
ingredient with applesauce has two direct replies, each with a nested response.
Juniper, Olive, Sage, and Robin are sample cooks. The thumbnail and enlarged view use the capture for the visitor’s screen.

These are static illustrations, independent of a visitor's account or database.
They contain no real user data or authentication state. Local fonts and hashed
assets are served by Dioxus; no third-party image or animation service is used.
