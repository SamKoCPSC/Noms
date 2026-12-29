use crate::components::base::{PageIcon, PageIconKind};
use crate::components::informational::PageMeta;
use dioxus::prelude::*;
const TOUR_CSS: Asset = asset!(
    "/assets/about-tour.css",
    CssAssetOptions::new().with_minify(false)
);
const PENGUINI_RIG: Asset = asset!("/assets/brand/penguini/still.svg");
const PENGUINI_LOADER: Asset = asset!(
    "/assets/about-penguini.js",
    JsAssetOptions::new().with_minify(false)
);
const PENGUINI_CLIPS: Asset = asset!(
    "/assets/brand/penguini/clips.js",
    JsAssetOptions::new().with_minify(false)
);
const PENGUINI_PLAYER: Asset = asset!(
    "/assets/brand/penguini/player.js",
    JsAssetOptions::new().with_minify(false)
);
const PENGUINI_THINKING: Asset = asset!(
    "/assets/brand/penguini/thinking-rig.js",
    JsAssetOptions::new().with_minify(false)
);
const PENGUINI_DANCE: Asset = asset!(
    "/assets/brand/penguini/dance-rig.js",
    JsAssetOptions::new().with_minify(false)
);
// Recompute asset fingerprints when only the animation scripts change.
const _: &[u8] = include_bytes!("../../assets/about-penguini.js");
const _: &[u8] = include_bytes!("../../assets/brand/penguini/clips.js");
const _: &[u8] = include_bytes!("../../assets/brand/penguini/player.js");
const _: &[u8] = include_bytes!("../../assets/brand/penguini/thinking-rig.js");
const _: &[u8] = include_bytes!("../../assets/brand/penguini/dance-rig.js");
const KITCHEN_MODEL: Asset = asset!("/assets/about/sams-kitchen-detailed.glb");
const THREE_BRIDGE: Asset = asset!(
    "/assets/about-three-tour.js",
    JsAssetOptions::new().with_minify(false)
);
const _: &[u8] = include_bytes!("../../assets/about-three-tour.js");
#[cfg(target_arch = "wasm32")]
pub(super) const BAKED_MODEL_NAMES: [&str; 12] = [
    "kitchen",
    "office",
    "bedroom",
    "social-kitchen",
    "garden",
    "corporate-office",
    "library",
    "supermarket",
    "brick-kitchen",
    "bakery",
    "farmers-market",
    "riverside-campsite",
];
const BAKED_KITCHEN: Asset = asset!("/assets/about/kitchen-baked.glb");
const LIGHTING_KITCHEN: Asset = asset!("/assets/about/kitchen-lighting.json");
const BAKED_OFFICE: Asset = asset!("/assets/about/office-baked.glb");
const LIGHTING_OFFICE: Asset = asset!("/assets/about/office-lighting.json");
const BAKED_BEDROOM: Asset = asset!("/assets/about/bedroom-baked.glb");
const LIGHTING_BEDROOM: Asset = asset!("/assets/about/bedroom-lighting.json");
const BAKED_SOCIAL_KITCHEN: Asset = asset!("/assets/about/social-kitchen-baked.glb");
const LIGHTING_SOCIAL_KITCHEN: Asset = asset!("/assets/about/social-kitchen-lighting.json");
const BAKED_GARDEN: Asset = asset!("/assets/about/garden-baked.glb");
const LIGHTING_GARDEN: Asset = asset!("/assets/about/garden-lighting.json");
const BAKED_CORPORATE_OFFICE: Asset = asset!("/assets/about/corporate-office-baked.glb");
const LIGHTING_CORPORATE_OFFICE: Asset = asset!("/assets/about/corporate-office-lighting.json");
const BAKED_LIBRARY: Asset = asset!("/assets/about/library-baked.glb");
const LIGHTING_LIBRARY: Asset = asset!("/assets/about/library-lighting.json");
const BAKED_SUPERMARKET: Asset = asset!("/assets/about/supermarket-baked.glb");
const LIGHTING_SUPERMARKET: Asset = asset!("/assets/about/supermarket-lighting.json");
const BAKED_BRICK_KITCHEN: Asset = asset!("/assets/about/brick-kitchen-baked.glb");
const LIGHTING_BRICK_KITCHEN: Asset = asset!("/assets/about/brick-kitchen-lighting.json");
const BAKED_BAKERY: Asset = asset!("/assets/about/bakery-baked.glb");
const LIGHTING_BAKERY: Asset = asset!("/assets/about/bakery-lighting.json");
const BAKED_FARMERS_MARKET: Asset = asset!("/assets/about/farmers-market-baked.glb");
const LIGHTING_FARMERS_MARKET: Asset = asset!("/assets/about/farmers-market-lighting.json");
const BAKED_RIVERSIDE_CAMPSITE: Asset = asset!("/assets/about/riverside-campsite-baked.glb");
const LIGHTING_RIVERSIDE_CAMPSITE: Asset = asset!("/assets/about/riverside-campsite-lighting.json");

// Track regenerated derivatives even when only model assets change.
const _: &[u8] = include_bytes!("../../assets/about/kitchen-baked.glb");
const _: &str = include_str!("../../assets/about/kitchen-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/office-baked.glb");
const _: &str = include_str!("../../assets/about/office-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/bedroom-baked.glb");
const _: &str = include_str!("../../assets/about/bedroom-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/social-kitchen-baked.glb");
const _: &str = include_str!("../../assets/about/social-kitchen-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/garden-baked.glb");
const _: &str = include_str!("../../assets/about/garden-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/corporate-office-baked.glb");
const _: &str = include_str!("../../assets/about/corporate-office-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/library-baked.glb");
const _: &str = include_str!("../../assets/about/library-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/supermarket-baked.glb");
const _: &str = include_str!("../../assets/about/supermarket-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/brick-kitchen-baked.glb");
const _: &str = include_str!("../../assets/about/brick-kitchen-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/bakery-baked.glb");
const _: &str = include_str!("../../assets/about/bakery-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/farmers-market-baked.glb");
const _: &str = include_str!("../../assets/about/farmers-market-lighting.json");
const _: &[u8] = include_bytes!("../../assets/about/riverside-campsite-baked.glb");
const _: &str = include_str!("../../assets/about/riverside-campsite-lighting.json");

const KITCHEN_LAPTOP: Asset = asset!(
    "/assets/about/kitchen-laptop.webp",
    manganis::AssetOptions::builder()
);
const KITCHEN_COOKBOOK: Asset = asset!(
    "/assets/about/kitchen-cookbook.webp",
    manganis::AssetOptions::builder()
);
const KITCHEN_SURFACE_COLOR: Asset = asset!(
    "/assets/about/kitchen-surface-color.webp",
    manganis::AssetOptions::builder()
);
const KITCHEN_SURFACE_NORMAL: Asset = asset!(
    "/assets/about/kitchen-surface-normal.webp",
    manganis::AssetOptions::builder()
);
const KITCHEN_POSTER: Asset = asset!(
    "/assets/about/sams-kitchen.webp",
    manganis::AssetOptions::builder()
);
const LIBRARY_MODEL: Asset = asset!("/assets/about/sams-library.glb");
const LIBRARY_POSTER: Asset = asset!("/assets/about/sams-library.webp");
const FARMERS_MARKET_MODEL: Asset = asset!("/assets/about/sams-farmers-market.glb");
const FARMERS_MARKET_POSTER: Asset = asset!("/assets/about/sams-farmers-market.webp");
const BAKERY_MODEL: Asset = asset!("/assets/about/sams-bakery.glb");
const BAKERY_POSTER: Asset = asset!("/assets/about/sams-bakery.webp");
const BRICK_KITCHEN_MODEL: Asset = asset!("/assets/about/sams-brick-kitchen.glb");
const BRICK_KITCHEN_POSTER: Asset = asset!("/assets/about/sams-brick-kitchen.webp");
const SUPERMARKET_MODEL: Asset = asset!("/assets/about/sams-supermarket.glb");
const SUPERMARKET_POSTER: Asset = asset!("/assets/about/sams-supermarket.webp");
const CORPORATE_OFFICE_MODEL: Asset = asset!("/assets/about/sams-corporate-office.glb");
const CORPORATE_OFFICE_POSTER: Asset = asset!("/assets/about/sams-corporate-office.webp");
const OFFICE_MODEL: Asset = asset!("/assets/about/sams-office.glb");
const OFFICE_LEFT: Asset = asset!(
    "/assets/about/office-editor-left.webp",
    manganis::AssetOptions::builder()
);
const OFFICE_RIGHT: Asset = asset!(
    "/assets/about/office-editor-right.webp",
    manganis::AssetOptions::builder()
);
const OFFICE_GPU: Asset = asset!(
    "/assets/about/office-rtx4090.webp",
    manganis::AssetOptions::builder()
);
const OFFICE_CPU: Asset = asset!(
    "/assets/about/office-intel-core.webp",
    manganis::AssetOptions::builder()
);
const OFFICE_POSTER: Asset = asset!(
    "/assets/about/sams-office.webp",
    manganis::AssetOptions::builder()
);
const BEDROOM_MODEL: Asset = asset!("/assets/about/sams-bedroom.glb");
const BEDROOM_PRINTS: Asset = asset!("/assets/about/bedroom-posters.webp");
const BEDROOM_POSTER: Asset = asset!("/assets/about/sams-bedroom.webp");
const SOCIAL_KITCHEN_MODEL: Asset = asset!("/assets/about/sams-social-kitchen.glb");
const SOCIAL_KITCHEN_POSTER: Asset = asset!("/assets/about/sams-social-kitchen.webp");
const RIVERSIDE_CAMPSITE_MODEL: Asset = asset!("/assets/about/sams-riverside-campsite.glb");
const RIVERSIDE_CAMPSITE_POSTER: Asset = asset!("/assets/about/sams-riverside-campsite.webp");
const GARDEN_MODEL: Asset = asset!("/assets/about/sams-garden.glb");
const GARDEN_PASTRY: Asset = asset!(
    "/assets/about/garden-pastry.webp",
    manganis::AssetOptions::builder()
);
const GARDEN_POSTER: Asset = asset!(
    "/assets/about/sams-garden.webp",
    manganis::AssetOptions::builder()
);
pub(super) const LOADING_PHRASES: [&str; 100] = [
    "The cookies are baking…",
    "The steak is defrosting…",
    "The oven is preheating…",
    "Counting the chocolate chips…",
    "Giving the croissants a pep talk…",
    "Negotiating with the sourdough starter…",
    "Asking the coffee to wake up…",
    "Flipping an imaginary pancake…",
    "Teaching the noodles to untangle…",
    "Looking for the other oven mitt…",
    "Telling the onions it's okay to cry…",
    "Checking the fridge for plot twists…",
    "Convincing the butter to soften…",
    "Making room for one more cookie…",
    "Giving the whisk a spin class…",
    "Politely interrogating the garlic…",
    "Waiting for the kettle's solo…",
    "Finding the thyme to relax…",
    "Untangling the spaghetti situation…",
    "Asking the dough to rise and shine…",
    "Arranging a meeting with the meatballs…",
    "Helping the soup find its spoon…",
    "Putting tiny pajamas on the potatoes…",
    "Giving the toast a standing ovation…",
    "Checking the eggs for stage fright…",
    "Counting sheep made of marshmallows…",
    "Assembling the emergency snack kit…",
    "Dusting the flour off the flour…",
    "Asking the blender to use its inside voice…",
    "Teaching the mushrooms to share a room…",
    "Applying sunscreen to the tomatoes…",
    "Booking a spa day for the dumplings…",
    "Rehearsing the pancake flip…",
    "Finding the avocado's perfect moment…",
    "Explaining personal space to the fries…",
    "Interviewing a suspicious zucchini…",
    "Making sure the cheese feels grate…",
    "Waiting for the rice to stop gossiping…",
    "Tucking the lasagna into its layers…",
    "Giving the broccoli a new haircut…",
    "Trying to reason with a hot pepper…",
    "Checking the croissants' moon phases…",
    "Helping the gravy find its flow…",
    "Warming up the backup waffle…",
    "Asking the carrots to keep their crunch…",
    "Taking attendance in the spice drawer…",
    "Putting the peas in alphabetical order…",
    "Finding a lid for this particular chaos…",
    "Making a tiny hammock for the banana…",
    "Preparing the ceremonial first bite…",
    "Training the tongs to click twice…",
    "Sending the biscuits a warm invitation…",
    "Bringing the jam to band practice…",
    "Making sure the pasta has a bow tie…",
    "Reading the muffin's autobiography…",
    "Helping the cinnamon rolls unwind…",
    "Casting extras for the fruit salad…",
    "Checking the pizza's crust credentials…",
    "Finding the cookie that rolled away…",
    "Giving the lemon a motivational squeeze…",
    "Consulting the council of spatulas…",
    "Asking the burger to hold it together…",
    "Polishing the imaginary silverware…",
    "Giving the baguette a boarding pass…",
    "Explaining gravity to the soufflé…",
    "Checking the wok's dance schedule…",
    "Asking the sushi to roll with it…",
    "Keeping an eye on the sneaky croutons…",
    "Helping the cake find its good side…",
    "Rounding up the runaway sesame seeds…",
    "Giving the ravioli tiny name tags…",
    "Waiting for the pickles to finish arguing…",
    "Asking the custard to stay composed…",
    "Adding a pinch of unnecessary drama…",
    "Teaching the lettuce to romaine calm…",
    "Finding the lost shaker of paprika…",
    "Putting the kettle on hold…",
    "Checking the sourdough's mood ring…",
    "Untying the pretzels' shoelaces…",
    "Organizing a support group for leftovers…",
    "Asking the caramel to stop being clingy…",
    "Turning the mushrooms into fun guys…",
    "Giving the tacos a safety briefing…",
    "Checking the noodles for loose ends…",
    "Convincing the ice cream to play it cool…",
    "Making tiny snow angels in the flour…",
    "Helping the bread get its beauty rest…",
    "Recharging the electric jellybean…",
    "Inviting the lentils to a potluck…",
    "Teaching the ramen proper bowl manners…",
    "Making the marshmallows sign a toast…",
    "Asking the coffee beans to spill the tea…",
    "Building a fort out of breadsticks…",
    "Checking the pancakes for flat jokes…",
    "Giving the onion rings a wedding rehearsal…",
    "Negotiating visiting hours with the fridge…",
    "Asking the gnocchi to knock first…",
    "Helping the pudding find its wobble…",
    "Counting the holes in the Swiss cheese…",
    "Saving the last imaginary cookie…",
];
pub(super) const IDS: [&str; 12] = [
    "idea",
    "why",
    "creator",
    "cooking-frustrations",
    "my-own-solution",
    "job-search",
    "same-idea",
    "community",
    "accessible",
    "no-disruptions",
    "your-privacy",
    "gather",
];
pub(super) const MODEL_FOR_STOP: [usize; 12] = [0, 6, 2, 7, 1, 5, 8, 9, 10, 3, 11, 4];
pub(super) const NAMES: [&str; 12] = [
    "The idea",
    "The reason",
    "The creator",
    "Cooking frustrations",
    "My own solution",
    "The job search",
    "The same idea",
    "The philosophy",
    "Free and accessible",
    "No disruptions",
    "Your privacy",
    "Building a community",
];
const EYEBROWS: [&str; 12] = [
    "About Noms",
    "Why was Noms created?",
    "About the creator",
    "About the creator",
    "About the creator",
    "About the creator",
    "About the creator",
    "The Noms Philosophy",
    "The Noms Philosophy",
    "The Noms Philosophy",
    "The Noms Philosophy",
    "The Noms Philosophy",
];
const TITLES: [&str; 12] = [
    "The Ultimate Recipe Manager",
    "A side project that grew in to something larger.",
    "Hi, I'm Sam!",
    "The inconveniences of a cooking hobby.",
    "Building my own solution.",
    "A project to support my job search.",
    "The same fundamental idea.",
    "Just a simple and easy-to-use app.",
    "Free and accessible.",
    "Without the disruptions.",
    "Respecting your privacy.",
    "Building a community.",
];
const PARTS: [&str; 12] = [
    "01", "02", "1 of 5", "2 of 5", "3 of 5", "4 of 5", "5 of 5", "1 of 5", "2 of 5", "3 of 5",
    "4 of 5", "5 of 5",
];
const ORIGINAL_CONTENT: [&[&str];5] = [
&["Noms is designed to be the ultimate unified solution for managing all your recipes.", "With tools that help cooks save and share their signature recipes, iterate and develop new recipes, and organize and plan meals.", "Featuring an optimized search engine, recipe editor, ingredient-scaling calculator, cooking mode, a grocery organizer, and more."],
&["Noms started a simple side project made to be presented on a resume.", "Motivated by the desire to solve the ongoing issue of needing to constantly write and rewrite disorganized recipes on Google Docs.", "What started as a side project idea later became an actual solution to a real problem, and has since grown in to a suite of tools for the everyday cook and the larger cooking community."],
&["I'm a professional software engineer and casual computer science enthusiast from Vancouver, Canada who happens to enjoy cooking in his spare time.", "I enjoy experimenting with food, everything from sandwiches to pastas to breads, cakes, noodles, etc. And also beverages like coffee and tea.", "As a cooking hobbyist, some of the consistent inconveniences I had was organizing recipes that changed over time, keeping track of what changes worked and didn't work, finding out what I could cook with limited ingredients, and scaling recipes when certain ingredients had awkward proportions.", "I initially wondered if there existed an app that could solve these issues, and although some attempts seem to have been made, existing solutions consistently seemed to lack the user experience that I would consider ideal. As such, I set out to build my own solution.", "To be honest, it started out as a somewhat non-serious side project that was simply meant to support my ongoing job search at that time as software engineering job recruiters typically identify passion and interest through non-academic work particularly in inexperienced candidates.", "After securing a job I took a break from working on the project for about a year, but later decided to rewrite the app properly, but with the same fundamental idea.", "Nowadays I continue to support the project as it solves a genuine problem I have, and my hope is to be able to share the app with other people in the community."],
&["Noms puts the user experience first.", "One of the fundamental problems with modern software these days seems to be the constant disruptive designs that make it difficult to simply enjoy the tool as a solution to a problem.", "Ultimately, every project does need a pathway to sustainability if it hopes to scale beyond one user, but usability should never be sacrificed for short-term profitability.", "As such, Noms aims to keep key features free and accessible without a subscription or inconvenient restrictions that you have to pay to remove.", "It aims to avoid any disruptive or instrusive advertising or sponsorships that get in the way actually using the app.", "And it commits to respecting user privacy by only collecting data that is necessary to specific features, being transparent about what data is collected, never selling or sharing the data for any reason, and not using the data to manipulate users in to making purchases.", "Noms philosophy is that its primary purpose is to be a great product that people can enjoy using."],
&["Noms is a community oriented space.", "Food and cooking is a key part of how we build relationships and connections and Noms wants to be here for that.", "Come join us at (TBD)."]
];

const CONTENT: [&[&str]; 12] = [
    ORIGINAL_CONTENT[0],
    ORIGINAL_CONTENT[1],
    &[ORIGINAL_CONTENT[2][0], ORIGINAL_CONTENT[2][1]],
    &[ORIGINAL_CONTENT[2][2]],
    &[ORIGINAL_CONTENT[2][3]],
    &[ORIGINAL_CONTENT[2][4]],
    &[ORIGINAL_CONTENT[2][5], ORIGINAL_CONTENT[2][6]],
    &[ORIGINAL_CONTENT[3][0], ORIGINAL_CONTENT[3][1]],
    &[ORIGINAL_CONTENT[3][2], ORIGINAL_CONTENT[3][3]],
    &[ORIGINAL_CONTENT[3][4]],
    &[ORIGINAL_CONTENT[3][5], ORIGINAL_CONTENT[3][6]],
    ORIGINAL_CONTENT[4],
];

#[component]
fn LoadingPenguini() -> Element {
    use_drop(|| {
        let _ = document::eval("document.getElementById('tour-loader-penguini')?.dispatchEvent(new Event('noms-penguini-dispose'));");
    });
    rsx! {
        div {
            id: "tour-loader-penguini", class: "tour-loader-mascot", aria_hidden: "true",
            onmounted: move |_| {
                spawn(async move {
                    let assets = serde_json::json!({
                        "rig": PENGUINI_RIG.to_string(), "clips": PENGUINI_CLIPS.to_string(),
                        "player": PENGUINI_PLAYER.to_string(), "thinking": PENGUINI_THINKING.to_string(),
                        "dance": PENGUINI_DANCE.to_string(),
                    });
                    let module = serde_json::to_string(&PENGUINI_LOADER.to_string()).unwrap();
                    let script = format!("const host = document.getElementById('tour-loader-penguini'); const {{mountLoadingPenguini}} = await import({module}); if (host?.isConnected) mountLoadingPenguini(host, {assets});");
                    if let Err(error) = document::eval(&script).await {
                        tracing::warn!(?error, "About loader uses Penguini's resting pose");
                    }
                });
            },
            img { src: PENGUINI_RIG, alt: "", width: 1200, height: 1390, loading: "lazy", decoding: "async" }
        }
        button {
            class: "tour-loader-mascot-toggle", r#type: "button", hidden: true,
            "data-penguini-pause": "", aria_pressed: "false", "Pause animation"
        }
    }
}

const STOCK_POT_REACTIONS: Asset = asset!("/assets/about/stock-pot", AssetOptions::folder());
const UNMELTED_REACTIONS: Asset = asset!("/assets/about/unmelted", AssetOptions::folder());
const CHILLI_JAM_REACTIONS: Asset = asset!("/assets/about/chilli-jam", AssetOptions::folder());
const LAMB_SAUCE: Asset = asset!("/assets/about/lamb-sauce.mp3");
const CAT_PET: Asset = asset!("/assets/about/oiia-pet.mp3");
const GRANDMOTHER_WHEELS: Asset = asset!("/assets/about/grandmother-wheels.mp3");
const KNITTED_SLEEVE: Asset = asset!("/assets/about/knitted-sleeve.mp3");
const SAUSAGE_IN_A_HOLE: Asset = asset!("/assets/about/sausage-in-a-hole.mp3");
const ONYO: Asset = asset!("/assets/about/onyo.mp3");
const MY_NAME_IS_NINO: Asset = asset!("/assets/about/my-name-is-nino.mp3");
const EGG_STORM: Asset = asset!("/assets/about/egg-storm.mp3");
const JUST_ONE_MORE_SLICE: Asset = asset!("/assets/about/just-one-more-slice.mp3");
const IMMEASURABLE_CHICKEN: Asset = asset!("/assets/about/immeasurable-chicken.mp3");
const FRESH_POT_COFFEE: Asset = asset!("/assets/about/fresh-pot-coffee.mp3");
const CAT_SONG: Asset = asset!("/assets/about/oiia-spinning-cat.mp3");
const VILLAGE_BRIDGE: Asset = asset!(
    "/assets/about-three-village.js",
    JsAssetOptions::new().with_minify(false)
);
const _: &[u8] = include_bytes!("../../assets/about-three-village.js");
const VILLAGE_COLLISION: Asset = asset!("/assets/about/village/collision.json");
const VILLAGE_LAYOUT: Asset = asset!("/assets/about/village/layout.json");
// Track regenerated derivatives so incremental builds refresh Manganis URLs.
const _: &str = include_str!("../../assets/about/village/layout.json");
const _: &[u8] = include_bytes!("../../assets/about/village/world.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/exteriors.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/unmelted.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/chilli-jam.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/stock-pot.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/sauce.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/ham-cheese.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/french-alliums.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/ninos.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/apricot-villa.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/just-one-more-slice.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/immeasurable-chicken.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/fresh-pot-coffee.glb");
const _: &str = include_str!("../../assets/about/village/collision.json");
const _: &[u8] = include_bytes!("../../assets/about/village/oiia-cat.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/falling-bread.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/penguini.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/waddle-on.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/cattatouille.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/pandacotta.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/terrimisu.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/owlfredo.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/kitchen.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/library.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/bedroom.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/supermarket.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/office.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/corporate-office.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/brick-kitchen.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/bakery.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/farmers-market.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/social-kitchen.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/riverside-campsite.glb");
const _: &[u8] = include_bytes!("../../assets/about/village/garden.glb");

const VILLAGE_PREVIEWS: Asset = asset!("/assets/about/village/preview", AssetOptions::folder());
const VILLAGE_PENGUINI: Asset = asset!("/assets/about/village/penguini.glb");
const VILLAGE_WADDLE_ON: Asset = asset!("/assets/about/village/waddle-on.glb");
const VILLAGE_CATTATOUILLE: Asset = asset!("/assets/about/village/cattatouille.glb");
const VILLAGE_PANDACOTTA: Asset = asset!("/assets/about/village/pandacotta.glb");
const VILLAGE_TERRIMISU: Asset = asset!("/assets/about/village/terrimisu.glb");
const VILLAGE_OWLFREDO: Asset = asset!("/assets/about/village/owlfredo.glb");
const VILLAGE_OIIA_CAT: Asset = asset!("/assets/about/village/oiia-cat.glb");
const VILLAGE_FALLING_BREAD: Asset = asset!("/assets/about/village/falling-bread.glb");
const VILLAGE_UNMELTED: Asset = asset!("/assets/about/village/unmelted.glb");
const VILLAGE_CHILLI_JAM: Asset = asset!("/assets/about/village/chilli-jam.glb");
const VILLAGE_STOCK_POT: Asset = asset!("/assets/about/village/stock-pot.glb");
const VILLAGE_SAUCE: Asset = asset!("/assets/about/village/sauce.glb");
const VILLAGE_HAM_CHEESE: Asset = asset!("/assets/about/village/ham-cheese.glb");
const VILLAGE_FRENCH_ALLIUMS: Asset = asset!("/assets/about/village/french-alliums.glb");
const VILLAGE_NINOS: Asset = asset!("/assets/about/village/ninos.glb");
const VILLAGE_APRICOT_VILLA: Asset = asset!("/assets/about/village/apricot-villa.glb");
const VILLAGE_JUST_ONE_MORE_SLICE: Asset = asset!("/assets/about/village/just-one-more-slice.glb");
const VILLAGE_IMMEASURABLE_CHICKEN: Asset =
    asset!("/assets/about/village/immeasurable-chicken.glb");
const VILLAGE_FRESH_POT_COFFEE: Asset = asset!("/assets/about/village/fresh-pot-coffee.glb");
const VILLAGE_EXTERIORS: Asset = asset!("/assets/about/village/exteriors.glb");
const VILLAGE_WORLD: Asset = asset!("/assets/about/village/world.glb");
const VILLAGE_KITCHEN: Asset = asset!("/assets/about/village/kitchen.glb");
const VILLAGE_LIBRARY: Asset = asset!("/assets/about/village/library.glb");
const VILLAGE_BEDROOM: Asset = asset!("/assets/about/village/bedroom.glb");
const VILLAGE_SUPERMARKET: Asset = asset!("/assets/about/village/supermarket.glb");
const VILLAGE_OFFICE: Asset = asset!("/assets/about/village/office.glb");
const VILLAGE_CORPORATE_OFFICE: Asset = asset!("/assets/about/village/corporate-office.glb");
const VILLAGE_BRICK_KITCHEN: Asset = asset!("/assets/about/village/brick-kitchen.glb");
const VILLAGE_BAKERY: Asset = asset!("/assets/about/village/bakery.glb");
const VILLAGE_FARMERS_MARKET: Asset = asset!("/assets/about/village/farmers-market.glb");
const VILLAGE_SOCIAL_KITCHEN: Asset = asset!("/assets/about/village/social-kitchen.glb");
const VILLAGE_RIVERSIDE_CAMPSITE: Asset = asset!("/assets/about/village/riverside-campsite.glb");
const VILLAGE_GARDEN: Asset = asset!("/assets/about/village/garden.glb");

const TOUR_MUSIC_PLAYER: Asset = asset!(
    "/assets/about-tour-music.js",
    JsAssetOptions::new().with_minify(false)
);
const MEMORIAL_MUSIC: Asset = asset!("/assets/about/music/echoes-of-home-memorial.mp3");
const TOUR_TRACKS: [(&str, &str, Asset); 3] = [
    (
        "Amberlight",
        "amberlight",
        asset!("/assets/about/music/amberlight.mp3"),
    ),
    (
        "Echoes Of Home",
        "echoes-of-home",
        asset!("/assets/about/music/echoes-of-home.mp3"),
    ),
    (
        "Ice Cream",
        "ice-cream",
        asset!("/assets/about/music/ice-cream.mp3"),
    ),
];

#[component]
fn TourMusic() -> Element {
    rsx! {
        document::Script { r#type: "module", src: TOUR_MUSIC_PLAYER }
        noms-tour-soundtrack {
            "data-memorial-music": MEMORIAL_MUSIC,
            audio { preload: "none" }
            button { class: "village-view-toggle tour-music-play", r#type: "button", "Play music" }
            button { class: "village-view-toggle tour-music-credits", r#type: "button",
                popovertarget: "tour-music-panel", aria_label: "Music credits", title: "Music credits",
                span { aria_hidden: "true", "ⓘ" }
            }
            div { id: "tour-music-panel", popover: "auto", aria_label: "Tour music", role: "group",
                p { class: "tour-music-status", role: "status" }
                p { "Music by " a { href: "https://www.scottbuckley.com.au/", target: "_blank", rel: "noopener", "Scott Buckley" } }
                ul {
                    for (title, slug, audio) in TOUR_TRACKS {
                        li { key: "{slug}", a {
                            href: "https://www.scottbuckley.com.au/library/{slug}/", target: "_blank", rel: "noopener",
                            "data-audio": audio, "{title}"
                        } }
                    }
                }
                a { href: "https://creativecommons.org/licenses/by/4.0/", target: "_blank", rel: "noopener", "CC BY 4.0" }
            }
        }
    }
}

#[component]
pub fn About() -> Element {
    #[cfg(target_arch = "wasm32")]
    use_drop(super::about_tour::stop);
    rsx! {
      PageMeta{title:"About Noms — The Ultimate Recipe Manager", description:"Meet Sam, learn why Noms was created, and explore the philosophy behind an easier way to save, develop and share recipes.",path:"/about"}
      document::Stylesheet{href:TOUR_CSS}
      div{id:"about-tour",class:"about-tour is-reader","data-kitchen-url":KITCHEN_MODEL,"data-kitchen-laptop-url":KITCHEN_LAPTOP,"data-kitchen-cookbook-url":KITCHEN_COOKBOOK,"data-kitchen-surface-color-url":KITCHEN_SURFACE_COLOR,"data-kitchen-surface-normal-url":KITCHEN_SURFACE_NORMAL,
       "data-village-previews-url":VILLAGE_PREVIEWS,
       "data-lamb-sauce-url":LAMB_SAUCE,
       "data-grandmother-wheels-url":GRANDMOTHER_WHEELS,
       "data-knitted-sleeve-url":KNITTED_SLEEVE,
       "data-sausage-in-a-hole-url":SAUSAGE_IN_A_HOLE,
       "data-onyo-url":ONYO,
       "data-my-name-is-nino-url":MY_NAME_IS_NINO,
       "data-egg-storm-url":EGG_STORM,
       "data-just-one-more-slice-url":JUST_ONE_MORE_SLICE,
       "data-immeasurable-chicken-url":IMMEASURABLE_CHICKEN,
       "data-fresh-pot-coffee-url":FRESH_POT_COFFEE,
       "data-chilli-jam-reactions":CHILLI_JAM_REACTIONS,
       "data-stock-pot-reactions":STOCK_POT_REACTIONS,
       "data-unmelted-reactions":UNMELTED_REACTIONS,
       "data-village-unmelted-url":VILLAGE_UNMELTED,
       "data-village-chilli-jam-url":VILLAGE_CHILLI_JAM,
       "data-village-stock-pot-url":VILLAGE_STOCK_POT,
       "data-village-sauce-url":VILLAGE_SAUCE,
       "data-village-ham-cheese-url":VILLAGE_HAM_CHEESE,
       "data-village-french-alliums-url":VILLAGE_FRENCH_ALLIUMS,
       "data-village-ninos-url":VILLAGE_NINOS,
       "data-village-apricot-villa-url":VILLAGE_APRICOT_VILLA,
       "data-village-just-one-more-slice-url":VILLAGE_JUST_ONE_MORE_SLICE,
       "data-village-immeasurable-chicken-url":VILLAGE_IMMEASURABLE_CHICKEN,
       "data-village-fresh-pot-coffee-url":VILLAGE_FRESH_POT_COFFEE,
       "data-village-cattatouille-url":VILLAGE_CATTATOUILLE,
       "data-village-pandacotta-url":VILLAGE_PANDACOTTA,
       "data-village-terrimisu-url":VILLAGE_TERRIMISU,
       "data-village-owlfredo-url":VILLAGE_OWLFREDO,
       "data-village-waddle-on-url":VILLAGE_WADDLE_ON,
       "data-cat-pet-url":CAT_PET,
       "data-village-oiia-cat-url":VILLAGE_OIIA_CAT,
       "data-village-falling-bread-url":VILLAGE_FALLING_BREAD,
       "data-cat-song-url":CAT_SONG,"data-village-penguini-url":VILLAGE_PENGUINI,"data-village-layout-url":VILLAGE_LAYOUT,"data-village-collision-url":VILLAGE_COLLISION,"data-village-world-url":VILLAGE_WORLD,"data-village-exteriors-url":VILLAGE_EXTERIORS,"data-village-bridge-url":VILLAGE_BRIDGE,
    "data-village-kitchen-url":VILLAGE_KITCHEN,
    "data-village-library-url":VILLAGE_LIBRARY,
    "data-village-bedroom-url":VILLAGE_BEDROOM,
    "data-village-supermarket-url":VILLAGE_SUPERMARKET,
    "data-village-office-url":VILLAGE_OFFICE,
    "data-village-corporate-office-url":VILLAGE_CORPORATE_OFFICE,
    "data-village-brick-kitchen-url":VILLAGE_BRICK_KITCHEN,
    "data-village-bakery-url":VILLAGE_BAKERY,
    "data-village-farmers-market-url":VILLAGE_FARMERS_MARKET,
    "data-village-social-kitchen-url":VILLAGE_SOCIAL_KITCHEN,
    "data-village-riverside-campsite-url":VILLAGE_RIVERSIDE_CAMPSITE,
    "data-village-garden-url":VILLAGE_GARDEN,
       "data-three-bridge-url":THREE_BRIDGE,
       "data-baked-kitchen-url":BAKED_KITCHEN,"data-baked-kitchen-lighting":LIGHTING_KITCHEN,
       "data-baked-office-url":BAKED_OFFICE,"data-baked-office-lighting":LIGHTING_OFFICE,
       "data-baked-bedroom-url":BAKED_BEDROOM,"data-baked-bedroom-lighting":LIGHTING_BEDROOM,
       "data-baked-social-kitchen-url":BAKED_SOCIAL_KITCHEN,"data-baked-social-kitchen-lighting":LIGHTING_SOCIAL_KITCHEN,
       "data-baked-garden-url":BAKED_GARDEN,"data-baked-garden-lighting":LIGHTING_GARDEN,
       "data-baked-corporate-office-url":BAKED_CORPORATE_OFFICE,"data-baked-corporate-office-lighting":LIGHTING_CORPORATE_OFFICE,
       "data-baked-library-url":BAKED_LIBRARY,"data-baked-library-lighting":LIGHTING_LIBRARY,
       "data-baked-supermarket-url":BAKED_SUPERMARKET,"data-baked-supermarket-lighting":LIGHTING_SUPERMARKET,
       "data-baked-brick-kitchen-url":BAKED_BRICK_KITCHEN,"data-baked-brick-kitchen-lighting":LIGHTING_BRICK_KITCHEN,
       "data-baked-bakery-url":BAKED_BAKERY,"data-baked-bakery-lighting":LIGHTING_BAKERY,
       "data-baked-farmers-market-url":BAKED_FARMERS_MARKET,"data-baked-farmers-market-lighting":LIGHTING_FARMERS_MARKET,
       "data-baked-riverside-campsite-url":BAKED_RIVERSIDE_CAMPSITE,"data-baked-riverside-campsite-lighting":LIGHTING_RIVERSIDE_CAMPSITE,
       "data-farmers-market-url":FARMERS_MARKET_MODEL,"data-bakery-url":BAKERY_MODEL,"data-brick-kitchen-url":BRICK_KITCHEN_MODEL,"data-library-url":LIBRARY_MODEL,"data-supermarket-url":SUPERMARKET_MODEL,"data-corporate-office-url":CORPORATE_OFFICE_MODEL,"data-office-url":OFFICE_MODEL,"data-office-left-url":OFFICE_LEFT,"data-office-right-url":OFFICE_RIGHT,"data-office-gpu-url":OFFICE_GPU,"data-office-cpu-url":OFFICE_CPU,
       "data-bedroom-url":BEDROOM_MODEL,"data-bedroom-prints-url":BEDROOM_PRINTS,
       "data-garden-url":GARDEN_MODEL,"data-garden-pastry-url":GARDEN_PASTRY,
       "data-social-kitchen-url":SOCIAL_KITCHEN_MODEL,"data-riverside-campsite-url":RIVERSIDE_CAMPSITE_MODEL,
        onmounted: move |_| {
          #[cfg(target_arch="wasm32")]
          if let Err(error)=super::about_tour::start(){tracing::warn!(?error,"About tour uses its reading fallback");}
        },
     section{id:"tour-loader",class:"tour-loader",aria_labelledby:"tour-loader-title",
      div{class:"tour-loader-card",
       LoadingPenguini {}
       span{class:"eyebrow","ABOUT NOMS"}
       h2{id:"tour-loader-title","Setting the scene"}
       p{id:"tour-loading-status",aria_hidden:"true","{LOADING_PHRASES[0]}"}
       span{class:"sr-only",role:"status",aria_live:"polite","Loading the 3D story. The tour will open when it is ready."}
       progress{id:"tour-loading-progress",class:"tour-loader-track",aria_label:"Tour loading progress"}
       button{id:"tour-loader-read",r#type:"button","Click here if the page takes too long to load"}
      }
     }
     a{class:"skip-link",href:"#idea","Skip to the story"}
     header{id:"tour-header",class:"site-header",
      span{class:"tour-brand","About Noms"}
      span{class:"header-label","A JOURNEY THROUGH OUR STORY"}
      div{class:"header-controls",
       button{id:"motion-toggle",r#type:"button",disabled:true,aria_pressed:"false",aria_label:"Pause ambient motion",span{class:"pause-icon",aria_hidden:"true"}span{id:"motion-label","Pause drift"}}
       button{id:"mode-toggle",r#type:"button",disabled:true,aria_pressed:"false","Reading view"}
      }
     }
     div{id:"world",class:"world",aria_hidden:"true",canvas{id:"story-canvas",tabindex:"-1"}canvas{id:"story-three-canvas",tabindex:"-1"}div{id:"tour-scene-framing",img{id:"village-room-poster",alt:"",hidden:true}}div{class:"world-vignette"}}
     span{id:"village-room-status",role:"status"}
     span{id:"explore-reaction-status",role:"status"}
     div{id:"village-look-surface",aria_hidden:"true"}
     button{id:"explore-prompt",r#type:"button",hidden:true,aria_keyshortcuts:"F",
      span{class:"explore-key","Press " kbd{"F"}}
      span{class:"explore-tap","Tap"}
      span{"to " span{class:"explore-action"}}
     }
     button{id:"village-look-toggle",class:"village-view-toggle",r#type:"button",hidden:true,aria_describedby:"village-look-hint","Explore village"}
     span{id:"village-look-hint",
      span{class:"walk-help desktop-walk-help","WASD to walk · Shift to sprint · Space to jump · Hold Left Ctrl to crouch · Click or use arrows to look · Esc to release"}
      span{class:"walk-help touch-walk-help","Move with the stick · Swipe to look"}
     }
     div{id:"village-walk-stick",aria_hidden:"true",span{}}
     div{class:"reader-masthead",
      div{class:"village-utilities",
      TourMusic {}
      button{id:"village-view-toggle",class:"village-view-toggle",r#type:"button",hidden:true,"Read as page"}
     }
      details{class:"reader-contents",
       summary{"Contents"}
       nav{aria_label:"Story chapters",ol{
        for i in 0..IDS.len() {li{a{href:format!("#{}", IDS[i]),"{TITLES[i]}"}}}
       }}
      }
     }
     div{id:"story",class:"story",
      for i in 0..IDS.len() {
       article{id:"panel-{i}",class:"story-panel","data-panel":"{i}","data-model":"{MODEL_FOR_STOP[i]}",aria_labelledby:"title-{i}",
        span{id:"{IDS[i]}",class:"reader-anchor",aria_hidden:"true"}
        div{class:"panel-viewport",div{class:"panel-content",
        div{class:"chapter-copy",
        div{class:"panel-meta",span{class:"eyebrow","{EYEBROWS[i]}"}span{class:"panel-number","{PARTS[i]}"}}
        if i==0{h1{id:"title-{i}",class:"brand-title",PageIcon{kind:PageIconKind::About} span{"{TITLES[i]}"}}}else{h2{id:"title-{i}","{TITLES[i]}"}}
        for (j, paragraph) in CONTENT[i].iter().enumerate() {p{class:if j==0{"lead"}else{"detail"},"{paragraph}"}}
        }
        if MODEL_FOR_STOP[i]==0 {figure{class:"kitchen-fallback",img{src:KITCHEN_POSTER,alt:"A kitchen for saving and developing recipes, with the Noms editor on a laptop and an open recipe book on the island",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==1 {figure{class:"office-fallback",img{src:OFFICE_POSTER,alt:"Sam’s office with three code monitors, a mesh chair, a glass-sided PC, coffee equipment and custom keyboards",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==2 {figure{class:"bedroom-fallback",img{src:BEDROOM_POSTER,alt:"Sam’s hobby bedroom with a custom keyboard workbench, badminton gear, collectible penguins and a cozy lounge",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==3 {figure{class:"kitchen-fallback",img{src:SOCIAL_KITCHEN_POSTER,alt:"A contemporary L-shaped kitchen with a prime rib dinner for four, soup, brioche, wine and peppercorn sauce",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==11 {figure{class:"garden-fallback",img{src:RIVERSIDE_CAMPSITE_POSTER,alt:"A secluded riverside campsite with a cedar cabin, pine trees, a shallow stone ford, a picnic table, and a campfire",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==10 {figure{class:"garden-fallback",img{src:FARMERS_MARKET_POSTER,alt:"A corner farmers’ market with four enlarged bakery, dairy, pantry and prepared-food carts, two on each side, and four shared picnic tables",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==9 {figure{class:"kitchen-fallback",img{src:BAKERY_POSTER,alt:"A modern artisan bakery with bread and pastry displays, a dough sheeter, refrigerators and a baking workbench shifted to the right",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==8 {figure{class:"kitchen-fallback",img{src:BRICK_KITCHEN_POSTER,alt:"A U-shaped brick-loft kitchen with an oak dining peninsula, shared food, coffee appliances and a sink beneath the window",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==6 {figure{class:"office-fallback",img{src:LIBRARY_POSTER,alt:"A UBC-inspired university library with tall blue windows, a spiral staircase, portrait gallery, study laptops, open computer science textbooks and window-side lounge chairs",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==7 {figure{class:"office-fallback",img{src:SUPERMARKET_POSTER,alt:"A modern supermarket with a European deli, Asian pantry, produce and grocery aisles",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==5 {figure{class:"office-fallback",img{src:CORPORATE_OFFICE_POSTER,alt:"A corporate office with three personalized desks, humorous company posters, a kitchenette and a shared lunch table",loading:"lazy",width:1080,height:945}}}
        if MODEL_FOR_STOP[i]==4 {figure{class:"garden-fallback",img{src:GARDEN_POSTER,alt:"A garden cookout with shared picnic tables, barbecue food, a beer table, lawn chairs, a cedar fence and outdoor games",loading:"lazy",width:1080,height:945}}}


        div{class:"card-actions",
        if i>0 {a{class:"back-link",href:format!("#{}",IDS[i-1]),"Back"}}
        a{class:"next-link",href:if i+1<IDS.len(){format!("#{}",IDS[i+1])}else{"#idea".into()},
         if i+1==IDS.len(){"Take the tour again"}else{"Next page"}
         span{class:"arrow",aria_hidden:"true"}
        }}
        }}
       }
      }
     }
     div{id:"scroll-track",class:"scroll-track",aria_hidden:"true",
      for i in 0..IDS.len() {div{id:"stop-{i}",class:"waypoint","data-waypoint":"{i}"}}
     }
     span{id:"tour-chapter-status",class:"sr-only",role:"status",aria_live:"polite","{NAMES[0]}"}
     footer{class:"reader-footer",p{"Noms · Making great meals more accessible."}
      a{href:"/explore",class:"btn btn-secondary","Explore recipes"}
     }
      }
    }
}

#[cfg(test)]
mod story_tests {
    use super::*;
    #[test]
    fn cards_preserve_all_original_copy_and_unique_destinations() {
        assert_eq!(
            CONTENT.iter().flat_map(|p| p.iter()).collect::<Vec<_>>(),
            ORIGINAL_CONTENT
                .iter()
                .flat_map(|p| p.iter())
                .collect::<Vec<_>>()
        );
        assert_eq!(IDS.len(), 12);
        assert_eq!(
            IDS.iter().collect::<std::collections::HashSet<_>>().len(),
            12
        );
        assert_eq!(MODEL_FOR_STOP, [0, 6, 2, 7, 1, 5, 8, 9, 10, 3, 11, 4]);
        assert_eq!(CONTENT.len(), IDS.len());
    }
}
