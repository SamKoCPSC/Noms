//! Source contracts for shared foundations; browser validation covers the cascade.
//! Kept std-only so these checks can also run with `rustc --test` before a full build.

const CSS: &str = include_str!("../../assets/main.css");
const INPUT: &str = include_str!("base/input.rs");

#[test]
fn desktop_shell_and_page_compositions_share_a_wide_container_token() {
    assert_eq!(token(rule(":root"), "--content-max-width"), "1760px");
    assert_eq!(
        token(rule(".container"), "max-width"),
        "var(--content-max-width)"
    );
    assert_eq!(
        token(navbar_rule(".navbar"), "max-width"),
        "var(--content-max-width)"
    );
    for (css, selector) in [
        (CSS, ".about-page > .container"),
        (CSS, ".search-page"),
        (include_str!("../../assets/how-to.css"), ".feature-guide"),
        (
            include_str!("../../assets/dashboard.css"),
            ".dashboard-workspace",
        ),
        (include_str!("../../assets/search.css"), ".search-page"),
        (
            include_str!("../../assets/recipe-editor.css"),
            ".recipe-editor",
        ),
        (
            include_str!("../../assets/recipe-detail.css"),
            ".recipe-detail.container",
        ),
        (
            include_str!("../../assets/user-pages.css"),
            ".user-settings",
        ),
        (
            include_str!("../../assets/collection-forms.css"),
            ".collection-editor-page",
        ),
    ] {
        let block = css
            .split(&format!("{selector} {{"))
            .skip(1)
            .map(|rest| rest.split_once('}').unwrap().0)
            .find(|block| block.contains("max-width:"))
            .unwrap_or_else(|| panic!("missing width rule: {selector}"));
        assert_eq!(
            token(block, "max-width"),
            "var(--content-max-width)",
            "{selector}"
        );
    }
    // Wider composition must not widen text measures or remove the mobile gutter.
    assert_eq!(token(rule(".container"), "padding"), "0 var(--space-md)");
    assert!(CSS.contains("max-width: 650px;"));
    // The approved landing page uses a narrower editorial measure inside the shell.
    assert!(include_str!("../../assets/home.css").contains("max-width: 1248px;"));
    assert!(include_str!("../../assets/home.css").contains("max-width: 470px;"));
}

fn rule(selector: &str) -> &str {
    CSS.split_once(&format!("{selector} {{"))
        .unwrap_or_else(|| panic!("missing rule: {selector}"))
        .1
        .split_once('}')
        .unwrap()
        .0
}

fn navbar_rule(selector: &str) -> &str {
    CSS.split_once("/* N1/N4 shared navigation */")
        .unwrap()
        .1
        .split_once(&format!("{selector} {{"))
        .unwrap_or_else(|| panic!("missing navbar rule: {selector}"))
        .1
        .split_once('}')
        .unwrap()
        .0
}

fn token<'a>(block: &'a str, name: &str) -> &'a str {
    block
        .split_once(&format!("{name}:"))
        .unwrap_or_else(|| panic!("missing token: {name}"))
        .1
        .split_once(';')
        .unwrap()
        .0
        .trim()
}

fn luminance(hex: &str) -> f64 {
    let hex = hex.trim_start_matches('#');
    let channel = |start| {
        let value = u8::from_str_radix(&hex[start..start + 2], 16).unwrap() as f64 / 255.0;
        if value <= 0.04045 {
            value / 12.92
        } else {
            ((value + 0.055) / 1.055).powf(2.4)
        }
    };
    channel(0) * 0.2126 + channel(2) * 0.7152 + channel(4) * 0.0722
}

fn contrast(first: &str, second: &str) -> f64 {
    let first = luminance(first);
    let second = luminance(second);
    (first.max(second) + 0.05) / (first.min(second) + 0.05)
}

#[test]
fn existing_brand_palette_and_fonts_are_preserved() {
    let light = rule(":root");
    for (name, value) in [
        ("--bg-base", "#F6EFE3"),
        ("--surface", "#F1E8DA"),
        ("--accent", "#D9735A"),
        ("--accent-hover", "#C4613F"),
        ("--text-primary", "#2D2A26"),
    ] {
        assert_eq!(token(light, name), value);
    }
    assert!(token(light, "--font-display").contains("Fredoka"));
    assert!(token(light, "--font-body").contains("Nunito"));
    assert_eq!(token(rule(".dark"), "--accent"), "#E8896E");
}

#[test]
fn shared_elevation_has_one_token_contract() {
    for selector in [".neumo-raised", ".neumo-card"] {
        assert!(rule(selector).contains("box-shadow: var(--elevation-raised)"));
    }
    assert!(rule(".neumo-inset").contains("box-shadow: var(--elevation-inset)"));
    let shared = rule(":root, .dark");
    for name in [
        "--neumo-surface",
        "--elevation-raised",
        "--elevation-raised-hover",
        "--elevation-raised-compact",
        "--elevation-inset",
        "--elevation-inset-compact",
    ] {
        assert!(
            shared.contains(&format!("{name}:")),
            "missing shared material token: {name}"
        );
    }
    for selector in [".recipe-card", ".recipe-card--framed"] {
        assert!(
            rule(selector).contains("background: var(--neumo-surface)"),
            "{selector}"
        );
        assert!(
            rule(selector).contains("box-shadow: var(--elevation-raised)"),
            "{selector}"
        );
    }
    assert!(rule(".explore-search .input").contains("box-shadow: var(--elevation-inset)"));
    assert!(rule(".input--shared").contains("background-color: var(--neumo-surface)"));
    for selector in [".recipe-scaler", ".entity-result-card"] {
        assert!(
            rule(selector).contains("background: var(--neumo-surface)"),
            "{selector}"
        );
        assert!(
            rule(selector).contains("box-shadow: var(--elevation-raised)"),
            "{selector}"
        );
    }
    assert!(rule(".search-input-row").contains("box-shadow: var(--elevation-inset)"));
}

#[test]
fn shared_button_text_roles_meet_aa_in_both_themes() {
    for theme in [":root", ".dark"] {
        let block = rule(theme);
        for background in ["--accent", "--accent-hover"] {
            assert!(
                contrast(token(block, "--on-accent"), token(block, background)) >= 4.5,
                "{theme} {background}"
            );
        }
        assert!(contrast(token(block, "--on-danger"), token(block, "--error")) >= 4.5);
        assert!(contrast(token(block, "--accent-ink"), token(block, "--surface")) >= 4.5);
        assert!(
            contrast(
                token(block, "--field-placeholder"),
                token(block, "--surface")
            ) >= 4.5
        );
        assert!(contrast(token(block, "--focus-ring"), token(block, "--surface")) >= 3.0);
    }
    for selector in [
        ".btn-primary,\n.navbar .navbar-contained-action",
        ".btn-primary:hover:not(:disabled),\n.navbar .navbar-contained-action:hover:not(:disabled)",
        ".btn-secondary:hover:not(:disabled)",
    ] {
        assert!(
            rule(selector).contains("color: var(--on-accent)"),
            "{selector}"
        );
    }
    assert!(rule(".btn-danger").contains("color: var(--on-danger)"));
    assert!(rule(".btn-secondary").contains("color: var(--accent-ink)"));
}

#[test]
fn shared_muted_copy_meets_aa_across_surfaces_and_gradient_stops() {
    for theme in [":root", ".dark"] {
        let block = rule(theme);
        for foreground in [
            "--text-primary",
            "--text-secondary",
            "--text-tertiary",
            "--field-placeholder",
        ] {
            for background in [
                "--bg-base",
                "--surface",
                "--bg-gradient-1",
                "--bg-gradient-2",
                "--bg-gradient-3",
                "--bg-gradient-4",
            ] {
                let ratio = contrast(token(block, foreground), token(block, background));
                assert!(
                    ratio >= 4.5,
                    "{theme} {foreground} on {background}: {ratio:.2}:1"
                );
            }
        }
    }
}

#[test]
fn semantic_text_inks_meet_aa_without_changing_brand_fills() {
    for theme in [":root", ".dark"] {
        let block = rule(theme);
        for foreground in [
            "--accent-ink",
            "--error-ink",
            "--success-ink",
            "--warning-ink",
        ] {
            for background in [
                "--bg-base",
                "--surface",
                "--bg-gradient-1",
                "--bg-gradient-2",
                "--bg-gradient-3",
                "--bg-gradient-4",
            ] {
                let ratio = contrast(token(block, foreground), token(block, background));
                assert!(
                    ratio >= 4.5,
                    "{theme} {foreground} on {background}: {ratio:.2}:1"
                );
            }
        }
    }
    assert!(rule("a").contains("color: var(--accent-ink)"));
    assert!(rule("a:hover").contains("color: var(--accent-ink)"));
    assert!(
        rule(".recipe-version-graph__relationship-badge--descendant")
            .contains("color: var(--warning-ink)")
    );
    assert!(rule(".btn-primary,\n.navbar .navbar-contained-action")
        .contains("background: var(--accent)"));
    assert!(rule(".btn-danger").contains("background: var(--error)"));
}

#[test]
fn shared_text_rules_do_not_reuse_decorative_fill_tokens() {
    // Inspect declarations, not substring matches of border/background-color.
    for declaration in CSS.split(';') {
        let property = declaration.rsplit('{').next().unwrap().trim();
        for fill in ["accent", "accent-hover", "error", "success", "warning"] {
            assert!(
                !property.starts_with(&format!("color: var(--{fill})")),
                "{property}"
            );
        }
    }
    let accounts = include_str!("../pages/settings/settings_accounts.rs");
    assert!(!accounts.contains("color: \"var(--accent)\""));
}

#[test]
fn outlined_buttons_use_shared_neumorphic_material_and_depth() {
    let resting = rule(".btn-secondary");
    assert!(resting.contains("background: var(--neumo-surface)"));
    assert!(resting.contains("box-shadow: var(--elevation-raised-compact)"));
    assert!(resting.contains("position: relative"));
    assert!(resting.contains("--outline-radius: var(--radius-md)"));
    assert!(resting.contains("isolation: isolate"));
    assert!(resting.contains("border: 1px solid transparent"));
    assert!(!resting.contains("var(--btn-edge)"));

    let outline = rule(".btn-secondary::after");
    assert!(outline.contains("inset: 5px"));
    assert!(outline.contains("border: 1px solid var(--accent)"));
    assert!(outline.contains("pointer-events: none"));

    let hovered = rule(".btn-secondary:hover:not(:disabled)");
    assert!(hovered.contains("box-shadow: var(--elevation-raised)"));
    assert!(!hovered.contains("background: var(--accent)"));
    let hover_fill = rule(".btn-secondary:hover:not(:disabled)::before");
    assert!(hover_fill.contains("inset: 6px"));
    assert!(hover_fill.contains("background: var(--accent)"));
    assert!(hover_fill.contains("pointer-events: none"));
    assert!(rule(".btn-secondary:hover:not(:disabled)::after")
        .contains("border-color: var(--on-accent)"));
    assert!(rule(".btn-secondary:active:not(:disabled)")
        .contains("box-shadow: var(--elevation-inset-compact)"));
    assert!(CSS.contains(".btn-secondary::before, .btn-secondary::after { display: none; }"));
}

#[test]
fn contained_primary_actions_share_the_homepage_button_material() {
    let navbar = include_str!("navbar.rs");
    let home = include_str!("../pages/home.rs");
    let image_editor = include_str!("base/image_editor_modal.rs");
    assert!(navbar.contains("role: \"search\""));
    assert!(home.contains("class: \"btn btn-primary touch-target\""));
    for class in [
        "navbar-link navbar-sign-in btn btn-primary navbar-contained-action",
        "navbar-theme-toggle btn btn-primary navbar-contained-action",
        "navbar-menu-toggle btn btn-primary navbar-contained-action",
        "navbar-user-dropdown btn btn-primary navbar-contained-action",
    ] {
        assert!(
            navbar.contains(class),
            "missing contained navbar action: {class}"
        );
    }
    assert!(image_editor
        .contains("class: \"btn btn-primary touch-target image-editor__primary-button\""));
    let resting = rule(".btn-primary,\n.navbar .navbar-contained-action");
    assert!(resting.contains("background: var(--accent)"));
    assert!(resting.contains("color: var(--on-accent)"));
    assert!(resting.contains("inset 0 0 0 5px var(--btn-edge)"));
    let hover = rule(
        ".btn-primary:hover:not(:disabled),\n.navbar .navbar-contained-action:hover:not(:disabled)",
    );
    assert!(hover.contains("background: var(--accent-hover)"));
    assert!(hover.contains("inset 0 0 0 5px var(--btn-edge)"));
    let pressed = rule(".btn-primary:active:not(:disabled),\n.navbar .navbar-contained-action:active:not(:disabled)");
    assert!(pressed.contains("box-shadow: var(--elevation-inset)"));

    let navbar_sizing = navbar_rule(".navbar .navbar-contained-action");
    assert!(navbar_sizing.contains("border: 0"));
    assert!(!navbar_sizing.contains("background:"));
    assert!(!navbar_sizing.contains("box-shadow:"));
    assert!(!CSS.contains(".navbar .navbar-contained-action:hover:not(:disabled) { box-shadow:"));
    assert!(!CSS.contains(".navbar .navbar-contained-action:active:not(:disabled) { box-shadow:"));
    assert!(!CSS.contains(".image-editor__primary-button {"));
    assert!(!CSS.contains(".image-editor__primary-button:hover"));
    assert!(!CSS.contains(".image-editor__primary-button:active"));
    assert!(CSS.contains(".navbar :is(a, button, input):focus-visible"));
    assert!(CSS.contains(
        ".navbar .navbar-contained-action { border: 1px solid CanvasText; box-shadow: none; }"
    ));
}

#[test]
fn navbar_contained_actions_keep_comfortable_padding() {
    let action = navbar_rule(".navbar .navbar-contained-action");
    assert!(action.contains("min-height: 48px"));
    assert!(action.contains("padding: 10px 18px"));

    let icon = rule(".navbar .navbar-theme-toggle.navbar-contained-action");
    assert!(icon.contains("min-width: 48px"));
    assert!(icon.contains("padding: 10px"));
}

#[test]
fn navbar_search_keeps_inset_depth_without_a_visible_border() {
    let header = navbar_rule(".navigation-search--header");
    assert!(header.contains("border: 0"));
    assert!(navbar_rule(".navigation-search").contains("box-shadow: var(--elevation-inset)"));
    assert!(navbar_rule(".navigation-search input").contains("border: 0"));
    assert!(CSS.contains(".navbar :is(a, button, input):focus-visible"));
    assert!(CSS.contains(".navbar, .navigation-search, .navbar-link--current { border: 1px solid CanvasText; box-shadow: none; }"));
}

#[test]
fn navbar_search_focus_is_visible_without_reintroducing_an_outline() {
    let focused_surface = navbar_rule(".navbar .navigation-search--header:focus-within");
    assert!(focused_surface
        .contains("background: color-mix(in srgb, var(--neumo-surface) 88%, var(--accent) 12%)"));
    let focused_input = navbar_rule(".navbar .navigation-search--header input:focus-visible");
    assert!(focused_input.contains("outline: none"));
    let focused_icon = navbar_rule(".navbar .navigation-search--header:focus-within button");
    assert!(focused_icon.contains("color: var(--accent-ink)"));
}

#[test]
fn text_fields_share_borderless_inset_material_and_non_outline_focus() {
    assert!(!INPUT.contains("outline: \"none\""));
    let fields = rule(".input:is(input, textarea),\n.landing-search input,\n.search-page input:not([type=\"date\"])");
    assert!(fields.contains("border: 0"));
    assert!(fields.contains("background: var(--neumo-surface)"));
    assert!(fields.contains("box-shadow: var(--elevation-inset)"));
    let focus = rule(".input:is(input, textarea):focus-visible,\n.landing-search input:focus-visible,\n.search-page input:not([type=\"date\"]):focus-visible");
    assert!(focus.contains("outline: none"));
    assert!(focus.contains("color-mix(in srgb, var(--neumo-surface) 88%, var(--accent) 12%)"));
    assert!(rule(".input::placeholder").contains("var(--field-placeholder)"));
    assert!(navbar_rule(".navigation-search").contains("border: 0"));
    assert!(rule(".explore-search .input").contains("border: 0"));
    assert!(rule(".recipe-scaler__input").contains("border: 0"));
    assert!(rule(".recipe-scaler__input:focus").contains("outline: none"));
    assert!(!rule(".recipe-scaler__input:focus").contains("0 0 0 2px"));
    assert!(rule("select.input").contains("border: 1px solid var(--field-border)"));
    assert!(CSS.contains("outline: 2px solid Highlight !important"));
}

#[test]
fn shared_input_presentation_does_not_resize_page_owned_controls() {
    assert!(
        !rule(".input").contains("width: 100%"),
        "recipe visibility select uses the generic input class and must retain intrinsic width"
    );
    assert!(INPUT.contains("input--shared"));
    assert!(rule(".input--shared").contains("width: 100%"));
}

#[test]
fn motion_and_forced_colors_have_shared_fallbacks() {
    let reduced = CSS
        .rsplit_once("@media (prefers-reduced-motion: reduce)")
        .unwrap()
        .1;
    assert!(!reduced.contains(".bg-gradient-animated"));
    assert!(reduced.contains(".spinner"));
    assert!(reduced.contains("animation: none"));
    let forced = CSS.rsplit_once("@media (forced-colors: active)").unwrap().1;
    assert!(forced.contains(".btn"));
    assert!(forced.contains(".input"));
    assert!(forced.contains("CanvasText"));
    assert!(
        forced.contains("outline: 2px solid Highlight !important"),
        "legacy page inputs suppress outlines inline; forced colors removes their shadow fallback"
    );
}

#[test]
fn app_shell_uses_solid_base_background_without_animated_gradient() {
    let app_layout = include_str!("app_layout.rs");
    let mobile_css = include_str!("../../assets/mobile.css");
    assert!(!app_layout.contains("bg-gradient-animated"));
    assert!(!CSS.contains(".bg-gradient-animated"));
    assert!(!CSS.contains("@keyframes gradient-shift"));
    assert!(!mobile_css.contains("bg-gradient-animated"));
    assert!(rule("body").contains("background: var(--bg-base)"));
    assert!(rule(".main-content").contains("background: var(--bg-base)"));
    assert_eq!(token(rule(":root"), "--bg-base"), "#F6EFE3");
    assert_eq!(token(rule(".dark"), "--bg-base"), "#1E1C18");
}

#[test]
fn ordinary_modal_material_is_scoped_and_opaque_by_default() {
    let modal = rule(".modal-card:not(.modal-card--editor)");
    assert!(modal.contains("background: var(--overlay-opaque)"));
    assert!(modal.contains("border: 1px solid var(--overlay-border)"));
    assert!(modal.contains("box-shadow: var(--overlay-shadow)"));
    assert!(modal.contains("--text-secondary: var(--overlay-muted)"));
    assert!(modal.contains("overflow-y: auto"));
    assert!(modal.contains("max-height: calc(100dvh - 2 * var(--space-md))"));
    assert!(rule(".modal-card--editor").contains("background: var(--bg-base)"));
    assert!(rule(".glass").contains("background: var(--glass-fill)"));
    let supported = CSS
        .split_once(
            "@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))",
        )
        .unwrap()
        .1;
    assert!(supported.contains("background: var(--overlay-fill)"));
    assert!(supported.contains("backdrop-filter: var(--overlay-blur)"));
}

#[test]
fn modal_text_contrast_survives_extreme_underlays_in_both_themes() {
    for theme in [":root", ".dark"] {
        let block = rule(theme);
        let fill = token(block, "--overlay-fill");
        let channels: Vec<f64> = fill
            .strip_prefix("rgba(")
            .unwrap()
            .strip_suffix(')')
            .unwrap()
            .split(',')
            .map(|part| part.trim().parse().unwrap())
            .collect();
        assert_eq!(channels.len(), 4);
        assert!(channels[3] > 0.0 && channels[3] < 1.0);
        for underlay in [0.0, 255.0] {
            let composite: Vec<u8> = channels[..3]
                .iter()
                .map(|channel| {
                    (channel * channels[3] + underlay * (1.0 - channels[3])).round() as u8
                })
                .collect();
            let background = format!(
                "#{:02X}{:02X}{:02X}",
                composite[0], composite[1], composite[2]
            );
            for foreground in ["--text-primary", "--overlay-muted"] {
                assert!(
                    contrast(token(block, foreground), &background) >= 4.5,
                    "{theme} {foreground} on {background}"
                );
            }
        }
    }
}

#[test]
fn ordinary_modal_material_has_preference_and_system_fallbacks() {
    let transparency = CSS
        .rsplit_once("@media (prefers-reduced-transparency: reduce)")
        .unwrap()
        .1;
    assert!(transparency.contains(".modal-card:not(.modal-card--editor)"));
    assert!(transparency.contains("background: var(--overlay-opaque)"));
    assert!(transparency.contains("backdrop-filter: none"));
    let motion = CSS
        .rsplit_once("@media (prefers-reduced-motion: reduce)")
        .unwrap()
        .1;
    assert!(motion.contains(".modal-overlay"));
    assert!(motion.contains(".modal-card:not(.modal-card--editor)"));
    assert!(motion.contains("animation: none"));
    let forced = CSS.rsplit_once("@media (forced-colors: active)").unwrap().1;
    assert!(forced.contains(".modal-card:not(.modal-card--editor)"));
    assert!(forced.contains("background: Canvas"));
    assert!(forced.contains("--text-secondary: CanvasText"));
    assert!(forced.contains("border: 1px solid CanvasText"));
    assert!(forced.contains("backdrop-filter: none"));
}
