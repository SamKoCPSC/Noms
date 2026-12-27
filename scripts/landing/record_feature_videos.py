"""Record and encode looping UI preview videos for Kitchen Pantry and Recipe tools.

Uses Noms's real stylesheets and fonts in Chromium, then encodes compact,
loop-friendly H.264 MP4s with ffmpeg:
  - assets/landing/features/pantry.mp4 (955x600)
  - assets/landing/features/grocery-list.mp4 (944x590)
  - assets/landing/features/servings.mp4 (440x572)
  - assets/landing/features/image-editor.mp4 (1084x752)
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
FEATURES_DIR = REPO / "assets/landing/features"

PANTRY_OUT = FEATURES_DIR / "pantry.mp4"
GROCERY_OUT = FEATURES_DIR / "grocery-list.mp4"
SERVINGS_OUT = FEATURES_DIR / "servings.mp4"
IMAGE_EDITOR_OUT = FEATURES_DIR / "image-editor.mp4"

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
      position: fixed;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 2.5px solid var(--accent-ink);
      background: color-mix(in srgb, var(--accent-ink) 18%, transparent);
      transform: translate(-50%, -50%) scale(0.5);
      opacity: 0;
      pointer-events: none;
      z-index: 9999;
      transition: transform 280ms cubic-bezier(.22, 1, .36, 1), opacity 280ms ease;
    }
    .tap-ring.is-active {
      transform: translate(-50%, -50%) scale(1.15);
      opacity: 1;
    }
  </style>
  <link rel="stylesheet" href="/assets/main.css" />
  <link rel="stylesheet" href="/assets/pantry.css" />
  <link rel="stylesheet" href="/assets/grocery.css" />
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

PANTRY_HTML = SHARED_HEAD + """
<body>
  <div style="display:grid;grid-template-columns:156px minmax(0,1fr);gap:18px;padding:18px 20px;min-height:100vh;background:var(--bg-base);box-sizing:border-box;">
    <aside class="neumo-card" style="padding:14px;border-radius:18px;align-self:start;background:var(--neumo-surface);">
      <div style="font:800 10px var(--font-body);letter-spacing:.08em;color:var(--text-secondary);margin-bottom:10px;">YOUR KITCHENS</div>
      <div style="padding:10px 12px;border-radius:12px;background:#dfe2d5;margin-bottom:14px;">
        <div style="font:700 12px var(--font-body);color:var(--text-primary);">Home kitchen</div>
        <div id="sidebar-counts" style="font:500 11px var(--font-body);color:var(--text-secondary);margin-top:2px;">4 ingredients · 1 tools</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%;font-size:12px;padding:8px 10px;border-radius:10px;">+ New kitchen</button>
    </aside>

    <div style="display:flex;flex-direction:column;gap:14px;min-width:0;">
      <header style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
        <div>
          <div style="font:800 10px var(--font-body);letter-spacing:.08em;color:var(--text-secondary);">YOUR PANTRY WORKSPACE</div>
          <h1 style="margin:2px 0 4px;font:700 26px/1.15 var(--font-display);color:var(--text-primary);">Home kitchen</h1>
          <p style="margin:0;font-size:12px;color:var(--text-secondary);">The everyday ingredients and tools we cook with.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;font-size:11px;">
          <button type="button" class="btn btn-secondary" style="font-size:11px;padding:6px 12px;border-radius:10px;">Edit kitchen</button>
          <span style="color:var(--text-secondary);padding:0 4px;">Duplicate kitchen</span>
        </div>
      </header>

      <div style="display:grid;grid-template-columns:minmax(0,1fr) 196px;gap:16px;align-items:start;">
        <section class="neumo-card" style="padding:16px 18px;border-radius:18px;background:var(--neumo-surface);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font:700 16px var(--font-display);color:var(--text-primary);">What's on hand</strong>
            <span id="stock-badge" style="font:700 11px var(--font-body);padding:4px 10px;border-radius:999px;background:#dfe2d5;color:#2f472d;">2 in stock</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:12px;background:var(--bg-base);margin-bottom:12px;font-size:12px;text-align:center;">
            <div id="tab-ingredients" style="padding:7px;border-radius:9px;background:var(--neumo-surface);font-weight:700;box-shadow:var(--elevation-raised-compact);">Ingredients 4</div>
            <div style="padding:7px;color:var(--text-secondary);">Equipment 1</div>
          </div>
          <div id="pantry-list" style="display:flex;flex-direction:column;">
            <div id="row-rice" class="pantry-row" style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-color);transition:background 220ms ease;">
              <div>
                <div style="font:700 13px var(--font-body);color:var(--text-primary);">Brown rice</div>
                <div id="rice-status" style="font-size:11px;color:var(--text-secondary);">Out</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <strong style="font-size:12px;">500 g</strong>
                <button id="toggle-rice" type="button" style="width:28px;height:28px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-base);color:var(--text-primary);font-weight:700;cursor:pointer;">+</button>
              </div>
            </div>
            <div class="pantry-row" style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-color);">
              <div>
                <div style="font:700 13px var(--font-body);color:var(--text-primary);">Olive oil</div>
                <div style="font-size:11px;color:var(--text-secondary);">Present · Quantity unknown</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <strong style="font-size:12px;">—</strong>
                <span style="display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#dfe2d5;color:#2f472d;font-weight:700;">✓</span>
              </div>
            </div>
            <div class="pantry-row" style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-color);">
              <div>
                <div style="font:700 13px var(--font-body);color:var(--text-primary);">Salt</div>
                <div style="font-size:11px;color:var(--text-secondary);">No measured stock</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <strong style="font-size:12px;">0 g</strong>
                <span style="display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#dfe2d5;color:#2f472d;font-weight:700;">✓</span>
              </div>
            </div>
            <div class="pantry-row" style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-color);">
              <div>
                <div style="font:700 13px var(--font-body);color:var(--text-primary);">Flour</div>
                <div style="font-size:11px;color:var(--text-secondary);">In stock</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <strong style="font-size:12px;">1 1/2 kg</strong>
                <span style="display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#dfe2d5;color:#2f472d;font-weight:700;">✓</span>
              </div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 56px 56px 32px;gap:8px;margin-top:12px;align-items:center;">
            <input id="new-name" type="text" placeholder="Add an ingredient..." style="padding:8px 10px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font-size:12px;color:var(--text-primary);" />
            <input id="new-qty" type="text" placeholder="Qty" style="padding:8px 8px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font-size:12px;color:var(--text-primary);" />
            <input id="new-unit" type="text" placeholder="Unit" style="padding:8px 8px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font-size:12px;color:var(--text-primary);" />
            <button id="add-btn" type="button" style="width:32px;height:32px;border-radius:10px;border:1px solid var(--accent-ink);background:transparent;color:var(--accent-ink);font-weight:700;cursor:pointer;">+</button>
          </div>
        </section>

        <aside class="neumo-card" style="padding:16px;border-radius:18px;background:#dfe2d5;box-shadow:none;border:1px solid #c9cebe;">
          <div style="font:800 10px var(--font-body);letter-spacing:.08em;color:#4a5443;margin-bottom:8px;">INGREDIENT DETAILS</div>
          <div id="detail-name" style="font:700 18px var(--font-display);color:var(--text-primary);">Brown rice</div>
          <div id="detail-status" style="font-size:11px;color:#4a5443;margin:2px 0 8px;">Out</div>
          <div id="detail-amount" style="font:700 22px var(--font-display);color:var(--text-primary);margin-bottom:12px;">500 g</div>
          <label style="display:block;font:700 11px var(--font-body);margin-bottom:4px;">Ingredient name</label>
          <input id="detail-input-name" type="text" value="Brown rice" style="width:100%;box-sizing:border-box;padding:7px 9px;border-radius:9px;border:0;background:var(--neumo-surface);font-size:12px;margin-bottom:10px;" />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
            <div>
              <label style="display:block;font:700 11px var(--font-body);margin-bottom:4px;">Amount</label>
              <input id="detail-input-amt" type="text" value="500" style="width:100%;box-sizing:border-box;padding:7px 9px;border-radius:9px;border:0;background:var(--neumo-surface);font-size:12px;" />
            </div>
            <div>
              <label style="display:block;font:700 11px var(--font-body);margin-bottom:4px;">Unit</label>
              <input id="detail-input-unit" type="text" value="g" style="width:100%;box-sizing:border-box;padding:7px 9px;border-radius:9px;border:0;background:var(--neumo-surface);font-size:12px;" />
            </div>
          </div>
          <button id="save-btn" type="button" class="btn btn-primary" style="width:100%;font-size:12px;padding:9px;border-radius:10px;">Save changes</button>
        </aside>
      </div>
    </div>
  </div>
""" + TAP_HELPER + """
  <script>
    let inStock = 2;
    let totalCount = 4;
    const stockBadge = document.getElementById('stock-badge');
    const tabIng = document.getElementById('tab-ingredients');
    const sidebarCounts = document.getElementById('sidebar-counts');
    function updateCounts() {
      stockBadge.textContent = `${inStock} in stock`;
      tabIng.textContent = `Ingredients ${totalCount}`;
      sidebarCounts.textContent = `${totalCount} ingredients · 1 tools`;
    }
    document.getElementById('toggle-rice').addEventListener('click', () => {
      const btn = document.getElementById('toggle-rice');
      btn.textContent = '✓';
      btn.style.background = '#dfe2d5';
      btn.style.color = '#2f472d';
      btn.style.borderColor = 'transparent';
      document.getElementById('rice-status').textContent = 'In stock';
      document.getElementById('detail-status').textContent = 'In stock';
      inStock = 3;
      updateCounts();
    });
    document.getElementById('add-btn').addEventListener('click', () => {
      const name = document.getElementById('new-name').value.trim();
      const qty = document.getElementById('new-qty').value.trim();
      const unit = document.getElementById('new-unit').value.trim();
      if (!name) return;
      const row = document.createElement('div');
      row.className = 'pantry-row';
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-color);opacity:0;transform:translateY(8px);transition:opacity 280ms ease, transform 280ms cubic-bezier(.22,1,.36,1);';
      row.innerHTML = `<div><div style="font:700 13px var(--font-body);color:var(--text-primary);">${name}</div><div style="font-size:11px;color:var(--text-secondary);">In stock</div></div><div style="display:flex;align-items:center;gap:10px;"><strong style="font-size:12px;">${qty} ${unit}</strong><span style="display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#dfe2d5;color:#2f472d;font-weight:700;">✓</span></div>`;
      document.getElementById('pantry-list').appendChild(row);
      requestAnimationFrame(() => { row.style.opacity = '1'; row.style.transform = 'none'; });
      document.getElementById('new-name').value = '';
      document.getElementById('new-qty').value = '';
      document.getElementById('new-unit').value = '';
      document.getElementById('detail-name').textContent = name;
      document.getElementById('detail-status').textContent = 'In stock';
      document.getElementById('detail-amount').textContent = `${qty} ${unit}`;
      document.getElementById('detail-input-name').value = name;
      document.getElementById('detail-input-amt').value = qty;
      document.getElementById('detail-input-unit').value = unit;
      inStock += 1;
      totalCount += 1;
      updateCounts();
    });
  </script>
</body>
</html>
"""

GROCERY_HTML = SHARED_HEAD + """
<body>
  <div style="position:relative;min-height:100vh;padding:24px 32px;background:var(--bg-base);box-sizing:border-box;">
    <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <div>
        <div style="font:800 11px var(--font-body);letter-spacing:.08em;color:var(--text-secondary);">GROCERY LISTS</div>
        <h1 style="margin:2px 0 0;font:700 32px/1.15 var(--font-display);color:var(--text-primary);">Shopping</h1>
      </div>
      <button id="open-transfer" type="button" class="btn btn-secondary" style="font-size:13px;padding:10px 16px;border-radius:12px;">Add purchased to pantry</button>
    </header>

    <section class="neumo-card" style="padding:20px 24px;border-radius:20px;background:var(--neumo-surface);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="font:700 20px var(--font-display);color:var(--text-primary);">Shopping checklist</strong>
        <span id="progress-label" style="font:700 12px var(--font-body);color:var(--text-secondary);">0 of 3 checked</span>
      </div>
      <div style="height:6px;border-radius:999px;background:var(--border-color);overflow:hidden;margin-bottom:18px;">
        <div id="progress-bar" style="height:100%;width:0%;background:#566b4c;transition:width 320ms cubic-bezier(.22,1,.36,1);"></div>
      </div>
      <div style="display:flex;flex-direction:column;">
        <label class="g-item" style="display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--border-color);cursor:pointer;">
          <span style="display:flex;align-items:center;gap:14px;">
            <input id="chk-rice" type="checkbox" style="width:22px;height:22px;accent-color:#566b4c;" />
            <span><strong style="display:block;font-size:15px;">Rice</strong><small style="color:var(--text-secondary);">500 g · Added by you</small></span>
          </span>
        </label>
        <label class="g-item" style="display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--border-color);cursor:pointer;">
          <span style="display:flex;align-items:center;gap:14px;">
            <input id="chk-beans" type="checkbox" style="width:22px;height:22px;accent-color:#566b4c;" />
            <span><strong style="display:block;font-size:15px;">Beans</strong><small style="color:var(--text-secondary);">400 g · Added by you</small></span>
          </span>
        </label>
        <label class="g-item" style="display:flex;align-items:center;justify-content:space-between;padding:14px 0;cursor:pointer;">
          <span style="display:flex;align-items:center;gap:14px;">
            <input id="chk-soap" type="checkbox" style="width:22px;height:22px;accent-color:#566b4c;" />
            <span><strong style="display:block;font-size:15px;">Dish soap</strong><small style="color:var(--text-secondary);">1 bottle · Household</small></span>
          </span>
        </label>
      </div>
      <div id="toast" style="margin-top:14px;padding:10px 14px;border-radius:12px;background:#dfe2d5;color:#2f472d;font:700 13px var(--font-body);opacity:0;transform:translateY(6px);transition:opacity 240ms ease, transform 240ms ease;">
        Added 2 ingredients to Home pantry.
      </div>
    </section>

    <div id="modal-backdrop" style="position:fixed;inset:0;background:rgba(48,45,37,0.42);display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity 240ms ease;">
      <div id="modal-card" style="width:460px;background:var(--bg-base);border-radius:22px;padding:28px 30px;box-shadow:0 24px 60px rgba(0,0,0,0.22);transform:translateY(14px) scale(0.98);transition:transform 260ms cubic-bezier(.22,1,.36,1);">
        <h2 style="margin:0 0 6px;font:700 24px/1.2 var(--font-display);color:var(--text-primary);">Add purchased ingredients to pantry</h2>
        <p style="margin:0 0 18px;font-size:13px;color:var(--text-secondary);">Select ingredients to add to a pantry.</p>
        <label style="display:block;font:700 13px var(--font-body);margin-bottom:6px;">Pantry</label>
        <select style="width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--border-color);background:var(--neumo-surface);font-size:14px;margin-bottom:18px;">
          <option>Home pantry</option>
        </select>
        <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:20px;font-size:14px;">
          <label style="display:flex;align-items:center;gap:10px;"><input type="checkbox" checked style="width:18px;height:18px;accent-color:var(--accent-ink);" /> Rice · 500 g</label>
          <label style="display:flex;align-items:center;gap:10px;"><input type="checkbox" checked style="width:18px;height:18px;accent-color:var(--accent-ink);" /> Beans · 400 g</label>
          <label style="display:flex;align-items:center;gap:10px;"><input type="checkbox" style="width:18px;height:18px;accent-color:var(--accent-ink);" /> Dish soap · 1 bottle</label>
        </div>
        <div style="display:flex;align-items:center;gap:14px;">
          <button id="confirm-transfer" type="button" class="btn btn-primary" style="font-size:13px;padding:10px 18px;border-radius:12px;">Add to pantry</button>
          <span style="font-size:13px;color:var(--text-secondary);">Cancel</span>
        </div>
      </div>
    </div>
  </div>
""" + TAP_HELPER + """
  <script>
    const boxes = ['chk-rice', 'chk-beans', 'chk-soap'].map(id => document.getElementById(id));
    function syncProgress() {
      const done = boxes.filter(b => b.checked).length;
      document.getElementById('progress-label').textContent = `${done} of 3 checked`;
      document.getElementById('progress-bar').style.width = `${(done / 3) * 100}%`;
    }
    for (const b of boxes) b.addEventListener('change', syncProgress);
    const backdrop = document.getElementById('modal-backdrop');
    const card = document.getElementById('modal-card');
    document.getElementById('open-transfer').addEventListener('click', () => {
      backdrop.style.opacity = '1';
      backdrop.style.pointerEvents = 'auto';
      card.style.transform = 'none';
    });
    document.getElementById('confirm-transfer').addEventListener('click', () => {
      backdrop.style.opacity = '0';
      backdrop.style.pointerEvents = 'none';
      const toast = document.getElementById('toast');
      toast.style.opacity = '1';
      toast.style.transform = 'none';
    });
  </script>
</body>
</html>
"""

SERVINGS_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;padding:14px 16px;background:var(--bg-base);box-sizing:border-box;display:flex;flex-direction:column;">
    <div id="calc-title" style="font:700 17px/1.3 var(--font-body);color:var(--text-primary);margin:0 0 12px 2px;">Recipe calculator · 1×</div>
    <section class="neumo-card" style="flex:1;padding:18px 20px;border-radius:22px;box-shadow:none;border:1px solid var(--border-color);background:var(--neumo-surface);display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;align-items:center;gap:10px;">
        <strong style="font:700 18px var(--font-body);color:var(--text-primary);">▾ Scale Recipe</strong>
        <span id="mult-pill" style="padding:3px 10px;border-radius:999px;background:var(--accent);color:var(--on-accent);font:700 13px var(--font-body);">×1.0</span>
      </div>

      <div>
        <div style="font:600 14px var(--font-body);color:var(--text-secondary);margin-bottom:8px;">Multiplier</div>
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;">
          <input id="mult-input" type="text" value="1" readonly style="width:92px;padding:10px 12px;border-radius:12px;border:1px solid var(--border-color);background:var(--bg-base);font:700 16px var(--font-body);text-align:center;color:var(--text-primary);" />
          <button type="button" class="btn btn-primary" style="padding:10px 18px;border-radius:12px;font-size:15px;">Apply</button>
        </div>
        <div style="display:flex;gap:8px;">
          <button data-m="0.5" type="button" class="m-btn" style="padding:8px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font:700 14px var(--font-body);cursor:pointer;">½x</button>
          <button data-m="1" type="button" class="m-btn is-active" style="padding:8px 12px;border-radius:10px;border:1px solid transparent;background:var(--accent);color:var(--on-accent);font:700 14px var(--font-body);cursor:pointer;">1x</button>
          <button data-m="2" type="button" class="m-btn" style="padding:8px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font:700 14px var(--font-body);cursor:pointer;">2x</button>
          <button data-m="3" type="button" class="m-btn" style="padding:8px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font:700 14px var(--font-body);cursor:pointer;">3x</button>
          <button data-m="4" type="button" class="m-btn" style="padding:8px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font:700 14px var(--font-body);cursor:pointer;">4x</button>
        </div>
      </div>

      <div>
        <div style="font:600 14px var(--font-body);color:var(--text-secondary);margin-bottom:8px;">Or scale by target ingredient</div>
        <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border-color);background:var(--bg-base);font-size:15px;color:var(--text-primary);margin-bottom:10px;">- wheat noodles (200 g)</div>
        <div style="display:flex;gap:10px;align-items:center;">
          <input id="target-input" type="text" placeholder="desired amount" style="width:130px;padding:9px 12px;border-radius:12px;border:1px solid var(--border-color);background:var(--bg-base);font-size:15px;color:var(--text-primary);" />
          <button id="target-apply" type="button" class="btn btn-secondary" style="padding:9px 16px;border-radius:12px;font-size:15px;">Apply</button>
        </div>
      </div>

      <div id="servings-meta" style="font-size:15px;color:var(--text-secondary);padding-top:4px;">2 servings · Prep: 5 min · Cook: 10 min</div>

      <div>
        <div style="font:700 17px var(--font-body);color:var(--text-primary);margin-bottom:8px;">Scaled Ingredients</div>
        <ul id="scaled-list" style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;font-size:16px;color:var(--text-primary);">
          <li>- 200 g wheat noodles</li>
          <li>- 2 tbsp chili oil</li>
          <li>- 3 cloves garlic</li>
          <li>- 1 tbsp soy sauce</li>
        </ul>
      </div>
    </section>
  </div>
""" + TAP_HELPER + """
  <script>
    const BASE = [
      [200, 'g', 'wheat noodles'],
      [2, 'tbsp', 'chili oil'],
      [3, 'cloves', 'garlic'],
      [1, 'tbsp', 'soy sauce'],
    ];
    function fmt(n) { return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(1))); }
    function setScale(m) {
      document.getElementById('calc-title').textContent = `Recipe calculator · ${fmt(m)}×`;
      document.getElementById('mult-pill').textContent = `×${m.toFixed(1)}`;
      document.getElementById('mult-input').value = fmt(m);
      document.getElementById('servings-meta').textContent = `${fmt(2 * m)} servings · Prep: 5 min · Cook: 10 min`;
      const list = document.getElementById('scaled-list');
      list.innerHTML = BASE.map(([a, u, name]) => `<li>- ${fmt(a * m)} ${u} ${name}</li>`).join('');
      for (const btn of document.querySelectorAll('.m-btn')) {
        const active = Number(btn.dataset.m) === m;
        btn.style.background = active ? 'var(--accent)' : 'var(--bg-base)';
        btn.style.color = active ? 'var(--on-accent)' : 'var(--text-primary)';
        btn.style.borderColor = active ? 'transparent' : 'var(--border-color)';
      }
    }
    for (const btn of document.querySelectorAll('.m-btn')) {
      btn.addEventListener('click', () => setScale(Number(btn.dataset.m)));
    }
    document.getElementById('target-apply').addEventListener('click', () => {
      const val = Number(document.getElementById('target-input').value);
      if (val > 0) setScale(val / 200);
    });
  </script>
</body>
</html>
"""

IMAGE_EDITOR_HTML = SHARED_HEAD + """
<body>
  <div style="min-height:100vh;padding:22px 26px;background:var(--bg-base);box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;">
    <header style="display:flex;justify-content:space-between;align-items:center;">
      <div>
        <h1 style="margin:0;font:700 22px var(--font-display);color:var(--text-primary);">Edit image</h1>
        <div style="font-size:13px;color:var(--text-secondary);">Visual preview</div>
      </div>
      <div style="display:flex;gap:10px;align-items:center;">
        <button id="rot-l" type="button" class="btn btn-secondary" style="padding:8px 12px;border-radius:10px;font-size:14px;">↶</button>
        <button id="rot-r" type="button" class="btn btn-secondary" style="padding:8px 12px;border-radius:10px;font-size:14px;">↷</button>
        <button id="reset-btn" type="button" class="btn btn-secondary" style="padding:8px 14px;border-radius:10px;font-size:13px;">Reset</button>
      </div>
    </header>

    <div style="display:grid;place-items:center;margin:14px 0;">
      <div style="position:relative;width:520px;height:348px;border-radius:14px;overflow:hidden;box-shadow:0 14px 36px rgba(48,45,37,0.18);background:#222;">
        <img id="preview-photo" src="/tacos.webp" alt="" style="width:100%;height:100%;object-fit:cover;transition:transform 420ms cubic-bezier(.22,1,.36,1), filter 420ms ease;" />
        <div id="crop-box" style="position:absolute;inset:0%;border:2.5px solid #e08b6f;border-radius:6px;box-shadow:0 0 0 9999px rgba(0,0,0,0.28);pointer-events:none;transition:inset 420ms cubic-bezier(.22,1,.36,1);"></div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-bottom:14px;">
      <div>
        <div style="font:700 12px var(--font-body);color:var(--accent-ink);margin-bottom:12px;">Frame</div>
        <div style="display:grid;grid-template-columns:56px 1fr 64px;align-items:center;gap:10px;margin-bottom:10px;font-size:13px;">
          <span>Crop</span>
          <input id="sl-crop" type="range" min="60" max="100" value="100" style="accent-color:var(--accent);" />
          <span id="val-crop" style="padding:5px 8px;border-radius:8px;background:var(--neumo-surface);text-align:right;font-weight:700;">100%</span>
        </div>
        <div style="display:grid;grid-template-columns:56px 1fr 64px;align-items:center;gap:10px;font-size:13px;">
          <span>X</span>
          <input type="range" min="-50" max="50" value="0" style="accent-color:var(--accent);" />
          <span style="padding:5px 8px;border-radius:8px;background:var(--neumo-surface);text-align:right;font-weight:700;">0 px</span>
        </div>
      </div>
      <div>
        <div style="font:700 12px var(--font-body);color:var(--accent-ink);margin-bottom:12px;">Transform</div>
        <div style="display:grid;grid-template-columns:56px 1fr 64px;align-items:center;gap:10px;margin-bottom:10px;font-size:13px;">
          <span>Rotate</span>
          <input id="sl-rot" type="range" min="-15" max="15" value="0" style="accent-color:var(--accent);" />
          <span id="val-rot" style="padding:5px 8px;border-radius:8px;background:var(--neumo-surface);text-align:right;font-weight:700;">0°</span>
        </div>
        <div style="display:grid;grid-template-columns:56px 1fr 64px;align-items:center;gap:10px;font-size:13px;">
          <span>Width</span>
          <input type="range" min="50" max="150" value="100" style="accent-color:var(--accent);" />
          <span style="padding:5px 8px;border-radius:8px;background:var(--neumo-surface);text-align:right;font-weight:700;">100%</span>
        </div>
      </div>
      <div>
        <div style="font:700 12px var(--font-body);color:var(--accent-ink);margin-bottom:12px;">Color</div>
        <div style="display:grid;grid-template-columns:72px 1fr 64px;align-items:center;gap:10px;margin-bottom:10px;font-size:13px;">
          <span>Saturation</span>
          <input id="sl-sat" type="range" min="50" max="160" value="100" style="accent-color:var(--accent);" />
          <span id="val-sat" style="padding:5px 8px;border-radius:8px;background:var(--neumo-surface);text-align:right;font-weight:700;">100%</span>
        </div>
        <div style="display:grid;grid-template-columns:72px 1fr 64px;align-items:center;gap:10px;font-size:13px;">
          <span>Warmth</span>
          <input id="sl-warm" type="range" min="80" max="130" value="100" style="accent-color:var(--accent);" />
          <span id="val-warm" style="padding:5px 8px;border-radius:8px;background:var(--neumo-surface);text-align:right;font-weight:700;">100%</span>
        </div>
      </div>
    </div>

    <footer style="display:flex;justify-content:flex-end;gap:12px;">
      <button type="button" class="btn btn-secondary" style="padding:10px 18px;border-radius:12px;font-size:14px;">Cancel</button>
      <button id="apply-img" type="button" class="btn btn-primary" style="padding:10px 20px;border-radius:12px;font-size:14px;">Apply changes</button>
    </footer>
  </div>
""" + TAP_HELPER + """
  <script>
    const photo = document.getElementById('preview-photo');
    const cropBox = document.getElementById('crop-box');
    const slCrop = document.getElementById('sl-crop');
    const slRot = document.getElementById('sl-rot');
    const slSat = document.getElementById('sl-sat');
    const slWarm = document.getElementById('sl-warm');
    window.applyEditor = (crop, rot, sat, warm) => {
      slCrop.value = crop;
      slRot.value = rot;
      slSat.value = sat;
      slWarm.value = warm;
      document.getElementById('val-crop').textContent = `${crop}%`;
      document.getElementById('val-rot').textContent = `${rot}°`;
      document.getElementById('val-sat').textContent = `${sat}%`;
      document.getElementById('val-warm').textContent = `${warm}%`;
      const inset = ((100 - crop) / 2).toFixed(1);
      cropBox.style.inset = `${inset}%`;
      photo.style.transform = `rotate(${rot}deg) scale(${rot === 0 ? 1 : 1.08})`;
      photo.style.filter = `saturate(${sat}%) brightness(${warm}%)`;
    };
  </script>
</body>
</html>
"""


def extract_tacos_bytes() -> bytes:
    """Crop the fish taco photo inside the static preview's crop box."""
    with Image.open(FEATURES_DIR / "image-editor.webp") as img:
        w, h = img.size
        crop = img.crop((int(w * 0.308), int(h * 0.184), int(w * 0.692), int(h * 0.542)))
        buf = io.BytesIO()
        crop.save(buf, format="WEBP", quality=92)
        return buf.getvalue()


def encode_mp4(webm_path: pathlib.Path, mp4_path: pathlib.Path, width: int, height: int, trim_start: float = 0.3):
    mp4_path.parent.mkdir(parents=True, exist_ok=True)
    # H.264 yuv420p requires even dimensions; keep exact even target sizes.
    even_w = width - (width % 2)
    even_h = height - (height % 2)
    cmd = [
        "ffmpeg",
        "-y",
        "-ss",
        f"{trim_start:.2f}",
        "-i",
        str(webm_path),
        "-vf",
        f"scale={even_w}:{even_h}:flags=lanczos,fps=30",
        "-c:v",
        "libx264",
        "-profile:v",
        "high",
        "-level",
        "4.0",
        "-pix_fmt",
        "yuv420p",
        "-crf",
        "24",
        "-preset",
        "slow",
        "-movflags",
        "+faststart",
        "-an",
        str(mp4_path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def record_pantry(browser, base_url: str, tmpdir: pathlib.Path):
    ctx = browser.new_context(
        viewport={"width": 956, "height": 600},
        record_video_dir=str(tmpdir),
        record_video_size={"width": 956, "height": 600},
    )
    page = ctx.new_page()
    page.goto(f"{base_url}/pantry", wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(850)

    # Mark Brown rice in stock
    toggle = page.locator("#toggle-rice")
    page.evaluate("el => window.tapAt(el)", toggle.element_handle())
    toggle.click()
    page.wait_for_timeout(1100)

    # Add Garlic · 4 cloves
    page.locator("#new-name").type("Garlic", delay=75)
    page.locator("#new-qty").type("4", delay=90)
    page.locator("#new-unit").type("cloves", delay=65)
    page.wait_for_timeout(350)
    add_btn = page.locator("#add-btn")
    page.evaluate("el => window.tapAt(el)", add_btn.element_handle())
    add_btn.click()
    page.wait_for_timeout(1600)

    vp = pathlib.Path(page.video.path())
    ctx.close()
    encode_mp4(vp, PANTRY_OUT, 956, 600)


def record_grocery(browser, base_url: str, tmpdir: pathlib.Path):
    ctx = browser.new_context(
        viewport={"width": 944, "height": 590},
        record_video_dir=str(tmpdir),
        record_video_size={"width": 944, "height": 590},
    )
    page = ctx.new_page()
    page.goto(f"{base_url}/grocery", wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(750)

    for cid in ("#chk-rice", "#chk-beans"):
        box = page.locator(cid)
        page.evaluate("el => window.tapAt(el)", box.element_handle())
        box.check()
        page.wait_for_timeout(700)

    open_btn = page.locator("#open-transfer")
    page.evaluate("el => window.tapAt(el)", open_btn.element_handle())
    open_btn.click()
    page.wait_for_timeout(1400)

    confirm = page.locator("#confirm-transfer")
    page.evaluate("el => window.tapAt(el)", confirm.element_handle())
    confirm.click()
    page.wait_for_timeout(1400)

    vp = pathlib.Path(page.video.path())
    ctx.close()
    encode_mp4(vp, GROCERY_OUT, 944, 590)


def record_servings(browser, base_url: str, tmpdir: pathlib.Path):
    ctx = browser.new_context(
        viewport={"width": 440, "height": 572},
        record_video_dir=str(tmpdir),
        record_video_size={"width": 440, "height": 572},
    )
    page = ctx.new_page()
    page.goto(f"{base_url}/servings", wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(850)

    for mult in ("2", "3"):
        btn = page.locator(f'.m-btn[data-m="{mult}"]')
        page.evaluate("el => window.tapAt(el)", btn.element_handle())
        btn.click()
        page.wait_for_timeout(1100)

    page.locator("#target-input").type("300", delay=95)
    page.wait_for_timeout(300)
    apply_btn = page.locator("#target-apply")
    page.evaluate("el => window.tapAt(el)", apply_btn.element_handle())
    apply_btn.click()
    page.wait_for_timeout(1500)

    vp = pathlib.Path(page.video.path())
    ctx.close()
    encode_mp4(vp, SERVINGS_OUT, 440, 572)


def record_image_editor(browser, base_url: str, tmpdir: pathlib.Path):
    ctx = browser.new_context(
        viewport={"width": 1084, "height": 752},
        record_video_dir=str(tmpdir),
        record_video_size={"width": 1084, "height": 752},
    )
    page = ctx.new_page()
    page.goto(f"{base_url}/image-editor", wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(800)

    # Crop 100 -> 85%
    page.evaluate("el => window.tapAt(el)", page.locator("#sl-crop").element_handle())
    page.evaluate("window.applyEditor(85, 0, 100, 100)")
    page.wait_for_timeout(1100)

    # Slight rotate -4deg -> 0deg
    page.evaluate("el => window.tapAt(el)", page.locator("#sl-rot").element_handle())
    page.evaluate("window.applyEditor(85, -4, 100, 100)")
    page.wait_for_timeout(1000)
    page.evaluate("window.applyEditor(85, 0, 100, 100)")
    page.wait_for_timeout(700)

    # Boost saturation & warmth slightly
    page.evaluate("el => window.tapAt(el)", page.locator("#sl-sat").element_handle())
    page.evaluate("window.applyEditor(85, 0, 126, 105)")
    page.wait_for_timeout(1400)

    vp = pathlib.Path(page.video.path())
    ctx.close()
    encode_mp4(vp, IMAGE_EDITOR_OUT, 1084, 752)


def main():
    tacos_bytes = extract_tacos_bytes()

    class PreviewHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(REPO), **kwargs)

        def do_GET(self):
            pages = {
                "/pantry": PANTRY_HTML,
                "/grocery": GROCERY_HTML,
                "/servings": SERVINGS_HTML,
                "/image-editor": IMAGE_EDITOR_HTML,
            }
            if self.path in pages:
                body = pages[self.path].encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
                return
            if self.path == "/tacos.webp":
                self.send_response(200)
                self.send_header("Content-Type", "image/webp")
                self.send_header("Content-Length", str(len(tacos_bytes)))
                self.end_headers()
                self.wfile.write(tacos_bytes)
                return
            super().do_GET()

        def log_message(self, format, *args):
            pass

    socketserver.TCPServer.allow_reuse_address = True
    server = socketserver.TCPServer(("127.0.0.1", 0), PreviewHandler)
    port = server.server_address[1]
    base_url = f"http://127.0.0.1:{port}"
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()

    try:
        with tempfile.TemporaryDirectory() as tmp:
            tmpdir = pathlib.Path(tmp)
            with sync_playwright() as p:
                browser_path = shutil.which("google-chrome") or shutil.which("chromium")
                launch_kwargs = {"args": ["--no-sandbox"]}
                if browser_path:
                    launch_kwargs["executable_path"] = browser_path
                browser = p.chromium.launch(**launch_kwargs)
                record_pantry(browser, base_url, tmpdir / "pantry")
                record_grocery(browser, base_url, tmpdir / "grocery")
                record_servings(browser, base_url, tmpdir / "servings")
                record_image_editor(browser, base_url, tmpdir / "image-editor")
                browser.close()
    finally:
        server.shutdown()

    for out in (PANTRY_OUT, GROCERY_OUT, SERVINGS_OUT, IMAGE_EDITOR_OUT):
        print(f"Encoded {out.relative_to(REPO)}: {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
