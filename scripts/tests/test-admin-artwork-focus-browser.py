#!/usr/bin/env python3
"""Check a local /admin/artwork page with admin access and at least 61 entries."""
import argparse
import asyncio
from urllib.parse import urlsplit

from playwright.async_api import async_playwright, expect


async def check(page):
    paging = page.locator(".art-paging")
    forward = paging.get_by_role("button", name="Next")
    back = paging.get_by_role("button", name="Previous")
    search = page.get_by_role("searchbox", name="Search artwork")
    await expect(forward).to_be_enabled()

    # Use the keyboard directly. Locator.press() would silently refocus the button.
    await forward.focus()
    await page.keyboard.press("Enter")
    await expect(paging).to_contain_text("21–40")
    await expect(forward).to_be_focused()
    await page.keyboard.press("Enter")
    await expect(paging).to_contain_text("41–60")
    await expect(forward).to_be_focused()

    await page.keyboard.press("Shift+Tab")
    await expect(back).to_be_focused()
    await page.keyboard.press("Enter")
    await expect(paging).to_contain_text("21–40")
    await expect(back).to_be_focused()
    await page.keyboard.press("Enter")
    await expect(paging).to_contain_text("1–20")
    await expect(back).to_be_disabled()
    await expect(back).not_to_be_focused()
    await expect(forward).not_to_be_focused()

    # Hold the next request so the user can move focus before the page arrives.
    release = asyncio.Event()

    async def hold(route):
        if route.request.resource_type in {"fetch", "xhr"}:
            await release.wait()
        await route.continue_()

    await page.route("**/*", hold)
    for blur, expected in [(False, "21–40"), (True, "41–60")]:
        release.clear()
        try:
            await forward.focus()
            await page.keyboard.press("Enter")
            await expect(page.get_by_text("Loading artwork…")).to_be_visible()
            await expect(paging).to_have_count(0)
            await search.focus()
            if blur:
                await search.blur()
        finally:
            release.set()
        await expect(paging).to_contain_text(expected)
        if blur:
            await expect(forward).not_to_be_focused()
        else:
            await expect(search).to_be_focused()

    status = page.get_by_role("group", name="Artwork status")
    published = status.get_by_role("button", name="Published")
    missing = status.get_by_role("button", name="Missing")
    loading = page.get_by_text("Loading artwork…")
    await published.focus()
    release.clear()
    try:
        await page.keyboard.press("Enter")
        await expect(loading).to_be_visible()
        await expect(paging).to_have_count(0)
        await expect(published).to_be_focused()
        await expect(published).to_have_attribute("aria-pressed", "true")
    finally:
        release.set()
    await expect(paging).to_be_visible()
    await expect(published).to_be_focused()
    await page.keyboard.press("Tab")
    await expect(missing).to_be_focused()

    release.clear()
    try:
        await page.keyboard.press("Enter")
        await expect(loading).to_be_visible()
        await search.focus()
    finally:
        release.set()
    await expect(paging).to_be_visible()
    await expect(missing).to_have_attribute("aria-pressed", "true")
    await expect(search).to_be_focused()


async def main(args):
    if urlsplit(args.url).hostname not in {"localhost", "127.0.0.1", "::1"}:
        raise ValueError("Use a loopback URL for this local test")
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=args.chromium)
        page = await browser.new_page(storage_state=args.storage_state)
        await page.goto(args.url)
        await check(page)
        await browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="http://127.0.0.1:8080/admin/artwork")
    parser.add_argument("--storage-state", help="Private local admin Playwright state file")
    parser.add_argument("--chromium")
    asyncio.run(main(parser.parse_args()))
