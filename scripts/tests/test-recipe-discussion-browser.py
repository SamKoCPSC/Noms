#!/usr/bin/env python3
"""Regression checks for discussion saves on a disposable local recipe.

Run with NOMS_ENV=local and NOMS_TEST_SESSION set to a synthetic user's
noms_session cookie. Pass a loopback public recipe URL with at least two
versions and optionally two image paths. Requires Chromium and Playwright.
"""
import argparse
import asyncio
import os
import re
import uuid
from contextlib import asynccontextmanager
from urllib.parse import urlsplit

from playwright.async_api import async_playwright, expect


CHANGE = re.compile(r"/api/change\d*(?:\?.*)?$")


@asynccontextmanager
async def hold_response(page):
    """Let the server commit, then delay delivery until the view has changed."""
    ready = asyncio.Event()
    release = asyncio.Event()

    async def hold(route):
        response = await route.fetch()
        assert response.ok, response.status
        ready.set()
        await release.wait()
        await route.fulfill(response=response)

    await page.route(CHANGE, hold, times=1)
    try:
        yield ready
    finally:
        release.set()


async def check(page, args):
    note = f"Chilled overnight {uuid.uuid4().hex[:8]}"
    reply = f"Next time I will try less salt {uuid.uuid4().hex[:8]}"
    await page.goto(args.recipe, wait_until="domcontentloaded")
    discussion = page.locator("#recipe-discussion")

    def button(name):
        return discussion.get_by_role("button", name=name, exact=True)

    await button("I made this").click()
    version = page.locator(".attempt-form select")
    assert int(await version.input_value()) > 1
    await version.select_option("1")
    await page.locator("#attempt-note").fill(note)
    if args.photos:
        await page.locator(".attempt-pick input").set_input_files(args.photos)
        await expect(page.locator(".attempt-uploads img")).to_have_count(2)
        await expect(button("Share attempt")).to_be_enabled()
    await button("Cancel").click()
    await button("I made this").click()
    await expect(version).to_have_value("1")
    await expect(page.locator("#attempt-note")).to_have_value(note)
    if args.photos:
        await expect(page.locator(".attempt-uploads img")).to_have_count(2)
    await button("Share attempt").click()
    row = discussion.locator(".discussion-root").filter(has_text=note)
    link = row.locator("a.discussion-version")
    await expect(link).to_have_text("Version 1")
    await expect(link).to_have_attribute("href", urlsplit(args.recipe).path + "/versions/1")
    print("PASS reopened draft and published version link")

    tabs = discussion.locator(".discussion-tabs")
    await tabs.get_by_role("button", name=re.compile(r"^Made this")).click()
    tile = discussion.locator(".attempt-tile").filter(has_text=note)
    like = tile.locator(".discussion-like")
    await page.route(CHANGE, lambda route: route.fulfill(status=503), times=1)
    await like.click()
    await expect(tile.get_by_role("alert")).to_be_visible()
    await like.click()
    await expect(like).to_have_attribute("aria-pressed", "true")
    await expect(like).to_have_text("♥ 1")
    await expect(tile.get_by_role("alert")).to_have_count(0)
    print("PASS retry clears stale like error")

    await like.click()
    await expect(like).to_have_attribute("aria-pressed", "false")
    row_like = row.locator(".discussion-like").first
    async with hold_response(page) as ready:
        await like.click()
        await asyncio.wait_for(ready.wait(), 20)
        await button("List view").click()
        await expect(row_like).to_be_disabled()
    await expect(row_like).to_be_enabled()
    await expect(row_like).to_have_attribute("aria-pressed", "true")
    await expect(row_like).to_contain_text("Liked · 1")
    print("PASS like completes in list after leaving grid")

    total = discussion.locator(".recipe-engagement .discussion-like-count").filter(
        has_text=re.compile(r"^\d+ comments?$"))
    before = int((await total.inner_text()).split()[0])
    await row.get_by_role("button", name="Reply", exact=True).click()
    editor = row.get_by_label("Your reply")
    await editor.fill(reply)
    async with hold_response(page) as ready:
        await row.get_by_role("button", name="Publish").click()
        await asyncio.wait_for(ready.wait(), 20)
        await tabs.get_by_role("button", name=re.compile(r"^Comments")).click()
        await expect(row).to_have_count(0)
    await expect(total).to_have_text(re.compile(rf"^{before + 1} comments?$"))
    await tabs.get_by_role("button", name=re.compile(r"^All")).click()
    nested = row.locator(".discussion-nested").filter(has_text=reply)
    await expect(nested).to_have_count(1)
    await expect(editor).to_have_count(0)
    await row.get_by_role("button", name="Reply", exact=True).first.click()
    await expect(editor).to_have_value("")
    print("PASS reply saved once, count refreshed and draft cleared across filters")

    await nested.get_by_role("button", name="Delete").click()
    await expect(nested).to_have_count(0)
    await row.get_by_role("button", name="Delete").click()
    await expect(row).to_have_count(0)


async def main(args):
    url = urlsplit(args.recipe)
    if os.environ.get("NOMS_ENV") != "local" or url.hostname not in {"localhost", "127.0.0.1", "::1"}:
        raise ValueError("Use a loopback development app with NOMS_ENV=local")
    expect.set_options(timeout=20000)
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(executable_path="/usr/bin/chromium")
        page = await browser.new_page()
        page.set_default_timeout(60000)
        await page.context.add_cookies([dict(name="noms_session", value=os.environ["NOMS_TEST_SESSION"],
                                             url=f"{url.scheme}://{url.netloc}/")])
        try:
            await check(page, args)
        finally:
            await browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("recipe")
    parser.add_argument("--photos", nargs=2)
    asyncio.run(main(parser.parse_args()))
