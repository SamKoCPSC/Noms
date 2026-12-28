"""Capture matching .webp screenshots for the new /how-to guide sections.

Generates:
  - assets/how-to/meal-plan.webp
  - assets/how-to/cooking-attempt.webp
  - assets/how-to/notifications.webp
  - assets/how-to/notification-preferences.webp
"""

import io
import pathlib
import sys
from PIL import Image
from playwright.sync_api import sync_playwright

REPO = pathlib.Path(__file__).resolve().parents[2]
OUT_DIR = REPO / "assets/how-to"

sys.path.insert(0, str(REPO / "scripts/landing"))
from capture_helpers import launch_chromium, serve_preview

BASE_HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    @font-face { font-family: Fredoka; font-style: normal; font-weight: 300 700; src: url('/assets/fonts/Fredoka.ttf') format('truetype'); }
    @font-face { font-family: Nunito; font-style: normal; font-weight: 200 1000; src: url('/assets/fonts/Nunito.ttf') format('truetype'); }
    html, body { margin: 0; padding: 0; background: var(--bg-base); }
  </style>
  <link rel="stylesheet" href="/assets/main.css" />
  <link rel="stylesheet" href="/assets/tailwind.css" />
  <link rel="stylesheet" href="/assets/brand/ui.css" />
  <link rel="stylesheet" href="/assets/meal-plan.css" />
  <link rel="stylesheet" href="/assets/recipe-detail.css" />
  <link rel="stylesheet" href="/assets/notifications.css" />
</head>
"""

MEAL_PLAN_HTML = BASE_HEAD + """
<body>
  <div id="shot" style="padding:24px 28px 28px;background:var(--bg-base);">
    <section class="meal-plan-page" style="padding-bottom:0;">
      <header style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="/assets/brand/icons-3d/pages/meal-plan.webp" alt="" width="44" height="44" />
          <div>
            <h1 style="margin:0;font:600 1.65rem/1.15 var(--font-display);color:var(--text-primary);">Meal Plan</h1>
            <p style="margin:2px 0 0;font-size:.9rem;color:var(--text-secondary);">Plan recipes across your week and build a grocery list in one click.</p>
          </div>
        </div>
        <div style="display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:var(--surface);border:1px solid var(--border-color);">
          <span style="padding:6px 14px;border-radius:999px;background:var(--bg-base);color:var(--accent-ink);font:700 .84rem var(--font-body);box-shadow:0 2px 5px rgba(0,0,0,.07);">Week</span>
          <span style="padding:6px 14px;border-radius:999px;color:var(--text-secondary);font:600 .84rem var(--font-body);">Month</span>
          <span style="padding:6px 14px;border-radius:999px;color:var(--text-secondary);font:600 .84rem var(--font-body);">Quarter</span>
          <span style="padding:6px 14px;border-radius:999px;color:var(--text-secondary);font:600 .84rem var(--font-body);">Year</span>
        </div>
      </header>

      <div class="meal-plan-toolbar">
        <div class="meal-plan-nav">
          <button type="button" class="btn btn-secondary" style="padding:7px 12px;font-size:.86rem;">← Prev</button>
          <span class="meal-plan-range">May 4 – May 10, 2026</span>
          <button type="button" class="btn btn-secondary" style="padding:7px 12px;font-size:.86rem;">Next →</button>
        </div>
        <div class="meal-plan-actions">
          <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:.86rem;">Customize slots</button>
          <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:.86rem;">Copy week</button>
          <button type="button" class="btn btn-primary" style="padding:7px 14px;font-size:.86rem;">Generate grocery list</button>
        </div>
      </div>

      <div class="meal-plan-grid" style="grid-template-columns:repeat(5,minmax(0,1fr));">
        <article class="meal-day meal-day--today">
          <div class="meal-day__head">
            <span class="meal-day__name">Mon</span>
            <span class="meal-day__today-pill">Today</span>
            <span class="meal-day__date">May 4</span>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Breakfast</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Weekend butter croissants</span><span class="meal-card__version">v2</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">2 servings · 80m</div>
            </div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Chili garlic oil noodles</span><span class="meal-card__version">v3</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">2 servings · 20m</div>
            </div>
          </div>
        </article>

        <article class="meal-day">
          <div class="meal-day__head"><span class="meal-day__name">Tue</span><span class="meal-day__date">May 5</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Lunch</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Miso mushroom ramen</span><span class="meal-card__version">v1</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">2 servings · 35m</div>
            </div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Fish tacos with pickled onions</span><span class="meal-card__version">v2</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">4 servings · 30m</div>
            </div>
          </div>
        </article>

        <article class="meal-day">
          <div class="meal-day__head"><span class="meal-day__name">Wed</span><span class="meal-day__date">May 6</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Caramelized onion &amp; mushroom burger</span><span class="meal-card__version">v4</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">4 servings · 40m</div>
            </div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Baking</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div style="padding:10px 6px;font-size:.78rem;color:var(--text-tertiary);text-align:center;">+ Add meal</div>
          </div>
        </article>

        <article class="meal-day">
          <div class="meal-day__head"><span class="meal-day__name">Thu</span><span class="meal-day__date">May 7</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Sticky Korean fried chicken</span><span class="meal-card__version">v2</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">4 servings · 35m</div>
            </div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dessert</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Brown-butter chocolate chip cookies</span><span class="meal-card__version">v2</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">12 cookies · 25m</div>
            </div>
          </div>
        </article>

        <article class="meal-day">
          <div class="meal-day__head"><span class="meal-day__name">Fri</span><span class="meal-day__date">May 8</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Creamy carbonara</span><span class="meal-card__version">v1</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">2 servings · 25m</div>
            </div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dessert</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card">
              <div class="meal-card__top"><span class="meal-card__title">Chocolate ganache layer cake</span><span class="meal-card__version">v1</span></div>
              <div style="font-size:.76rem;color:var(--text-secondary);">8 servings · 55m</div>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</body>
</html>
"""

ATTEMPT_HTML = BASE_HEAD + """
<body>
  <div id="shot" style="padding:24px;background:var(--bg-base);display:flex;justify-content:center;">
    <section class="recipe-discussion" style="width:100%;max-width:560px;margin:0;">
      <form class="modal-card attempt-form" style="margin:0;padding:24px 26px;border-radius:22px;background:var(--neumo-surface);box-shadow:var(--elevation-raised);border:1px solid var(--border-color);display:flex;flex-direction:column;gap:16px;">
        <div class="attempt-row" style="display:flex;align-items:center;justify-content:space-between;">
          <h2 style="margin:0;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 16v-3a5 5 0 0 1 1-10 6 6 0 0 1 10 0 5 5 0 0 1 1 10v3M6 16h12v5H6zM12 16v-5M9 16l-1-4M15 16l1-4" />
            </svg>
            I made this
          </h2>
          <button type="button" class="discussion-action" style="border:0;background:transparent;font-size:1.1rem;color:var(--text-secondary);">✕</button>
        </div>
        <p class="attempt-title" style="margin:0;color:var(--text-secondary);">Brown-butter chocolate chip cookies</p>
        <label class="attempt-row" style="display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:700;font-size:.92rem;color:var(--text-primary);">
          Version you cooked
          <select style="padding:8px 14px;border-radius:12px;border:1px solid var(--border-color);background:var(--bg-base);color:var(--text-primary);font:600 .9rem var(--font-body);">
            <option selected>Version 2 · Current</option>
            <option>Version 1</option>
          </select>
        </label>
        <label style="display:flex;flex-direction:column;gap:8px;font-weight:700;font-size:.92rem;color:var(--text-primary);">
          How did it turn out?
          <textarea style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1px solid var(--border-color);background:var(--bg-base);color:var(--text-primary);font:400 .94rem/1.5 var(--font-body);resize:none;" rows="4">Chilled the dough overnight and topped each cookie with a pinch of flaky sea salt right out of the oven. Crisp edges, soft centers, and the browned butter aroma was unreal.</textarea>
        </label>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="attempt-label" style="font-weight:700;font-size:.9rem;color:var(--text-primary);">Photos <span style="font-weight:600;color:var(--text-secondary);">Optional · 1 of 5</span></div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="position:relative;width:112px;height:84px;border-radius:12px;overflow:hidden;border:1px solid var(--border-color);">
              <img src="/crops/cookies.webp" alt="Freshly baked cookies" style="width:100%;height:100%;object-fit:cover;display:block;" />
            </div>
            <div style="width:112px;height:84px;border-radius:12px;border:1.5px dashed var(--border-color);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--text-secondary);font-size:.78rem;font-weight:700;">
              <span>+ Add photo</span>
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;padding-top:4px;">
          <button type="button" class="btn btn-secondary" style="padding:9px 16px;font-size:.9rem;">Cancel</button>
          <button type="button" class="btn btn-primary" style="padding:9px 18px;font-size:.9rem;">Share attempt</button>
        </div>
      </form>
    </section>
  </div>
</body>
</html>
"""

NOTIFICATIONS_HTML = BASE_HEAD + """
<body>
  <div id="shot" style="padding:24px 28px 28px;background:var(--bg-base);">
    <section class="notif-page" style="display:flex;flex-direction:column;gap:18px;max-width:860px;margin:0 auto;">
      <header class="notif-page__head">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="/assets/brand/icons-3d/pages/notifications.webp" alt="" width="44" height="44" />
          <div>
            <h1 style="margin:0;font:600 1.65rem/1.15 var(--font-display);color:var(--text-primary);">Notifications</h1>
            <p class="notif-page__sub">Comments, replies, cooking attempts, forks, and unlocked stickers.</p>
          </div>
        </div>
        <div class="notif-page__actions">
          <button type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:.86rem;">Mark all read</button>
          <button type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:.86rem;">Notification settings</button>
        </div>
      </header>

      <div class="notif-filter-bar" role="group">
        <button type="button" class="notif-filter-tab notif-filter-tab--active">All</button>
        <button type="button" class="notif-filter-tab">Unread <span class="notif-filter-count">2</span></button>
      </div>

      <div class="notif-list">
        <article class="neumo-card notif-card notif-card--unread">
          <span class="notif-card__icon" aria-hidden="true">👩‍🍳</span>
          <div class="notif-card__main">
            <div class="notif-card__meta">
              <span class="notif-kind-pill">Cooking attempt</span>
              <span class="notif-unread-pill">Unread</span>
              <span style="font-size:.8rem;color:var(--text-secondary);">12m ago</span>
            </div>
            <h3 class="notif-card__title">Juniper shared a cooking attempt on Brown-butter chocolate chip cookies</h3>
            <p class="notif-card__body">“Chilled the dough overnight and topped each cookie with flaky sea salt — crisp edges and soft centers!”</p>
            <div class="notif-card__actions">
              <span class="btn btn-secondary">Open →</span>
              <span class="btn btn-secondary">Mark read</span>
              <span class="btn btn-secondary">Remove</span>
            </div>
          </div>
        </article>

        <article class="neumo-card notif-card notif-card--unread">
          <span class="notif-card__icon" aria-hidden="true">🍴</span>
          <div class="notif-card__main">
            <div class="notif-card__meta">
              <span class="notif-kind-pill">Recipe fork</span>
              <span class="notif-unread-pill">Unread</span>
              <span style="font-size:.8rem;color:var(--text-secondary);">2h ago</span>
            </div>
            <h3 class="notif-card__title">Robin published a variation of Chili garlic oil noodles</h3>
            <p class="notif-card__body">“Chili garlic oil noodles with toasted sesame &amp; bok choy”</p>
            <div class="notif-card__actions">
              <span class="btn btn-secondary">Open →</span>
              <span class="btn btn-secondary">Mark read</span>
              <span class="btn btn-secondary">Remove</span>
            </div>
          </div>
        </article>

        <article class="neumo-card notif-card">
          <span class="notif-card__icon" aria-hidden="true">⭐</span>
          <div class="notif-card__main">
            <div class="notif-card__meta">
              <span class="notif-kind-pill">Achievement</span>
              <span style="font-size:.8rem;color:var(--text-secondary);">Yesterday</span>
            </div>
            <h3 class="notif-card__title">You unlocked the Weekend Baker sticker!</h3>
            <p class="notif-card__body">Added to your Sticker Book after publishing 5 baking recipes.</p>
          </div>
        </article>
      </div>
    </section>
  </div>
</body>
</html>
"""

PREFS_HTML = BASE_HEAD + """
<body>
  <div id="shot" style="padding:24px 28px 28px;background:var(--bg-base);">
    <section style="display:flex;flex-direction:column;gap:18px;max-width:820px;margin:0 auto;">
      <header class="notif-settings-head">
        <div>
          <h1 style="margin:0;font:600 1.6rem/1.15 var(--font-display);color:var(--text-primary);">Notification settings</h1>
          <p class="notif-page__sub">Choose which notifications appear in your inbox. Changes save automatically.</p>
        </div>
        <button type="button" class="btn btn-secondary" style="padding:8px 16px;font-size:.88rem;">Open inbox</button>
      </header>

      <div class="neumo-card notif-settings-card">
        <h2>In-app notifications</h2>
        <p class="notif-settings-desc">Shown in the navigation bell menu and your Notifications inbox.</p>
        <div class="notif-toggle-list">
          <div class="notif-toggle-row">
            <div class="notif-toggle-text">
              <span class="notif-toggle-title">Recipe comments, replies, and cooking attempts</span>
              <p class="notif-toggle-desc">When someone comments on your recipe, replies to your comment, or shares a cooking attempt.</p>
            </div>
            <button type="button" role="switch" aria-checked="true" class="notif-switch notif-switch--on"><span class="notif-switch__thumb"></span></button>
          </div>
          <div class="notif-toggle-row">
            <div class="notif-toggle-text">
              <span class="notif-toggle-title">Recipe forks</span>
              <p class="notif-toggle-desc">When another member publishes a public or unlisted fork of your recipe.</p>
            </div>
            <button type="button" role="switch" aria-checked="true" class="notif-switch notif-switch--on"><span class="notif-switch__thumb"></span></button>
          </div>
          <div class="notif-toggle-row">
            <div class="notif-toggle-text">
              <span class="notif-toggle-title">Likes</span>
              <p class="notif-toggle-desc">When someone likes your recipe or comment.</p>
            </div>
            <button type="button" role="switch" aria-checked="true" class="notif-switch notif-switch--on"><span class="notif-switch__thumb"></span></button>
          </div>
          <div class="notif-toggle-row">
            <div class="notif-toggle-text">
              <span class="notif-toggle-title">Achievements &amp; stickers</span>
              <p class="notif-toggle-desc">When you unlock a new Noms sticker or cooking milestone.</p>
            </div>
            <button type="button" role="switch" aria-checked="true" class="notif-switch notif-switch--on"><span class="notif-switch__thumb"></span></button>
          </div>
        </div>
      </div>

      <div class="neumo-card notif-settings-card">
        <h2>Email notifications</h2>
        <p class="notif-settings-desc">Email delivery is coming next — your choices below are saved now and will apply automatically once email sends are enabled.</p>
        <div class="notif-toggle-list">
          <div class="notif-toggle-row">
            <div class="notif-toggle-text">
              <span class="notif-toggle-title">Email for recipe comments &amp; replies</span>
              <p class="notif-toggle-desc">Receive an email when someone comments on your recipe or replies to you.</p>
            </div>
            <button type="button" role="switch" aria-checked="true" class="notif-switch notif-switch--on"><span class="notif-switch__thumb"></span></button>
          </div>
          <div class="notif-toggle-row">
            <div class="notif-toggle-text">
              <span class="notif-toggle-title">Noms newsletter (opt-in)</span>
              <p class="notif-toggle-desc">Occasional seasonal recipes and feature highlights by email.</p>
            </div>
            <button type="button" role="switch" aria-checked="false" class="notif-switch"><span class="notif-switch__thumb"></span></button>
          </div>
        </div>
      </div>
    </section>
  </div>
</body>
</html>
"""


def extract_cookies_crop() -> bytes:
    with Image.open(REPO / "assets/landing/discover.webp") as img:
        w, h = img.size
        crop = img.crop((int(w * 0.374), int(h * 0.885), int(w * 0.625), int(h * 0.998)))
        buf = io.BytesIO()
        crop.save(buf, format="WEBP", quality=92)
        return buf.getvalue()


def main():
    shots = [
        ("/meal-plan", MEAL_PLAN_HTML, 1120, 720, OUT_DIR / "meal-plan.webp"),
        ("/attempt", ATTEMPT_HTML, 620, 700, OUT_DIR / "cooking-attempt.webp"),
        ("/notifications", NOTIFICATIONS_HTML, 920, 720, OUT_DIR / "notifications.webp"),
        ("/prefs", PREFS_HTML, 880, 780, OUT_DIR / "notification-preferences.webp"),
    ]
    pages = {route: html for route, html, _, _, _ in shots}
    binaries = {"/crops/cookies.webp": ("image/webp", extract_cookies_crop())}

    with serve_preview(REPO, pages, binaries) as base_url, sync_playwright() as p:
        browser = launch_chromium(p)
        try:
            for route, _, width, height, out in shots:
                ctx = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=2)
                try:
                    page = ctx.new_page()
                    page.goto(f"{base_url}{route}", wait_until="networkidle")
                    page.evaluate("document.fonts.ready")
                    page.wait_for_timeout(250)
                    png_bytes = page.locator("#shot").screenshot()
                finally:
                    ctx.close()
                with Image.open(io.BytesIO(png_bytes)) as im:
                    # Downscale from 2x DPR to crisp 1x logical size matching existing assets/how-to/*.webp
                    w, h = im.size[0] // 2, im.size[1] // 2
                    im = im.resize((w, h), Image.Resampling.LANCZOS)
                    im.save(out, format="WEBP", quality=88, method=6)
                    print(f"Saved {out.relative_to(REPO)}: {w}x{h} ({out.stat().st_size:,} bytes)")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
