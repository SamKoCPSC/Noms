"""Capture the visual flow walkthrough from a local app seeded with cheesecake.sql."""
import argparse
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

from capture import OUT, save

RECIPE = "/recipes/19acfa41-7289-48b0-ae50-68495593bdbe"


def capture_flow(base, owner_state):
    if urlsplit(base).hostname not in {"127.0.0.1", "localhost", "::1"}:
        raise ValueError("Use a local app seeded with the demo recipe.")
    OUT.mkdir(exist_ok=True)
    expect.set_options(timeout=60000)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path="/usr/bin/chromium")
        page = browser.new_page(storage_state=owner_state, viewport={"width": 1024, "height": 900},
                                reduced_motion="reduce", device_scale_factor=2)
        page.route("https://**/*", lambda route: route.abort())
        page.goto(base + RECIPE + "/edit", wait_until="networkidle", timeout=120000)
        rows = page.locator(".recipe-editor__step-row")
        expect(rows.nth(1)).to_contain_text("Cream cheese")
        page.evaluate("document.fonts.ready")
        save(rows.nth(1), "flow-ingredients")
        row = rows.nth(2)
        row.get_by_role("button", name="Inputs for step 3", exact=True).click()
        page.mouse.move(0, 0)
        row.get_by_role("searchbox").fill("cream")
        expect(row.locator(".flow-picker label")).to_have_count(2)
        expect(row.locator(".flow-picker :checked")).to_have_count(1)
        save(row, "flow-picker")

        page = browser.new_page(viewport={"width": 1440, "height": 1050},
                                reduced_motion="reduce", device_scale_factor=2)
        page.route("https://**/*", lambda route: route.abort())
        page.goto(base + RECIPE, wait_until="networkidle", timeout=120000)
        flow = page.locator(".method-flow")
        flow.locator("summary").click()
        flow.locator(".flow-step").filter(has_text="Step 5").click()
        page.mouse.move(0, 0)
        expect(flow.locator(".flow-focus")).to_contain_text("Step 1")
        page.evaluate("document.fonts.ready")
        save(flow, "flow-diagram")

        page.set_viewport_size({"width": 390, "height": 640})
        page.get_by_role("button", name="Increase servings", exact=True).click()
        page.get_by_role("button", name="Start cooking", exact=True).click()
        cooking = page.locator(".mobile-cooking")
        for _ in range(2):
            cooking.get_by_role("button", name="Next step").click()
        expect(cooking.locator(".flow-sources")).to_contain_text("202.5 g Sour cream")
        save(cooking, "flow-cooking")
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base")
    parser.add_argument("--owner-state", required=True, help="Local Playwright storage state for the sample cook")
    args = parser.parse_args()
    capture_flow(args.base.rstrip("/"), args.owner_state)
