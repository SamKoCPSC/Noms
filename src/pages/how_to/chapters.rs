use super::{Chapter, Shot, Task};
use crate::components::base::PageIconKind;
use dioxus::prelude::*;
pub(in crate::pages) const CHAPTERS: &[Chapter] = &[
    Chapter {
        id: "sign-in",
        group: "First steps",
        title: "Find your way around",
        intro: "A quick tour of what you can try right away.",
        icon: PageIconKind::Home,
        tasks: &[
            Task {
                id: "browse-as-guest",
                title: "Browse without an account",
                body: "You don’t need an account to look around. Head to **Explore** to read public recipes, scale ingredients to your batch size, and use mobile cooking mode right away.",
                shots: &[],
            },
            Task {
                id: "sign-in-provider",
                title: "Sign in to save your work",
                body: "Click **Sign in** and continue with Google or GitHub. You’ll land right back on the recipe you were reading, or you can head to **Dashboard** to start your own.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/sign-in.webp"),
                        video: asset!("/assets/how-to/sign-in.mp4"),
                        size: (750, 305),
                        caption: "Choose a sign-in provider to open your recipe book.",
                    },
                ],
            },
            Task {
                id: "navigate",
                title: "Home, Dashboard, and Kitchen",
                body: "**Community Home** shows what other cooks are sharing, **Dashboard** holds your own recipes and drafts, and **Kitchen** is where your pantries, grocery lists, and meal plans live.",
                shots: &[],
            },
            Task {
                id: "mobile-menu",
                title: "Get around on a phone",
                body: "Open the navigation menu to jump between pages, or open your profile menu for settings.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/mobile-browse.webp"),
                        video: asset!("/assets/landing/mobile-browse.mp4"),
                        size: (390, 780),
                        caption: "Browse recipes from a phone.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "explore",
        group: "First steps",
        title: "Find recipes and cooks",
        intro: "Search by dish, ingredient, or a cook you like following.",
        icon: PageIconKind::Search,
        tasks: &[
            Task {
                id: "explore-recipes",
                title: "Browse Explore",
                body: "Open **Explore** to see public recipes from the community. Type a dish name or ingredient to narrow things down, and use **Load more** to keep scrolling.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/discover.webp"),
                        video: asset!("/assets/landing/discover.mp4"),
                        size: (1120, 780),
                        caption: "Open a public recipe from Explore.",
                    },
                ],
            },
            Task {
                id: "search-suggestions",
                title: "Use search suggestions",
                body: "Start typing in the search bar to see matching recipe titles right away. Click a suggestion to jump straight to that recipe, or press Enter to see all results.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/search-suggestions.webp"),
                        video: asset!("/assets/how-to/search-suggestions.mp4"),
                        size: (920, 440),
                        caption: "Start typing in the search bar to see matching recipe titles right away.",
                    },
                ],
            },
            Task {
                id: "search-scopes",
                title: "Filter and sort results",
                body: "On the **Search** page, switch between **Recipes**, **Collections**, and **Cooks**. Use the filters and sort menu to narrow down the list, and clear any filter to widen it again.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/search-scopes.webp"),
                        video: asset!("/assets/how-to/search-scopes.mp4"),
                        size: (1060, 580),
                        caption: "Switch search scopes, apply time or serving filters, and sort results.",
                    },
                ],
            },
            Task {
                id: "search-library",
                title: "Search your own private items",
                body: "When you’re signed in, searching also turns up your own private and unlisted recipes and collections alongside public ones.",
                shots: &[],
            },
            Task {
                id: "visit-cook",
                title: "Visit a cook’s profile",
                body: "Click a creator’s name on any recipe to open their profile and browse their other public recipes and collections.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cook-profile.webp"),
                        video: asset!("/assets/how-to/cook-profile.mp4"),
                        size: (445, 545),
                        caption: "Penguini’s public profile lists the cookie recipe.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "dashboard",
        group: "First steps",
        title: "Use your recipe dashboard",
        intro: "Jump back into a draft or open a recipe you’ve already published.",
        icon: PageIconKind::Dashboard,
        tasks: &[
            Task {
                id: "library",
                title: "Browse your recipes",
                body: "Open **Dashboard** and head to **Your library**. You can switch between card thumbnails and a compact list depending on how you like to scan your recipes.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/library.webp"),
                        video: asset!("/assets/how-to/library.mp4"),
                        size: (1317, 530),
                        caption: "The cookie recipe in Penguini’s dashboard library.",
                    },
                ],
            },
            Task {
                id: "find-draft",
                title: "Pick up an unfinished draft",
                body: "Check **Continue editing** on your Dashboard to reopen a draft right where you left off, with your latest ingredients and steps intact.",
                shots: &[],
            },
            Task {
                id: "unpublished-edits",
                title: "Find unpublished edits",
                body: "Reopen the working draft from **Dashboard** whenever you’re ready to keep tweaking. Anyone visiting the published recipe still sees the previous version until you publish.",
                shots: &[],
            },
            Task {
                id: "library-collection",
                title: "Open a collection",
                body: "Click **Collections** in the dashboard sidebar to browse your recipe collections and any nested subcollections.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "create",
        group: "Create and develop",
        title: "Write your first recipe",
        intro: "Build a private draft, one ingredient and step at a time.",
        icon: PageIconKind::Editor,
        tasks: &[
            Task {
                id: "start-draft",
                title: "Start a private draft",
                body: "Click **New recipe** and give your dish a name. Once you make an edit, Noms autosaves it as a private draft you can come back to anytime from **Dashboard**.",
                shots: &[],
            },
            Task {
                id: "recipe-basics",
                title: "Fill in the basics",
                body: "Add a short description, serving count, and prep and cook times. Use the batch size you actually cook so scaling starts from an honest baseline.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/editor.webp"),
                        video: asset!("/assets/how-to/editor.mp4"),
                        size: (1332, 800),
                        caption: "The Basics panel for Penguini’s cookies.",
                    },
                ],
            },
            Task {
                id: "ingredient-rows",
                title: "Add ingredients and amounts",
                body: "Enter one ingredient per row — for example, 200, g, and butter for cookie dough. Using a number for the amount lets cooks scale the recipe later.",
                shots: &[],
            },
            Task {
                id: "autocomplete",
                title: "Use suggestions for ingredients, units, and equipment",
                body: "Start typing and pick a matching suggestion, or finish typing your own wording. It’s worth glancing at both the unit and ingredient name before moving on.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/ingredient-autocomplete.webp"),
                        video: asset!("/assets/how-to/ingredient-autocomplete.mp4"),
                        size: (920, 520),
                        caption: "Pick matching ingredients and units from suggestions as you type.",
                    },
                ],
            },
            Task {
                id: "ingredient-options",
                title: "Add prep notes, optional items, and substitutes",
                body: "Open an ingredient’s extra options to note prep (like “melted” or “finely chopped”), mark an ingredient as optional, or list good swaps. Pantry checks treat optional ingredients separately so a missing garnish doesn’t hide a recipe you can cook.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/ingredient-options.webp"),
                        video: asset!("/assets/how-to/ingredient-options.mp4"),
                        size: (920, 620),
                        caption: "Add prep modifiers, mark an ingredient optional, or list alternative substitutions.",
                    },
                ],
            },
            Task {
                id: "method",
                title: "Write steps, list equipment, and add tags",
                body: "Keep each step focused on one clear action so it’s easy to follow in cooking mode. Add any equipment you’ll need (like a saucepan) and a few tags to help organize or discover the dish.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/mobile-edit.webp"),
                        video: asset!("/assets/landing/mobile-edit.mp4"),
                        size: (390, 780),
                        caption: "Recipe editing on a phone.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "visual-flow",
        group: "Create and develop",
        title: "Visual recipe flow",
        intro: "Follow a vanilla cheesecake from crust to filling, including how to split the sugar across two steps.",
        icon: PageIconKind::HowTo,
        tasks: &[
            Task {
                id: "link-inputs",
                title: "Link ingredients to a step",
                body: "An input is an ingredient or the result of an earlier step. Under **Method**, click **+ Add input** below step 1, check cracker crumbs, butter, and sugar, then click **Done**. For step 2, select cream cheese and that same sugar. Links are completely optional — when you add them, Noms draws the flow diagram for you.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-ingredients.webp"),
                        video: asset!("/assets/how-to/flow-ingredients.mp4"),
                        size: (1402, 318),
                        caption: "Step 2 uses cream cheese and sugar to make the filling.",
                    },
                ],
            },
            Task {
                id: "divided-ingredients",
                title: "Divide one ingredient between steps",
                body: "Divided ingredients need a positive number or fraction for the total. Enter sugar once under **Ingredients** as 200 g. Once sugar is linked to both steps, open **+ Add input** under step 1, search for “sugar”, and click **Split evenly across 2 steps**. Each step starts with 100 g.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-divide.webp"),
                        video: asset!("/assets/how-to/flow-divide.mp4"),
                        size: (1402, 676),
                        caption: "The step 1 input picker filtered to Sugar shows Split evenly across 2 steps. Screen readers announce that button as “Divide Sugar”. If you see “+ Divide amount”, link sugar to the second step first.",
                    },
                ],
            },
            Task {
                id: "adjust-portion",
                title: "Set a smaller portion for the crust",
                body: "Change step 1’s amount from 100 to 40 (you can type any number or fraction in the ingredient’s unit). Step 2 still has 100 g, so the bar shows **60 g left**. Click **Done** — you can leave part of an ingredient unassigned or send the rest to the filling.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-portion.webp"),
                        video: asset!("/assets/how-to/flow-portion.mp4"),
                        size: (1402, 870),
                        caption: "The crust uses 40 g and the filling has 100 g so far. Together they account for 140 of the 200 g.",
                    },
                ],
            },
            Task {
                id: "edit-split",
                title: "Use the remaining sugar in the filling",
                body: "Under **Ingredients**, open **Edit split** for sugar, click **Use remaining** on step 2, and click **Done**. The filling now gets 160 g and recalculates automatically if you ever change the total or the crust portion. Only one step can take the remainder, and if your portions add up to more than the total, you’ll need to trim one before publishing.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-breakdown.webp"),
                        video: asset!("/assets/how-to/flow-breakdown.mp4"),
                        size: (1402, 994),
                        caption: "Fully allocated means the 40 g for the crust and 160 g for the filling add up to 200 g. Remove split keeps the links and clears the portions.",
                    },
                ],
            },
            Task {
                id: "link-earlier-steps",
                title: "Use the result of an earlier step",
                body: "Under step 3, click **+ Add input** and check **Step 2** to bring in the mixture you just beat together. Search for “cream”, check sour cream, clear the search to add vanilla, and click **Done**. Click **×** on any chip to unlink it. For step 5, link both **Step 1** (the crust) and **Step 4** (the filling).",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-picker.webp"),
                        video: asset!("/assets/how-to/flow-picker.mp4"),
                        size: (1402, 876),
                        caption: "Step 3 uses the mixture from step 2, sour cream and vanilla. The cream cheese is already in the mixture.",
                    },
                ],
            },
            Task {
                id: "read-flow",
                title: "Read the flow diagram",
                body: "In the recipe preview or on the published recipe, open **Visual flow** under **Method**. Read left to right, scrolling sideways on smaller screens. Click any step to highlight what feeds into it, see any step timers, and read the full instruction below.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-diagram.webp"),
                        video: asset!("/assets/how-to/flow-diagram.mp4"),
                        size: (1398, 1562),
                        caption: "Selecting step 5 highlights the crust from step 1 and the filling from step 4.",
                    },
                ],
            },
            Task {
                id: "step-prep-notes",
                title: "Add a per-step prep note",
                body: "Need melted butter for the crust and softened butter for the filling? Inside the step’s **+ Add input** picker — or in **Edit split** under **Ingredients** — type a short **Step note** like “melted” or “room temp”. Each step shows the prep note alongside its portion while your main ingredient checklist stays uncluttered.",
                shots: &[],
            },
            Task {
                id: "step-timers",
                title: "Attach and run step timers",
                body: "Click **+ Add timer** on any step to set an exact duration or a min–max range like 15–20 min with an optional label. When your step text already mentions a time, Noms also offers a one-click suggestion chip to add it right away — and older recipes without structured timers still get tappable detected timers automatically. Tap any timer pill in the written method, **Visual flow**, or cooking mode to start a countdown in the floating timer bar. Range timers chime with a **Check now** alert at the minimum and keep counting until the maximum finishes. Use **Pause**, **+1 min**, **Reset**, **Mute**, or browser **Alerts** right from the bar — active timers stay with you across pages and reload safely, and step timers never change when you scale servings.",
                shots: &[],
            },
            Task {
                id: "scaled-portions",
                title: "Check scaled portions in cooking mode",
                body: "On your phone, bump servings from 8 to 9 and tap **Start cooking**. Step 1 now calls for 45 g of sugar, and tapping **Next step** shows 180 g for the filling. Open **Ingredients** to check the full 225 g total to measure up front.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-scaled-sugar.webp"),
                        video: asset!("/assets/how-to/flow-scaled-sugar.mp4"),
                        size: (780, 1688),
                        caption: "Step 2 calls for 180 g of sugar. The checklist includes the crust’s 45 g too, for a total of 225 g.",
                    },
                ],
            },
            Task {
                id: "cook-with-inputs",
                title: "Follow the mixture into the next step",
                body: "Close the **Ingredients** checklist and tap **Next step** to reach step 3. Under **Inputs**, you’ll see the mixture from step 2 alongside the scaled sour cream and vanilla.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-cooking.webp"),
                        video: asset!("/assets/how-to/flow-cooking.mp4"),
                        size: (780, 1280),
                        caption: "Changing from 8 to 9 servings scales the sour cream from 180 g to 202.5 g and the vanilla from 10 g to 11.25 g.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "images",
        group: "Create and develop",
        title: "Add and edit photos",
        intro: "Show off the finished dish at the top and add close-ups for the tricky steps.",
        icon: PageIconKind::Editor,
        tasks: &[
            Task {
                id: "recipe-photo",
                title: "Add recipe photos",
                body: "Drop or pick a photo in the editor’s main photo area for your finished dish, and glance at the preview before saving.",
                shots: &[],
            },
            Task {
                id: "step-photo",
                title: "Attach a photo to a step",
                body: "Add a photo directly on any step where a visual cue helps — like showing the toasted milk solids when browning butter.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/step-photo.webp"),
                        video: asset!("/assets/how-to/step-photo.mp4"),
                        size: (960, 560),
                        caption: "Open a step’s actions menu to attach a visual cue photo right below the instruction.",
                    },
                ],
            },
            Task {
                id: "adjust-photo",
                title: "Crop, rotate, and adjust",
                body: "Open the image editor from any photo preview to crop, straighten, or tweak brightness and color, then apply your changes.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/image-editor.webp"),
                        video: asset!("/assets/landing/features/image-editor.mp4"),
                        size: (1084, 752),
                        caption: "Crop, rotate, and adjust a photo in the image editor.",
                    },
                ],
            },
            Task {
                id: "recover-photo",
                title: "Replace a photo or retry a failed upload",
                body: "Remove the old image and pick a replacement. If an upload fails, retry it or remove the broken photo before publishing.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "visibility",
        group: "Create and develop",
        title: "Publish and share a recipe",
        intro: "Decide who gets to see your recipe — just you, anyone with the link, or everyone.",
        icon: PageIconKind::Explore,
        tasks: &[
            Task {
                id: "publish",
                title: "Review and publish a draft",
                body: "Give your title, amounts, and step order a quick once-over, pick who can see it, and click **Publish Recipe**. On mobile, you’ll see a quick summary before confirming.",
                shots: &[],
            },
            Task {
                id: "audience",
                title: "Private, Unlisted, or Public",
                body: "**Private** is just for you. **Unlisted** lets anyone with the link read it without listing it publicly. **Public** also shares it on **Explore** and your profile.",
                shots: &[],
            },
            Task {
                id: "share-link",
                title: "Share a recipe link",
                body: "Publish as **Unlisted** or **Public**, then copy the URL from your browser. Open it in a private window if you want to double-check what visitors see.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cook-profile.webp"),
                        video: asset!("/assets/how-to/cook-profile.mp4"),
                        size: (445, 545),
                        caption: "A visitor can find the public cookie recipe on Penguini’s profile.",
                    },
                ],
            },
            Task {
                id: "change-audience",
                title: "Change visibility later",
                body: "Open your recipe, pick a new setting under **Recipe visibility**, and click **Save visibility**. Switching back to **Private** immediately locks out any old shared links.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/visibility.webp"),
                        video: asset!("/assets/how-to/visibility.mp4"),
                        size: (720, 116),
                        caption: "Change who can view a recipe anytime under Recipe visibility.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "versions",
        group: "Create and develop",
        title: "Revise and compare versions",
        intro: "Keep a clear trail of what changed from one batch to the next.",
        icon: PageIconKind::History,
        tasks: &[
            Task {
                id: "edit",
                title: "Edit a published recipe",
                body: "Open your recipe and click **Edit**. Everything autosaves to a private draft, so you can experiment freely — click **Publish Changes** when you’re happy with the update, or **Discard Draft** to go back to the published version.",
                shots: &[],
            },
            Task {
                id: "history-snapshot",
                title: "Read an earlier version",
                body: "Scroll to **Version history** on your recipe and click any numbered version to see the exact ingredients, method, and notes from that batch.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/history.webp"),
                        video: asset!("/assets/how-to/history.mp4"),
                        size: (1704, 999),
                        caption: "Two published batches in the cookie recipe’s version history.",
                    },
                ],
            },
            Task {
                id: "compare",
                title: "Compare two versions",
                body: "Open a saved version to see what changed compared to the current or original recipe, or use **Compare any two versions** to put any two batches side by side.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/compare.webp"),
                        video: asset!("/assets/how-to/compare.mp4"),
                        size: (1548, 339),
                        caption: "Inspect differences between published versions of a cookie recipe.",
                    },
                ],
            },
            Task {
                id: "restore",
                title: "Restore an earlier version",
                body: "Found a batch that turned out better? Open it in **Version history** and click **Restore**. Noms creates a new current version from it without erasing any of the versions in between.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/restore.webp"),
                        video: asset!("/assets/how-to/restore.mp4"),
                        size: (1608, 317),
                        caption: "Open any earlier batch and click Restore to make it current again.",
                    },
                    Shot {
                        image: asset!("/assets/how-to/restored.webp"),
                        video: asset!("/assets/how-to/restored.mp4"),
                        size: (1704, 1344),
                        caption: "Restoring the first bake adds a third entry and preserves both earlier versions.",
                    },
                ],
            },
            Task {
                id: "merge-draft",
                title: "Resolve edits from two tabs or devices",
                body: "If you edited the same draft in two places and Noms opens a merge review, pick which version to keep for each conflicting field, then click **Save merged draft**.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/draft-merge.webp"),
                        video: asset!("/assets/how-to/draft-merge.mp4"),
                        size: (1020, 640),
                        caption: "Compare conflicting draft fields side by side and save the merged draft.",
                    },
                ],
            },
            Task {
                id: "delete-recipe",
                title: "Delete a recipe",
                body: "Open your recipe, click **Delete recipe**, and confirm. Export a copy first if you might want it back later.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "fork",
        group: "Create and develop",
        title: "Make your own variation",
        intro: "Spin off your own twist on a recipe while keeping credit to the original.",
        icon: PageIconKind::History,
        tasks: &[
            Task {
                id: "fork-draft",
                title: "Fork a recipe",
                body: "Open a recipe you want to build on and click **Fork** (sign in if asked). Noms copies it into your own private draft so you can change ingredients and steps freely.",
                shots: &[],
            },
            Task {
                id: "publish-fork",
                title: "Publish your variation",
                body: "Give your spin-off its own title, note what you changed, pick its visibility, and publish. Your edits stay on your copy and never touch the original.",
                shots: &[],
            },
            Task {
                id: "lineage",
                title: "Trace a recipe’s origins",
                body: "Check the fork attribution on a recipe to see who inspired it, or open **Fork lineage** (or the version graph) to explore parent recipes, spin-offs, and their versions.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/lineage.webp"),
                        video: asset!("/assets/how-to/lineage.mp4"),
                        size: (1332, 440),
                        caption: "Follow the cookie recipe’s published versions in the graph.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "cook",
        group: "Cook and organize",
        title: "Cook from a recipe",
        intro: "Go from prepping ingredients to following one clear step at a time.",
        icon: PageIconKind::Kitchen,
        tasks: &[
            Task {
                id: "read-recipe",
                title: "Get ready to cook",
                body: "Open a recipe to check the servings, ingredients, equipment, and steps before you heat up the stove.",
                shots: &[],
            },
            Task {
                id: "checklist",
                title: "Check off ingredients as you prep",
                body: "On mobile, tap an ingredient’s checkbox once you’ve measured it — tap it again to uncheck.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/ingredient-checklist.webp"),
                        video: asset!("/assets/landing/features/ingredient-checklist.mp4"),
                        size: (440, 732),
                        caption: "Checked ingredients mark what is ready to cook.",
                    },
                ],
            },
            Task {
                id: "cooking-mode",
                title: "Follow one step at a time",
                body: "Tap **Start cooking** on your phone to focus on a single instruction (and its step photo, if it has one). Move forward or jump back a step whenever you need to double-check something.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/cook-1.webp"),
                        video: asset!("/assets/landing/cook-mobile.mp4"),
                        size: (390, 780),
                        caption: "The first instruction for miso mushroom ramen in mobile cooking mode.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "scale",
        group: "Cook and organize",
        title: "Scale a recipe",
        intro: "Scale a batch up, down, or to fit the exact amount of butter you have on hand.",
        icon: PageIconKind::Kitchen,
        tasks: &[
            Task {
                id: "multiply",
                title: "Double or halve a batch",
                body: "Open **Scale Recipe**, pick a preset, or type a **Multiplier** (2 for double, 0.5 for half) and click **Apply**.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cookie-ingredients.webp"),
                        video: asset!("/assets/how-to/cookie-ingredients.mp4"),
                        size: (597, 450),
                        caption: "The original batch calls for 200 g butter and 300 g flour.",
                    },
                ],
            },
            Task {
                id: "servings",
                title: "Scale to a serving count",
                body: "On your phone, use the serving buttons to change the yield directly. With a multiplier, divide what you want by the original yield — for 9 cookies out of a 12-cookie batch, enter 0.75.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/servings.webp"),
                        video: asset!("/assets/landing/features/servings.mp4"),
                        size: (440, 572),
                        caption: "The calculator scales noodles from two servings to four.",
                    },
                ],
            },
            Task {
                id: "butter-target",
                title: "Scale to the amount of butter you have",
                body: "Open **Scale Recipe**, pick butter under **Or scale by target ingredient**, enter 150 (for a recipe that calls for 200 g), and click **Apply**. Stick to the recipe’s unit for that ingredient.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cookie-target.webp"),
                        video: asset!("/assets/how-to/cookie-target.mp4"),
                        size: (597, 506),
                        caption: "Butter is selected and the desired amount is 150 g.",
                    },
                ],
            },
            Task {
                id: "scaled-results",
                title: "Read the scaled list and reset",
                body: "Check **Scaled Ingredients** — in the cookie example, 300 g of flour drops to 225 g, and the servings update to match. Click **Reset to original** whenever you want the published amounts back.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cookie-scaled.webp"),
                        video: asset!("/assets/how-to/cookie-scaled.mp4"),
                        size: (549, 291),
                        caption: "The scaled list now calls for 150 g butter and 225 g flour.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "collections",
        group: "Cook and organize",
        title: "Organize collections",
        intro: "Group recipes by weeknight favorites, baking projects, or holidays.",
        icon: PageIconKind::Collections,
        tasks: &[
            Task {
                id: "new-collection",
                title: "Create a collection",
                body: "Open **Collections** and click **New Collection**. Give it a name, pick who can see it, and add a description or cover image if you’d like.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/collections.webp"),
                        video: asset!("/assets/landing/features/collections.mp4"),
                        size: (1108, 716),
                        caption: "Separate albums for weeknight dinners, baking, and cooking for friends.",
                    },
                ],
            },
            Task {
                id: "add-collection",
                title: "Add a recipe to collections",
                body: "On any recipe, click **Add to Collection** and check the collections you want it in. A recipe can belong to as many collections as you like.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/add-to-collection.webp"),
                        video: asset!("/assets/how-to/add-to-collection.mp4"),
                        size: (780, 560),
                        caption: "Expand nested collections and check every album you want the recipe in.",
                    },
                ],
            },
            Task {
                id: "nest",
                title: "Create and rearrange subcollections",
                body: "Open a parent collection to add subcollections inside it, and use the move and reorder controls whenever you want to reorganize your hierarchy.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/subcollections.webp"),
                        video: asset!("/assets/how-to/subcollections.mp4"),
                        size: (1040, 540),
                        caption: "Create subcollections inside a parent album and reorder folders with the arrow controls.",
                    },
                ],
            },
            Task {
                id: "remove-membership",
                title: "Reorder or remove a recipe",
                body: "Inside a collection, you can change the recipe order or remove a recipe from that collection. Removing it only takes it off the shelf — the recipe itself stays safe.",
                shots: &[],
            },
            Task {
                id: "share-collection",
                title: "Share a collection",
                body: "Set the collection’s visibility to **Unlisted** or **Public** and copy its link. Double-check the recipes inside, too — a public collection won’t expose your private recipes to visitors.",
                shots: &[],
            },
            Task {
                id: "delete-collection",
                title: "Delete a collection",
                body: "Deleting a parent collection removes its subcollections and removes the recipes from those collections, while keeping all the recipes themselves intact.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "pantry",
        group: "Cook and organize",
        title: "Manage your pantry",
        intro: "Keep tabs on what’s in your cupboards before deciding what to cook.",
        icon: PageIconKind::Pantry,
        tasks: &[
            Task {
                id: "new-pantry",
                title: "Create and switch pantries",
                body: "Open **Kitchen**, head to **Pantry**, and create a pantry. If you cook in more than one place (like home and a cabin), you can keep separate pantries and switch between them.",
                shots: &[],
            },
            Task {
                id: "stock",
                title: "Add, update, or remove ingredients",
                body: "Add what you have along with its quantity and unit, picking from suggestions when they pop up. Update amounts as you use things up, or remove anything you’ve run out of.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/pantry.webp"),
                        video: asset!("/assets/landing/features/pantry.mp4"),
                        size: (955, 600),
                        caption: "Pantry entries with their quantities and units.",
                    },
                ],
            },
            Task {
                id: "pantry-check",
                title: "Check what a recipe needs",
                body: "Open any recipe while signed in and run a pantry check against the pantry you’re cooking from. You’ll see what you already have and what’s missing before making a shopping list.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/pantry-check.webp"),
                        video: asset!("/assets/how-to/pantry-check.mp4"),
                        size: (820, 620),
                        caption: "Compare a recipe against a pantry to see what you have and what’s missing.",
                    },
                ],
            },
            Task {
                id: "cookable",
                title: "Find recipes you can make right now",
                body: "Open a pantry to browse matching recipes. Noms separates dishes where you have every ingredient from ones that are only missing optional extras.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/pantry-cookable.webp"),
                        video: asset!("/assets/how-to/pantry-cookable.mp4"),
                        size: (1060, 580),
                        caption: "Browse recipes you can cook now or dishes missing only a couple of ingredients.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "groceries",
        group: "Cook and organize",
        title: "Build and use grocery lists",
        intro: "Take your missing ingredients straight from the kitchen to the store.",
        icon: PageIconKind::Grocery,
        tasks: &[
            Task {
                id: "new-list",
                title: "Start a grocery list",
                body: "Open **Kitchen**, go to **Grocery lists**, and create a new list. Add ingredients with their quantities and units whenever something comes to mind.",
                shots: &[],
            },
            Task {
                id: "missing-list",
                title: "Build a list from missing ingredients",
                body: "After checking a recipe against your pantry, turn the missing items straight into a grocery list. You can tweak the suggested amounts and decide whether to include optional ingredients.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/missing-grocery-list.webp"),
                        video: asset!("/assets/how-to/missing-grocery-list.mp4"),
                        size: (960, 640),
                        caption: "Build a grocery list from missing ingredients and choose whether to include optional items.",
                    },
                ],
            },
            Task {
                id: "shop",
                title: "Edit and check off items at the store",
                body: "Pull up your list while shopping to tweak amounts on the fly and check things off as they land in your basket.",
                shots: &[],
            },
            Task {
                id: "put-away",
                title: "Move groceries into your pantry",
                body: "When you get home, click **Add purchased to pantry**, pick the pantry, and review the checked items. Choose whether to clear them off the list or keep them there, then confirm.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/grocery-list.webp"),
                        video: asset!("/assets/landing/features/grocery-list.mp4"),
                        size: (944, 590),
                        caption: "Check off items as you shop, then move purchased groceries straight into a pantry.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "meal-plan",
        group: "Cook and organize",
        title: "Plan your meals",
        intro: "Map out your week — or a whole month — and turn planned meals straight into a grocery list.",
        icon: PageIconKind::MealPlan,
        tasks: &[
            Task {
                id: "add-meal",
                title: "Add recipes to your meal plan",
                body: "Open **Meal Plan** in **Kitchen**, pick a day and meal slot, and click **+ Add** to choose a recipe and serving count. You can move meals around anytime or reuse a previous week’s lineup with **Copy week**.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/meal-plan.webp"),
                        video: asset!("/assets/how-to/meal-plan.mp4"),
                        size: (1120, 581),
                        caption: "Plan meals across your week, customize slots, and send planned recipes to a grocery list.",
                    },
                ],
            },
            Task {
                id: "calendar-views",
                title: "Switch between Week, Month, Quarter, and Year views",
                body: "Use the view switcher at the top of **Meal Plan** to zoom out from your daily **Week** grid to **Month**, **Quarter**, or **Year** views. Click any month to open **Month** view, or click a day to jump straight into its week.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/meal-plan-views.webp"),
                        video: asset!("/assets/how-to/meal-plan-views.mp4"),
                        size: (1080, 620),
                        caption: "Switch between Week, Month, Quarter, and Year calendar views to plan ahead.",
                    },
                ],
            },
            Task {
                id: "customize-slots",
                title: "Customize your meal slots",
                body: "Click **Customize slots** to rename, reorder, add, or hide meal slots so the planner matches how you actually eat — whether that’s breakfast, lunch, and dinner or weekend meal-prep batches.",
                shots: &[],
            },
            Task {
                id: "meal-plan-grocery",
                title: "Send planned meals to a grocery list",
                body: "Click **Generate grocery list** to turn a week of planned meals — or any custom date range up to 90 days — into a shopping list. Review the recipes in the grocery builder, subtract what’s already in your pantry, and start shopping.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/meal-plan-grocery.webp"),
                        video: asset!("/assets/how-to/meal-plan-grocery.mp4"),
                        size: (960, 580),
                        caption: "Pick days from your meal plan and open the recipes directly in the grocery builder.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "discussion",
        group: "Share and manage",
        title: "Join a recipe discussion",
        intro: "Ask a question, share a tip, or log how your batch turned out where other cooks can chime in.",
        icon: PageIconKind::Home,
        tasks: &[
            Task {
                id: "like",
                title: "Like a recipe or comment",
                body: "Sign in, open a public recipe, and click the like button on the recipe or any comment — click it again to undo.",
                shots: &[],
            },
            Task {
                id: "comment",
                title: "Ask a question or leave a note",
                body: "Scroll to **Discussion** on the recipe, write your question or cooking note, and click **Publish**. Mentioning the ingredient or step you tried helps other cooks follow along.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/discussions-mobile.webp"),
                        video: asset!("/assets/how-to/discussions-mobile.mp4"),
                        size: (740, 3094),
                        caption: "Reading and posting in a recipe discussion on a phone.",
                    },
                ],
            },
            Task {
                id: "cooking-attempt",
                title: "Share a cooking attempt (“I made this”)",
                body: "Click **I made this** in **Discussion** to log a batch you cooked. Pick the recipe version you followed, share what worked or what you tweaked, and attach photos of your dish. You can also filter a recipe’s discussion to browse cooking attempts on their own.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cooking-attempt.webp"),
                        video: asset!("/assets/how-to/cooking-attempt.mp4"),
                        size: (620, 601),
                        caption: "Log the version you cooked, jot down notes, and attach photos of your finished dish.",
                    },
                ],
            },
            Task {
                id: "reply",
                title: "Reply in a thread",
                body: "Click **Reply** on the comment you’re answering. Use **Show replies** to expand nested threads and read the conversation in context.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/discussions.webp"),
                        video: asset!("/assets/landing/features/discussions.mp4"),
                        size: (1960, 1766),
                        caption: "Replies nest beneath the comment they answer.",
                    },
                ],
            },
            Task {
                id: "edit-comment",
                title: "Edit, delete, or report a comment",
                body: "Click **Edit** on your own comment and **Save changes**, or click **Delete** to remove it. To flag someone else’s comment, click **Report**, add a short reason, and submit.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "portability",
        group: "Share and manage",
        title: "Import and export",
        intro: "Bring recipes into Noms or export a readable copy you can keep offline.",
        icon: PageIconKind::Import,
        tasks: &[
            Task {
                id: "paste-recipe",
                title: "Import a copied recipe",
                body: "Open **Import recipe**, pick the site under **Recipe website**, paste the copied recipe into the form, and click **Import recipe**. Noms turns it into a private draft in the editor. If ingredients come through messy, try copying from the site’s print view instead.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/import.webp"),
                        video: asset!("/assets/how-to/import.mp4"),
                        size: (1035, 1548),
                        caption: "Paste the copied recipe into the import form.",
                    },
                ],
            },
            Task {
                id: "review-import",
                title: "Review an imported draft",
                body: "Give the imported amounts, units, and steps a quick look against the original, read any import notes, fix anything that looks off, and pick a visibility setting before publishing.",
                shots: &[],
            },
            Task {
                id: "json-recipe",
                title: "Back up or move a recipe with JSON",
                body: "Open **Export recipe** and pick **JSON** for a clean copy you can re-import into Noms anytime. Check **Download saved images too** if you want a ZIP with both the JSON file and your photos.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/export-recipe-json.webp"),
                        video: asset!("/assets/how-to/export-recipe-json.mp4"),
                        size: (720, 560),
                        caption: "Export a recipe as JSON for backup, or bundle its saved photos into a ZIP archive.",
                    },
                ],
            },
            Task {
                id: "missing-images",
                title: "Recover missing imported images",
                body: "When you import a recipe, Noms checks its saved photo links and reuses any it can still reach. If a photo is missing, you can skip it or upload the saved file manually from your backup.",
                shots: &[],
            },
            Task {
                id: "json-collection",
                title: "Import a collection and fix name conflicts",
                body: "Export a collection as **JSON** and open it in the collection import preview to review its recipes and subcollections. If a name is already taken, rename it right in the preview and run the import again.",
                shots: &[],
            },
            Task {
                id: "offline",
                title: "Save an offline copy of a recipe",
                body: "Pick **HTML** in **Export recipe** to download a page you can open in any browser without internet. Include saved images for an illustrated copy, or leave them out to keep the file small.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/recipe-export.webp"),
                        video: asset!("/assets/landing/features/recipe-export.mp4"),
                        size: (640, 546),
                        caption: "Choose a file format and whether to include saved images.",
                    },
                ],
            },
            Task {
                id: "cookbook",
                title: "Export a whole cookbook or separate pages",
                body: "When exporting a collection as HTML, choose a single document to read everything in one file, or **Individual documents** for a ZIP with an index and one HTML page per recipe.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/export-cookbook.webp"),
                        video: asset!("/assets/how-to/export-cookbook.mp4"),
                        size: (720, 600),
                        caption: "Export a collection as a single HTML cookbook or a ZIP with one page per recipe.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "account",
        group: "Share and manage",
        title: "Manage your account",
        intro: "Update how you show up to other cooks, manage notifications, and control how you sign in.",
        icon: PageIconKind::Profile,
        tasks: &[
            Task {
                id: "profile-settings",
                title: "Update your name, handle, bio, or avatar",
                body: "Open **Profile settings** to edit your public details, upload a photo, and save. If a handle is already taken, try another one.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/settings.webp"),
                        video: asset!("/assets/how-to/settings.mp4"),
                        size: (1704, 969),
                        caption: "Penguini’s editable public profile details.",
                    },
                ],
            },
            Task {
                id: "public-profile",
                title: "See what other cooks see",
                body: "Click **View public profile** in settings to preview your name, bio, recipes, and collections — or open your profile link in a signed-out window.",
                shots: &[],
            },
            Task {
                id: "providers",
                title: "Link or unlink a sign-in provider",
                body: "Open **Manage accounts** in settings to connect another sign-in provider. Keep at least one account linked so you don’t lock yourself out.",
                shots: &[],
            },
            Task {
                id: "notifications-inbox",
                title: "Check your notifications",
                body: "Click the bell icon in the navigation bar to see recent comments, replies, cooking attempts, likes, forks, and unlocked stickers. Click **Mark all read** to clear the badge, or open **Notifications** to filter by **Unread** and browse your full inbox.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/notifications.webp"),
                        video: asset!("/assets/how-to/notifications.mp4"),
                        size: (920, 705),
                        caption: "Filter by unread, mark notifications read, or jump straight to a discussion or fork.",
                    },
                ],
            },
            Task {
                id: "notification-preferences",
                title: "Choose what you get notified about",
                body: "Open **Notification settings** (or click **Preferences** in the bell menu) to toggle in-app alerts by category — from recipe comments and forks to likes, achievements, and Noms updates. Changes save automatically, and any email preferences you set are saved ahead of email delivery.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/notification-preferences.webp"),
                        video: asset!("/assets/how-to/notification-preferences.mp4"),
                        size: (880, 846),
                        caption: "Toggle in-app and saved email alert preferences by category in Notification settings.",
                    },
                ],
            },
            Task {
                id: "theme",
                title: "Switch between light and dark mode",
                body: "Open the navigation menu and click the theme toggle to switch between light and dark mode across Noms.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/theme-toggle.webp"),
                        video: asset!("/assets/how-to/theme-toggle.mp4"),
                        size: (980, 560),
                        caption: "Toggle light and dark mode anytime from the navigation menu.",
                    },
                ],
            },
            Task {
                id: "sign-out",
                title: "Sign out",
                body: "Click **Sign Out** in the menu when you’re done on a shared device. Your recipes and drafts stay right where you left them until you sign back in.",
                shots: &[],
            },
            Task {
                id: "delete-account",
                title: "Delete your account",
                body: "Open **Profile settings**, expand the account deletion section, and read what gets removed. Export anything you want to keep before confirming.",
                shots: &[],
            },
        ],
    },
];
