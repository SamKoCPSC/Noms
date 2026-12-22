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
        # Start with the two links intact but no portions. The published recipe
        # stays on the finished split for the signed-out reader screenshots.
        sugar = page.locator(".recipe-ingredient-editor").filter(has_text="Sugar")
        sugar.get_by_role("button", name="Edit split for Sugar").click()
        sugar.get_by_role("button", name="Remove split").click()
        expect(sugar.locator(".portion-editor")).to_have_count(0)
        page.mouse.move(0, 0)
        save(rows.nth(1), "flow-ingredients")

        crust = rows.first
        toggle = crust.get_by_role("button", name="Inputs for step 1", exact=True)
        toggle.click()
        page.mouse.move(0, 0)
        crust.get_by_role("searchbox").fill("sugar")
        divide = crust.get_by_role("button", name="Divide Sugar")
        expect(divide).to_have_text("Split evenly across 2 steps")
        expect(page.locator(".feedback-tooltip:visible")).to_have_count(0)
        save(crust, "flow-divide")
        divide.click()
        amount = crust.get_by_label("Sugar in step 1 amount in g")
        expect(amount).to_have_value("100")
        amount.fill("40")
        expect(crust).to_contain_text("60 g left")
        amount.blur()
        page.mouse.move(0, 0)
        save(crust, "flow-portion")
        toggle.click()

        sugar.get_by_role("button", name="Edit split for Sugar").click()
        sugar.get_by_role("button", name="Use remaining for Sugar in step 2").click()
        expect(sugar.get_by_label("Sugar in step 2 amount in g")).to_have_value("160")
        expect(sugar).to_contain_text("200 / 200 g allocated")
        expect(sugar).to_contain_text("Fully allocated")
        page.mouse.move(0, 0)
        save(sugar, "flow-breakdown")
        sugar.get_by_role("button", name="Done", exact=True).click()

        row = rows.nth(2)
        row.get_by_role("button", name="Inputs for step 3", exact=True).click()
        page.mouse.move(0, 0)
        row.get_by_role("searchbox").fill("cream")
        expect(row.locator(".flow-picker label")).to_have_count(3)
        expect(row.locator(".flow-picker :checked")).to_have_count(2)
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
        expect(flow.locator(".flow-food").filter(has_text="40 g Sugar")).to_have_count(1)
        expect(flow.locator(".flow-food").filter(has_text="160 g Sugar")).to_have_count(1)
        page.evaluate("document.fonts.ready")
        save(flow, "flow-diagram")

        page.set_viewport_size({"width": 390, "height": 640})
        page.get_by_role("button", name="Increase servings", exact=True).click()
        page.get_by_role("button", name="Start cooking", exact=True).click()
        cooking = page.locator(".mobile-cooking")
        expect(cooking.locator(".flow-sources")).to_contain_text("45 g Sugar")
        cooking.get_by_role("button", name="Next step").click()
        expect(cooking.locator(".flow-sources")).to_contain_text("180 g Sugar")
        cooking.locator("details summary").click()
        sugar_line = cooking.locator(".mobile-ingredient").filter(has_text="Sugar")
        expect(sugar_line.locator(".ingredient-quantity")).to_have_text("225 g")
        page.set_viewport_size({"width": 390, "height": 844})
        page.mouse.move(0, 0)
        save(cooking, "flow-scaled-sugar")
        cooking.locator("details summary").click()
        page.set_viewport_size({"width": 390, "height": 640})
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
