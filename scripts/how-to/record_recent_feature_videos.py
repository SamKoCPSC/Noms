"""Record and encode looping UI preview videos for the new /how-to sections.

Generates compact, loop-friendly H.264 MP4s matching their .webp posters:
  - assets/how-to/meal-plan.mp4 (1120x580)
  - assets/how-to/cooking-attempt.mp4 (620x600)
  - assets/how-to/notifications.mp4 (920x704)
  - assets/how-to/notification-preferences.mp4 (880x846)
"""

import io
import pathlib
import sys
import tempfile
from PIL import Image
from playwright.sync_api import sync_playwright

REPO = pathlib.Path(__file__).resolve().parents[2]
OUT_DIR = REPO / "assets/how-to"

sys.path.insert(0, str(REPO / "scripts/landing"))
from capture_helpers import (
    CURSOR_HTML,
    build_head,
    glide_click,
    glide_type,
    launch_chromium,
    record_clip,
    serve_preview,
)

SHARED_HEAD = build_head(
    "/assets/main.css",
    "/assets/tailwind.css",
    "/assets/brand/ui.css",
    "/assets/meal-plan.css",
    "/assets/recipe-detail.css",
    "/assets/notifications.css",
)

MEAL_PLAN_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px 24px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="meal-plan-page" style="padding-bottom:0;gap:14px;">
      <header style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="/assets/brand/icons-3d/pages/meal-plan.webp" alt="" width="44" height="44" />
          <div>
            <h1 style="margin:0;font:600 1.65rem/1.15 var(--font-display);color:var(--text-primary);">Meal Plan</h1>
            <p style="margin:2px 0 0;font-size:.9rem;color:var(--text-secondary);">Plan recipes across your week and build a grocery list in one click.</p>
          </div>
        </div>
        <div style="display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:var(--surface);border:1px solid var(--border-color);">
          <button id="tab-week" type="button" style="border:0;cursor:pointer;padding:6px 14px;border-radius:999px;background:var(--bg-base);color:var(--accent-ink);font:700 .84rem var(--font-body);box-shadow:0 2px 5px rgba(0,0,0,.07);">Week</button>
          <button id="tab-month" type="button" style="border:0;cursor:pointer;padding:6px 14px;border-radius:999px;background:transparent;color:var(--text-secondary);font:600 .84rem var(--font-body);">Month</button>
          <span style="padding:6px 14px;border-radius:999px;color:var(--text-secondary);font:600 .84rem var(--font-body);">Quarter</span>
          <span style="padding:6px 14px;border-radius:999px;color:var(--text-secondary);font:600 .84rem var(--font-body);">Year</span>
        </div>
      </header>

      <div class="meal-plan-toolbar">
        <div class="meal-plan-nav">
          <button type="button" class="btn btn-secondary" style="padding:7px 12px;font-size:.86rem;">← Prev</button>
          <span id="range-label" class="meal-plan-range">May 4 – May 10, 2026</span>
          <button type="button" class="btn btn-secondary" style="padding:7px 12px;font-size:.86rem;">Next →</button>
        </div>
        <div class="meal-plan-actions">
          <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:.86rem;">Customize slots</button>
          <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:.86rem;">Copy week</button>
          <button id="gen-grocery" type="button" class="btn btn-primary" style="padding:7px 14px;font-size:.86rem;">Generate grocery list</button>
        </div>
      </div>

      <div id="grocery-banner" class="meal-plan-banner" style="display:none;border-color:color-mix(in srgb,var(--accent) 40%,transparent);background:color-mix(in srgb,var(--accent) 12%,var(--surface));">
        <strong>Ready for grocery builder:</strong> 10 planned recipes combined (up to 90-day range supported).
      </div>

      <div id="week-grid" class="meal-plan-grid" style="grid-template-columns:repeat(5,minmax(0,1fr));">
        <article class="meal-day meal-day--today">
          <div class="meal-day__head"><span class="meal-day__name">Mon</span><span class="meal-day__today-pill">Today</span><span class="meal-day__date">May 4</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Breakfast</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Weekend butter croissants</span><span class="meal-card__version">v2</span></div><div style="font-size:.76rem;color:var(--text-secondary);">2 servings · 80m</div></div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Chili garlic oil noodles</span><span class="meal-card__version">v3</span></div><div style="font-size:.76rem;color:var(--text-secondary);">2 servings · 20m</div></div>
          </div>
        </article>
        <article class="meal-day">
          <div class="meal-day__head"><span class="meal-day__name">Tue</span><span class="meal-day__date">May 5</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Lunch</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Miso mushroom ramen</span><span class="meal-card__version">v1</span></div><div style="font-size:.76rem;color:var(--text-secondary);">2 servings · 35m</div></div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Fish tacos with pickled onions</span><span class="meal-card__version">v2</span></div><div style="font-size:.76rem;color:var(--text-secondary);">4 servings · 30m</div></div>
          </div>
        </article>
        <article class="meal-day">
          <div class="meal-day__head"><span class="meal-day__name">Wed</span><span class="meal-day__date">May 6</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Caramelized onion &amp; mushroom burger</span><span class="meal-card__version">v4</span></div><div style="font-size:.76rem;color:var(--text-secondary);">4 servings · 40m</div></div>
          </div>
          <div id="wed-baking" class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Baking</span><button id="add-wed-baking" type="button" style="border:0;background:transparent;cursor:pointer;font-size:.78rem;color:var(--accent-ink);font-weight:700;padding:0;">+ Add</button></div>
            <div id="wed-baking-empty" style="padding:10px 6px;font-size:.78rem;color:var(--text-tertiary);text-align:center;">+ Add meal</div>
          </div>
        </article>
        <article class="meal-day">
          <div class="meal-day__head"><span class="meal-day__name">Thu</span><span class="meal-day__date">May 7</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Sticky Korean fried chicken</span><span class="meal-card__version">v2</span></div><div style="font-size:.76rem;color:var(--text-secondary);">4 servings · 35m</div></div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dessert</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Brown-butter chocolate chip cookies</span><span class="meal-card__version">v2</span></div><div style="font-size:.76rem;color:var(--text-secondary);">12 cookies · 25m</div></div>
          </div>
        </article>
        <article class="meal-day">
          <div class="meal-day__head"><span class="meal-day__name">Fri</span><span class="meal-day__date">May 8</span></div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dinner</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Creamy carbonara</span><span class="meal-card__version">v1</span></div><div style="font-size:.76rem;color:var(--text-secondary);">2 servings · 25m</div></div>
          </div>
          <div class="meal-slot">
            <div class="meal-slot__header"><span class="meal-slot__label">Dessert</span><span style="font-size:.78rem;color:var(--accent-ink);font-weight:700;">+ Add</span></div>
            <div class="meal-card"><div class="meal-card__top"><span class="meal-card__title">Chocolate ganache layer cake</span><span class="meal-card__version">v1</span></div><div style="font-size:.76rem;color:var(--text-secondary);">8 servings · 55m</div></div>
          </div>
        </article>
      </div>

      <div id="month-grid" style="display:none;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;">
        <div class="meal-day" style="padding:10px;gap:6px;"><strong style="font-size:.82rem;">May 4</strong><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Croissants</span><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Chili noodles</span></div>
        <div class="meal-day" style="padding:10px;gap:6px;"><strong style="font-size:.82rem;">May 5</strong><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Miso ramen</span><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Fish tacos</span></div>
        <div class="meal-day" style="padding:10px;gap:6px;"><strong style="font-size:.82rem;">May 6</strong><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Mushroom burger</span></div>
        <div class="meal-day" style="padding:10px;gap:6px;"><strong style="font-size:.82rem;">May 7</strong><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Fried chicken</span><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Cookies</span></div>
        <div class="meal-day" style="padding:10px;gap:6px;"><strong style="font-size:.82rem;">May 8</strong><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Carbonara</span><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Layer cake</span></div>
        <div class="meal-day" style="padding:10px;gap:6px;"><strong style="font-size:.82rem;">May 9</strong><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Sourdough loaf</span></div>
        <div class="meal-day" style="padding:10px;gap:6px;"><strong style="font-size:.82rem;">May 10</strong><span style="font-size:.74rem;padding:4px 6px;border-radius:8px;background:var(--bg-base);">Tomato soup</span></div>
      </div>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    const tabWeek = document.getElementById('tab-week');
    const tabMonth = document.getElementById('tab-month');
    const weekGrid = document.getElementById('week-grid');
    const monthGrid = document.getElementById('month-grid');
    const rangeLabel = document.getElementById('range-label');
    function setTab(mode) {
      const isWeek = mode === 'week';
      weekGrid.style.display = isWeek ? 'grid' : 'none';
      monthGrid.style.display = isWeek ? 'none' : 'grid';
      rangeLabel.textContent = isWeek ? 'May 4 – May 10, 2026' : 'May 2026';
      tabWeek.style.background = isWeek ? 'var(--bg-base)' : 'transparent';
      tabWeek.style.color = isWeek ? 'var(--accent-ink)' : 'var(--text-secondary)';
      tabMonth.style.background = isWeek ? 'transparent' : 'var(--bg-base)';
      tabMonth.style.color = isWeek ? 'var(--text-secondary)' : 'var(--accent-ink)';
    }
    tabMonth.addEventListener('click', () => setTab('month'));
    tabWeek.addEventListener('click', () => setTab('week'));
    document.getElementById('add-wed-baking').addEventListener('click', () => {
      const empty = document.getElementById('wed-baking-empty');
      if (empty) empty.remove();
      const slot = document.getElementById('wed-baking');
      const card = document.createElement('div');
      card.className = 'meal-card';
      card.style.borderColor = 'var(--accent)';
      card.innerHTML = '<div class="meal-card__top"><span class="meal-card__title">Honey lemon tart</span><span class="meal-card__version">v1</span></div><div style="font-size:.76rem;color:var(--text-secondary);">6 servings · 45m</div>';
      slot.appendChild(card);
    });
    document.getElementById('gen-grocery').addEventListener('click', () => {
      document.getElementById('grocery-banner').style.display = 'flex';
    });
  </script>
</body>
</html>
"""

ATTEMPT_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;justify-content:center;align-items:flex-start;">
    <section class="recipe-discussion" style="width:100%;max-width:560px;margin:0;">
      <form class="modal-card attempt-form" style="margin:0;padding:22px 24px;border-radius:22px;background:var(--neumo-surface);box-shadow:var(--elevation-raised);border:1px solid var(--border-color);display:flex;flex-direction:column;gap:14px;">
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
          <textarea id="attempt-note" style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1px solid var(--border-color);background:var(--bg-base);color:var(--text-primary);font:400 .94rem/1.5 var(--font-body);resize:none;" rows="4">Chilled the dough overnight and topped each cookie with flaky sea salt.</textarea>
        </label>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="attempt-label" style="font-weight:700;font-size:.9rem;color:var(--text-primary);">Photos <span id="photo-count" style="font-weight:600;color:var(--text-secondary);">Optional · 1 of 5</span></div>
          <div id="photo-strip" style="display:flex;align-items:center;gap:12px;">
            <div style="width:112px;height:84px;border-radius:12px;overflow:hidden;border:1px solid var(--border-color);">
              <img src="/crops/cookies.webp" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" />
            </div>
            <button id="add-photo" type="button" style="width:112px;height:84px;border-radius:12px;border:1.5px dashed var(--border-color);background:transparent;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--text-secondary);font-size:.78rem;font-weight:700;">
              <span>+ Add photo</span>
            </button>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:4px;">
          <span id="attempt-status" style="font-size:.86rem;font-weight:700;color:var(--accent-ink);opacity:0;transition:opacity .2s ease;">Shared to Discussion!</span>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn btn-secondary" style="padding:9px 16px;font-size:.9rem;">Cancel</button>
            <button id="share-attempt" type="button" class="btn btn-primary" style="padding:9px 18px;font-size:.9rem;">Share attempt</button>
          </div>
        </div>
      </form>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('add-photo').addEventListener('click', () => {
      const strip = document.getElementById('photo-strip');
      const addBtn = document.getElementById('add-photo');
      const card = document.createElement('div');
      card.style.cssText = 'width:112px;height:84px;border-radius:12px;overflow:hidden;border:1px solid var(--accent);';
      card.innerHTML = '<img src="/crops/cookies.webp" alt="" style="width:100%;height:100%;object-fit:cover;transform:scale(1.12);display:block;" />';
      strip.insertBefore(card, addBtn);
      document.getElementById('photo-count').textContent = 'Optional · 2 of 5';
    });
    document.getElementById('share-attempt').addEventListener('click', () => {
      document.getElementById('attempt-status').style.opacity = '1';
      document.getElementById('share-attempt').textContent = 'Shared ✓';
    });
  </script>
</body>
</html>
"""

NOTIFICATIONS_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px 26px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="notif-page" style="display:flex;flex-direction:column;gap:16px;max-width:860px;margin:0 auto;">
      <header class="notif-page__head">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="/assets/brand/icons-3d/pages/notifications.webp" alt="" width="44" height="44" />
          <div>
            <h1 style="margin:0;font:600 1.65rem/1.15 var(--font-display);color:var(--text-primary);">Notifications</h1>
            <p class="notif-page__sub">Comments, replies, cooking attempts, forks, and unlocked stickers.</p>
          </div>
        </div>
        <div class="notif-page__actions">
          <button id="mark-all" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:.86rem;">Mark all read</button>
          <button type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:.86rem;">Notification settings</button>
        </div>
      </header>

      <div class="notif-filter-bar" role="group">
        <button id="filter-all" type="button" class="notif-filter-tab notif-filter-tab--active">All</button>
        <button id="filter-unread" type="button" class="notif-filter-tab">Unread <span id="unread-badge" class="notif-filter-count">2</span></button>
      </div>

      <div class="notif-list">
        <article id="n1" class="neumo-card notif-card notif-card--unread">
          <span class="notif-card__icon" aria-hidden="true">👩‍🍳</span>
          <div class="notif-card__main">
            <div class="notif-card__meta">
              <span class="notif-kind-pill">Cooking attempt</span>
              <span id="n1-pill" class="notif-unread-pill">Unread</span>
              <span style="font-size:.8rem;color:var(--text-secondary);">12m ago</span>
            </div>
            <h3 class="notif-card__title">Juniper shared a cooking attempt on Brown-butter chocolate chip cookies</h3>
            <p class="notif-card__body">“Chilled the dough overnight and topped each cookie with flaky sea salt — crisp edges and soft centers!”</p>
            <div class="notif-card__actions">
              <span class="btn btn-secondary">Open →</span>
              <button id="n1-read" type="button" class="btn btn-secondary">Mark read</button>
              <span class="btn btn-secondary">Remove</span>
            </div>
          </div>
        </article>

        <article id="n2" class="neumo-card notif-card notif-card--unread">
          <span class="notif-card__icon" aria-hidden="true">🍴</span>
          <div class="notif-card__main">
            <div class="notif-card__meta">
              <span class="notif-kind-pill">Recipe fork</span>
              <span id="n2-pill" class="notif-unread-pill">Unread</span>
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

        <article id="n3" class="neumo-card notif-card">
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
""" + CURSOR_HTML + """
  <script>
    let unread = 2;
    const badge = document.getElementById('unread-badge');
    const fAll = document.getElementById('filter-all');
    const fUnread = document.getElementById('filter-unread');
    function syncBadge() {
      badge.textContent = String(unread);
      badge.style.display = unread > 0 ? 'inline-block' : 'none';
    }
    fUnread.addEventListener('click', () => {
      fUnread.classList.add('notif-filter-tab--active');
      fAll.classList.remove('notif-filter-tab--active');
      document.getElementById('n3').style.display = 'none';
    });
    fAll.addEventListener('click', () => {
      fAll.classList.add('notif-filter-tab--active');
      fUnread.classList.remove('notif-filter-tab--active');
      document.getElementById('n3').style.display = 'flex';
    });
    document.getElementById('n1-read').addEventListener('click', () => {
      const card = document.getElementById('n1');
      if (card.classList.contains('notif-card--unread')) {
        card.classList.remove('notif-card--unread');
        document.getElementById('n1-pill').remove();
        document.getElementById('n1-read').remove();
        unread = Math.max(0, unread - 1);
        syncBadge();
      }
    });
    document.getElementById('mark-all').addEventListener('click', () => {
      for (const id of ['n1', 'n2']) {
        document.getElementById(id).classList.remove('notif-card--unread');
        const pill = document.getElementById(id + '-pill');
        if (pill) pill.remove();
      }
      unread = 0;
      syncBadge();
    });
  </script>
</body>
</html>
"""

PREFS_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px 26px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section style="display:flex;flex-direction:column;gap:16px;max-width:820px;margin:0 auto;">
      <header class="notif-settings-head">
        <div>
          <h1 style="margin:0;font:600 1.6rem/1.15 var(--font-display);color:var(--text-primary);">Notification settings</h1>
          <p class="notif-page__sub">Choose which notifications appear in your inbox. Changes save automatically.</p>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span id="saved-pill" style="padding:4px 10px;border-radius:999px;background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent-ink);font:700 .78rem var(--font-body);opacity:0;transition:opacity .2s ease;">Saved</span>
          <button type="button" class="btn btn-secondary" style="padding:8px 16px;font-size:.88rem;">Open inbox</button>
        </div>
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
            <button id="sw-likes" type="button" role="switch" aria-checked="true" class="notif-switch notif-switch--on"><span class="notif-switch__thumb"></span></button>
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
            <button id="sw-news" type="button" role="switch" aria-checked="false" class="notif-switch"><span class="notif-switch__thumb"></span></button>
          </div>
        </div>
      </div>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    const pill = document.getElementById('saved-pill');
    for (const id of ['sw-likes', 'sw-news']) {
      const btn = document.getElementById(id);
      btn.addEventListener('click', () => {
        const on = btn.classList.toggle('notif-switch--on');
        btn.setAttribute('aria-checked', String(on));
        pill.style.opacity = '1';
      });
    }
  </script>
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
    def act_meal_plan(pg):
        glide_click(pg, "#tab-month", post_wait=1100)
        glide_click(pg, "#tab-week", post_wait=600)
        glide_click(pg, "#add-wed-baking", post_wait=900)
        glide_click(pg, "#gen-grocery", post_wait=1250)

    def act_attempt(pg):
        glide_type(pg, "#attempt-note", " Crisp edges and gooey centers!", delay=45, post_wait=400)
        glide_click(pg, "#add-photo", post_wait=850)
        glide_click(pg, "#share-attempt", post_wait=1200)

    def act_notifications(pg):
        glide_click(pg, "#filter-unread", post_wait=900)
        glide_click(pg, "#n1-read", post_wait=900)
        glide_click(pg, "#filter-all", post_wait=650)
        glide_click(pg, "#mark-all", post_wait=1250)

    def act_prefs(pg):
        glide_click(pg, "#sw-likes", post_wait=850)
        glide_click(pg, "#sw-likes", post_wait=750)
        glide_click(pg, "#sw-news", post_wait=1250)

    jobs = [
        ("/meal-plan", MEAL_PLAN_HTML, 1120, 580, OUT_DIR / "meal-plan.mp4", act_meal_plan),
        ("/attempt", ATTEMPT_HTML, 620, 600, OUT_DIR / "cooking-attempt.mp4", act_attempt),
        ("/notifications", NOTIFICATIONS_HTML, 920, 704, OUT_DIR / "notifications.mp4", act_notifications),
        ("/prefs", PREFS_HTML, 880, 846, OUT_DIR / "notification-preferences.mp4", act_prefs),
    ]
    pages = {route: html for route, html, *_ in jobs}
    binaries = {"/crops/cookies.webp": ("image/webp", extract_cookies_crop())}

    with serve_preview(REPO, pages, binaries) as base_url, tempfile.TemporaryDirectory() as tmp:
        root = pathlib.Path(tmp)
        with sync_playwright() as p:
            browser = launch_chromium(p)
            try:
                for idx, (route, _, w, h, out, fn) in enumerate(jobs):
                    record_clip(browser, base_url, route, w, h, out, root / f"h{idx}", fn)
            finally:
                browser.close()

    for _, _, _, _, out, _ in jobs:
        print(f"Encoded {out.relative_to(REPO)}: {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
