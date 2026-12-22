#!/usr/bin/env python3
"""Verify feature-guide bookmarks, screenshots and search against a running Noms app."""
import argparse
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def check(base, output):
    guide = base.rstrip("/") + "/how-to"
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path="/usr/bin/chromium")
        for width, height in [(1440, 1000), (390, 844), (320, 720)]:
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            page.goto(guide, wait_until="networkidle")
            page.evaluate("document.fonts.ready")
            expect(page.locator(".guide-chapter")).to_have_count(17)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            if output and width != 320:
                page.screenshot(path=str(output / f"guide-{width}.png"))

            search = page.get_by_label("Find a guide")
            search.fill("unmatchable")
            expect(page.get_by_role("status").filter(has_text="No matching")).to_be_visible()
            search.fill("0.75")
            expect(page.get_by_role("status").filter(has_text="matching guide")).to_have_text("1 matching guide")
            search.fill("butter")
            page.locator('.guide-results a[href="#butter-target"]').click()
            task = page.locator("#butter-target")
            expect(task).to_be_in_viewport()
            assert task.evaluate("node => node.closest('details').open")
            task.locator("img").evaluate("image => { image.loading = 'eager'; return image.decode(); }")
            if output and width != 320:
                task.evaluate("node => node.scrollIntoView({behavior: 'instant', block: 'start'})")
                page.screenshot(path=str(output / f"scaling-{width}.png"))

            task.get_by_role("button").click()
            expect(page.get_by_role("dialog")).to_be_visible()
            page.keyboard.press("Escape")
            expect(page.get_by_role("dialog")).to_have_count(0)
            search.fill("divided ingredients")
            page.locator('.guide-results a[href="#divided-ingredients"]').click()
            split = page.locator("#divided-ingredients")
            expect(split).to_be_in_viewport()
            expect(split).to_contain_text("Split evenly across 2 steps")
            assert split.evaluate("node => node.closest('details').open")
            for topic in ("divided-ingredients", "adjust-portion", "edit-split", "scaled-portions"):
                task = page.locator("#" + topic)
                task.evaluate("node => node.scrollIntoView({behavior: 'instant', block: 'start'})")
                task.locator("img").evaluate("image => { image.loading = 'eager'; return image.decode(); }")
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                if output:
                    page.screenshot(path=str(output / f"{topic}-{width}.png"))
            search.fill("use remaining")
            expect(page.locator('.guide-results a[href="#edit-split"]')).to_be_visible()
            search.fill("remove split")
            expect(page.get_by_role("status").filter(has_text="matching guide")).to_have_text("1 matching guide")
            page.locator('.guide-results a[href="#edit-split"]').click()
            breakdown = page.locator("#edit-split")
            expect(breakdown).to_be_in_viewport()
            breakdown.get_by_role("button").click()
            expect(page.get_by_role("dialog").get_by_role("img")).to_be_visible()
            page.keyboard.press("Escape")
            expect(page.get_by_role("dialog")).to_have_count(0)
            search.fill("visual recipe flow")
            page.locator('.guide-results a[href="#read-flow"]').click()
            diagram = page.locator("#read-flow")
            expect(diagram).to_be_in_viewport()
            expect(page.locator("#visual-flow .guide-shot img")).to_have_count(8)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            diagram.locator("img").evaluate("image => { image.loading = 'eager'; return image.decode(); }")
            if output and width != 320:
                diagram.evaluate("node => node.scrollIntoView({behavior: 'instant', block: 'start'})")
                page.screenshot(path=str(output / f"visual-flow-{width}.png"))
            diagram.get_by_role("button").click()
            expect(page.get_by_role("dialog").get_by_role("img")).to_be_visible()
            page.keyboard.press("Escape")
            expect(page.get_by_role("dialog")).to_have_count(0)

            page.goto(guide + "#divided-ingredients", wait_until="networkidle")
            split = page.locator("#divided-ingredients")
            expect(split).to_be_in_viewport()
            assert split.evaluate("node => node.closest('details').open")
            page.goto(guide + "#edit", wait_until="networkidle")
            expect(page.locator("#edit")).to_be_in_viewport()
            page.get_by_role("link", name="Save your first recipe", exact=True).click()
            expect(page.locator("#save-first")).to_be_in_viewport()
            assert page.evaluate("""() => Array.from(document.querySelectorAll('.feature-guide a[href^="#"]'))
                .every(link => document.querySelectorAll(link.hash).length === 1)""")
            if width == 1440:
                # Hidden chapters use lazy loading. Decode every illustration at least once.
                for chapter in page.locator("details.guide-chapter").all():
                    if not chapter.evaluate("node => node.open"):
                        chapter.locator("summary").click()
                assert page.locator(".guide-shot img").evaluate_all("""async images => {
                    await Promise.all(images.map(image => { image.loading = 'eager'; return image.decode(); }));
                    return images.every(image => image.naturalWidth === Number(image.getAttribute('width'))
                        && image.naturalHeight === Number(image.getAttribute('height')));
                }""")
            if width == 390:
                page.goto(guide, wait_until="networkidle")
                page.evaluate("document.documentElement.classList.add('dark')")
                expect(page.get_by_role("heading", name="How to use Noms")).to_be_visible()
                if output:
                    page.screenshot(path=str(output / "guide-dark.png"))
            page.close()

        page = browser.new_page(java_script_enabled=False)
        page.goto(guide + "#scale")
        expect(page.locator("#scale")).to_be_visible()
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", required=True, help="Base URL of the running app")
    parser.add_argument("--output", type=Path, help="Optional directory for desktop and mobile previews")
    args = parser.parse_args()
    if args.output:
        args.output.mkdir(parents=True, exist_ok=True)
    check(args.url, args.output)
