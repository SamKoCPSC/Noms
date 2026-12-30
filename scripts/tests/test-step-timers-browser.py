#!/usr/bin/env python3
"""Regression checks for step timers and per-step ingredient prep notes.

Run with NOMS_ENV=local and NOMS_TEST_SESSION set to a synthetic user's
noms_session cookie. Pass the loopback base URL (e.g. http://127.0.0.1:8080).
Requires Chromium/Chrome and Playwright.
"""
import argparse
import asyncio
import os
import re
import shutil
import uuid
from urllib.parse import urlsplit

from playwright.async_api import async_playwright, expect


def browser_executable():
    for candidate in (
        "/usr/bin/chromium",
        "/usr/bin/google-chrome",
        shutil.which("chromium"),
        shutil.which("google-chrome"),
    ):
        if candidate and os.path.exists(candidate):
            return candidate
    return None


async def check(page, base_url):
    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def field(name):
        return page.get_by_label(name, exact=True)

    suffix = uuid.uuid4().hex[:8]
    title = f"Timer Notes Test {suffix}"
    await page.goto(f"{base_url}/recipes/new", wait_until="networkidle")

    await field("Recipe name").fill(title)
    await button("+ Add Ingredient").click()
    await field("Ingredient 1 name").fill("Butter")
    await field("Ingredient 1 name").press("Escape")
    await field("Ingredient 1 amount").fill("150")
    await field("Ingredient 1 unit").fill("g")
    await field("Ingredient 1 unit").press("Enter")
    await button("Confirm Ingredient 1").click()

    await button("+ Add Step").click()
    await field("Method step 1").fill("Bake for 15–20 minutes until golden.")

    # Accept the one-click suggestion chip generated from the step text.
    suggestion = button("Add 15–20 min timer to step 1")
    await expect(suggestion).to_be_visible()
    await suggestion.click()
    await expect(page.locator(".timer-chip").filter(has_text="15–20 min")).to_be_visible()

    # Also add a labeled timer through the manual timer editor.
    await button("Timers for step 1").click()
    editor = page.locator(".timer-editor")
    await editor.get_by_label("Minimum duration for step 1", exact=True).fill("5")
    await editor.get_by_label("Timer label for step 1", exact=True).fill("Rest")
    await editor.get_by_role("button", name="Add timer", exact=True).click()
    await expect(page.locator(".timer-chip").filter(has_text="Rest · 5 min")).to_be_visible()

    # Link Butter with a per-step prep note.
    await button("Inputs for step 1").click()
    picker = page.locator(".flow-picker")
    await picker.get_by_role("checkbox", name=re.compile("Butter")).check()
    await picker.get_by_placeholder("Step note (optional, e.g. melted)").fill("melted")
    await button("Inputs for step 1").click()
    await expect(page.locator(".flow-chip").first).to_contain_text("Butter · melted")

    # Publish via the two-step review dialog.
    await button("Review & publish").click()
    await page.get_by_role("dialog").get_by_role("button", name="Publish recipe", exact=True).click()
    await page.wait_for_url(re.compile(r"/recipes/[0-9a-f-]+$"))
    recipe_url = page.url

    # Published written method shows both structured timers and the prep note.
    await expect(page.locator(".step-portions")).to_contain_text("150 g Butter · melted")
    timer_pill = page.locator(".step-timer-pill").filter(has_text="Rest · 5 min")
    await expect(timer_pill).to_be_visible()
    await expect(page.locator(".step-timer-pill").filter(has_text="15–20 min")).to_be_visible()

    # Start the timer and confirm the persistent bar survives a full reload.
    await timer_pill.click()
    bar = page.locator(".active-timer-bar")
    await expect(bar).to_be_visible()
    await expect(bar).to_contain_text("Step 1 · Rest")
    await page.reload(wait_until="domcontentloaded")
    await expect(bar).to_be_visible()
    await expect(bar).to_contain_text("Step 1 · Rest")

    # Exercise pause, +1 min, mute, and reset controls via accessible labels.
    await bar.get_by_role("button", name="Pause Step 1 · Rest", exact=True).click()
    await expect(bar).to_contain_text("Paused")
    await bar.get_by_role("button", name="Add 1 minute to Step 1 · Rest", exact=True).click()
    await bar.get_by_role("button", name="Mute timer chime", exact=True).click()
    await expect(bar.get_by_role("button", name="Unmute timer chime", exact=True)).to_be_visible()
    await bar.get_by_role("button", name="Reset Step 1 · Rest", exact=True).click()

    # Mobile cooking mode mounts the in-modal timer bar inside the top-layer dialog.
    await page.set_viewport_size({"width": 390, "height": 844})
    await button("Start cooking").click()
    modal = page.locator(".mobile-cooking")
    await expect(modal).to_be_visible()
    await expect(modal.locator(".active-timer-bar--modal")).to_be_visible()
    await expect(modal).to_contain_text("150 g Butter · melted")
    await modal.get_by_role("button", name="Close", exact=True).click()

    # Clean up the active timer from localStorage via Dismiss.
    await bar.get_by_role("button", name="Dismiss Step 1 · Rest", exact=True).click()
    await expect(bar).to_have_count(0)
    print(f"PASS step timers and prep notes end-to-end on {recipe_url}")


async def main(args):
    url = urlsplit(args.base_url)
    if os.environ.get("NOMS_ENV") != "local" or url.hostname not in {"localhost", "127.0.0.1", "::1"}:
        raise ValueError("Use a loopback development app with NOMS_ENV=local")
    expect.set_options(timeout=20000)
    launch_kwargs = {}
    executable = browser_executable()
    if executable:
        launch_kwargs["executable_path"] = executable
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(**launch_kwargs)
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        page.set_default_timeout(60000)
        await page.context.add_cookies([
            dict(
                name="noms_session",
                value=os.environ["NOMS_TEST_SESSION"],
                url=f"{url.scheme}://{url.netloc}/",
            )
        ])
        try:
            await check(page, args.base_url.rstrip("/"))
        finally:
            await browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base_url", help="Loopback Noms base URL, e.g. http://127.0.0.1:8080")
    asyncio.run(main(parser.parse_args()))
