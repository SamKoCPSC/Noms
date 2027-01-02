use dioxus::prelude::*;

use crate::auth::context::use_auth;
use crate::components::base::SharedModal;
use crate::components::informational::PageMeta;
use crate::Route;

use super::home_scene::{HomeScene, Scene};

const HOME_CSS: Asset = asset!("/assets/home.css");
const RECIPE_DRAFT: Asset = asset!("/assets/landing/create.webp");
const RECIPE_EXPLORE: Asset = asset!("/assets/landing/discover.webp");
const COOK_ONE: Asset = asset!("/assets/landing/cook-1.webp");
const COOK_TWO: Asset = asset!("/assets/landing/cook-2.webp");
const COOK_THREE: Asset = asset!("/assets/landing/cook-3.webp");
const CHECKLIST_VIDEO: Asset = asset!("/assets/landing/features/ingredient-checklist.mp4");
const COOK_MOBILE_VIDEO: Asset = asset!("/assets/landing/cook-mobile.mp4");

#[derive(Clone, Copy, PartialEq)]
struct Story {
    title: &'static str,
    body: &'static str,
    caption: &'static str,
    image: Asset,
    video: Asset,
    scene: Scene,
    size: (u32, u32),
}
const COMMUNITY_STORIES: &[Story] = &[
    Story {
        title: "Discover new recipes.",
        body: "Find dishes you've never tried and get inspiration for your next weekend meal.",
        caption: "Croissants, chocolate cake, and Korean fried chicken in Explore.",
        image: RECIPE_EXPLORE,
        video: asset!("/assets/landing/discover.mp4"),
        scene: Scene::Banquet,
        size: (1120, 780),
    },
    Story {
        title: "Share your best creations.",
        body:
            "Publish recipes you're proud of and browse what other cooks share on their profiles.",
        caption: "Robert McRobertson’s public recipes and collections.",
        image: asset!("/assets/landing/share.webp"),
        video: asset!("/assets/landing/share.mp4"),
        scene: Scene::MarketStand,
        size: (1120, 900),
    },
];

const RECIPE_DRAFT_STORY: Story = Story {
    title: "Create your signature recipe.",
    body: "Keep ingredients and instructions together in a private draft that saves as you work.",
    caption: "Refine a caramelized onion and mushroom burger in a private draft.",
    image: RECIPE_DRAFT,
    video: asset!("/assets/landing/create.mp4"),
    scene: Scene::Plating,
    size: (1120, 780),
};
const VERSION_HISTORY_STORY: Story = Story {
    title: "Study how your recipes change.",
    body: "Compare published versions and restore an earlier one when you need it.",
    caption: "Compare two batches of chocolate chip cookies, ingredient by ingredient.",
    image: asset!("/assets/landing/history.webp"),
    video: asset!("/assets/landing/history.mp4"),
    scene: Scene::CookieStudy,
    size: (1120, 1200),
};

#[derive(PartialEq)]
struct Feature {
    title: &'static str,
    body: &'static str,
    image: Asset,
    video: Asset,
    caption: &'static str,
    size: (u32, u32),
}

const PANTRY_FEATURES: &[Feature] = &[
    Feature {
        title: "See what you have",
        body: "Track the ingredients and quantities you have on hand.",
        image: asset!("/assets/landing/features/pantry.webp"),
        video: asset!("/assets/landing/features/pantry.mp4"),
        caption: "A Kitchen Pantry with ingredient quantities.",
        size: (955, 600),
    },
    Feature {
        title: "Build a grocery list",
        body: "Start with the ingredients a recipe needs, then list only what’s missing from your pantry.",
        image: asset!("/assets/landing/features/grocery-list.webp"),
        video: asset!("/assets/landing/features/grocery-list.mp4"),
        caption: "A grocery checklist with quantities and an option to put purchased ingredients away.",
        size: (944, 590),
    },
];

const RECIPE_TOOLS: &[Feature] = &[
    Feature {
        title: "Built-in recipe image editor",
        body: "Crop, rotate, and adjust recipe photos right in Noms.",
        image: asset!("/assets/landing/features/image-editor.webp"),
        video: asset!("/assets/landing/features/image-editor.mp4"),
        caption: "Fish tacos with pickled onions in a preview of the image editor’s crop, rotation, and color controls.",
        size: (1084, 752),
    },
    Feature {
        title: "Scale your servings",
        body: "Change the serving count and let Noms recalculate the ingredient amounts.",
        image: asset!("/assets/landing/features/servings.webp"),
        video: asset!("/assets/landing/features/servings.mp4"),
        caption: "The recipe calculator scales chili garlic oil noodles from two to four servings.",
        size: (440, 572),
    },
    Feature {
        title: "Organize your recipes",
        body: "Group favorites in collections so they’re easy to find again.",
        image: asset!("/assets/landing/features/collections.webp"),
        video: asset!("/assets/landing/features/collections.mp4"),
        caption: "Weeknight dinners, Weekend baking, and Dinner with friends, each with a two-photo recipe cover.",
        size: (1108, 716),
    },
    Feature {
        title: "Import and export",
        body: "Back up and re-import recipes and collections with Noms JSON, or export HTML copies to read, share, or print.",
        image: asset!("/assets/landing/features/recipe-export.webp"),
        video: asset!("/assets/landing/features/recipe-export.mp4"),
        caption: "The Export recipe dialog showing JSON and HTML formats, with an option to download saved images.",
        size: (640, 546),
    },
];

#[component]
fn LandingChapter(story: Story, #[props(default)] community: bool) -> Element {
    rsx! {
        article { class: "landing-chapter",
            div { class: "landing-chapter-copy",
                if community {
                    h3 { "{story.title}" }
                } else {
                    h2 { "{story.title}" }
                }
                p { "{story.body}" }
                HomeScene { scene: story.scene }
            }
            LandingScreenshot { source: story.image, video: Some(story.video), title: story.title, caption: story.caption, size: story.size }
        }
    }
}

#[component]
fn FeatureDescriptions(features: &'static [Feature]) -> Element {
    rsx! {
        div { class: "landing-feature-descriptions",
            for feature in features {
                div { key: "{feature.title}",
                    h3 { "{feature.title}" }
                    p { "{feature.body}" }
                }
            }
        }
    }
}

#[component]
fn FeaturePreviews(features: &'static [Feature]) -> Element {
    rsx! {
        div { class: "landing-feature-previews",
            for feature in features {
                LandingScreenshot {
                    key: "{feature.title}",
                    source: feature.image, video: Some(feature.video), title: feature.title, caption: feature.caption, size: feature.size,
                }
            }
        }
    }
}

#[component]
pub fn Home() -> Element {
    let auth = use_auth();
    #[cfg(target_arch = "wasm32")]
    let reveal = use_hook(|| {
        std::rc::Rc::new(std::cell::RefCell::new(
            None::<super::home_reveal::RevealHandle>,
        ))
    });
    #[cfg(target_arch = "wasm32")]
    {
        let reveal = reveal.clone();
        use_drop(move || {
            if let Some(handle) = reveal.borrow_mut().take() {
                handle.dispose();
            }
        });
    }
    rsx! {
        document::Link { rel: "stylesheet", href: HOME_CSS }
        PageMeta {
            title: "Noms — The Ultimate Recipe Manager",
            description: "Noms is a community-focused recipe archive designed for saving, sharing, and developing recipes",
            path: "/",
        }
        div {
            class: "home-page landing-page",
            onmounted: move |_| {
                #[cfg(target_arch = "wasm32")]
                {
                    if let Some(root) = web_sys::window()
                        .and_then(|window| window.document())
                        .and_then(|document| {
                            document
                                .query_selector(".home-page.landing-page")
                                .ok()
                                .flatten()
                        })
                    {
                        let mut slot = reveal.borrow_mut();
                        if let Some(previous) = slot.take() {
                            previous.dispose();
                        }
                        *slot = super::home_reveal::observe(&root);
                    }
                }
            },
            div { class: "landing-hero-background",
                section { class: "landing-hero landing-wrap", aria_labelledby: "home-title",
                    div { class: "landing-hero-copy",
                        h1 { id: "home-title",
                            span { class: "landing-hero-welcome", "Welcome to Noms" }
                            " The Ultimate Recipe Manager"
                        }
                        p { class: "landing-intro", "Noms is a community-focused recipe manager where you can save, cook, refine, and share your signature recipes. A feature-packed tool for your everyday kitchen problems. Discover what other cooks are making and find inspiration for your next signature dish." }
                        LandingActions { signed_in: auth.is_authenticated, hero: true }
                    }
                    div { class: "landing-hero-visual",
                        HomeScene { scene: Scene::Kitchen }
                    }
                }
            }
            LandingTrust {}
            section { id: "why-noms-exists", class: "landing-mission landing-wrap", aria_labelledby: "landing-mission-title",
                div { class: "landing-section-head",
                    p { class: "landing-eyebrow", "Why Noms exists" }
                    h2 { id: "landing-mission-title", "Discover your next signature recipe" }
                    p { "The Noms mission is to give cooks the ultimate solution for building their cooking repertoire - bringing together a community passionate about cooking, and more importantly, eating great food." }
                    p { "Noms aims to solve your everyday cooking problems so that you can focus on the important stuff. With Noms you can save your new recipes in seconds, keep track of changes you've made, scale your recipes when you have too much or too little, plan your next grocery trip, check what you can cook based on your available ingredients, and much more." }
                }
                HomeScene { scene: Scene::RecipeDesk, caption: "Good food brings people together." }
            }
            div { class: "landing-chapters landing-wrap",
                section { class: "landing-community", aria_labelledby: "landing-community-title",
                    div { class: "landing-section-head",
                        h2 { id: "landing-community-title", "Community" }
                        p { "Discover recipes, share your own, and see what other cooks are making." }
                    }
                    for story in COMMUNITY_STORIES.iter().copied() {
                        LandingChapter { key: "{story.title}", story, community: true }
                    }
                    aside { class: "landing-chapter landing-discussion", aria_labelledby: "landing-discussion-title",
                        div { class: "landing-chapter-copy",
                            h3 { id: "landing-discussion-title", "Community discussions" }
                            p { "Ask a question on a public recipe, reply to another cook, or like a tip that helped." }
                            HomeScene { scene: Scene::FarmhouseConversation }
                        }
                        LandingScreenshot {
                            source: asset!("/assets/landing/features/discussions.webp"),
                            mobile: (asset!("/assets/landing/features/discussions-mobile.webp"), 740, 3094),
                            video: Some(asset!("/assets/landing/features/discussions.mp4")),
                            title: "Community discussions",
                            caption: "Juniper says they followed the recipe exactly. Robin asks if they really replaced every ingredient with applesauce.",
                            size: (1960, 1766),
                        }
                    }
                }
                LandingChapter { story: RECIPE_DRAFT_STORY }
                article { class: "landing-chapter",
                    div { class: "landing-chapter-copy",
                        h2 { "Make cooking your favorites convenient" }
                        p { "Check off ingredients as you prep and follow one step at a time in cooking mode on your phone." }
                        HomeScene { scene: Scene::SoupIsland }
                    }
                    div { class: "landing-cooking-previews",
                        LandingScreenshot {
                            source: asset!("/assets/landing/features/ingredient-checklist.webp"),
                            video: Some(CHECKLIST_VIDEO),
                            title: "Ingredient checklist",
                            caption: "Check off ingredients as you prepare chili garlic oil noodles.",
                            size: (440, 732),
                        }
                        div { class: "landing-cooking-phone",
                            CookingPreview {}
                        }
                    }
                }
                LandingChapter { story: VERSION_HISTORY_STORY }
                section { class: "landing-chapter landing-anywhere", aria_labelledby: "landing-anywhere-title",
                    div { class: "landing-chapter-copy",
                        h2 { id: "landing-anywhere-title", "Use anywhere" }
                        p { "Take your recipe book along. Look up ingredients and follow the steps on your phone, even at a picnic." }
                        HomeScene { scene: Scene::Picnic }
                    }
                    MobilePreviews {}
                }
                section { class: "landing-chapter landing-feature-section landing-pantry", aria_labelledby: "landing-pantry-title",
                    div { class: "landing-chapter-copy",
                        h2 { id: "landing-pantry-title", "Kitchen Pantry" }
                        p { "Check what you have before you cook, then turn the ingredients you’re missing into a shopping list." }
                        FeatureDescriptions { features: PANTRY_FEATURES }
                        HomeScene { scene: Scene::Pantry }
                    }
                    FeaturePreviews { features: PANTRY_FEATURES }
                }
                section { class: "landing-chapter landing-feature-section landing-recipe-tools", id: "landing-features", aria_labelledby: "landing-features-title",
                    div { class: "landing-chapter-copy",
                        h2 { id: "landing-features-title", "Recipe tools" }
                        FeatureDescriptions { features: RECIPE_TOOLS }
                        HomeScene { scene: Scene::Carbonara }
                    }
                    FeaturePreviews { features: RECIPE_TOOLS }
                }
            }
            section { class: "landing-closing landing-wrap", aria_labelledby: "landing-closing-title",
                div { class: "landing-journal-invite",
                    div {
                        h2 { id: "landing-closing-title", "Join the Noms community and get started on your next signature recipe." }
                        LandingActions { signed_in: auth.is_authenticated, hero: false }
                        div { class: "landing-more-links",
                            Link { to: Route::About {}, "About Noms" }
                            Link { to: Route::HowTo {}, "How to use Noms" }
                        }
                    }
                    HomeScene { scene: Scene::KitchenJournal }
                }
                p { class: "landing-tiny",
                    "Photo credits · "
                    a { href: "https://commons.wikimedia.org/wiki/File:Yangnyeom-chikin_1.jpg", "Korean fried chicken by anokarina" }
                    " ("
                    a { href: "https://creativecommons.org/licenses/by-sa/2.0/", "CC BY-SA 2.0" }
                    ", cropped) · "
                    a { href: "https://commons.wikimedia.org/wiki/File:You_Po_Mian%EF%BC%88_Oil_poured_noodles%EF%BC%89.webp", "Chili oil noodles by syctown" }
                    " ("
                    a { href: "https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 4.0" }
                    ", cropped)"
                }
            }
        }
    }
}

#[component]
fn LandingTrust() -> Element {
    rsx! {
        section { class: "landing-trust landing-wrap", aria_labelledby: "landing-trust-title",
            div { class: "landing-section-head",
                p { class: "landing-eyebrow", "Our approach" }
                h2 { id: "landing-trust-title", "How Noms works for you" }
                p { "What makes Noms different." }
            }
            div { class: "landing-trust-grid landing-trust-grid--highlights",
                article { class: "landing-trust-card landing-trust-card--compact",
                    div { class: "landing-trust-icon", aria_hidden: "true",
                        svg { width: "18", height: "18", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                            path { d: "M20 6 9 17l-5-5" }
                        }
                    }
                    h3 { "No paywall" }
                }
                article { class: "landing-trust-card landing-trust-card--compact",
                    div { class: "landing-trust-icon", aria_hidden: "true",
                        svg { width: "18", height: "18", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                            circle { cx: "12", cy: "12", r: "9" }
                            path { d: "m4.9 4.9 14.2 14.2" }
                        }
                    }
                    h3 { "No ad spam or pop-ups" }
                }
                article { class: "landing-trust-card landing-trust-card--compact",
                    div { class: "landing-trust-icon", aria_hidden: "true",
                        svg { width: "18", height: "18", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                            rect { x: "3", y: "4", width: "18", height: "12", rx: "2" }
                            path { d: "M8 20h8M12 16v4" }
                        }
                    }
                    h3 { "No downloads" }
                }
                article { class: "landing-trust-card landing-trust-card--compact",
                    div { class: "landing-trust-icon", aria_hidden: "true",
                        svg { width: "18", height: "18", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                            path { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }
                        }
                    }
                    h3 { "No selling your data" }
                }
            }
            div { class: "landing-trust-grid landing-trust-grid--details",
                article { class: "landing-trust-card",
                    div { class: "landing-trust-card-head",
                        div { class: "landing-trust-icon", aria_hidden: "true",
                            svg { width: "16", height: "16", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                                path { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }
                                path { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }
                            }
                        }
                        h3 { "Easily import recipes you’ve bookmarked elsewhere" }
                    }
                    p { "Paste a link from most recipe websites to pull in the ingredients and steps automatically, so you don’t have to copy everything over by hand." }
                }
                article { class: "landing-trust-card",
                    div { class: "landing-trust-card-head",
                        div { class: "landing-trust-icon", aria_hidden: "true",
                            svg { width: "16", height: "16", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                                rect { x: "3", y: "11", width: "18", height: "11", rx: "2" }
                                path { d: "M7 11V7a5 5 0 0 1 10 0v4" }
                            }
                        }
                        h3 { "Keep secret recipes private or share with only your friends" }
                    }
                    p { "Keep drafts and family recipes to yourself, share them privately with friends, or publish them publicly whenever you’re ready." }
                }
                article { class: "landing-trust-card",
                    div { class: "landing-trust-card-head",
                        div { class: "landing-trust-icon", aria_hidden: "true",
                            svg { width: "16", height: "16", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                                path { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }
                                polyline { points: "7 10 12 15 17 10" }
                                line { x1: "12", y1: "15", x2: "12", y2: "3" }
                            }
                        }
                        h3 { "Export and download your recipes anytime" }
                    }
                    p { "Whenever you want a backup, you can export your recipes and collections (photos included) as JSON or offline HTML files." }
                }
                article { class: "landing-trust-card",
                    div { class: "landing-trust-card-head",
                        div { class: "landing-trust-icon", aria_hidden: "true",
                            svg { width: "16", height: "16", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                                rect { x: "5", y: "2", width: "14", height: "20", rx: "2" }
                                line { x1: "12", y1: "18", x2: "12.01", y2: "18" }
                            }
                        }
                        h3 { "Access your recipes from your phone" }
                    }
                    p { "Plan on your laptop, then pull up your recipes on your phone at the counter with scaling, step timers, and checklists right on the page." }
                }
            }
        }
    }
}

#[component]
fn LandingActions(signed_in: bool, hero: bool) -> Element {
    let mut search_text = use_signal(String::new);
    let mut submit = move |text: String| {
        search_text.set(text.clone());
        navigator().push(crate::pages::search::public_recipe_search_url(&text));
    };
    rsx! {
        if hero {
            form { class: "landing-recipe-search", role: "search", aria_label: "Find a recipe", action: "/search", method: "get",
                "data-autocomplete-anchor": "true",
                onsubmit: move |event| { event.prevent_default(); submit(search_text()); },
                label { class: "sr-only", r#for: "landing-recipe-query", "Search public recipes" }
                svg { view_box: "0 0 24 24", width: "20", height: "20", fill: "none", stroke: "currentColor", stroke_width: "1.8", "aria-hidden": "true",
                    circle { cx: "10.5", cy: "10.5", r: "6.5" }
                    path { d: "m16 16 4 4" }
                }
                crate::components::recipe_title_autocomplete::RecipeTitleAutocomplete {
                    id: "landing-recipe-query", accessible_name: "Search public recipes", public_only: true,
                    placeholder: "Find your next recipe…", input_class: "", value: search_text(),
                    oninput: move |text| search_text.set(text), onsubmit: submit,
                }
                button { class: "btn btn-primary", r#type: "submit", "Search" }
            }
        }
        div { class: "landing-actions",
            if hero {
                Link {
                    to: if signed_in { Route::Dashboard {} } else { Route::Login {} },
                    class: "btn btn-primary touch-target",
                    if signed_in { "Open dashboard" } else { "Create your account" }
                }
                Link { to: Route::Explore {}, class: "btn btn-secondary touch-target", "Explore" }
                a { href: "#why-noms-exists", class: "btn btn-secondary touch-target", "Learn more" }
            } else {
                if signed_in {
                    Link { to: Route::RecipeNew {}, class: "btn btn-primary touch-target", "Create a recipe →" }
                } else {
                    a { href: "/login?redirect_uri=/recipes/new", class: "btn btn-primary touch-target", "Start your recipe book →" }
                }
                Link { to: Route::Explore {}, class: "btn btn-secondary touch-target", "Explore recipes" }
            }
        }
        p { class: "landing-tiny", "Free to use · Browse public recipes without an account" }
    }
}

#[component]
fn CookingPreview() -> Element {
    let mut paused = use_signal(|| false);
    rsx! {
        LandingScreenshot {
            source: COOK_ONE, video: Some(COOK_MOBILE_VIDEO), title: "Cook on mobile", caption: "Miso mushroom ramen in cooking mode.",
            size: (390, 780), phone: true, animate: true, paused: paused(),
        }
        div { class: "landing-preview-controls",
            button { class: "btn btn-secondary", r#type: "button", aria_pressed: paused(), onclick: move |_| paused.toggle(),
                if paused() { "Play cooking preview" } else { "Pause cooking preview" }
            }
        }
    }
}

#[component]
fn MobilePreviews() -> Element {
    let mut paused = use_signal(|| false);
    rsx! {
        div { class: "landing-mobile-previews",
            LandingScreenshot {
                source: asset!("/assets/landing/mobile-browse.webp"),
                video: Some(asset!("/assets/landing/mobile-browse.mp4")),
                title: "Browse recipes on mobile",
                caption: "The mobile Explore page with recipe search, tags, and community recipes.",
                size: (390, 780), phone: true, paused: paused(),
            }
            LandingScreenshot {
                source: asset!("/assets/landing/mobile-edit.webp"),
                video: Some(asset!("/assets/landing/mobile-edit.mp4")),
                title: "Edit recipes on mobile",
                caption: "Editing the name and description of a caramelized onion and mushroom burger draft.",
                size: (390, 780), phone: true, paused: paused(),
            }
            LandingScreenshot {
                source: COOK_ONE, video: Some(COOK_MOBILE_VIDEO), title: "Cook on mobile", caption: "Miso mushroom ramen in cooking mode.",
                size: (390, 780), phone: true, animate: true, paused: paused(),
            }
            div { class: "landing-preview-controls",
                span { "Select a screen to enlarge it." }
                button { class: "btn btn-secondary", r#type: "button", aria_pressed: paused(), onclick: move |_| paused.toggle(),
                    if paused() { "Play cooking preview" } else { "Pause cooking preview" }
                }
            }
        }
    }
}

#[component]
fn ScreenshotPicture(mobile: Option<(Asset, u32, u32)>, children: Element) -> Element {
    let Some((image, width, height)) = mobile else {
        return children;
    };
    rsx! {
        picture {
            source { "media": "(max-width: 760px)", "srcset": "{image}", "width": "{width}", "height": "{height}" }
            {children}
        }
    }
}

#[component]
fn LandingVideo(
    id: String,
    src: Asset,
    poster: Asset,
    size: (u32, u32),
    paused: bool,
    on_error: EventHandler<()>,
) -> Element {
    let mut ready = use_signal(|| false);
    #[cfg(target_arch = "wasm32")]
    let handle = use_hook(|| {
        std::rc::Rc::new(std::cell::RefCell::new(
            None::<super::home_video::VideoHandle>,
        ))
    });
    #[cfg(target_arch = "wasm32")]
    {
        let handle = handle.clone();
        use_effect(use_reactive(&paused, move |paused_now| {
            if let Some(active) = handle.borrow().as_ref() {
                active.set_paused(paused_now);
            }
        }));
    }
    rsx! {
        video {
            id: "{id}",
            class: "landing-video",
            "data-ready": if ready() { "true" } else { "false" },
            poster: "{poster}",
            width: "{size.0}",
            height: "{size.1}",
            muted: true,
            r#loop: true,
            playsinline: true,
            preload: "none",
            aria_hidden: "true",
            onplaying: move |_| ready.set(true),
            onerror: move |_| on_error.call(()),
            onmounted: move |_| {
                #[cfg(target_arch = "wasm32")]
                {
                    *handle.borrow_mut() = super::home_video::observe_video(&id, paused);
                }
            },
            source { src: "{src}", r#type: "video/mp4", onerror: move |_| on_error.call(()) }
        }
    }
}

#[component]
fn LandingScreenshot(
    source: Asset,
    mobile: Option<(Asset, u32, u32)>,
    #[props(default)] video: Option<Asset>,
    title: &'static str,
    caption: &'static str,
    #[props(default = (1120, 780))] size: (u32, u32),
    #[props(default)] phone: bool,
    #[props(default)] animate: bool,
    #[props(default)] paused: bool,
) -> Element {
    let mut open = use_signal(|| false);
    let mut local_paused = use_signal(|| false);
    let mut video_failed = use_signal(|| false);
    let id = use_hook(|| format!("landing-shot-{}", uuid::Uuid::new_v4()));
    let title_id = format!("{id}-title");
    let close_id = format!("{id}-close");
    let is_paused = paused || local_paused();
    let active_video = video.filter(|_| !video_failed());

    rsx! {
        figure { class: if phone { "landing-phone" } else { "landing-app-window" },
            if !phone {
                div { class: "landing-window-bar",
                    span { class: "landing-window-chrome", aria_hidden: "true", i {} i {} i {} span { "Noms / {title}" } }
                    if active_video.is_some() {
                        button {
                            class: "landing-window-toggle",
                            r#type: "button",
                            aria_pressed: local_paused(),
                            aria_label: if local_paused() { format!("Play {title} preview") } else { format!("Pause {title} preview") },
                            onclick: move |_| local_paused.toggle(),
                            if local_paused() { "Play" } else { "Pause" }
                        }
                    }
                }
            }
            button { class: "landing-shot-button", r#type: "button", aria_label: "Enlarge screenshot: {title}", onclick: move |_| open.set(true),
                if animate {
                    div { class: if is_paused { "landing-cooking-frames is-paused" } else { "landing-cooking-frames" },
                        img { src: source, alt: "Noms mobile cooking mode: miso mushroom ramen, step one", width: "390", height: "780", loading: "lazy", decoding: "async" }
                        img { src: COOK_TWO, alt: "", aria_hidden: "true", width: "390", height: "780", loading: "lazy", decoding: "async" }
                        img { src: COOK_THREE, alt: "", aria_hidden: "true", width: "390", height: "780", loading: "lazy", decoding: "async" }
                    }
                } else {
                    ScreenshotPicture { mobile,
                        img { src: source, alt: caption, width: "{size.0}", height: "{size.1}", loading: "lazy", decoding: "async" }
                    }
                }
                if let Some(video_src) = active_video {
                    LandingVideo {
                        id: format!("{id}-video"),
                        src: video_src,
                        poster: source,
                        size,
                        paused: is_paused || open(),
                        on_error: move |_| video_failed.set(true),
                    }
                }
            }
            if !phone { figcaption { "{caption}" span { "View larger →" } } }
        }
        if open() {
            SharedModal { aria_labelledby: title_id.clone(), focus_selector: format!("#{close_id}"), on_dismiss: move |_| open.set(false),
                div { class: "landing-screenshot-dialog", onclick: move |event| event.stop_propagation(),
                    header {
                        h2 { id: title_id, "{title}" }
                        button { id: close_id, class: "btn btn-secondary", r#type: "button", onclick: move |_| open.set(false), "Close screenshot" }
                    }
                    div { class: "landing-screenshot-scroll",
                        if let Some(video_src) = active_video {
                            video {
                                class: if phone {
                                    "landing-enlarged-phone"
                                } else if mobile.is_some() {
                                    "landing-enlarged-desktop landing-enlarged-desktop-only"
                                } else {
                                    "landing-enlarged-desktop"
                                },
                                poster: "{source}",
                                controls: true,
                                autoplay: !is_paused && !super::home_video::prefers_reduced_motion(),
                                muted: true,
                                r#loop: true,
                                playsinline: true,
                                aria_label: caption,
                                onerror: move |_| video_failed.set(true),
                                source { src: "{video_src}", r#type: "video/mp4", onerror: move |_| video_failed.set(true) }
                            }
                            if let Some((mobile_src, width, height)) = mobile {
                                img { class: "landing-enlarged-mobile", src: mobile_src, alt: caption, width: "{width}", height: "{height}" }
                            }
                        } else {
                            ScreenshotPicture { mobile,
                                img { class: if phone { "landing-enlarged-phone" } else { "landing-enlarged-desktop" }, src: source, alt: caption }
                            }
                        }
                    }
                }
            }
        }
    }
}
