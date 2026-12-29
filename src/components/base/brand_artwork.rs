use dioxus::prelude::*;

const BRAND_STYLES: Asset = asset!("/assets/brand/ui.css");
const PAGE_ART: Asset = asset!("/assets/brand/icons-3d/pages", AssetOptions::folder());

/// Painted header identities, not replacements for small interactive icons.
#[derive(Clone, Copy, PartialEq, Debug)]
pub enum PageIconKind {
    /// H1 kitchen cottage: the shared Home destination identity.
    Home,
    Introduction,
    Dashboard,
    Explore,
    Search,
    Collections,
    Kitchen,
    Pantry,
    Grocery,
    MealPlan,
    Stickers,
    Discussion,
    NotFound,
    Terms,
    Moderation,
    Artwork,
    Lock,
    Drafts,
    Notifications,
    Album,
    RecipeFlow,
    Attempts,
    Editor,
    Import,
    History,
    Profile,
    Accounts,
    Settings,
    About,
    HowTo,
}

impl PageIconKind {
    pub(crate) fn artwork_name(self) -> &'static str {
        match self {
            Self::Home => "home",
            Self::Introduction => "introduction",
            Self::About => "about",
            Self::HowTo => "how-to",
            Self::Dashboard => "dashboard",
            Self::Explore => "explore",
            Self::Search => "search",
            Self::Collections => "collections",
            Self::Kitchen => "kitchen",
            Self::Pantry => "pantry",
            Self::Grocery => "grocery",
            Self::MealPlan => "meal-plan",
            Self::Stickers => "stickers",
            Self::Discussion => "discussion",
            Self::NotFound => "not-found",
            Self::Terms => "terms",
            Self::Moderation => "moderation",
            Self::Artwork => "artwork",
            Self::Lock => "lock",
            Self::Drafts => "drafts",
            Self::Notifications => "notifications",
            Self::Album => "album",
            Self::RecipeFlow => "recipe-flow",
            Self::Attempts => "attempts",
            Self::Editor => "editor",
            Self::Import => "import",
            Self::History => "history",
            Self::Profile => "profile",
            Self::Accounts => "accounts",
            Self::Settings => "settings",
        }
    }
}

/// All placements share the painted book; only the display size varies.
#[component]
pub fn BrandMark(#[props(default)] large: bool) -> Element {
    rsx! {
        document::Stylesheet { href: BRAND_STYLES }
        img {
            class: if large { "brand-mark brand-mark--large" } else { "brand-mark" },
            src: "{PAGE_ART}/noms-logo.webp",
            alt: "",
            aria_hidden: "true",
            width: if large { "96" } else { "32" },
            height: if large { "120" } else { "40" },
            decoding: "async",
        }
    }
}

/// Smaller painted artwork for drawer/sidebar labels. No kind means the app book.
#[component]
pub fn NavigationArtwork(#[props(default)] kind: Option<PageIconKind>) -> Element {
    rsx! {
        span { class: "navigation-artwork", aria_hidden: "true",
            if let Some(kind) = kind {
                PageIcon { kind, compact: true }
            } else {
                BrandMark {}
            }
        }
    }
}

/// Adjacent text supplies the accessible name; this art adds no focus target.
#[component]
pub fn PageIcon(kind: PageIconKind, #[props(default)] compact: bool) -> Element {
    rsx! {
        document::Stylesheet { href: BRAND_STYLES }
        img {
            class: if compact { "page-identity-icon page-identity-icon--compact" } else { "page-identity-icon" },
            src: "{PAGE_ART}/{kind.artwork_name()}.webp",
            alt: "",
            aria_hidden: "true",
            width: if compact { "48" } else { "72" },
            height: if compact { "48" } else { "72" },
            decoding: "async",
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn navigation_artwork_reuses_decorative_book_and_page_assets() {
        let book = dioxus_ssr::render_element(rsx! { NavigationArtwork {} });
        let page = dioxus_ssr::render_element(rsx! {
            NavigationArtwork { kind: Some(PageIconKind::Dashboard) }
        });
        assert!(book.contains("/noms-logo.webp"), "{book}");
        assert!(page.contains("/dashboard.webp"), "{page}");
        for html in [&book, &page] {
            assert!(html.contains("navigation-artwork"), "{html}");
            assert!(html.contains("alt=\"\""), "{html}");
            assert!(html.contains("aria-hidden=\"true\""), "{html}");
            assert!(!html.contains("tabindex"), "{html}");
        }
    }

    #[test]
    fn navigation_artwork_is_bounded_without_resizing_page_headers() {
        let css = include_str!("../../../assets/brand/ui.css");
        assert!(css.contains(".navigation-artwork"), "{css}");
        assert!(
            css.contains(".navigation-artwork .page-identity-icon"),
            "{css}"
        );
        assert!(css.contains("width: 32px;"), "{css}");
        assert!(css.contains("width: 72px;"), "{css}");
    }

    #[test]
    fn all_page_identities_render_distinct_decorative_sized_assets() {
        let icons = [
            (PageIconKind::Home, "/home.webp"),
            (PageIconKind::Introduction, "/introduction.webp"),
            (PageIconKind::Dashboard, "/dashboard.webp"),
            (PageIconKind::Explore, "/explore.webp"),
            (PageIconKind::Search, "/search.webp"),
            (PageIconKind::Collections, "/collections.webp"),
            (PageIconKind::Kitchen, "/kitchen.webp"),
            (PageIconKind::Pantry, "/pantry.webp"),
            (PageIconKind::Grocery, "/grocery.webp"),
            (PageIconKind::MealPlan, "/meal-plan.webp"),
            (PageIconKind::Stickers, "/stickers.webp"),
            (PageIconKind::Discussion, "/discussion.webp"),
            (PageIconKind::NotFound, "/not-found.webp"),
            (PageIconKind::Terms, "/terms.webp"),
            (PageIconKind::Moderation, "/moderation.webp"),
            (PageIconKind::Artwork, "/artwork.webp"),
            (PageIconKind::Lock, "/lock.webp"),
            (PageIconKind::Drafts, "/drafts.webp"),
            (PageIconKind::Notifications, "/notifications.webp"),
            (PageIconKind::Album, "/album.webp"),
            (PageIconKind::RecipeFlow, "/recipe-flow.webp"),
            (PageIconKind::Attempts, "/attempts.webp"),
            (PageIconKind::Editor, "/editor.webp"),
            (PageIconKind::Import, "/import.webp"),
            (PageIconKind::History, "/history.webp"),
            (PageIconKind::Profile, "/profile.webp"),
            (PageIconKind::Accounts, "/accounts.webp"),
            (PageIconKind::Settings, "/settings.webp"),
            (PageIconKind::About, "/about.webp"),
            (PageIconKind::HowTo, "/how-to.webp"),
        ];
        for (kind, name) in icons {
            let html = dioxus_ssr::render_element(rsx! { PageIcon { kind } });
            assert!(html.contains(name), "{html}");
            assert!(html.contains("alt=\"\""), "{html}");
            assert!(html.contains("aria-hidden=\"true\""), "{html}");
            assert!(
                html.contains("width=\"72\"") && html.contains("height=\"72\""),
                "{html}"
            );
            assert!(!html.contains("tabindex"), "{html}");
        }
    }

    #[test]
    fn brand_marks_and_compact_artwork_reserve_correct_aspect_ratios() {
        let small = dioxus_ssr::render_element(rsx! { BrandMark {} });
        assert!(
            small.contains("/noms-logo.webp") && !small.contains(".svg"),
            "{small}"
        );
        assert!(
            small.contains("width=\"32\"") && small.contains("height=\"40\""),
            "{small}"
        );
        let painted = dioxus_ssr::render_element(rsx! { BrandMark { large: true } });
        assert!(painted.contains("/noms-logo.webp"), "{painted}");
        let small_source = small
            .split("src=\"")
            .nth(1)
            .unwrap()
            .split('"')
            .next()
            .unwrap();
        let large_source = painted
            .split("src=\"")
            .nth(1)
            .unwrap()
            .split('"')
            .next()
            .unwrap();
        assert_eq!(
            small_source, large_source,
            "All placements must share the same painted book asset"
        );
        for html in [&small, &painted] {
            assert!(
                html.contains("alt=\"\"") && html.contains("aria-hidden=\"true\""),
                "{html}"
            );
        }
        assert!(
            painted.contains("width=\"96\"") && painted.contains("height=\"120\""),
            "{painted}"
        );
        let compact = dioxus_ssr::render_element(
            rsx! { PageIcon { kind: PageIconKind::History, compact: true } },
        );
        assert!(
            compact.contains("width=\"48\"") && compact.contains("height=\"48\""),
            "{compact}"
        );
    }
}
