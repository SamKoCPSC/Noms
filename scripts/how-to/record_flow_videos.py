"""Record looping H.264 MP4 previews for the 8 Visual recipe flow / divided-ingredient screenshots.

Matches each existing assets/how-to/flow-*.webp poster's aspect ratio and cheesecake demo data:
  - assets/how-to/flow-ingredients.mp4 (1052x238)
  - assets/how-to/flow-divide.mp4 (1052x508)
  - assets/how-to/flow-portion.mp4 (1052x652)
  - assets/how-to/flow-breakdown.mp4 (1052x746)
  - assets/how-to/flow-picker.mp4 (1052x658)
  - assets/how-to/flow-diagram.mp4 (932x1042)
  - assets/how-to/flow-scaled-sugar.mp4 (390x844)
  - assets/how-to/flow-cooking.mp4 (390x640)
"""

import pathlib
import sys
import tempfile
from playwright.sync_api import sync_playwright

REPO = pathlib.Path(__file__).resolve().parents[2]
OUT_DIR = REPO / "assets/how-to"

sys.path.insert(0, str(REPO / "scripts/landing"))
from capture_helpers import (
    CURSOR_HTML,
    build_head,
    glide_check,
    glide_click,
    glide_type,
    launch_chromium,
    record_clip,
    serve_preview,
)

SHARED_HEAD = build_head(
    "/assets/main.css",
    "/assets/tailwind.css",
    "/assets/mobile.css",
)

CHIP_STYLE = "display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:12px;background:#dfe9dc;color:#213524;font:700 15px var(--font-body);"

FLOW_ING_HTML = SHARED_HEAD + f"""
<body>
  <div style="padding:18px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div style="display:flex;align-items:flex-start;gap:14px;">
      <span style="width:42px;height:42px;border-radius:50%;background:#dfe9dc;font:700 17px var(--font-body);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">2</span>
      <div style="flex:1;padding:14px 18px;border-radius:16px;background:var(--bg-base);box-shadow:var(--elevation-inset);font-size:17px;color:var(--text-primary);">Beat the cream cheese and sugar until smooth.</div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding-left:56px;flex-wrap:wrap;">
      <span style="{CHIP_STYLE}">Cream cheese ×</span>
      <span id="chip-sugar" style="{CHIP_STYLE}display:none;">Sugar ×</span>
      <button id="add-ing" type="button" style="border:0;background:transparent;cursor:pointer;color:var(--accent-ink);font:700 15px var(--font-body);padding:6px 10px;">+ Add input</button>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('add-ing').addEventListener('click', () => {
      document.getElementById('chip-sugar').style.display = 'inline-flex';
      document.getElementById('add-ing').textContent = 'Inputs linked ✓';
    });
  </script>
</body></html>
"""

FLOW_DIVIDE_HTML = SHARED_HEAD + f"""
<body>
  <div style="padding:18px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div style="display:flex;align-items:flex-start;gap:14px;">
      <span style="width:42px;height:42px;border-radius:50%;background:#dfe9dc;font:700 17px var(--font-body);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">1</span>
      <div style="flex:1;padding:14px 18px;border-radius:16px;background:var(--bg-base);box-shadow:var(--elevation-inset);font-size:17px;color:var(--text-primary);">Mix the crumbs, butter and sugar. Press into the pan.</div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding-left:56px;">
      <span style="{CHIP_STYLE}">Cracker crumbs ×</span>
      <span style="{CHIP_STYLE}">Butter ×</span>
      <span id="s-chip" style="{CHIP_STYLE}">Sugar ×</span>
      <span style="color:var(--accent-ink);font:700 15px var(--font-body);margin-left:6px;">Done</span>
    </div>
    <div class="neumo-card" style="margin-left:56px;padding:18px;border-radius:20px;display:flex;flex-direction:column;gap:14px;">
      <input id="fd-q" value="sugar" style="padding:12px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);" />
      <div style="padding:16px;border-radius:14px;background:#dfe9dc;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:17px;">
          <strong style="color:#1e2f20;">☑ Sugar</strong>
          <span style="color:var(--text-secondary);">200 g</span>
        </div>
        <button id="split-btn" type="button" style="align-self:flex-start;border:0;background:transparent;cursor:pointer;color:var(--accent-ink);font:700 16px var(--font-body);padding:0;">Split evenly across 2 steps</button>
        <div id="split-res" style="display:none;font:700 14px var(--font-body);color:#2b5537;">Split into Step 1 · 100 g and Step 2 · 100 g ✓</div>
      </div>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('split-btn').addEventListener('click', () => {
      document.getElementById('s-chip').textContent = 'Sugar · 100 g ×';
      document.getElementById('split-res').style.display = 'block';
    });
  </script>
</body></html>
"""

FLOW_PORTION_HTML = SHARED_HEAD + f"""
<body>
  <div style="padding:18px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div style="display:flex;align-items:flex-start;gap:14px;">
      <span style="width:42px;height:42px;border-radius:50%;background:#dfe9dc;font:700 17px var(--font-body);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">1</span>
      <div style="flex:1;padding:14px 18px;border-radius:16px;background:var(--bg-base);box-shadow:var(--elevation-inset);font-size:17px;">Mix the crumbs, butter and sugar. Press into the pan.</div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding-left:56px;">
      <span style="{CHIP_STYLE}">Cracker crumbs ×</span>
      <span style="{CHIP_STYLE}">Butter ×</span>
      <span id="fp-chip" style="{CHIP_STYLE}">Sugar · 100 g ×</span>
    </div>
    <div class="neumo-card" style="margin-left:56px;padding:20px;border-radius:20px;display:flex;flex-direction:column;gap:14px;">
      <div style="padding:18px;border-radius:16px;background:#dfe9dc;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;font-size:18px;"><strong>☑ Sugar</strong><span>200 g</span></div>
        <div style="display:flex;align-items:center;gap:14px;">
          <input id="fp-amt" value="100" style="width:120px;padding:12px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:700 18px var(--font-body);" />
          <span style="font-size:16px;color:var(--text-secondary);">g</span>
          <span class="neumo-card" style="padding:10px 16px;border-radius:12px;font:700 15px var(--font-body);">Use remaining</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:16px;">
          <span id="fp-alloc">200 / 200 g allocated</span>
          <strong id="fp-left" style="color:#2b5537;">✓ Fully allocated</strong>
        </div>
        <div style="height:10px;border-radius:999px;background:#c8cebe;overflow:hidden;display:flex;">
          <div id="bar-1" style="width:50%;background:#8db084;transition:width .25s;"></div>
          <div id="bar-2" style="width:50%;background:#4a6f47;transition:width .25s;"></div>
        </div>
        <div id="fp-legend" style="font:700 15px var(--font-body);color:#263827;">● Step 1 · 100 g &nbsp;&nbsp; ● Step 2 · 100 g</div>
      </div>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('fp-amt').addEventListener('input', (e) => {
      const v = Number(e.target.value) || 0;
      const tot = v + 100;
      const left = Math.max(0, 200 - tot);
      document.getElementById('fp-chip').textContent = `Sugar · ${v} g ×`;
      document.getElementById('fp-alloc').textContent = `${tot} / 200 g allocated`;
      document.getElementById('fp-left').textContent = left > 0 ? `${left} g left` : '✓ Fully allocated';
      document.getElementById('fp-left').style.color = left > 0 ? '#8c530b' : '#2b5537';
      document.getElementById('bar-1').style.width = (v / 2) + '%';
      document.getElementById('fp-legend').textContent = `● Step 1 · ${v} g \u00a0\u00a0 ● Step 2 · 100 g`;
    });
  </script>
</body></html>
"""

FLOW_BREAKDOWN_HTML = SHARED_HEAD + """
<body>
  <div style="padding:22px 26px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div style="display:flex;align-items:center;justify-content:space-between;font-size:20px;">
      <div><strong>200 g</strong> &nbsp; Sugar</div>
      <span id="fb-status" style="color:#8c530b;font:700 17px var(--font-body);">60 g left</span>
    </div>
    <div style="font-size:16px;color:var(--text-secondary);" id="fb-alloc">140 / 200 g allocated</div>
    <div style="height:10px;border-radius:999px;background:#c8cebe;overflow:hidden;display:flex;">
      <div style="width:20%;background:#8db084;"></div>
      <div id="fb-bar2" style="width:50%;background:#4a6f47;transition:width .3s;"></div>
    </div>
    <div id="fb-leg" style="font:700 16px var(--font-body);">● Step 1 · 40 g &nbsp;&nbsp; ● Step 2 · 100 g</div>
    <section class="neumo-card" style="padding:22px 24px;border-radius:22px;display:flex;flex-direction:column;gap:18px;">
      <h2 style="margin:0;font:700 22px var(--font-display);">Where is Sugar used?</h2>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding-bottom:16px;border-bottom:1px solid var(--border-color);">
        <div><strong style="display:block;font-size:16px;">☑ Step 1</strong><span style="color:var(--text-secondary);font-size:15px;">Mix the crumbs, butter and sugar. Press into the pan.</span></div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="neumo-card" style="padding:10px 18px;border-radius:12px;font:700 16px var(--font-body);">40 g</span>
          <span style="padding:10px 16px;border-radius:12px;color:var(--text-secondary);font:700 15px var(--font-body);">Use remaining</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;">
        <div><strong style="display:block;font-size:16px;">☑ Step 2</strong><span style="color:var(--text-secondary);font-size:15px;">Beat the cream cheese and sugar until smooth.</span></div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span id="fb-s2" class="neumo-card" style="padding:10px 18px;border-radius:12px;font:700 16px var(--font-body);">100 g</span>
          <button id="fb-rem" type="button" class="btn btn-secondary" style="padding:10px 18px;font-size:15px;font-weight:700;">Use remaining</button>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border-color);">
        <div style="display:flex;gap:18px;align-items:center;">
          <span class="neumo-card" style="padding:9px 16px;border-radius:12px;font:700 15px var(--font-body);">Split evenly</span>
          <span style="color:var(--accent-ink);font:700 15px var(--font-body);">Remove split</span>
        </div>
        <button id="fb-done" type="button" class="btn btn-primary" style="padding:10px 22px;font-size:15px;">Done</button>
      </div>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('fb-rem').addEventListener('click', () => {
      document.getElementById('fb-s2').textContent = '160 g';
      document.getElementById('fb-bar2').style.width = '80%';
      document.getElementById('fb-alloc').textContent = '200 / 200 g allocated';
      document.getElementById('fb-status').textContent = '✓ Fully allocated';
      document.getElementById('fb-status').style.color = '#2b5537';
      document.getElementById('fb-leg').textContent = '● Step 1 · 40 g \u00a0\u00a0 ● Step 2 · 160 g';
      const b = document.getElementById('fb-rem');
      b.style.background = '#dfe9dc'; b.style.color = '#213524'; b.textContent = '✓ Remaining';
    });
    document.getElementById('fb-done').addEventListener('click', () => {
      const btn = document.getElementById('fb-done');
      btn.textContent = 'Saved ✓';
    });
  </script>
</body></html>
"""

FLOW_PICKER_HTML = SHARED_HEAD + f"""
<body>
  <div style="padding:18px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div style="display:flex;align-items:flex-start;gap:14px;">
      <span style="width:42px;height:42px;border-radius:50%;background:#dfe9dc;font:700 17px var(--font-body);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">3</span>
      <div style="flex:1;padding:14px 18px;border-radius:16px;background:var(--bg-base);box-shadow:var(--elevation-inset);font-size:17px;">Blend in the sour cream and vanilla.</div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding-left:56px;">
      <span id="pk-s2" style="display:none;padding:7px 14px;border-radius:12px;background:#f3dad3;color:#682b1c;font:700 15px var(--font-body);">Step 2 ×</span>
      <span style="{CHIP_STYLE}">Sour cream ×</span>
      <span style="{CHIP_STYLE}">Vanilla ×</span>
      <span style="color:var(--accent-ink);font:700 15px var(--font-body);margin-left:6px;">Done</span>
    </div>
    <div class="neumo-card" style="margin-left:56px;padding:18px;border-radius:20px;display:flex;flex-direction:column;gap:12px;">
      <input id="pk-q" value="" placeholder="Search steps or ingredients…" style="padding:12px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);" />
      <label id="row-s2" data-hay="step 2 beat the cream cheese and sugar until smooth" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-radius:14px;background:var(--bg-base);cursor:pointer;font-size:16px;transition:background .15s;">
        <span><input id="chk-s2" type="checkbox" style="width:18px;height:18px;margin-right:10px;" /><strong>Step 2</strong></span>
        <span style="color:var(--text-secondary);">Beat the cream cheese and sugar until smooth.</span>
      </label>
      <label data-hay="cream cheese 900 g" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-radius:14px;background:var(--bg-base);font-size:16px;">
        <span><input type="checkbox" style="width:18px;height:18px;margin-right:10px;" /><strong>Cream cheese</strong></span>
        <span style="color:var(--text-secondary);">900 g</span>
      </label>
      <label data-hay="sour cream 180 g" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-radius:14px;background:#dfe9dc;font-size:16px;">
        <span><input type="checkbox" checked style="width:18px;height:18px;margin-right:10px;" /><strong>Sour cream</strong></span>
        <span style="color:var(--text-secondary);">180 g</span>
      </label>
      <label data-hay="vanilla 10 g" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-radius:14px;background:#dfe9dc;font-size:16px;">
        <span><input type="checkbox" checked style="width:18px;height:18px;margin-right:10px;" /><strong>Vanilla</strong></span>
        <span style="color:var(--text-secondary);">10 g</span>
      </label>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('pk-q').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      for (const row of document.querySelectorAll('label[data-hay]')) {
        row.style.display = (!q || row.dataset.hay.includes(q)) ? 'flex' : 'none';
      }
    });
    document.getElementById('chk-s2').addEventListener('change', (e) => {
      document.getElementById('pk-s2').style.display = e.target.checked ? 'inline-flex' : 'none';
      document.getElementById('row-s2').style.background = e.target.checked ? '#dfe9dc' : 'var(--bg-base)';
    });
  </script>
</body></html>
"""

FLOW_DIAGRAM_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div class="neumo-card" style="padding:14px 18px;border-radius:16px;font:700 18px var(--font-display);">▼ Visual flow</div>
    <p style="margin:0;font-size:15px;color:var(--text-secondary);">Read from left to right. Select a step for details. Repeated inputs refer to the same preparation.</p>
    <div class="neumo-card" style="padding:12px;border-radius:20px;display:grid;grid-template-columns:1.15fr 1fr 1fr 1fr 1fr 1fr;grid-template-rows:repeat(8,minmax(74px,1fr));gap:6px;">
      <div id="ing-cc" style="grid-column:1;grid-row:1;padding:10px;border-radius:12px;background:#dfe9dc;font:700 14px/1.3 var(--font-body);display:flex;align-items:center;">900 g Cream cheese</div>
      <div id="ing-s160" style="grid-column:1;grid-row:2;padding:10px;border-radius:12px;background:#dfe9dc;font:700 14px/1.3 var(--font-body);display:flex;align-items:center;">160 g Sugar</div>
      <div id="ing-sc" style="grid-column:1 / 3;grid-row:3;padding:10px;border-radius:12px;background:#dfe9dc;font:700 14px/1.3 var(--font-body);display:flex;align-items:center;">180 g Sour cream</div>
      <div id="ing-van" style="grid-column:1 / 3;grid-row:4;padding:10px;border-radius:12px;background:#dfe9dc;font:700 14px/1.3 var(--font-body);display:flex;align-items:center;">10 g Vanilla</div>
      <div id="ing-eggs" style="grid-column:1 / 4;grid-row:5;padding:10px;border-radius:12px;background:#dfe9dc;font:700 14px/1.3 var(--font-body);display:flex;align-items:center;">200 g Eggs</div>
      <div id="ing-crumbs" style="grid-column:1;grid-row:6;padding:10px;border-radius:12px;background:#dfe9dc;font:700 14px/1.3 var(--font-body);display:flex;align-items:center;">180 g Cracker crumbs</div>
      <div id="ing-butter" style="grid-column:1;grid-row:7;padding:10px;border-radius:12px;background:#dfe9dc;font:700 14px/1.3 var(--font-body);display:flex;align-items:center;">75 g Butter</div>
      <div id="ing-s40" style="grid-column:1;grid-row:8;padding:10px;border-radius:12px;background:#dfe9dc;font:700 14px/1.3 var(--font-body);display:flex;align-items:center;">40 g Sugar</div>

      <button id="fs-2" type="button" style="grid-column:2;grid-row:1 / 3;border:2px solid transparent;border-radius:14px;background:#f0ece3;padding:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;font:600 14px/1.35 var(--font-body);">
        <span class="fs-badge" style="padding:4px 10px;border-radius:999px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Step 2</span>Beat the cream cheese and sugar until smooth.
      </button>
      <button id="fs-3" type="button" style="grid-column:3;grid-row:1 / 5;border:2px solid transparent;border-radius:14px;background:#f0ece3;padding:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;font:600 14px/1.35 var(--font-body);">
        <span class="fs-badge" style="padding:4px 10px;border-radius:999px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Step 3</span>Blend in the sour cream and vanilla.
      </button>
      <button id="fs-4" type="button" style="grid-column:4;grid-row:1 / 6;border:2px solid transparent;border-radius:14px;background:#c5d8bf;padding:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;font:600 14px/1.35 var(--font-body);">
        <span class="fs-badge" style="padding:4px 10px;border-radius:999px;background:#f3dad3;color:#2a241f;font:700 13px var(--font-body);">Step 4</span>Beat in the eggs one at a time.
      </button>
      <button id="fs-1" type="button" style="grid-column:2 / 5;grid-row:6 / 9;border:2px solid transparent;border-radius:14px;background:#c5d8bf;padding:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;font:600 14px/1.35 var(--font-body);">
        <span class="fs-badge" style="padding:4px 10px;border-radius:999px;background:#f3dad3;color:#2a241f;font:700 13px var(--font-body);">Step 1</span>Mix the crumbs, butter and sugar. Press into the pan.
      </button>
      <button id="fs-5" type="button" style="grid-column:5;grid-row:1 / 9;border:2px solid #c96f53;border-radius:14px;background:#f3dad3;padding:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;font:600 14px/1.35 var(--font-body);">
        <span class="fs-badge" style="padding:4px 10px;border-radius:999px;background:#d66e50;color:#fff;font:700 13px var(--font-body);">Step 5</span>Pour the filling over the crust.
      </button>
      <button id="fs-6" type="button" style="grid-column:6;grid-row:1 / 9;border:2px solid transparent;border-radius:14px;background:#f0ece3;padding:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;font:600 14px/1.35 var(--font-body);">
        <span class="fs-badge" style="padding:4px 10px;border-radius:999px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Step 6</span>Bake at 160°C for 60 minutes.
      </button>
    </div>
    <div id="fd-detail" style="padding:10px 4px;display:flex;flex-direction:column;gap:8px;">
      <strong id="fd-title" style="font-size:19px;">Step 5 of 6</strong>
      <div id="fd-body" style="font-size:16px;">Pour the filling over the crust.</div>
      <div id="fd-inputs" style="display:flex;gap:10px;flex-wrap:wrap;">
        <span style="padding:6px 12px;border-radius:10px;background:#f3dad3;font-size:14px;">Step 4 · Beat in the eggs one at a time.</span>
        <span style="padding:6px 12px;border-radius:10px;background:#f3dad3;font-size:14px;">Step 1 · Mix the crumbs, butter and sugar. Press into the pan.</span>
      </div>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    const STEPS = ['fs-1', 'fs-2', 'fs-3', 'fs-4', 'fs-5', 'fs-6'];
    const INGS = ['ing-cc', 'ing-s160', 'ing-sc', 'ing-van', 'ing-eggs', 'ing-crumbs', 'ing-butter', 'ing-s40'];
    const INFO = {
      'fs-2': {
        title: 'Step 2 of 6',
        body: 'Beat the cream cheese and sugar until smooth.',
        upstreamSteps: [],
        upstreamIngs: ['ing-cc', 'ing-s160'],
        pills: [['ing', '900 g Cream cheese'], ['ing', '160 g Sugar']],
      },
      'fs-5': {
        title: 'Step 5 of 6',
        body: 'Pour the filling over the crust.',
        upstreamSteps: ['fs-4', 'fs-1'],
        upstreamIngs: [],
        pills: [['step', 'Step 4 · Beat in the eggs one at a time.'], ['step', 'Step 1 · Mix the crumbs, butter and sugar. Press into the pan.']],
      },
      'fs-6': {
        title: 'Step 6 of 6',
        body: 'Bake at 160°C for 60 minutes.',
        upstreamSteps: ['fs-5'],
        upstreamIngs: [],
        pills: [['step', 'Step 5 · Pour the filling over the crust.']],
      },
    };
    function selectStep(id) {
      const cfg = INFO[id];
      for (const k of STEPS) {
        const el = document.getElementById(k);
        const badge = el.querySelector('.fs-badge');
        const isSelected = k === id;
        const isUpstream = cfg.upstreamSteps.includes(k);
        el.style.borderColor = isSelected ? '#c96f53' : 'transparent';
        el.style.background = isSelected ? '#f3dad3' : (isUpstream ? '#c5d8bf' : '#f0ece3');
        badge.style.background = isSelected ? '#d66e50' : (isUpstream ? '#f3dad3' : '#dfe9dc');
        badge.style.color = isSelected ? '#fff' : (isUpstream ? '#2a241f' : '#213524');
      }
      for (const ing of INGS) {
        document.getElementById(ing).style.background = cfg.upstreamIngs.includes(ing) ? '#c5d8bf' : '#dfe9dc';
      }
      document.getElementById('fd-title').textContent = cfg.title;
      document.getElementById('fd-body').textContent = cfg.body;
      document.getElementById('fd-inputs').innerHTML = cfg.pills
        .map(([kind, label]) => `<span style="padding:6px 12px;border-radius:10px;background:${kind === 'step' ? '#f3dad3' : '#dfe9dc'};font-size:14px;">${label}</span>`)
        .join('');
    }
    for (const id of Object.keys(INFO)) {
      document.getElementById(id).addEventListener('click', () => selectStep(id));
    }
  </script>
</body></html>
"""

FLOW_SCALED_HTML = SHARED_HEAD + """
<body>
  <div class="app-shell mobile-focused" style="padding:18px 16px;min-height:100vh;background:var(--bg-base);box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <header style="display:flex;align-items:center;justify-content:space-between;">
      <strong style="font:700 20px var(--font-display);">Classic vanilla cheesecake</strong>
      <span class="btn btn-secondary" style="padding:6px 14px;font-size:14px;">Close</span>
    </header>
    <div style="font:700 13px var(--font-body);color:var(--accent-ink);">Step 2 of 6</div>
    <div style="font:700 15px var(--font-body);">Inputs</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <span style="padding:6px 12px;border-radius:10px;background:#dfe9dc;font-size:14px;">1012.5 g Cream cheese</span>
      <span style="padding:6px 12px;border-radius:10px;background:#dfe9dc;font-size:14px;">180 g Sugar</span>
    </div>
    <h2 style="margin:6px 0;font:700 26px/1.2 var(--font-display);">Beat the cream cheese and sugar until smooth.</h2>
    <details id="fs-drawer" class="neumo-card" style="padding:16px;border-radius:20px;">
      <summary style="cursor:pointer;font:600 16px var(--font-body);">Ingredients · 9 servings</summary>
      <ul style="list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:12px;font-size:15px;">
        <li><label><input type="checkbox" id="c1" style="margin-right:10px;" /><strong>202.5 g</strong> Cracker crumbs</label></li>
        <li><label><input type="checkbox" style="margin-right:10px;" /><strong>84.38 g</strong> Butter</label></li>
        <li><label><input type="checkbox" id="c2" style="margin-right:10px;" /><strong>1012.5 g</strong> Cream cheese</label></li>
        <li><label><input type="checkbox" id="c3" style="margin-right:10px;" /><strong>225 g</strong> Sugar · divided</label></li>
        <li><label><input type="checkbox" style="margin-right:10px;" /><strong>202.5 g</strong> Sour cream</label></li>
      </ul>
    </details>
    <div style="margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <span class="btn btn-secondary" style="text-align:center;padding:12px;">Previous</span>
      <span class="btn btn-primary" style="text-align:center;padding:12px;background:#9db894;color:#1d2e1c;">Next step</span>
    </div>
  </div>
""" + CURSOR_HTML + """
</body></html>
"""

FLOW_COOKING_HTML = SHARED_HEAD + """
<body>
  <div class="app-shell mobile-focused" style="padding:18px 16px;min-height:100vh;background:var(--bg-base);box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <header style="display:flex;align-items:center;justify-content:space-between;">
      <strong style="font:700 20px var(--font-display);">Classic vanilla cheesecake</strong>
      <span class="btn btn-secondary" style="padding:6px 14px;font-size:14px;">Close</span>
    </header>
    <div id="fc-step" style="font:700 13px var(--font-body);color:var(--accent-ink);">Step 2 of 6</div>
    <div style="font:700 15px var(--font-body);">Inputs</div>
    <div id="fc-chips" style="display:flex;gap:8px;flex-wrap:wrap;">
      <span style="padding:6px 12px;border-radius:10px;background:#dfe9dc;font-size:14px;">1012.5 g Cream cheese</span>
      <span style="padding:6px 12px;border-radius:10px;background:#dfe9dc;font-size:14px;">180 g Sugar</span>
    </div>
    <h2 id="fc-text" style="margin:6px 0;font:700 26px/1.2 var(--font-display);">Beat the cream cheese and sugar until smooth.</h2>
    <div style="margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <button id="fc-prev" type="button" class="btn btn-secondary" style="padding:12px;">Previous</button>
      <button id="fc-next" type="button" class="btn btn-primary" style="padding:12px;background:#9db894;color:#1d2e1c;">Next step</button>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    const STEPS = [
      ['Step 2 of 6', 'Beat the cream cheese and sugar until smooth.', ['1012.5 g Cream cheese', '180 g Sugar']],
      ['Step 3 of 6', 'Blend in the sour cream and vanilla.', ['From Step 2', '202.5 g Sour cream', '11.25 g Vanilla']],
      ['Step 4 of 6', 'Beat in the eggs one at a time.', ['From Step 3', '225 g Eggs']],
    ];
    let idx = 0;
    function render() {
      const [s, t, cs] = STEPS[idx];
      document.getElementById('fc-step').textContent = s;
      document.getElementById('fc-text').textContent = t;
      document.getElementById('fc-chips').innerHTML = cs.map(c => `<span style="padding:6px 12px;border-radius:10px;background:${c.startsWith('From') ? '#f3dad3' : '#dfe9dc'};font-size:14px;">${c}</span>`).join('');
    }
    document.getElementById('fc-next').addEventListener('click', () => { idx = Math.min(2, idx + 1); render(); });
    document.getElementById('fc-prev').addEventListener('click', () => { idx = Math.max(0, idx - 1); render(); });
  </script>
</body></html>
"""


def main():
    def act_flow_ing(pg):
        pg.wait_for_timeout(450)
        glide_click(pg, "#add-ing", post_wait=1500)

    def act_flow_divide(pg):
        pg.wait_for_timeout(450)
        glide_click(pg, "#split-btn", post_wait=1650)

    def act_flow_portion(pg):
        glide_click(pg, "#fp-amt", post_wait=150)
        pg.locator("#fp-amt").fill("40")
        pg.wait_for_timeout(1650)

    def act_flow_breakdown(pg):
        glide_click(pg, "#fb-rem", post_wait=1250)
        glide_click(pg, "#fb-done", post_wait=900)

    def act_flow_picker(pg):
        glide_type(pg, "#pk-q", "cream", delay=70, post_wait=450)
        glide_check(pg, "#chk-s2", post_wait=1450)

    def act_flow_diagram(pg):
        glide_click(pg, "#fs-2", post_wait=1050)
        glide_click(pg, "#fs-5", post_wait=1150)
        glide_click(pg, "#fs-6", post_wait=1150)

    def act_flow_scaled(pg):
        glide_click(pg, "#fs-drawer summary", post_wait=750)
        glide_check(pg, "#c2", post_wait=650)
        glide_check(pg, "#c3", post_wait=1250)

    def act_flow_cooking(pg):
        glide_click(pg, "#fc-next", post_wait=1350)
        glide_click(pg, "#fc-next", post_wait=1350)

    jobs = [
        ("/flow-ingredients", FLOW_ING_HTML, 1052, 238, OUT_DIR / "flow-ingredients.mp4", act_flow_ing),
        ("/flow-divide", FLOW_DIVIDE_HTML, 1052, 508, OUT_DIR / "flow-divide.mp4", act_flow_divide),
        ("/flow-portion", FLOW_PORTION_HTML, 1052, 652, OUT_DIR / "flow-portion.mp4", act_flow_portion),
        ("/flow-breakdown", FLOW_BREAKDOWN_HTML, 1052, 746, OUT_DIR / "flow-breakdown.mp4", act_flow_breakdown),
        ("/flow-picker", FLOW_PICKER_HTML, 1052, 658, OUT_DIR / "flow-picker.mp4", act_flow_picker),
        ("/flow-diagram", FLOW_DIAGRAM_HTML, 932, 1042, OUT_DIR / "flow-diagram.mp4", act_flow_diagram),
        ("/flow-scaled-sugar", FLOW_SCALED_HTML, 390, 844, OUT_DIR / "flow-scaled-sugar.mp4", act_flow_scaled),
        ("/flow-cooking", FLOW_COOKING_HTML, 390, 640, OUT_DIR / "flow-cooking.mp4", act_flow_cooking),
    ]
    pages = {route: html for route, html, *_ in jobs}

    with serve_preview(REPO, pages) as base_url, tempfile.TemporaryDirectory() as tmp:
        root = pathlib.Path(tmp)
        with sync_playwright() as p:
            browser = launch_chromium(p)
            try:
                for idx, (route, _, w, h, out, fn) in enumerate(jobs):
                    record_clip(browser, base_url, route, w, h, out, root / f"fl{idx}", fn)
            finally:
                browser.close()

    for _, _, _, _, out, _ in jobs:
        print(f"Encoded {out.relative_to(REPO)}: {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
