use super::{Chapter, Shot, Task};
use crate::components::base::PageIconKind;
use dioxus::prelude::*;
pub(in crate::pages) const CHAPTERS: &[Chapter] = &[
    Chapter {
        id: "sign-in",
        group: "First steps",
        title: "Find your way around",
        intro: "Start with the parts of Noms you can explore today.",
        icon: PageIconKind::Home,
        tasks: &[
            Task {
                id: "browse-as-guest",
                title: "Browse without an account",
                body: "Open Explore to read public recipes. You can scale ingredients and follow a recipe on your phone before signing in.",
                shots: &[],
            },
            Task {
                id: "sign-in-provider",
                title: "Sign in to keep your work",
                body: "Choose Sign in and continue with Google or GitHub. Return to the recipe you were viewing, or open Dashboard to start your own.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/sign-in.webp"),
                        size: (750, 305),
                        caption: "Choose a sign-in provider to open your recipe book.",
                    },
                ],
            },
            Task {
                id: "navigate",
                title: "Find Home, Dashboard, and Kitchen",
                body: "Community Home shows what other cooks are sharing. Dashboard holds your own recipes and drafts. Open Kitchen for pantries and grocery lists.",
                shots: &[],
            },
            Task {
                id: "mobile-menu",
                title: "Get around on a phone",
                body: "Use the navigation menu for more destinations. Open your account area for your profile and settings. Tap a recipe title to read it.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/mobile-browse.webp"),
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
        intro: "Start with an idea, an ingredient, or a cook you know.",
        icon: PageIconKind::Search,
        tasks: &[
            Task {
                id: "explore-recipes",
                title: "Browse Explore",
                body: "Open Explore for public recipes. Enter words from a title or description, then open a result. Use Load more to keep browsing.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/discover.webp"),
                        size: (1120, 780),
                        caption: "Open a public recipe from Explore.",
                    },
                ],
            },
            Task {
                id: "search-suggestions",
                title: "Use title suggestions",
                body: "Start typing a recipe name in the search field. Select a suggested title to open the recipe, or submit your words to see the search results.",
                shots: &[],
            },
            Task {
                id: "search-scopes",
                title: "Filter and sort a search",
                body: "Choose Recipes, Collections, or Cooks on Search. Use the filters and sort options offered for that result type. Clear a filter to broaden the results.",
                shots: &[],
            },
            Task {
                id: "search-library",
                title: "Find your own private items",
                body: "Sign in with the account that owns the item and search for its name. Your private and unlisted recipes and collections can appear alongside public results.",
                shots: &[],
            },
            Task {
                id: "visit-cook",
                title: "Explore a cook’s profile",
                body: "Select the creator’s name on a recipe. Open a public recipe or collection from their profile to see more of their cooking.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cook-profile.webp"),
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
        intro: "Pick up a draft or return to a recipe you’ve published.",
        icon: PageIconKind::Dashboard,
        tasks: &[
            Task {
                id: "library",
                title: "Find your recipes",
                body: "Open Dashboard and look in Your library. Switch between the available views to browse by thumbnail or scan recipe names.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/library.webp"),
                        size: (1317, 530),
                        caption: "The cookie recipe in Penguini’s dashboard library.",
                    },
                ],
            },
            Task {
                id: "find-draft",
                title: "Resume an unfinished recipe",
                body: "Look under Continue editing on Dashboard. Open the draft to return to the editor with the last saved ingredients and steps.",
                shots: &[],
            },
            Task {
                id: "unpublished-edits",
                title: "Find unpublished changes",
                body: "Open the working draft from Dashboard to continue editing. Visitors to the published recipe see the previous version until you publish your changes.",
                shots: &[],
            },
            Task {
                id: "library-collection",
                title: "Open a collection",
                body: "Use Collections in the dashboard navigation. Choose a collection to open its recipes or browse its subcollections.",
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
                body: "Choose New recipe and name your dish. Make an edit and wait for the save status before leaving. Return to the draft from Dashboard.",
                shots: &[],
            },
            Task {
                id: "recipe-basics",
                title: "Add the recipe basics",
                body: "Enter a description, the number of servings, and prep and cook times. Use the original batch size so the scaler has a useful starting point.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/editor.webp"),
                        size: (1332, 800),
                        caption: "The Basics panel for Penguini’s cookies.",
                    },
                ],
            },
            Task {
                id: "ingredient-rows",
                title: "Enter ingredients and quantities",
                body: "Add one ingredient per row. For the cookie dough, enter 200 as the amount, g as the unit, and butter as the ingredient. A numeric amount lets a cook scale it later.",
                shots: &[],
            },
            Task {
                id: "autocomplete",
                title: "Use ingredient, unit, and equipment suggestions",
                body: "Type a few letters in the corresponding field. Choose the matching suggestion or finish entering your own wording. Check both the unit and the ingredient before continuing.",
                shots: &[],
            },
            Task {
                id: "ingredient-options",
                title: "Add preparation notes, optional ingredients, and substitutes",
                body: "Open the ingredient’s extra options. Describe preparation there, mark extras as optional, and enter alternatives where a swap works. Optional ingredients are treated separately in pantry checks.",
                shots: &[],
            },
            Task {
                id: "method",
                title: "Write steps, list equipment, and add tags",
                body: "Put each action in a separate instruction so it reads well in cooking mode. Add equipment such as a saucepan, then tags that describe the dish. Review the order before publishing.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/mobile-edit.webp"),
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
        intro: "Follow a cheesecake from crust to filling, including how to split the sugar between steps.",
        icon: PageIconKind::HowTo,
        tasks: &[
            Task {
                id: "link-inputs",
                title: "Link ingredients to a step",
                body: "An input is an ingredient or the result of an earlier step. Under Method, choose + Add input below step 1, select cracker crumbs, butter and sugar, then choose Done. For step 2, select cream cheese and the same sugar. These links are optional. Noms uses them to draw the diagram automatically.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-ingredients.webp"),
                        size: (1402, 318),
                        caption: "Step 2 uses cream cheese and sugar to make the filling.",
                    },
                ],
            },
            Task {
                id: "divided-ingredients",
                title: "Divide one ingredient between steps",
                body: "Divided ingredients need a positive number or fraction for the total. Enter sugar once under Ingredients with 200 as the amount and g as the unit. With sugar linked to both steps, choose + Add input under step 1, search for sugar and select Split evenly across 2 steps. Each step starts with 100 g.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-divide.webp"),
                        size: (1402, 676),
                        caption: "The step 1 input picker filtered to Sugar shows Split evenly across 2 steps. Screen readers announce that button as “Divide Sugar”. If you see “+ Divide amount”, link sugar to the second step first.",
                    },
                ],
            },
            Task {
                id: "adjust-portion",
                title: "Set a smaller portion for the crust",
                body: "Change the amount for step 1 from 100 to 40. Enter a number or fraction in the ingredient’s unit. Step 2 still has 100 g, so the bar shows 60 g left. Choose Done. You can leave some unused or give the rest to the filling.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-portion.webp"),
                        size: (1402, 870),
                        caption: "The crust uses 40 g and the filling has 100 g so far. Together they account for 140 of the 200 g.",
                    },
                ],
            },
            Task {
                id: "edit-split",
                title: "Use the remaining sugar in the filling",
                body: "Under Ingredients, choose Edit split for sugar. Select Use remaining for step 2, then Done. The filling gets 160 g and adjusts automatically if you change the total or the crust portion. Only one step can use the remainder. If you’re over the total, reduce a portion before publishing.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-breakdown.webp"),
                        size: (1402, 994),
                        caption: "Fully allocated means the 40 g for the crust and 160 g for the filling add up to 200 g. Remove split keeps the links and clears the portions.",
                    },
                ],
            },
            Task {
                id: "link-earlier-steps",
                title: "Use the result of an earlier step",
                body: "For step 3, choose + Add input and select Step 2 to use the mixture you just made. Search for “cream” and select sour cream. Clear the search, add vanilla and choose Done. Select × to remove a link. For step 5, link both step 1 (crust) and step 4 (filling).",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-picker.webp"),
                        size: (1402, 876),
                        caption: "Step 3 uses the mixture from step 2, sour cream and vanilla. The cream cheese is already in the mixture.",
                    },
                ],
            },
            Task {
                id: "read-flow",
                title: "Read the flow diagram",
                body: "In the recipe preview or on the published recipe, open Visual flow under Method. Read from left to right, scrolling sideways if needed. Select a step to highlight its inputs and see the full instruction below. For cooking times, follow the written instructions.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-diagram.webp"),
                        size: (1398, 1562),
                        caption: "Selecting step 5 highlights the crust from step 1 and the filling from step 4.",
                    },
                ],
            },
            Task {
                id: "scaled-portions",
                title: "Check scaled portions in cooking mode",
                body: "On your phone, change the servings from 8 to 9 and tap Start cooking. Step 1 now uses 45 g of sugar. Tap Next step to see 180 g for the filling. Open Ingredients to see how much sugar to measure for the whole recipe.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-scaled-sugar.webp"),
                        size: (780, 1688),
                        caption: "Step 2 calls for 180 g of sugar. The checklist includes the crust’s 45 g too, for a total of 225 g.",
                    },
                ],
            },
            Task {
                id: "cook-with-inputs",
                title: "Follow the mixture into the next step",
                body: "Close the Ingredients checklist and tap Next step to reach step 3. Look under Inputs for the mixture from step 2 and the updated quantities of sour cream and vanilla.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/flow-cooking.webp"),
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
        intro: "Use a finished-dish photo for the recipe and close-ups for tricky steps.",
        icon: PageIconKind::Editor,
        tasks: &[
            Task {
                id: "recipe-photo",
                title: "Add recipe photos",
                body: "In the editor’s photo area, choose or drop an image. Review its preview before saving. Use the recipe photo area for the finished dish.",
                shots: &[],
            },
            Task {
                id: "step-photo",
                title: "Attach a photo to a step",
                body: "Find the instruction you want to illustrate and use its photo control. For brown butter, attach a photo of the golden milk solids directly to the browning step.",
                shots: &[],
            },
            Task {
                id: "adjust-photo",
                title: "Crop, rotate, and adjust",
                body: "Open the image editor from the photo preview. Set the crop, correct the rotation, and adjust the image. Apply the edits and check the preview.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/image-editor.webp"),
                        size: (1084, 752),
                        caption: "Crop, rotate, and adjust a photo in the image editor.",
                    },
                ],
            },
            Task {
                id: "recover-photo",
                title: "Replace a photo or recover a failed upload",
                body: "Remove the unwanted image and select its replacement. Wait for processing. If an upload fails, retry or remove that photo before publishing.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "visibility",
        group: "Create and develop",
        title: "Publish and share a recipe",
        intro: "Choose exactly who can open the recipe.",
        icon: PageIconKind::Explore,
        tasks: &[
            Task {
                id: "publish",
                title: "Review and publish a draft",
                body: "Check the title, ingredient amounts, and step order. Choose the audience and select Publish Recipe. On mobile, review the summary before confirming.",
                shots: &[],
            },
            Task {
                id: "audience",
                title: "Choose Private, Unlisted, or Public",
                body: "Private is for you alone. Unlisted lets anyone with the link read the recipe. Public also makes it discoverable in places such as Explore and your profile.",
                shots: &[],
            },
            Task {
                id: "share-link",
                title: "Share a recipe link",
                body: "Publish as Unlisted or Public, then copy the recipe page address. Open that link in a signed-out window to see the reader’s view.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cook-profile.webp"),
                        size: (445, 545),
                        caption: "A visitor can find the public cookie recipe on Penguini’s profile.",
                    },
                ],
            },
            Task {
                id: "change-audience",
                title: "Change visibility after publication",
                body: "Open the recipe as its owner. Choose the new audience under Recipe visibility and select Save visibility. Changing to Private prevents other cooks from opening an old shared link.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/visibility.webp"),
                        size: (720, 116),
                        caption: "The owner’s audience selector and Save visibility action.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "versions",
        group: "Create and develop",
        title: "Revise and compare versions",
        intro: "Keep a record of what changed from one batch to the next.",
        icon: PageIconKind::History,
        tasks: &[
            Task {
                id: "edit",
                title: "Edit a published recipe",
                body: "Open a recipe you own and choose Edit. Your edits autosave to a private working draft. Use Publish Changes to update the recipe readers see, or Discard Draft to keep the published version.",
                shots: &[],
            },
            Task {
                id: "history-snapshot",
                title: "Read an earlier version",
                body: "Find Version history on your recipe. Open a numbered entry to read its ingredients, method, and notes as published at that point.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/history.webp"),
                        size: (1704, 999),
                        caption: "Two published batches in the cookie recipe’s version history.",
                    },
                ],
            },
            Task {
                id: "compare",
                title: "Compare two versions",
                body: "Open a saved version and look at the comparison with the current or original recipe. Use Compare any two versions to pick the pair you want to study.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/compare.webp"),
                        size: (1548, 339),
                        caption: "Inspect differences between published versions of a cookie recipe.",
                    },
                ],
            },
            Task {
                id: "restore",
                title: "Restore an earlier recipe",
                body: "Find the version that worked and use its restore action. Check Version history afterward. The restored recipe becomes a new current version, and the intervening entries remain available.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/restore.webp"),
                        size: (1608, 317),
                        caption: "The earlier snapshot and its Restore action.",
                    },
                    Shot {
                        image: asset!("/assets/how-to/restored.webp"),
                        size: (1704, 1344),
                        caption: "Restoring the first bake adds a third entry and preserves both earlier versions.",
                    },
                ],
            },
            Task {
                id: "merge-draft",
                title: "Resolve edits from two tabs or devices",
                body: "If Noms opens a merge review, read both values for each conflicting field. Choose what to keep in each one, then select Save merged draft and review the result.",
                shots: &[],
            },
            Task {
                id: "delete-recipe",
                title: "Delete a recipe",
                body: "Check the title on the recipe you own, use its delete action, and review the confirmation. Export a copy first if you want to keep the recipe.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "fork",
        group: "Create and develop",
        title: "Make your own variation",
        intro: "Give your experiment its own draft while keeping a link to its source.",
        icon: PageIconKind::History,
        tasks: &[
            Task {
                id: "fork-draft",
                title: "Fork a recipe",
                body: "Open the starting recipe and select Fork. Sign in if prompted. Noms opens a private draft where you can change the ingredients and method.",
                shots: &[],
            },
            Task {
                id: "publish-fork",
                title: "Publish your variation",
                body: "Give the fork a distinct name, describe what you changed, choose its visibility, and publish. Your edits belong to the new recipe.",
                shots: &[],
            },
            Task {
                id: "lineage",
                title: "Trace a recipe’s origins",
                body: "Look for the original cook and recipe in the fork attribution. Open Fork lineage or the version graph to follow ancestors, descendants, and their published versions.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/lineage.webp"),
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
        intro: "Move from the ingredient list to one instruction at a time.",
        icon: PageIconKind::Kitchen,
        tasks: &[
            Task {
                id: "read-recipe",
                title: "Get ready to cook",
                body: "Open a recipe and read its yield, ingredients, equipment, and method before starting. Check the serving count before measuring.",
                shots: &[],
            },
            Task {
                id: "checklist",
                title: "Check ingredients as you prep",
                body: "On the mobile recipe view, tap an ingredient’s checklist control once you have measured it. Tap again to clear it.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/ingredient-checklist.webp"),
                        size: (440, 732),
                        caption: "Checked ingredients mark what is ready to cook.",
                    },
                ],
            },
            Task {
                id: "cooking-mode",
                title: "Follow one step at a time",
                body: "Open cooking mode on your phone. Read the current instruction and its photo when available, then advance. Go back a step whenever you need to check a detail.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/cook-1.webp"),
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
        intro: "Try making Penguini’s cookies with the butter you have.",
        icon: PageIconKind::Kitchen,
        tasks: &[
            Task {
                id: "multiply",
                title: "Double or halve a batch",
                body: "Open Scale Recipe. Choose a preset, or enter a Multiplier and select Apply. Use 2 for a double batch and 0.5 for a half batch.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cookie-ingredients.webp"),
                        size: (597, 450),
                        caption: "The original batch calls for 200 g butter and 300 g flour.",
                    },
                ],
            },
            Task {
                id: "servings",
                title: "Scale to a serving count",
                body: "On a phone, use the serving controls to change the yield. To use a multiplier, divide the servings you want by the original serving count. For 9 cookies from a batch of 12, enter 0.75.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/servings.webp"),
                        size: (440, 572),
                        caption: "The calculator scales noodles from two servings to four.",
                    },
                ],
            },
            Task {
                id: "butter-target",
                title: "Scale to the amount of butter you have",
                body: "Open Scale Recipe and choose butter under Or scale by target ingredient. Enter 150 for a recipe that calls for 200 g, then select Apply beside the amount. Use the same unit as the original ingredient.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cookie-target.webp"),
                        size: (597, 506),
                        caption: "Butter is selected and the desired amount is 150 g.",
                    },
                ],
            },
            Task {
                id: "scaled-results",
                title: "Read the results and reset",
                body: "Look under Scaled Ingredients. In the cookie example, 300 g flour becomes 225 g. Review the recalculated servings and any displayed times. Select Reset to original to return to the published quantities.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/cookie-scaled.webp"),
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
        intro: "Keep recipes together by occasion, season, or project.",
        icon: PageIconKind::Collections,
        tasks: &[
            Task {
                id: "new-collection",
                title: "Create a collection and choose a cover",
                body: "Open Collections and select New Collection. Give it a distinct name, choose visibility, and optionally add a description and cover image.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/collections.webp"),
                        size: (1108, 716),
                        caption: "Separate albums for weeknight dinners, baking, and cooking for friends.",
                    },
                ],
            },
            Task {
                id: "add-collection",
                title: "File a recipe in one or more collections",
                body: "On the recipe, choose Add to Collection. Select the destinations you want. Open a destination to check the recipe appears there.",
                shots: &[],
            },
            Task {
                id: "nest",
                title: "Build and rearrange subcollections",
                body: "Open the parent collection and create a subcollection inside it. Use the collection’s move and reorder controls to change its place or the order of its contents.",
                shots: &[],
            },
            Task {
                id: "remove-membership",
                title: "Remove or reorder a recipe",
                body: "Open the collection and use its recipe controls to reorder recipes or remove a recipe from this collection. Removing it from a collection leaves the recipe intact.",
                shots: &[],
            },
            Task {
                id: "share-collection",
                title: "Share a collection",
                body: "Set an audience on the collection and share its address. Check each recipe’s visibility too. A public collection cannot grant a visitor access to a private recipe.",
                shots: &[],
            },
            Task {
                id: "delete-collection",
                title: "Delete a collection",
                body: "Read the confirmation carefully. Deleting a parent removes its nested collections and memberships. The recipes themselves remain.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "pantry",
        group: "Cook and organize",
        title: "Manage your pantry",
        intro: "See what you have before deciding what to cook.",
        icon: PageIconKind::Kitchen,
        tasks: &[
            Task {
                id: "new-pantry",
                title: "Create and switch pantries",
                body: "Open Kitchen, select Pantry, and create a named pantry. Keep separate pantries for different kitchens and switch to the one you want before updating stock.",
                shots: &[],
            },
            Task {
                id: "stock",
                title: "Add, update, or remove ingredients",
                body: "Open the pantry and enter an ingredient, quantity, and unit. Use the matching suggestion when available. Edit the row as quantities change or remove an item you no longer have.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/pantry.webp"),
                        size: (955, 600),
                        caption: "Pantry entries with their quantities and units.",
                    },
                ],
            },
            Task {
                id: "pantry-check",
                title: "Check what a recipe needs",
                body: "Open a recipe while signed in and run its pantry check against the intended pantry. Read the matched and missing ingredients before starting a shopping list.",
                shots: &[],
            },
            Task {
                id: "cookable",
                title: "Find recipes you can make",
                body: "Open a pantry’s recipe matches. Distinguish recipes with every ingredient present from those missing only optional extras. Check amounts in your kitchen before cooking.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "groceries",
        group: "Cook and organize",
        title: "Build and use grocery lists",
        intro: "Take the missing ingredients from the kitchen to the store.",
        icon: PageIconKind::Kitchen,
        tasks: &[
            Task {
                id: "new-list",
                title: "Start a grocery list",
                body: "Open Kitchen, choose Grocery lists, and create a named list. Add ingredients, units, and quantities. Select the correct list before adding more items.",
                shots: &[],
            },
            Task {
                id: "missing-list",
                title: "Shop for missing ingredients",
                body: "Check a recipe against a pantry and create a grocery list from the missing items. Review the proposed quantities and whether to include optional ingredients.",
                shots: &[],
            },
            Task {
                id: "shop",
                title: "Edit and check off purchases",
                body: "Open the list at the store. Adjust an item’s amount if your plans change and check off each purchase as it goes into your basket.",
                shots: &[],
            },
            Task {
                id: "put-away",
                title: "Move purchases to a pantry",
                body: "Select Add purchased to pantry on your grocery list. Choose the pantry, review the checked groceries, and choose whether to keep them on the list. Confirm and check the pantry.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/grocery-list.webp"),
                        size: (944, 590),
                        caption: "The grocery checklist includes an action for putting purchases away.",
                    },
                ],
            },
        ],
    },
    Chapter {
        id: "discussion",
        group: "Share and manage",
        title: "Join a recipe discussion",
        intro: "Ask a question where the cook and other readers can answer.",
        icon: PageIconKind::Home,
        tasks: &[
            Task {
                id: "like",
                title: "Like a recipe or comment",
                body: "Sign in and open a public recipe. Use the like control on the recipe or on a particular comment. Select it again to remove your like.",
                shots: &[],
            },
            Task {
                id: "comment",
                title: "Ask a question or leave a note",
                body: "Find Discussion on the recipe, enter your question or cooking note, then select Publish. Mention the ingredient or step you tried so other cooks have context.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/discussions-mobile.webp"),
                        size: (740, 3094),
                        caption: "The same discussion on a phone.",
                    },
                ],
            },
            Task {
                id: "reply",
                title: "Reply and follow a nested thread",
                body: "Choose Reply on the specific comment you’re answering. Use Show replies to unfold each level and follow the conversation in context.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/discussions.webp"),
                        size: (1960, 1766),
                        caption: "Replies nest beneath the comment they answer.",
                    },
                ],
            },
            Task {
                id: "edit-comment",
                title: "Edit, delete, or report a comment",
                body: "Use Edit on your own comment and choose Save changes, or use its Delete action. To report someone else’s comment, choose Report, enter the reason, and submit it.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "portability",
        group: "Share and manage",
        title: "Import and export",
        intro: "Bring recipes into Noms or take a readable copy into the kitchen.",
        icon: PageIconKind::Import,
        tasks: &[
            Task {
                id: "paste-recipe",
                title: "Import a copied recipe",
                body: "Open Import recipe and choose the source under Recipe website. Copy the recipe from the source page and paste it into the form. Select Import recipe to create a private draft and open it in the editor. If the ingredients are unclear, try importing from the site’s print view.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/import.webp"),
                        size: (1035, 1548),
                        caption: "Paste the copied recipe into the import form.",
                    },
                ],
            },
            Task {
                id: "review-import",
                title: "Review an imported draft",
                body: "Check the imported quantities, units, ingredients, and instructions against the original. Review any notes from the import, correct the draft, and choose an audience before publishing.",
                shots: &[],
            },
            Task {
                id: "json-recipe",
                title: "Transfer a Noms recipe with JSON",
                body: "In Export recipe, choose JSON for a structured copy. Import that file back into Noms and review the draft. Choose Download saved images too for a ZIP containing JSON and saved image files.",
                shots: &[],
            },
            Task {
                id: "missing-images",
                title: "Recover missing imported images",
                body: "Noms checks saved image references during import. Reuse available images. If a link is unavailable, leave the photo out or attach the saved image manually from your backup.",
                shots: &[],
            },
            Task {
                id: "json-collection",
                title: "Transfer a collection and handle name conflicts",
                body: "Export the collection as JSON and open the collection import preview. Review the nested collections and recipes. Rename conflicting entries in the preview and retry with the same file.",
                shots: &[],
            },
            Task {
                id: "offline",
                title: "Read or share an offline recipe",
                body: "Choose HTML in Export recipe. Include saved images for an illustrated copy or leave them out for a smaller file. Review any image omissions and open the download in a browser.",
                shots: &[
                    Shot {
                        image: asset!("/assets/landing/features/recipe-export.webp"),
                        size: (640, 546),
                        caption: "Choose a file format and whether to include saved images.",
                    },
                ],
            },
            Task {
                id: "cookbook",
                title: "Export a whole cookbook or individual pages",
                body: "In the collection’s HTML export, choose a unified document to read everything in one file. Choose Individual documents for a ZIP with an index and a separate HTML page for each recipe.",
                shots: &[],
            },
        ],
    },
    Chapter {
        id: "account",
        group: "Share and manage",
        title: "Manage your account",
        intro: "Choose how you appear to other cooks and how you sign in.",
        icon: PageIconKind::Profile,
        tasks: &[
            Task {
                id: "profile-settings",
                title: "Change your name, handle, bio, or avatar",
                body: "Open Profile settings. Edit your public details, choose a photo, and save. If a name is taken, choose a distinct one and retry.",
                shots: &[
                    Shot {
                        image: asset!("/assets/how-to/settings.webp"),
                        size: (1704, 969),
                        caption: "Penguini’s editable public profile details.",
                    },
                ],
            },
            Task {
                id: "public-profile",
                title: "Check what other cooks see",
                body: "Choose View public profile from settings. Check your displayed name, bio, recipes, and collections. You can also open the profile address while signed out.",
                shots: &[],
            },
            Task {
                id: "providers",
                title: "Link or unlink a sign-in provider",
                body: "In settings, open Manage accounts. Connect another supported provider and complete its sign-in flow. Keep at least one linked account so you can get back in.",
                shots: &[],
            },
            Task {
                id: "theme",
                title: "Switch light or dark mode",
                body: "Open the navigation menu and choose the theme control. The guide and the rest of Noms follow your chosen appearance.",
                shots: &[],
            },
            Task {
                id: "sign-out",
                title: "End your session",
                body: "Use Sign Out in the account or navigation menu when you finish on a shared device. Sign back in with a linked provider to reach your drafts again.",
                shots: &[],
            },
            Task {
                id: "delete-account",
                title: "Delete your account",
                body: "In Profile settings, expand the account deletion controls and read what will be removed. Export what you want to keep before completing the confirmations.",
                shots: &[],
            },
        ],
    },
];
