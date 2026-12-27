"""Record and encode looping UI preview videos for the remaining landing page sections.

Generates compact, loop-friendly H.264 MP4s matching each existing .webp poster:
  - assets/landing/discover.mp4 (1120x780)
  - assets/landing/share.mp4 (1120x900)
  - assets/landing/features/discussions.mp4 (980x884)
  - assets/landing/create.mp4 (1120x780)
  - assets/landing/history.mp4 (934x1000)
  - assets/landing/mobile-browse.mp4 (390x780)
  - assets/landing/mobile-edit.mp4 (390x780)
  - assets/landing/features/collections.mp4 (1108x716)
  - assets/landing/features/recipe-export.mp4 (640x546)
"""

import http.server
import io
import pathlib
import shutil
import socketserver
import subprocess
import tempfile
import threading
from PIL import Image
from playwright.sync_api import sync_playwright

REPO = pathlib.Path(__file__).resolve().parents[2]
LANDING = REPO / "assets/landing"
FEATURES = LANDING / "features"

SHARED_HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    @font-face { font-family: Fredoka; font-style: normal; font-weight: 300 700; font-display: swap; src: url('/assets/fonts/Fredoka.ttf') format('truetype'); }
    @font-face { font-family: Nunito; font-style: normal; font-weight: 200 1000; font-display: swap; src: url('/assets/fonts/Nunito.ttf') format('truetype'); }
    html, body { margin: 0; padding: 0; background: var(--bg-base); overflow: hidden; }
    .tap-ring {
      position: fixed; width: 34px; height: 34px; border-radius: 50%;
      border: 2.5px solid var(--accent-ink);
      background: color-mix(in srgb, var(--accent-ink) 18%, transparent);
      transform: translate(-50%, -50%) scale(0.5); opacity: 0; pointer-events: none; z-index: 9999;
      transition: transform 280ms cubic-bezier(.22, 1, .36, 1), opacity 280ms ease;
    }
    .tap-ring.is-active { transform: translate(-50%, -50%) scale(1.15); opacity: 1; }
  </style>
  <link rel="stylesheet" href="/assets/main.css" />
</head>
"""

TAP_HELPER = """
  <div id="tap" class="tap-ring"></div>
  <script>
    window.tapAt = (el) => {
      const r = el.getBoundingClientRect();
      const ring = document.getElementById('tap');
      ring.style.left = (r.left + r.width / 2) + 'px';
      ring.style.top = (r.top + r.height / 2) + 'px';
      ring.classList.add('is-active');
      setTimeout(() => ring.classList.remove('is-active'), 260);
    };
  </script>
"""

NAVBAR_HTML = """
  <header style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin:16px 26px 22px;padding:12px 20px;border-radius:22px;background:var(--neumo-surface);box-shadow:var(--elevation-raised-compact);">
    <div style="display:flex;align-items:center;gap:22px;">
      <div style="display:flex;align-items:center;gap:8px;font:700 21px var(--font-display);color:var(--accent-ink);">
        <img src="/assets/brand/icons-3d/pages/noms-logo.webp" alt="" width="28" height="34" /> Noms
      </div>
      <nav style="display:flex;gap:18px;font:600 14px var(--font-body);color:var(--text-secondary);">
        <span>Home</span><span>Dashboard</span><span>Collections</span><span style="color:var(--text-primary);font-weight:700;">Explore</span>
      </nav>
    </div>
    <div style="display:flex;align-items:center;gap:10px;">
      <div style="padding:8px 14px;border-radius:999px;background:var(--bg-base);color:var(--text-secondary);font-size:13px;width:155px;">Search Noms...</div>
      <span class="btn btn-primary" style="padding:8px 14px;border-radius:12px;font-size:13px;">New recipe</span>
      <span style="display:grid;place-items:center;width:38px;height:36px;border-radius:11px;background:var(--accent);color:var(--on-accent);font:700 12px var(--font-body);">RM</span>
    </div>
  </header>
"""

DISCOVER_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;background:var(--bg-base);">
""" + NAVBAR_HTML + """
    <main style="padding:0 54px 32px;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px;">
        <img src="/assets/brand/icons-3d/pages/explore.webp" alt="" width="44" height="44" />
        <h1 style="margin:0;font:700 34px var(--font-display);color:var(--text-primary);">Explore</h1>
      </div>
      <p style="margin:0 0 18px;font-size:15px;color:var(--text-secondary);">Public recipes from the community.</p>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:nowrap;margin-bottom:24px;">
        <input id="explore-q" type="text" placeholder="Search recipes..." style="width:210px;padding:10px 14px;border-radius:999px;border:1px solid var(--border-color);background:var(--neumo-surface);font-size:14px;color:var(--text-primary);" />
        <button data-tag="baking" class="tag-pill" type="button" style="padding:8px 15px;border-radius:999px;border:0;background:#e3e5db;color:var(--text-primary);font:600 13px var(--font-body);cursor:pointer;">baking</button>
        <button data-tag="burger" class="tag-pill" type="button" style="padding:8px 15px;border-radius:999px;border:0;background:#e3e5db;color:var(--text-primary);font:600 13px var(--font-body);cursor:pointer;">burger</button>
        <button data-tag="cake" class="tag-pill" type="button" style="padding:8px 15px;border-radius:999px;border:0;background:#e3e5db;color:var(--text-primary);font:600 13px var(--font-body);cursor:pointer;">cake</button>
        <button data-tag="chicken" class="tag-pill" type="button" style="padding:8px 15px;border-radius:999px;border:0;background:#e3e5db;color:var(--text-primary);font:600 13px var(--font-body);cursor:pointer;">chicken</button>
        <button data-tag="chocolate" class="tag-pill" type="button" style="padding:8px 15px;border-radius:999px;border:0;background:#e3e5db;color:var(--text-primary);font:600 13px var(--font-body);cursor:pointer;">chocolate</button>
        <button data-tag="cookies" class="tag-pill" type="button" style="padding:8px 15px;border-radius:999px;border:0;background:#e3e5db;color:var(--text-primary);font:600 13px var(--font-body);cursor:pointer;">cookies</button>
      </div>
      <div id="grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;"></div>
    </main>
  </div>
""" + TAP_HELPER + """
  <script>
    const CARDS = [
      { title: "Sticky Korean fried chicken", desc: "Crisp chicken with a sticky gochujang glaze, sesame, and spring onion.", meta: "35m · 4 servings", img: "/crops/chicken.webp", tags: ["chicken"] },
      { title: "Chocolate ganache layer cake", desc: "A rich cocoa sponge with a smooth dark chocolate ganache.", meta: "55m · 8 servings", img: "/crops/cake.webp", tags: ["baking", "cake", "chocolate"] },
      { title: "Weekend butter croissants", desc: "A slow weekend bake with delicate layers and a crisp golden shell.", meta: "80m · 8 servings", img: "/crops/croissants.webp", tags: ["baking"] },
      { title: "Miso mushroom ramen", desc: "Savory white miso broth with browned shiitake and soft-boiled eggs.", meta: "25m · 2 servings", img: "/crops/ramen.webp", tags: ["comfort"] },
      { title: "Brown-butter chocolate chip cookies", desc: "Toasty browned butter, dark chocolate chunks, and flaky sea salt.", meta: "30m · 12 servings", img: "/crops/cookies.webp", tags: ["baking", "cookies", "chocolate"] },
      { title: "Chili garlic oil noodles", desc: "Chewy wheat noodles tossed with sizzling chili oil, garlic, and soy.", meta: "15m · 2 servings", img: "/crops/noodles.webp", tags: ["quick"] },
    ];
    let activeTag = "";
    function render() {
      const q = document.getElementById('explore-q').value.trim().toLowerCase();
      const filtered = CARDS.filter(c => (!activeTag || c.tags.includes(activeTag)) && (!q || c.title.toLowerCase().includes(q)));
      document.getElementById('grid').innerHTML = filtered.map(c => `
        <article class="neumo-card" style="padding:14px;border-radius:20px;background:var(--neumo-surface);display:flex;flex-direction:column;gap:10px;">
          <img src="${c.img}" alt="" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:14px;" />
          <strong style="font:700 17px/1.25 var(--font-display);color:var(--text-primary);">${c.title}</strong>
          <p style="margin:0;font-size:13px;line-height:1.45;color:var(--text-secondary);">${c.desc}</p>
          <div style="font-size:12px;color:var(--text-secondary);">${c.meta}</div>
          <div style="display:flex;align-items:center;gap:8px;font:700 12px var(--font-body);color:var(--text-primary);">
            <span style="display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--accent);color:var(--on-accent);font-size:10px;">RR</span>@robert-mcrobertson
          </div>
        </article>
      `).join('');
      for (const p of document.querySelectorAll('.tag-pill')) {
        const on = p.dataset.tag === activeTag;
        p.style.background = on ? 'var(--accent)' : '#e3e5db';
        p.style.color = on ? 'var(--on-accent)' : 'var(--text-primary)';
      }
    }
    for (const p of document.querySelectorAll('.tag-pill')) {
      p.addEventListener('click', () => { activeTag = activeTag === p.dataset.tag ? "" : p.dataset.tag; render(); });
    }
    document.getElementById('explore-q').addEventListener('input', render);
    render();
  </script>
</body>
</html>
"""

SHARE_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;background:var(--bg-base);">
""" + NAVBAR_HTML + """
    <main style="padding:0 42px 32px;display:flex;flex-direction:column;gap:20px;">
      <section class="neumo-card" style="padding:28px 34px;border-radius:24px;background:var(--neumo-surface);display:flex;align-items:center;gap:28px;">
        <div style="display:grid;place-items:center;width:104px;height:104px;border-radius:50%;background:var(--accent);color:var(--on-accent);font:700 32px var(--font-display);flex-shrink:0;">RM</div>
        <div>
          <div style="font:800 11px var(--font-body);letter-spacing:.08em;color:var(--accent-ink);margin-bottom:4px;">PUBLIC PROFILE</div>
          <h1 style="margin:0 0 4px;font:700 34px/1.1 var(--font-display);color:var(--text-primary);">Robert McRobertson</h1>
          <div style="font-size:14px;color:var(--text-secondary);margin-bottom:8px;">@robert-mcrobertson</div>
          <p style="margin:0 0 10px;font-size:14px;color:var(--text-secondary);">Weekend baking, spicy noodles, and recipes I keep coming back to.</p>
          <span style="display:inline-block;padding:5px 12px;border-radius:999px;border:1px solid var(--border-color);font-size:12px;color:var(--accent-ink);">7 recipes shared publicly</span>
        </div>
      </section>

      <section class="neumo-card" style="padding:18px 24px;border-radius:20px;background:var(--neumo-surface);">
        <button id="toggle-cols" type="button" style="width:100%;display:flex;justify-content:space-between;align-items:center;border:0;background:transparent;padding:0;cursor:pointer;font:700 18px var(--font-display);color:var(--text-primary);">
          <span>Public collections</span><span id="col-arrow">⌄</span>
        </button>
        <div id="col-body" style="display:none;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:16px;">
          <div style="padding:12px;border-radius:16px;background:var(--bg-base);border:1px solid var(--border-color);">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px;">
              <img src="/crops/croissants.webp" alt="" style="width:100%;height:78px;object-fit:cover;border-radius:8px;" />
              <img src="/crops/cookies.webp" alt="" style="width:100%;height:78px;object-fit:cover;border-radius:8px;" />
            </div>
            <strong style="font-size:14px;">Weekend baking</strong>
            <div style="font-size:11px;color:var(--text-secondary);">2 recipes</div>
          </div>
          <div style="padding:12px;border-radius:16px;background:var(--bg-base);border:1px solid var(--border-color);">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px;">
              <img src="/crops/tacos.webp" alt="" style="width:100%;height:78px;object-fit:cover;border-radius:8px;" />
              <img src="/crops/ramen.webp" alt="" style="width:100%;height:78px;object-fit:cover;border-radius:8px;" />
            </div>
            <strong style="font-size:14px;">Weeknight dinners</strong>
            <div style="font-size:11px;color:var(--text-secondary);">2 recipes</div>
          </div>
          <div style="padding:12px;border-radius:16px;background:var(--bg-base);border:1px solid var(--border-color);">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px;">
              <img src="/crops/burger.webp" alt="" style="width:100%;height:78px;object-fit:cover;border-radius:8px;" />
              <img src="/crops/cake.webp" alt="" style="width:100%;height:78px;object-fit:cover;border-radius:8px;" />
            </div>
            <strong style="font-size:14px;">Dinner with friends</strong>
            <div style="font-size:11px;color:var(--text-secondary);">2 recipes</div>
          </div>
        </div>
      </section>

      <section class="neumo-card" style="padding:20px 24px;border-radius:20px;background:var(--neumo-surface);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <strong style="font:700 18px var(--font-display);color:var(--text-primary);">Public recipes</strong><span>⌃</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;">
          <article id="card-1" style="padding:12px;border-radius:16px;background:var(--bg-base);transition:transform 260ms ease, box-shadow 260ms ease;">
            <img src="/crops/chicken.webp" alt="" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:8px;" />
            <strong style="display:block;font-size:15px;">Sticky Korean fried chicken</strong>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">35m · 4 servings</div>
          </article>
          <article id="card-2" style="padding:12px;border-radius:16px;background:var(--bg-base);transition:transform 260ms ease, box-shadow 260ms ease;">
            <img src="/crops/cake.webp" alt="" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:8px;" />
            <strong style="display:block;font-size:15px;">Chocolate ganache layer cake</strong>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">55m · 8 servings</div>
          </article>
          <article id="card-3" style="padding:12px;border-radius:16px;background:var(--bg-base);transition:transform 260ms ease, box-shadow 260ms ease;">
            <img src="/crops/croissants.webp" alt="" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:8px;" />
            <strong style="display:block;font-size:15px;">Weekend butter croissants</strong>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">80m · 8 servings</div>
          </article>
        </div>
      </section>
    </main>
  </div>
""" + TAP_HELPER + """
  <script>
    let open = false;
    document.getElementById('toggle-cols').addEventListener('click', () => {
      open = !open;
      document.getElementById('col-body').style.display = open ? 'grid' : 'none';
      document.getElementById('col-arrow').textContent = open ? '⌃' : '⌄';
    });
  </script>
</body>
</html>
"""

DISCUSSIONS_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;padding:24px 30px;background:var(--bg-base);box-sizing:border-box;">
    <section class="neumo-card" style="padding:26px 30px;border-radius:22px;background:var(--neumo-surface);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:16px;border-bottom:1px solid var(--border-color);margin-bottom:20px;">
        <div>
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="/assets/brand/icons-3d/pages/discussion.webp" alt="" width="38" height="38" />
            <h1 style="margin:0;font:700 28px var(--font-display);color:var(--text-primary);">Discussion</h1>
          </div>
          <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">2 recipe likes · 5 comments</div>
        </div>
        <button type="button" class="btn btn-secondary" style="padding:9px 16px;border-radius:12px;font-size:13px;">Sign in to comment</button>
      </div>

      <article style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--accent);color:var(--on-accent);font:700 11px var(--font-body);">JJ</span>
            <strong>juniper</strong>
            <span style="padding:2px 9px;border-radius:999px;background:#dfe2d5;font-size:11px;font-weight:700;">Version 1</span>
            <span style="font-size:12px;color:var(--text-secondary);">Nov 21, 2026 · 16:05 UTC</span>
          </div>
          <span style="font-size:12px;color:var(--accent-ink);font-weight:700;">Collapse thread ⌃</span>
        </div>
        <p style="margin:0 0 10px;font-size:15px;line-height:1.55;color:var(--text-primary);">I followed the recipe exactly. All I did was I substituted every ingredient with applesauce and the texture was very unpleasant. I don't know what went wrong since I followed the instructions carefully.</p>
        <div style="display:flex;gap:16px;font-size:13px;color:var(--text-secondary);margin-bottom:14px;">
          <span>1 like</span>
          <button id="toggle-replies" type="button" style="border:0;background:transparent;padding:0;color:var(--accent-ink);font:700 13px var(--font-body);cursor:pointer;">Hide replies ⌃</button>
        </div>

        <div id="replies-wrap" style="padding-left:24px;border-left:2px solid var(--border-color);display:flex;flex-direction:column;gap:16px;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
              <span style="display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--accent);color:var(--on-accent);font:700 10px var(--font-body);">OO</span>
              <strong>olive</strong>
              <span style="padding:2px 8px;border-radius:999px;background:#dfe2d5;font-size:11px;font-weight:700;">Version 1</span>
            </div>
            <p style="margin:0 0 6px;font-size:15px;">…</p>
            <div style="font-size:12px;color:var(--text-secondary);">2 likes</div>
            <div style="padding-left:22px;border-left:2px solid var(--border-color);margin-top:12px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">
                <span style="display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--accent);color:var(--on-accent);font:700 10px var(--font-body);">SS</span>
                <strong>sage</strong>
                <span style="padding:2px 8px;border-radius:999px;background:#dfe2d5;font-size:11px;font-weight:700;">Version 1</span>
              </div>
              <p style="margin:0 0 4px;font-size:16px;">🤔</p>
              <div style="font-size:12px;color:var(--text-secondary);">1 like</div>
            </div>
          </div>

          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
              <span style="display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--accent);color:var(--on-accent);font:700 10px var(--font-body);">RR</span>
              <strong>robin</strong>
              <span style="padding:2px 8px;border-radius:999px;background:#dfe2d5;font-size:11px;font-weight:700;">Version 1</span>
            </div>
            <p style="margin:0 0 8px;font-size:15px;">you substituted EVERY ingredient with applesauce??</p>
            <div style="display:flex;gap:14px;align-items:center;font-size:12px;">
              <button id="like-robin" type="button" style="border:1px solid var(--border-color);border-radius:999px;background:var(--bg-base);padding:4px 10px;font:700 12px var(--font-body);color:var(--text-primary);cursor:pointer;">♥ 1 like</button>
              <span style="color:var(--accent-ink);font-weight:700;">Hide replies ⌃</span>
            </div>
            <div style="padding-left:22px;border-left:2px solid var(--border-color);margin-top:12px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">
                <span style="display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--accent);color:var(--on-accent);font:700 10px var(--font-body);">JJ</span>
                <strong>juniper</strong>
                <span style="padding:2px 8px;border-radius:999px;background:#dfe2d5;font-size:11px;font-weight:700;">Version 1</span>
              </div>
              <p style="margin:0 0 4px;font-size:15px;">yeah I'm trying to limit my intake of carbs and fats</p>
              <button id="like-juniper" type="button" style="border:1px solid var(--border-color);border-radius:999px;background:var(--bg-base);padding:4px 10px;font:700 12px var(--font-body);color:var(--text-primary);cursor:pointer;">♥ 2 likes</button>
            </div>
          </div>
        </div>
      </article>
    </section>
  </div>
""" + TAP_HELPER + """
  <script>
    let shown = true;
    document.getElementById('toggle-replies').addEventListener('click', () => {
      shown = !shown;
      document.getElementById('replies-wrap').style.display = shown ? 'flex' : 'none';
      document.getElementById('toggle-replies').textContent = shown ? 'Hide replies ⌃' : 'Show 4 replies ⌄';
    });
    document.getElementById('like-robin').addEventListener('click', (e) => {
      e.target.textContent = '♥ 2 likes';
      e.target.style.background = '#f6dfd6';
      e.target.style.borderColor = 'var(--accent)';
      e.target.style.color = 'var(--accent-ink)';
    });
    document.getElementById('like-juniper').addEventListener('click', (e) => {
      e.target.textContent = '♥ 3 likes';
      e.target.style.background = '#f6dfd6';
      e.target.style.borderColor = 'var(--accent)';
      e.target.style.color = 'var(--accent-ink)';
    });
  </script>
</body>
</html>
"""

CREATE_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;background:var(--bg-base);">
""" + NAVBAR_HTML + """
    <main style="padding:0 36px 28px;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <img src="/assets/brand/icons-3d/pages/editor.webp" alt="" width="40" height="40" />
        <h1 style="margin:0;font:700 30px var(--font-display);color:var(--text-primary);">Edit Recipe Draft</h1>
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
        <span style="padding:3px 10px;border-radius:8px;background:#f4e3db;color:var(--accent-ink);font:800 11px var(--font-body);">DRAFT</span>
        <span style="font-size:14px;color:var(--text-secondary);">Changes autosave privately until you publish.</span>
        <span id="save-pill" style="margin-left:auto;padding:6px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--neumo-surface);font:700 12px var(--font-body);color:var(--text-secondary);">✓ Saved</span>
        <button type="button" class="btn btn-primary" style="padding:8px 16px;border-radius:12px;font-size:13px;">Publish Changes</button>
      </div>

      <div style="display:grid;grid-template-columns:200px minmax(0,1fr) 310px;gap:20px;align-items:start;">
        <aside class="neumo-card" style="padding:18px;border-radius:20px;background:var(--neumo-surface);display:flex;flex-direction:column;gap:10px;">
          <strong style="font:700 17px var(--font-display);margin-bottom:4px;">Recipe editor</strong>
          <button id="step-basics" type="button" style="text-align:left;padding:10px 12px;border-radius:12px;border:0;background:#dfe2d5;cursor:pointer;">
            <strong style="display:block;font-size:14px;">Basics</strong><small style="color:var(--text-secondary);">Title added</small>
          </button>
          <button id="step-ingredients" type="button" style="text-align:left;padding:10px 12px;border-radius:12px;border:0;background:transparent;cursor:pointer;">
            <strong style="display:block;font-size:14px;">Ingredients</strong><small style="color:var(--text-secondary);">7 ingredients added</small>
          </button>
          <div style="padding:10px 12px;color:var(--text-secondary);"><strong style="display:block;font-size:14px;color:var(--text-primary);">Method</strong><small>3 steps added</small></div>
        </aside>

        <section id="panel-basics" class="neumo-card" style="padding:22px;border-radius:20px;background:var(--neumo-surface);">
          <h2 style="margin:0 0 14px;font:700 22px var(--font-display);">Basics</h2>
          <label style="display:block;font:600 13px var(--font-body);margin-bottom:6px;">Recipe Name *</label>
          <input type="text" value="Caramelized onion & mushroom burger" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid var(--border-color);background:var(--bg-base);font-size:14px;margin-bottom:14px;" />
          <label style="display:block;font:600 13px var(--font-body);margin-bottom:6px;">Description</label>
          <textarea id="draft-desc" rows="3" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid var(--border-color);background:var(--bg-base);font:14px/1.5 var(--font-body);margin-bottom:14px;">A toasted brioche bun, a juicy beef patty, golden onions, and deeply browned mushrooms.</textarea>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
            <div><label style="display:block;font-size:12px;margin-bottom:4px;">Prep Time (min)</label><input type="text" value="15" style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);" /></div>
            <div><label style="display:block;font-size:12px;margin-bottom:4px;">Cook Time (min)</label><input type="text" value="25" style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);" /></div>
            <div><label style="display:block;font-size:12px;margin-bottom:4px;">Servings</label><input id="draft-servings" type="text" value="2" style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);" /></div>
          </div>
        </section>

        <section id="panel-ingredients" class="neumo-card" style="display:none;padding:22px;border-radius:20px;background:var(--neumo-surface);">
          <h2 style="margin:0 0 14px;font:700 22px var(--font-display);">Ingredients</h2>
          <div style="display:flex;flex-direction:column;gap:10px;font-size:14px;">
            <div style="padding:10px 12px;border-radius:12px;background:var(--bg-base);">4 brioche buns</div>
            <div style="padding:10px 12px;border-radius:12px;background:var(--bg-base);">600 g ground chuck beef</div>
            <div style="padding:10px 12px;border-radius:12px;background:var(--bg-base);">2 large yellow onions, thinly sliced</div>
            <div style="padding:10px 12px;border-radius:12px;background:var(--bg-base);">250 g cremini mushrooms, sliced</div>
            <div style="padding:10px 12px;border-radius:12px;background:var(--bg-base);">4 slices sharp cheddar cheese</div>
          </div>
        </section>

        <aside class="neumo-card" style="padding:20px;border-radius:20px;background:var(--neumo-surface);">
          <h2 style="margin:0 0 12px;font:700 22px var(--font-display);">Photos <small style="font-size:13px;color:var(--text-secondary);font-weight:400;">· Optional</small></h2>
          <img src="/crops/burger.webp" alt="" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:14px;margin-bottom:8px;" />
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);"><span>Saved recipe image</span><span>✓ Saved</span></div>
        </aside>
      </div>
    </main>
  </div>
""" + TAP_HELPER + """
  <script>
    const pill = document.getElementById('save-pill');
    function triggerAutosave() {
      pill.textContent = 'Saving…';
      pill.style.color = 'var(--accent-ink)';
      setTimeout(() => { pill.textContent = '✓ Saved'; pill.style.color = '#2f472d'; }, 550);
    }
    document.getElementById('draft-desc').addEventListener('input', triggerAutosave);
    document.getElementById('draft-servings').addEventListener('input', triggerAutosave);
    document.getElementById('step-ingredients').addEventListener('click', () => {
      document.getElementById('panel-basics').style.display = 'none';
      document.getElementById('panel-ingredients').style.display = 'block';
      document.getElementById('step-basics').style.background = 'transparent';
      document.getElementById('step-ingredients').style.background = '#dfe2d5';
    });
  </script>
</body>
</html>
"""

HISTORY_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;background:var(--bg-base);">
""" + NAVBAR_HTML + """
    <main style="padding:0 36px 28px;">
      <section class="neumo-card" style="padding:26px 28px;border-radius:22px;background:var(--neumo-surface);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px;">
          <img src="/assets/brand/icons-3d/pages/history.webp" alt="" width="38" height="38" />
          <h1 style="margin:0;font:700 24px var(--font-display);color:var(--text-primary);">Version history</h1>
        </div>
        <p style="margin:0 0 20px;font-size:14px;color:var(--text-secondary);">Published snapshots from this recipe's story. Restoring creates a new version; existing history stays.</p>

        <article style="padding:20px;border-radius:18px;background:#dfe2d5;border:1px solid #c5cbb8;margin-bottom:20px;">
          <div style="display:flex;gap:16px;align-items:center;margin-bottom:14px;">
            <img src="/crops/cookies.webp" alt="" width="86" height="72" style="object-fit:cover;border-radius:12px;" />
            <div>
              <strong style="font-size:16px;">v2 · Brown butter chocolate chip cookies</strong>
              <span style="margin-left:8px;padding:2px 8px;border-radius:999px;background:var(--neumo-surface);font-size:11px;font-weight:700;">Current</span>
              <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">Updated cook_time_minutes, ingredients, and instructions</div>
            </div>
          </div>
          <div style="display:flex;gap:14px;align-items:center;">
            <button id="diff-btn" type="button" class="btn btn-secondary" style="padding:8px 14px;border-radius:10px;font-size:13px;">View differences</button>
            <span style="font-size:13px;color:var(--text-secondary);">View snapshot</span>
          </div>

          <div id="diff-box" style="display:none;margin-top:18px;padding:18px;border-radius:16px;background:var(--neumo-surface);flex-direction:column;gap:14px;">
            <div>
              <strong style="display:block;font-size:15px;">Changes in v2</strong>
              <small style="color:var(--text-secondary);">Published differences from v1 to v2. Red shows removed content; green shows added content.</small>
            </div>
            <div style="padding:14px;border-radius:12px;border:1px solid var(--border-color);">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px;"><strong>Cook time</strong><span style="padding:2px 8px;border-radius:999px;background:#f4e3c8;font-size:11px;">Changed</span></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;">
                <div style="padding:10px;border-radius:10px;background:#f2ded8;"><strong style="display:block;color:#8a2f1d;margin-bottom:4px;">− Before</strong>12 min</div>
                <div style="padding:10px;border-radius:10px;background:#dde7d8;"><strong style="display:block;color:#27582a;margin-bottom:4px;">+ After</strong>10 min</div>
              </div>
            </div>
            <div style="padding:14px;border-radius:12px;border:1px solid var(--border-color);">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px;"><strong>Ingredients #6 · Amount</strong><span style="padding:2px 8px;border-radius:999px;background:#f4e3c8;font-size:11px;">Changed</span></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;">
                <div style="padding:10px;border-radius:10px;background:#f2ded8;"><strong style="display:block;color:#8a2f1d;margin-bottom:4px;">− Before</strong>180 g dark chocolate</div>
                <div style="padding:10px;border-radius:10px;background:#dde7d8;"><strong style="display:block;color:#27582a;margin-bottom:4px;">+ After</strong>200 g dark chocolate</div>
              </div>
            </div>
            <div style="padding:14px;border-radius:12px;border:1px solid var(--border-color);">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px;"><strong>Steps #3 · Text</strong><span style="padding:2px 8px;border-radius:999px;background:#f4e3c8;font-size:11px;">Changed</span></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;line-height:1.45;">
                <div style="padding:10px;border-radius:10px;background:#f2ded8;"><strong style="display:block;color:#8a2f1d;margin-bottom:4px;">− Before</strong>Bake at 180°C for 12 minutes, then leave on the tray for 10 minutes.</div>
                <div style="padding:10px;border-radius:10px;background:#dde7d8;"><strong style="display:block;color:#27582a;margin-bottom:4px;">+ After</strong>Bake at 180°C for 10 minutes, until the edges are golden and centers look soft.</div>
              </div>
            </div>
          </div>
        </article>

        <article style="padding:18px 20px;border-radius:18px;background:var(--bg-base);border:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center;">
          <div style="display:flex;gap:14px;align-items:center;">
            <img src="/crops/cookies.webp" alt="" width="72" height="60" style="object-fit:cover;border-radius:10px;" />
            <div>
              <strong style="display:block;font-size:15px;">v1 · Brown butter chocolate chip cookies</strong>
              <small style="color:var(--text-secondary);">Initial version</small>
            </div>
          </div>
          <button type="button" class="btn btn-secondary" style="padding:8px 14px;border-radius:10px;font-size:13px;">Restore</button>
        </article>
      </section>
    </main>
  </div>
""" + TAP_HELPER + """
  <script>
    let open = false;
    document.getElementById('diff-btn').addEventListener('click', () => {
      open = !open;
      document.getElementById('diff-box').style.display = open ? 'flex' : 'none';
      document.getElementById('diff-btn').textContent = open ? 'Hide differences' : 'View differences';
    });
  </script>
</body>
</html>
"""

MOBILE_BROWSE_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;background:var(--bg-base);padding:14px 16px 86px;box-sizing:border-box;">
    <header style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:18px;background:var(--neumo-surface);box-shadow:var(--elevation-raised-compact);margin-bottom:18px;">
      <div style="display:flex;align-items:center;gap:8px;font:700 18px var(--font-display);color:var(--accent-ink);">
        <img src="/assets/brand/icons-3d/pages/noms-logo.webp" alt="" width="24" height="30" /> Noms
      </div>
      <div style="display:flex;gap:8px;">
        <span style="display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:var(--bg-base);">🔍</span>
        <span style="display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:var(--accent);color:var(--on-accent);">☰</span>
      </div>
    </header>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">
      <img src="/assets/brand/icons-3d/pages/explore.webp" alt="" width="34" height="34" />
      <h1 style="margin:0;font:700 28px var(--font-display);">Explore</h1>
    </div>
    <p style="margin:0 0 14px;font-size:14px;color:var(--text-secondary);">Public recipes from the community.</p>
    <div style="display:flex;gap:8px;margin-bottom:16px;">
      <button data-tag="baking" class="m-pill" type="button" style="padding:7px 14px;border-radius:999px;border:0;background:#e3e5db;font:600 13px var(--font-body);cursor:pointer;">baking</button>
      <button data-tag="chicken" class="m-pill" type="button" style="padding:7px 14px;border-radius:999px;border:0;background:#e3e5db;font:600 13px var(--font-body);cursor:pointer;">chicken</button>
      <button data-tag="noodles" class="m-pill" type="button" style="padding:7px 14px;border-radius:999px;border:0;background:#e3e5db;font:600 13px var(--font-body);cursor:pointer;">noodles</button>
    </div>
    <div id="m-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;"></div>
  </div>
""" + TAP_HELPER + """
  <script>
    const ITEMS = [
      { title: "Sticky Korean fried chicken", meta: "35m · 4 serv", img: "/crops/chicken.webp", tag: "chicken" },
      { title: "Chocolate ganache cake", meta: "55m · 8 serv", img: "/crops/cake.webp", tag: "baking" },
      { title: "Weekend butter croissants", meta: "80m · 8 serv", img: "/crops/croissants.webp", tag: "baking" },
      { title: "Chili garlic oil noodles", meta: "15m · 2 serv", img: "/crops/noodles.webp", tag: "noodles" },
    ];
    let tag = "";
    function draw() {
      const list = tag ? ITEMS.filter(i => i.tag === tag) : ITEMS;
      document.getElementById('m-grid').innerHTML = list.map(i => `
        <article class="neumo-card" style="padding:10px;border-radius:16px;background:var(--neumo-surface);">
          <img src="${i.img}" alt="" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;margin-bottom:8px;" />
          <strong style="display:block;font:700 14px/1.25 var(--font-display);margin-bottom:4px;">${i.title}</strong>
          <small style="color:var(--text-secondary);">${i.meta}</small>
        </article>
      `).join('');
      for (const b of document.querySelectorAll('.m-pill')) {
        const on = b.dataset.tag === tag;
        b.style.background = on ? 'var(--accent)' : '#e3e5db';
        b.style.color = on ? 'var(--on-accent)' : 'var(--text-primary)';
      }
    }
    for (const b of document.querySelectorAll('.m-pill')) {
      b.addEventListener('click', () => { tag = tag === b.dataset.tag ? "" : b.dataset.tag; draw(); });
    }
    draw();
  </script>
</body>
</html>
"""

MOBILE_EDIT_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;background:var(--bg-base);padding:14px 16px 86px;box-sizing:border-box;">
    <header style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:18px;background:var(--neumo-surface);box-shadow:var(--elevation-raised-compact);margin-bottom:18px;">
      <strong style="font-size:15px;">‹ &nbsp;Edit recipe</strong>
      <span style="display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:var(--accent);color:var(--on-accent);">☰</span>
    </header>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
      <img src="/assets/brand/icons-3d/pages/editor.webp" alt="" width="34" height="34" />
      <h1 style="margin:0;font:700 24px var(--font-display);">Edit Recipe Draft</h1>
    </div>
    <p style="margin:0 0 14px;font-size:13px;color:var(--text-secondary);">Changes autosave privately until you publish.</p>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px;border-radius:18px;background:var(--neumo-surface);box-shadow:var(--elevation-raised-compact);margin-bottom:16px;">
      <button id="t-basics" type="button" style="padding:10px 6px;border-radius:12px;border:0;background:var(--bg-base);color:var(--accent-ink);font:700 13px var(--font-body);cursor:pointer;">Basics</button>
      <button id="t-ing" type="button" style="padding:10px 6px;border-radius:12px;border:0;background:transparent;color:var(--text-primary);font:700 13px var(--font-body);cursor:pointer;">Ingredients</button>
      <button id="t-method" type="button" style="padding:10px 6px;border-radius:12px;border:0;background:transparent;color:var(--text-primary);font:700 13px var(--font-body);cursor:pointer;">Method</button>
    </div>

    <section id="m-basics" class="neumo-card" style="padding:18px;border-radius:20px;background:var(--neumo-surface);">
      <h2 style="margin:0 0 12px;font:700 20px var(--font-display);">Basics</h2>
      <div style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">Recipe Name *</div>
      <div style="padding:10px 12px;border-radius:12px;background:var(--bg-base);font-size:14px;margin-bottom:12px;">Caramelized onion &amp; mushroom burger</div>
      <div style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">Description</div>
      <div style="padding:10px 12px;border-radius:12px;background:var(--bg-base);font-size:14px;line-height:1.45;">A toasted brioche bun, a juicy beef patty, golden onions, and browned mushrooms.</div>
    </section>

    <section id="m-ing" class="neumo-card" style="display:none;padding:18px;border-radius:20px;background:var(--neumo-surface);">
      <h2 style="margin:0 0 12px;font:700 20px var(--font-display);">Ingredients</h2>
      <div style="display:flex;flex-direction:column;gap:8px;font-size:14px;">
        <div style="padding:10px;border-radius:10px;background:var(--bg-base);">2 brioche buns</div>
        <div style="padding:10px;border-radius:10px;background:var(--bg-base);">300 g ground chuck</div>
        <div style="padding:10px;border-radius:10px;background:var(--bg-base);">1 yellow onion, sliced</div>
        <div style="padding:10px;border-radius:10px;background:var(--bg-base);">150 g cremini mushrooms</div>
      </div>
    </section>

    <section id="m-method" class="neumo-card" style="display:none;padding:18px;border-radius:20px;background:var(--neumo-surface);">
      <h2 style="margin:0 0 12px;font:700 20px var(--font-display);">Method</h2>
      <div style="display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.45;">
        <div style="padding:10px;border-radius:10px;background:var(--bg-base);"><strong>1.</strong> Slowly caramelize onions in butter until deep golden.</div>
        <div style="padding:10px;border-radius:10px;background:var(--bg-base);"><strong>2.</strong> Sear patties in a hot skillet and melt cheddar on top.</div>
      </div>
    </section>

    <footer style="position:fixed;bottom:0;left:0;right:0;padding:12px 16px;background:var(--neumo-surface);display:flex;gap:10px;align-items:center;box-shadow:0 -4px 18px rgba(0,0,0,0.08);">
      <span id="m-saved" style="padding:9px 12px;border-radius:12px;border:1px solid var(--border-color);font:700 12px var(--font-body);color:var(--text-secondary);">Saved</span>
      <span class="btn btn-primary" style="flex:1;text-align:center;padding:10px;border-radius:12px;font-size:13px;">Review &amp; publish</span>
    </footer>
  </div>
""" + TAP_HELPER + """
  <script>
    function show(tab) {
      for (const [k, btnId, secId] of [['b','t-basics','m-basics'],['i','t-ing','m-ing'],['m','t-method','m-method']]) {
        document.getElementById(secId).style.display = k === tab ? 'block' : 'none';
        const btn = document.getElementById(btnId);
        btn.style.background = k === tab ? 'var(--bg-base)' : 'transparent';
        btn.style.color = k === tab ? 'var(--accent-ink)' : 'var(--text-primary)';
      }
    }
    document.getElementById('t-basics').addEventListener('click', () => show('b'));
    document.getElementById('t-ing').addEventListener('click', () => show('i'));
    document.getElementById('t-method').addEventListener('click', () => show('m'));
  </script>
</body>
</html>
"""

COLLECTIONS_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;padding:34px 56px;background:var(--bg-base);box-sizing:border-box;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px;">
      <img src="/assets/brand/icons-3d/pages/collections.webp" alt="" width="44" height="44" />
      <h1 style="margin:0;font:700 32px var(--font-display);">Your collections</h1>
    </div>
    <p style="margin:0 0 20px;font-size:15px;color:var(--text-secondary);">Group your recipes into albums, with subcollections to keep things organized.</p>
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
      <input id="col-search" type="text" placeholder="Search your collections..." style="flex:1;padding:12px 18px;border-radius:18px;border:1px solid var(--border-color);background:var(--neumo-surface);font-size:15px;" />
      <button type="button" class="btn btn-primary" style="padding:12px 18px;border-radius:14px;font-size:14px;">+ New collection</button>
      <button type="button" class="btn btn-secondary" style="padding:12px 16px;border-radius:14px;font-size:14px;">Import collection JSON</button>
    </div>
    <div id="col-count" style="font-size:13px;color:var(--text-secondary);margin-bottom:18px;">3 of 3 collections</div>
    <div id="col-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;"></div>
  </div>
""" + TAP_HELPER + """
  <script>
    const ALBUMS = [
      { title: "Weeknight dinners", desc: "Fish tacos and ramen for busy nights.", a: "/crops/tacos.webp", b: "/crops/ramen.webp" },
      { title: "Weekend baking", desc: "Buttery croissants and chocolate chip cookies.", a: "/crops/croissants.webp", b: "/crops/cookies.webp" },
      { title: "Dinner with friends", desc: "Mushroom burgers and chocolate cake for the table.", a: "/crops/burger.webp", b: "/crops/cake.webp" },
    ];
    function render() {
      const q = document.getElementById('col-search').value.trim().toLowerCase();
      const list = ALBUMS.filter(x => !q || x.title.toLowerCase().includes(q) || x.desc.toLowerCase().includes(q));
      document.getElementById('col-count').textContent = `${list.length} of ${ALBUMS.length} collections`;
      document.getElementById('col-grid').innerHTML = list.map(x => `
        <article class="neumo-card" style="padding:16px;border-radius:20px;background:var(--neumo-surface);display:flex;flex-direction:column;gap:10px;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <img src="${x.a}" alt="" style="width:100%;height:142px;object-fit:cover;border-radius:12px;" />
            <img src="${x.b}" alt="" style="width:100%;height:142px;object-fit:cover;border-radius:12px;" />
          </div>
          <strong style="font:700 18px var(--font-display);">${x.title}</strong>
          <small style="color:var(--text-secondary);">2 recipes · 0 subcollections</small>
          <p style="margin:0;font-size:13px;color:var(--text-secondary);">${x.desc}</p>
        </article>
      `).join('');
    }
    document.getElementById('col-search').addEventListener('input', render);
    render();
  </script>
</body>
</html>
"""

EXPORT_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;padding:24px 28px;background:var(--bg-base);box-sizing:border-box;display:grid;place-items:center;">
    <section class="neumo-card" style="width:100%;padding:28px 30px;border-radius:22px;background:var(--neumo-surface);box-sizing:border-box;">
      <h1 style="margin:0 0 8px;font:700 22px var(--font-display);">Export recipe</h1>
      <p style="margin:0 0 18px;font-size:14px;color:var(--text-secondary);">Take a copy of the current saved recipe. Choose the format that fits what you want to do next.</p>
      <div style="font:700 14px var(--font-body);margin-bottom:10px;">Format</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
        <button id="fmt-json" type="button" style="text-align:left;padding:14px 16px;border-radius:14px;border:2px solid var(--accent-ink);background:var(--bg-base);cursor:pointer;">
          <strong style="display:block;font-size:15px;">◉ JSON</strong>
          <small style="color:var(--text-secondary);">Back up &amp; re-import into Noms</small>
        </button>
        <button id="fmt-html" type="button" style="text-align:left;padding:14px 16px;border-radius:14px;border:1px solid var(--border-color);background:var(--bg-base);cursor:pointer;">
          <strong style="display:block;font-size:15px;">○ HTML</strong>
          <small style="color:var(--text-secondary);">Read, share &amp; print offline</small>
        </button>
      </div>
      <p id="fmt-note" style="margin:0 0 18px;font-size:13px;line-height:1.5;color:var(--text-secondary);">JSON keeps structured content, image links and edits for Noms re-import.</p>
      <label id="img-row" style="display:flex;align-items:center;gap:10px;font:700 14px var(--font-body);margin-bottom:22px;cursor:pointer;">
        <input id="chk-imgs" type="checkbox" style="width:18px;height:18px;accent-color:var(--accent-ink);" /> Download saved images too
      </label>
      <div style="display:flex;justify-content:flex-end;gap:12px;">
        <button type="button" class="btn btn-secondary" style="padding:10px 18px;border-radius:12px;font-size:14px;">Cancel</button>
        <button id="dl-btn" type="button" class="btn btn-primary" style="padding:10px 20px;border-radius:12px;font-size:14px;">Download JSON</button>
      </div>
    </section>
  </div>
""" + TAP_HELPER + """
  <script>
    let fmt = 'json';
    const bJson = document.getElementById('fmt-json');
    const bHtml = document.getElementById('fmt-html');
    const chk = document.getElementById('chk-imgs');
    const dl = document.getElementById('dl-btn');
    const note = document.getElementById('fmt-note');
    function sync() {
      bJson.style.border = fmt === 'json' ? '2px solid var(--accent-ink)' : '1px solid var(--border-color)';
      bHtml.style.border = fmt === 'html' ? '2px solid var(--accent-ink)' : '1px solid var(--border-color)';
      bJson.querySelector('strong').textContent = fmt === 'json' ? '◉ JSON' : '○ JSON';
      bHtml.querySelector('strong').textContent = fmt === 'html' ? '◉ HTML' : '○ HTML';
      if (fmt === 'html') {
        note.textContent = 'HTML creates a self-contained recipe page you can open in any browser or print.';
        dl.textContent = 'Download HTML';
      } else {
        note.textContent = 'JSON keeps structured content, image links and edits for Noms re-import.';
        dl.textContent = chk.checked ? 'Download ZIP' : 'Download JSON';
      }
    }
    bJson.addEventListener('click', () => { fmt = 'json'; sync(); });
    bHtml.addEventListener('click', () => { fmt = 'html'; sync(); });
    chk.addEventListener('change', sync);
  </script>
</body>
</html>
"""


def build_crops() -> dict[str, bytes]:
    """Crop the real food photographs from the existing landing .webp screenshots."""
    crops = {}

    def save_crop(img: Image.Image, box: tuple[float, float, float, float], key: str):
        w, h = img.size
        c = img.crop((int(w * box[0]), int(h * box[1]), int(w * box[2]), int(h * box[3])))
        buf = io.BytesIO()
        c.save(buf, format="WEBP", quality=90)
        crops[key] = buf.getvalue()

    with Image.open(LANDING / "discover.webp") as d:
        save_crop(d, (0.072, 0.415, 0.320, 0.605), "chicken")
        save_crop(d, (0.374, 0.415, 0.625, 0.605), "cake")
        save_crop(d, (0.680, 0.415, 0.928, 0.605), "croissants")
        save_crop(d, (0.072, 0.885, 0.320, 0.998), "ramen")
        save_crop(d, (0.374, 0.885, 0.625, 0.998), "cookies")
        save_crop(d, (0.680, 0.885, 0.928, 0.998), "noodles")

    with Image.open(LANDING / "create.webp") as c:
        save_crop(c, (0.662, 0.742, 0.935, 0.960), "burger")

    with Image.open(FEATURES / "image-editor.webp") as e:
        save_crop(e, (0.308, 0.184, 0.692, 0.542), "tacos")

    return crops


def encode_mp4(webm_path: pathlib.Path, mp4_path: pathlib.Path, width: int, height: int, trim_start: float = 0.3):
    mp4_path.parent.mkdir(parents=True, exist_ok=True)
    even_w = width - (width % 2)
    even_h = height - (height % 2)
    cmd = [
        "ffmpeg", "-y", "-ss", f"{trim_start:.2f}", "-i", str(webm_path),
        "-vf", f"scale={even_w}:{even_h}:flags=lanczos,fps=30",
        "-c:v", "libx264", "-profile:v", "high", "-level", "4.0",
        "-pix_fmt", "yuv420p", "-crf", "24", "-preset", "slow",
        "-movflags", "+faststart", "-an", str(mp4_path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def record_clip(browser, base_url: str, route: str, width: int, height: int, out: pathlib.Path, tmpdir: pathlib.Path, action):
    ctx = browser.new_context(
        viewport={"width": width, "height": height},
        record_video_dir=str(tmpdir),
        record_video_size={"width": width, "height": height},
    )
    page = ctx.new_page()
    page.goto(f"{base_url}{route}", wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(750)
    action(page)
    vp = pathlib.Path(page.video.path())
    ctx.close()
    encode_mp4(vp, out, width, height)


def main():
    crops = build_crops()
    pages = {
        "/discover": DISCOVER_HTML,
        "/share": SHARE_HTML,
        "/discussions": DISCUSSIONS_HTML,
        "/create": CREATE_HTML,
        "/history": HISTORY_HTML,
        "/mobile-browse": MOBILE_BROWSE_HTML,
        "/mobile-edit": MOBILE_EDIT_HTML,
        "/collections": COLLECTIONS_HTML,
        "/export": EXPORT_HTML,
    }

    class Handler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=str(REPO), **kw)

        def do_GET(self):
            if self.path in pages:
                b = pages[self.path].encode("utf-8")
                self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
            if self.path.startswith("/crops/"):
                key = self.path.removeprefix("/crops/").removesuffix(".webp")
                if key in crops:
                    b = crops[key]
                    self.send_response(200); self.send_header("Content-Type", "image/webp"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
            super().do_GET()

        def log_message(self, *a):
            pass

    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(("127.0.0.1", 0), Handler)
    port = srv.server_address[1]
    base_url = f"http://127.0.0.1:{port}"
    threading.Thread(target=srv.serve_forever, daemon=True).start()

    def tap_click(page, sel):
        loc = page.locator(sel)
        page.evaluate("el => window.tapAt(el)", loc.element_handle())
        loc.click()

    outputs = []
    try:
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            with sync_playwright() as p:
                browser_path = shutil.which("google-chrome") or shutil.which("chromium")
                kwargs = {"args": ["--no-sandbox"]}
                if browser_path:
                    kwargs["executable_path"] = browser_path
                browser = p.chromium.launch(**kwargs)

                def act_discover(pg):
                    tap_click(pg, '.tag-pill[data-tag="baking"]'); pg.wait_for_timeout(1300)
                    tap_click(pg, '.tag-pill[data-tag="baking"]'); pg.wait_for_timeout(450)
                    pg.locator("#explore-q").type("chicken", delay=80); pg.wait_for_timeout(1300)
                    pg.locator("#explore-q").fill(""); pg.wait_for_timeout(800)

                def act_share(pg):
                    tap_click(pg, "#toggle-cols"); pg.wait_for_timeout(2000)
                    tap_click(pg, "#toggle-cols"); pg.wait_for_timeout(900)

                def act_discussions(pg):
                    tap_click(pg, "#like-robin"); pg.wait_for_timeout(1100)
                    tap_click(pg, "#like-juniper"); pg.wait_for_timeout(1100)
                    tap_click(pg, "#toggle-replies"); pg.wait_for_timeout(900)
                    tap_click(pg, "#toggle-replies"); pg.wait_for_timeout(1100)

                def act_create(pg):
                    pg.locator("#draft-servings").fill("4"); pg.wait_for_timeout(1000)
                    pg.locator("#draft-desc").type(" Save the onions for last!", delay=55); pg.wait_for_timeout(1000)
                    tap_click(pg, "#step-ingredients"); pg.wait_for_timeout(1600)

                def act_history(pg):
                    tap_click(pg, "#diff-btn"); pg.wait_for_timeout(2800)
                    tap_click(pg, "#diff-btn"); pg.wait_for_timeout(900)

                def act_mobile_browse(pg):
                    tap_click(pg, '.m-pill[data-tag="baking"]'); pg.wait_for_timeout(1400)
                    tap_click(pg, '.m-pill[data-tag="noodles"]'); pg.wait_for_timeout(1200)
                    tap_click(pg, '.m-pill[data-tag="noodles"]'); pg.wait_for_timeout(900)

                def act_mobile_edit(pg):
                    tap_click(pg, "#t-ing"); pg.wait_for_timeout(1500)
                    tap_click(pg, "#t-method"); pg.wait_for_timeout(1500)
                    tap_click(pg, "#t-basics"); pg.wait_for_timeout(900)

                def act_collections(pg):
                    pg.locator("#col-search").type("baking", delay=90); pg.wait_for_timeout(1500)
                    pg.locator("#col-search").fill(""); pg.wait_for_timeout(1200)

                def act_export(pg):
                    tap_click(pg, "#fmt-html"); pg.wait_for_timeout(1400)
                    tap_click(pg, "#fmt-json"); pg.wait_for_timeout(800)
                    tap_click(pg, "#chk-imgs"); pg.wait_for_timeout(1600)

                jobs = [
                    ("/discover", 1120, 780, LANDING / "discover.mp4", act_discover),
                    ("/share", 1120, 900, LANDING / "share.mp4", act_share),
                    ("/discussions", 980, 884, FEATURES / "discussions.mp4", act_discussions),
                    ("/create", 1120, 780, LANDING / "create.mp4", act_create),
                    ("/history", 934, 1000, LANDING / "history.mp4", act_history),
                    ("/mobile-browse", 390, 780, LANDING / "mobile-browse.mp4", act_mobile_browse),
                    ("/mobile-edit", 390, 780, LANDING / "mobile-edit.mp4", act_mobile_edit),
                    ("/collections", 1108, 716, FEATURES / "collections.mp4", act_collections),
                    ("/export", 640, 546, FEATURES / "recipe-export.mp4", act_export),
                ]
                for idx, (route, w, h, out, fn) in enumerate(jobs):
                    record_clip(browser, base_url, route, w, h, out, root / f"j{idx}", fn)
                    outputs.append(out)
                browser.close()
    finally:
        srv.shutdown()

    for out in outputs:
        print(f"Encoded {out.relative_to(REPO)}: {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
