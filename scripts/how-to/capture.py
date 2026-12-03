"""Capture the public cookie walkthrough. Seed a disposable local app with cookies.sql first."""
import argparse
from io import BytesIO
from pathlib import Path
from urllib.parse import urlsplit

from PIL import Image
from playwright.sync_api import sync_playwright, expect

OUT = Path(__file__).resolve().parents[2] / "assets/how-to"
RECIPE = "/recipes/a14f2cb8-7014-4e5b-8ddd-d310d130f9ac"


def save(locator, name):
    locator.scroll_into_view_if_needed()
    with Image.open(BytesIO(locator.screenshot(animations="disabled", style=".navbar, .mobile-bottom-nav {visibility:hidden!important}"))) as image:
        # These desktop rows span the content column; the controls occupy its left edge.
        crop_width = {"visibility": 720, "cook-profile": 445}.get(name, image.width)
        image.crop((0, 0, min(crop_width, image.width), image.height)).convert("RGB").save(
            OUT / f"{name}.webp", quality=89, method=6)



def capture(base, owner_state):
    if urlsplit(base).hostname not in {"127.0.0.1", "localhost", "::1"}:
        raise ValueError("Use a local app seeded with the demo recipe.")
    expect.set_options(timeout=60000)
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path="/usr/bin/chromium")
        page = browser.new_page(viewport={"width": 1240, "height": 920},
                                reduced_motion="reduce", device_scale_factor=1.5)
        page.goto(base + RECIPE)
        expect(page.get_by_role("heading", name="Brown-butter chocolate chip cookies").first).to_be_visible()
        page.evaluate("document.fonts.ready")
        scaler = page.locator(".recipe-scaler:visible").first
        ingredients = page.get_by_role("heading", name="Ingredients", exact=True).locator("..")
        save(ingredients, "cookie-ingredients")
        scaler.get_by_role("button", name="Scale Recipe").click()
        select = scaler.locator("select")
        select.select_option(label=next(t for t in select.locator("option").all_text_contents() if "butter" in t.lower()))
        scaler.get_by_label("Desired ingredient amount").fill("150")
        save(scaler, "cookie-target")
        scaler.get_by_role("button", name="Apply ingredient amount").click()
        result = scaler.get_by_role("heading", name="Scaled Ingredients").locator("..")
        expect(result).to_contain_text("225")
        save(result, "cookie-scaled")
        page.goto(base + "/u/penguini")
        expect(page.get_by_text("Brown-butter chocolate chip cookies").first).to_be_visible()
        save(page.locator(".user-profile__recipes").first, "cook-profile")
        page.goto(base + "/login")
        save(page.get_by_role("group", name="Sign-in providers"), "sign-in")
        if owner_state:
            owner = browser.new_context(storage_state=owner_state, viewport={"width": 1200, "height": 900},
                                        device_scale_factor=1.5, reduced_motion="reduce")
            page = owner.new_page()
            for route, selector, name in [
                ("/dashboard", ".dashboard-library", "library"),
                (RECIPE, ".recipe-detail__visibility-control", "visibility"),
                (RECIPE, "#recipe-history", "history"),
                (RECIPE + "/version-graph", ".recipe-version-graph__canvas-stage", "lineage"),
                (RECIPE + "/edit", ".recipe-editor__basics", "editor"),
                ("/settings/profile", ".user-settings__profile-grid", "settings"),
                ("/recipes/import", ".recipe-import__source", "import"),
            ]:
                page.goto(base + route)
                region = page.locator(selector).first
                expect(region).to_be_visible(timeout=20000)
                page.evaluate("document.fonts.ready")
                if name == "library":
                    expect(region).to_contain_text("Brown-butter chocolate chip cookies")
                if name == "history":
                    expect(region).to_contain_text("First bake")
                if name == "lineage":
                    expect(region.locator(".recipe-version-graph__canvas-node").first).to_be_visible()
                save(region, name)
            page.goto(base + RECIPE)
            page.get_by_role("button", name="View differences").first.click()
            comparison = page.locator("#recipe-difference-2")
            expect(comparison).to_contain_text("Brown the butter")
            save(comparison, "compare")
            old = page.locator(".recipe-album__version").filter(has_text="First bake").last
            expect(old.get_by_role("button", name="Restore")).to_be_visible()
            save(old, "restore")
            old.get_by_role("button", name="Restore").click()
            expect(page.locator("#recipe-history .recipe-album__version").first).to_contain_text("v3", timeout=20000)
            save(page.locator("#recipe-history"), "restored")
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base")
    parser.add_argument("--owner-state", help="Local Playwright storage state for the synthetic recipe owner")
    args = parser.parse_args()
    capture(args.base.rstrip("/"), args.owner_state)
