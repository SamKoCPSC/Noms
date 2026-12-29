"""Record looping H.264 MP4 previews for the 16 remaining non-flow /how-to screenshots.

Matches each existing .webp poster's exact aspect ratio and Penguini / cookie demo data:
  - assets/how-to/sign-in.mp4 (750x304)
  - assets/how-to/cook-profile.mp4 (444x544)
  - assets/how-to/library.mp4 (1316x530)
  - assets/how-to/editor.mp4 (1110x666)
  - assets/how-to/visibility.mp4 (720x116)
  - assets/how-to/history.mp4 (1136x666)
  - assets/how-to/compare.mp4 (1032x226)
  - assets/how-to/restore.mp4 (1072x212)
  - assets/how-to/restored.mp4 (1024x808)
  - assets/how-to/lineage.mp4 (1110x366)
  - assets/how-to/cookie-ingredients.mp4 (596x450)
  - assets/how-to/cookie-target.mp4 (596x506)
  - assets/how-to/cookie-scaled.mp4 (548x290)
  - assets/how-to/discussions-mobile.mp4 (370x1546)
  - assets/how-to/import.mp4 (690x1032)
  - assets/how-to/settings.mp4 (1136x646)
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
)

SIGN_IN_HTML = SHARED_HEAD + """
<body>
  <div style="padding:26px 32px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:18px;">
    <button id="btn-google" type="button" class="btn btn-secondary" style="width:100%;height:72px;font-size:21px;font-weight:700;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:14px;">
      <span style="width:30px;height:30px;border-radius:50%;background:#fff;display:inline-flex;align-items:center;justify-content:center;font:800 18px sans-serif;color:#4285f4;box-shadow:0 1px 3px rgba(0,0,0,.12);">G</span>
      <span id="g-lbl">Continue with Google</span>
    </button>
    <button id="btn-github" type="button" class="btn btn-secondary" style="width:100%;height:72px;font-size:21px;font-weight:700;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:14px;">
      <span style="width:30px;height:30px;border-radius:50%;background:#24292f;color:#fff;display:inline-flex;align-items:center;justify-content:center;font:700 15px monospace;">GH</span>
      <span id="gh-lbl">Continue with GitHub</span>
    </button>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('btn-google').addEventListener('click', () => {
      document.getElementById('btn-google').style.background = 'color-mix(in srgb,var(--accent) 16%,var(--neumo-surface))';
      document.getElementById('g-lbl').textContent = 'Opening Google sign-in…';
    });
    document.getElementById('btn-github').addEventListener('click', () => {
      document.getElementById('btn-google').style.background = '';
      document.getElementById('g-lbl').textContent = 'Continue with Google';
      document.getElementById('btn-github').style.background = 'color-mix(in srgb,var(--accent) 16%,var(--neumo-surface))';
      document.getElementById('gh-lbl').textContent = 'Opening GitHub sign-in…';
    });
  </script>
</body></html>
"""

COOK_PROFILE_HTML = SHARED_HEAD + """
<body>
  <div style="padding:14px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;align-items:center;">
    <article id="card" class="neumo-card" style="width:100%;padding:16px;border-radius:20px;display:flex;flex-direction:column;gap:12px;transition:transform .2s ease,border-color .2s ease;border:1.5px solid transparent;box-sizing:border-box;">
      <div style="height:168px;border-radius:14px;background:var(--bg-base);box-shadow:var(--elevation-inset);display:flex;align-items:center;justify-content:center;color:var(--text-secondary);font-size:17px;">No recipe photo</div>
      <h2 style="margin:0;font:700 23px/1.2 var(--font-display);color:var(--text-primary);">Brown-butter chocolate chip cookies</h2>
      <p style="margin:0;font-size:15px;line-height:1.45;color:var(--text-secondary);">Nutty brown butter, a soft middle, and crisp golden edges.</p>
      <div style="font-size:14px;color:var(--text-secondary);">12 servings</div>
      <div style="display:flex;align-items:center;gap:18px;font-size:15px;color:var(--text-secondary);">
        <button id="like-btn" type="button" style="border:0;background:transparent;cursor:pointer;font:inherit;color:inherit;padding:0;">♡ <span id="like-cnt">0</span></button>
        <span>💬 0</span>
        <span id="copied" style="margin-left:auto;font-size:13px;font-weight:700;color:var(--accent-ink);opacity:0;transition:opacity .2s;">Link copied ✓</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:2px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="width:38px;height:38px;border-radius:50%;background:var(--accent);color:#fff;font:800 14px var(--font-body);display:inline-flex;align-items:center;justify-content:center;">PP</span>
          <strong style="font-size:16px;color:var(--text-primary);">@penguini</strong>
        </div>
        <button id="open-btn" type="button" class="btn btn-secondary" style="padding:7px 14px;font-size:13px;">Open →</button>
      </div>
    </article>
  </div>
""" + CURSOR_HTML + """
  <script>
    let likes = 0;
    document.getElementById('like-btn').addEventListener('click', () => {
      likes = likes ? 0 : 1;
      document.getElementById('like-btn').innerHTML = (likes ? '♥ ' : '♡ ') + '<span id="like-cnt">' + likes + '</span>';
      document.getElementById('like-btn').style.color = likes ? 'var(--accent-ink)' : 'inherit';
    });
    document.getElementById('open-btn').addEventListener('click', () => {
      document.getElementById('card').style.borderColor = 'var(--accent)';
      document.getElementById('card').style.transform = 'translateY(-3px)';
      document.getElementById('copied').style.opacity = '1';
      document.getElementById('copied').textContent = 'Opening recipe…';
    });
  </script>
</body></html>
"""

LIBRARY_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px 26px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:20px;">
    <header class="neumo-card" style="padding:20px 26px;border-radius:22px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
      <div>
        <h1 style="margin:0;font:700 26px var(--font-display);color:var(--text-primary);">Your library</h1>
        <p style="margin:4px 0 0;color:var(--text-secondary);font-size:15px;">Saved recipes and their sharing settings</p>
      </div>
      <div style="display:flex;align-items:center;gap:14px;">
        <input id="lib-q" type="search" placeholder="Search my recipes" style="padding:10px 16px;border-radius:14px;border:1px solid var(--border-color);background:var(--bg-base);font:600 15px var(--font-body);color:var(--text-primary);width:210px;" />
        <div style="display:inline-flex;padding:5px;border-radius:16px;background:var(--bg-base);box-shadow:var(--elevation-inset);">
          <button id="v-list" type="button" style="border:0;cursor:pointer;padding:8px 16px;border-radius:12px;background:var(--neumo-surface);font:700 15px var(--font-body);color:var(--text-primary);box-shadow:var(--elevation-raised-compact);">List</button>
          <button id="v-grid" type="button" style="border:0;cursor:pointer;padding:8px 16px;border-radius:12px;background:transparent;font:600 15px var(--font-body);color:var(--text-secondary);">Grid</button>
        </div>
      </div>
    </header>
    <section id="list-box" class="neumo-card" style="padding:22px 26px;border-radius:22px;">
      <div style="display:grid;grid-template-columns:2.4fr 1fr .8fr 1fr 1.1fr;font:700 14px var(--font-body);color:var(--text-secondary);padding-bottom:14px;border-bottom:1px solid var(--border-color);">
        <span>Recipe</span><span>Status</span><span>Visibility</span><span>Updated</span><span>Actions</span>
      </div>
      <div id="row-cookies" style="display:grid;grid-template-columns:2.4fr 1fr .8fr 1fr 1.1fr;align-items:center;padding:18px 0;">
        <div>
          <strong style="font-size:17px;color:var(--text-primary);display:block;">Brown-butter chocolate chip cookies</strong>
          <span style="font-size:14px;color:var(--text-secondary);">Nutty brown butter, a soft middle, and crisp golden edges.</span>
        </div>
        <span><span style="padding:5px 12px;border-radius:10px;background:#dfe2d5;color:#2c3b29;font:700 13px var(--font-body);">Published</span></span>
        <span style="font-size:15px;">Public</span>
        <span style="font-size:15px;">02 Dec 2026</span>
        <div style="display:flex;gap:10px;align-items:center;">
          <span style="font-size:14px;color:var(--text-secondary);">Edit</span>
          <button id="add-col" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:13px;">Add to Collection</button>
        </div>
      </div>
      <div id="row-draft" style="display:grid;grid-template-columns:2.4fr 1fr .8fr 1fr 1.1fr;align-items:center;padding:16px 0;border-top:1px solid var(--border-color);">
        <div>
          <strong style="font-size:17px;color:var(--text-primary);display:block;">Classic vanilla cheesecake</strong>
          <span style="font-size:14px;color:var(--text-secondary);">Silky cheesecake with a pressed graham crust.</span>
        </div>
        <span><span style="padding:5px 12px;border-radius:10px;background:#f2e2d4;color:#7a4027;font:700 13px var(--font-body);">Draft</span></span>
        <span style="font-size:15px;">Private</span>
        <span style="font-size:15px;">05 Dec 2026</span>
        <span style="font-size:14px;color:var(--text-secondary);">Resume draft</span>
      </div>
    </section>
    <section id="grid-box" style="display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;">
      <article class="neumo-card" style="padding:20px;border-radius:20px;">
        <span style="padding:4px 10px;border-radius:999px;background:#dfe2d5;font:700 12px var(--font-body);">Published · Public</span>
        <h3 style="margin:10px 0 6px;font:700 19px var(--font-display);">Brown-butter chocolate chip cookies</h3>
        <p style="margin:0;color:var(--text-secondary);font-size:14px;">Nutty brown butter, a soft middle, and crisp golden edges.</p>
      </article>
      <article class="neumo-card" style="padding:20px;border-radius:20px;">
        <span style="padding:4px 10px;border-radius:999px;background:#f2e2d4;font:700 12px var(--font-body);">Draft · Private</span>
        <h3 style="margin:10px 0 6px;font:700 19px var(--font-display);">Classic vanilla cheesecake</h3>
        <p style="margin:0;color:var(--text-secondary);font-size:14px;">Silky cheesecake with a pressed graham crust.</p>
      </article>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    const vList = document.getElementById('v-list');
    const vGrid = document.getElementById('v-grid');
    const listBox = document.getElementById('list-box');
    const gridBox = document.getElementById('grid-box');
    vGrid.addEventListener('click', () => {
      listBox.style.display = 'none'; gridBox.style.display = 'grid';
      vGrid.style.background = 'var(--neumo-surface)'; vGrid.style.color = 'var(--text-primary)'; vGrid.style.boxShadow = 'var(--elevation-raised-compact)';
      vList.style.background = 'transparent'; vList.style.color = 'var(--text-secondary)'; vList.style.boxShadow = 'none';
    });
    vList.addEventListener('click', () => {
      listBox.style.display = 'block'; gridBox.style.display = 'none';
      vList.style.background = 'var(--neumo-surface)'; vList.style.color = 'var(--text-primary)'; vList.style.boxShadow = 'var(--elevation-raised-compact)';
      vGrid.style.background = 'transparent'; vGrid.style.color = 'var(--text-secondary)'; vGrid.style.boxShadow = 'none';
    });
    document.getElementById('lib-q').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      document.getElementById('row-draft').style.display = (!q || 'cheesecake'.includes(q)) ? 'grid' : 'none';
    });
    document.getElementById('add-col').addEventListener('click', () => {
      document.getElementById('add-col').textContent = 'Added to Weekend baking ✓';
    });
  </script>
</body></html>
"""

EDITOR_HTML = SHARED_HEAD + """
<body>
  <div style="padding:24px 30px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;">
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <h1 style="margin:0;font:700 28px var(--font-display);color:var(--text-primary);">Basics</h1>
      <span id="save-tag" style="padding:4px 12px;border-radius:999px;background:#dfe2d5;color:#2c3b29;font:700 13px var(--font-body);">Draft saved</span>
    </div>
    <label style="display:flex;flex-direction:column;gap:6px;font:600 15px var(--font-body);color:var(--text-secondary);">Recipe Name *
      <input id="ed-name" value="Brown-butter chocolate chip cookies" style="padding:14px 18px;border-radius:16px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);color:var(--text-primary);" />
    </label>
    <label style="display:flex;flex-direction:column;gap:6px;font:600 15px var(--font-body);color:var(--text-secondary);">Description
      <textarea id="ed-desc" rows="3" style="padding:14px 18px;border-radius:16px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:400 16px/1.5 var(--font-body);color:var(--text-primary);resize:none;">Nutty brown butter, a soft middle, and crisp golden edges.</textarea>
    </label>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;">
      <label style="display:flex;flex-direction:column;gap:6px;font:600 15px var(--font-body);color:var(--text-secondary);">Prep time (min)
        <input id="ed-prep" value="0" style="padding:13px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);color:var(--text-primary);" />
      </label>
      <label style="display:flex;flex-direction:column;gap:6px;font:600 15px var(--font-body);color:var(--text-secondary);">Cook time (min)
        <input id="ed-cook" value="0" style="padding:13px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);color:var(--text-primary);" />
      </label>
      <label style="display:flex;flex-direction:column;gap:6px;font:600 15px var(--font-body);color:var(--text-secondary);">Servings
        <input id="ed-serv" value="12" style="padding:13px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);color:var(--text-primary);" />
      </label>
    </div>
    <label style="display:flex;flex-direction:column;gap:6px;font:600 15px var(--font-body);color:var(--text-secondary);">Tags
      <input id="ed-tags" placeholder="dinner, chicken, quick" style="padding:13px 18px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);color:var(--text-primary);" />
    </label>
    <p style="margin:0;font-size:14px;color:var(--text-secondary);">Publishing keeps the recipe’s current visibility. Manage visibility from the published recipe.</p>
  </div>
""" + CURSOR_HTML + """
  <script>
    const tag = document.getElementById('save-tag');
    function bump() { tag.textContent = 'Saving…'; setTimeout(() => { tag.textContent = 'Draft saved ✓'; }, 350); }
    for (const id of ['ed-prep', 'ed-cook', 'ed-tags']) document.getElementById(id).addEventListener('input', bump);
  </script>
</body></html>
"""

VISIBILITY_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);height:100vh;box-sizing:border-box;display:flex;align-items:center;gap:18px;">
    <span style="font:600 20px var(--font-body);color:var(--text-secondary);">Recipe visibility</span>
    <select id="vis-sel" style="padding:10px 18px;min-width:190px;border:1.5px solid var(--text-secondary);border-radius:8px;background:var(--neumo-surface);font:600 19px var(--font-body);color:var(--text-primary);">
      <option value="Private">Private</option>
      <option value="Unlisted">Unlisted</option>
      <option value="Public" selected>Public</option>
    </select>
    <button id="vis-save" type="button" class="btn btn-secondary" style="padding:12px 22px;font-size:18px;font-weight:700;border-radius:14px;">Save visibility</button>
    <span id="vis-msg" style="font:700 15px var(--font-body);color:#2c5e3b;opacity:0;transition:opacity .2s;">Saved ✓</span>
  </div>
""" + CURSOR_HTML + """
  <script>
    const sel = document.getElementById('vis-sel');
    const msg = document.getElementById('vis-msg');
    document.getElementById('vis-save').addEventListener('click', () => {
      msg.textContent = sel.value + ' saved ✓';
      msg.style.opacity = '1';
    });
  </script>
</body></html>
"""

HISTORY_HTML = SHARED_HEAD + """
<body>
  <div style="padding:22px 28px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:18px;">
    <div style="display:flex;align-items:center;gap:12px;">
      <img src="/assets/brand/icons-3d/pages/history.webp" alt="" width="40" height="40" />
      <div>
        <h1 style="margin:0;font:700 22px var(--font-display);color:var(--text-primary);">Version history</h1>
        <p style="margin:2px 0 0;font-size:15px;color:var(--text-secondary);">Published snapshots from this recipe’s story. Restoring creates a new version; existing history stays.</p>
      </div>
    </div>
    <article class="neumo-card" style="padding:20px 24px;border-radius:20px;display:flex;flex-direction:column;gap:8px;">
      <div style="display:flex;align-items:center;gap:10px;">
        <strong style="font-size:18px;color:var(--text-primary);">v2 · Brown-butter chocolate chip cookies</strong>
        <span style="padding:3px 10px;border-radius:999px;background:#dfe2d5;color:#2c3b29;font:700 12px var(--font-body);">Current</span>
      </div>
      <div style="font-size:14px;color:var(--text-secondary);">Updated instructions · Brown the butter for a nuttier flavour</div>
      <div style="display:flex;gap:12px;margin-top:6px;">
        <button id="h-diff" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:14px;">View differences</button>
        <button id="h-snap2" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:14px;">View snapshot</button>
      </div>
      <div id="h-diff-panel" style="display:none;margin-top:10px;padding:12px 14px;border-radius:12px;background:var(--bg-base);border:1px solid var(--border-color);font-size:14px;">
        <span style="color:#a93424;">− Melt the butter gently in a pan, then let it cool.</span><br/>
        <span style="color:#2b6c3e;">+ Brown the butter gently in a pan, then let it cool.</span>
      </div>
    </article>
    <article class="neumo-card" style="padding:20px 24px;border-radius:20px;display:flex;flex-direction:column;gap:8px;">
      <strong style="font-size:18px;color:var(--text-primary);">v1 · Brown-butter chocolate chip cookies</strong>
      <div style="font-size:14px;color:var(--text-secondary);">Initial version · First bake</div>
      <div style="display:flex;gap:12px;margin-top:6px;">
        <button id="h-snap1" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:14px;">View snapshot</button>
        <button type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:14px;">Restore</button>
      </div>
      <div id="h-snap1-panel" style="display:none;margin-top:10px;padding:12px 14px;border-radius:12px;background:var(--bg-base);border:1px solid var(--border-color);font-size:14px;color:var(--text-primary);">
        <strong>Snapshot v1 (read-only):</strong> 200 g butter · 300 g flour · 180 g brown sugar · 2 eggs · 160 g chocolate chips
      </div>
    </article>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('h-diff').addEventListener('click', () => {
      const p = document.getElementById('h-diff-panel');
      p.style.display = p.style.display === 'none' ? 'block' : 'none';
    });
    document.getElementById('h-snap1').addEventListener('click', () => {
      const p = document.getElementById('h-snap1-panel');
      p.style.display = p.style.display === 'none' ? 'block' : 'none';
    });
  </script>
</body></html>
"""

COMPARE_HTML = SHARED_HEAD + """
<body>
  <div style="padding:14px 20px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="neumo-card" style="padding:16px 20px;border-radius:18px;display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div>
          <strong style="font:700 18px var(--font-display);color:var(--text-primary);">Changes in v2</strong>
          <span style="margin-left:10px;font-size:13px;color:var(--text-secondary);">Published differences from v1 to v2.</span>
        </div>
        <button id="cmp-btn" type="button" class="btn btn-secondary" style="padding:5px 12px;font-size:12px;">Hide differences</button>
      </div>
      <div id="cmp-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;transition:opacity .2s;">
        <div style="padding:12px 14px;border-radius:12px;background:#f4dfda;border-left:4px solid #b53a2b;">
          <strong style="display:block;color:#a93424;font-size:13px;margin-bottom:4px;">− Before</strong>
          <span style="font-size:14px;color:var(--text-primary);">Melt the butter gently in a pan, then let it cool.</span>
        </div>
        <div style="padding:12px 14px;border-radius:12px;background:#dfe9dc;border-left:4px solid #3c7d4d;">
          <strong style="display:block;color:#2b6c3e;font-size:13px;margin-bottom:4px;">+ After</strong>
          <span style="font-size:14px;color:var(--text-primary);">Brown the butter gently in a pan, then let it cool.</span>
        </div>
      </div>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    let shown = true;
    document.getElementById('cmp-btn').addEventListener('click', () => {
      shown = !shown;
      document.getElementById('cmp-grid').style.opacity = shown ? '1' : '0.15';
      document.getElementById('cmp-btn').textContent = shown ? 'Hide differences' : 'View differences';
    });
  </script>
</body></html>
"""

RESTORE_HTML = SHARED_HEAD + """
<body>
  <div style="padding:18px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;align-items:center;">
    <article class="neumo-card" style="width:100%;padding:18px 24px;border-radius:18px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
      <div>
        <strong style="font-size:18px;color:var(--text-primary);display:block;">v1 · Brown-butter chocolate chip cookies</strong>
        <span style="font-size:14px;color:var(--text-secondary);">Initial version · First bake</span>
      </div>
      <div style="display:flex;align-items:center;gap:14px;">
        <span style="font-size:14px;color:var(--text-secondary);">View snapshot</span>
        <button id="restore-btn" type="button" class="btn btn-secondary" style="padding:10px 20px;font-size:15px;font-weight:700;">Restore</button>
      </div>
    </article>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('restore-btn').addEventListener('click', () => {
      const b = document.getElementById('restore-btn');
      b.className = 'btn btn-primary';
      b.textContent = 'Restored as v3 ✓';
    });
  </script>
</body></html>
"""

RESTORED_HTML = SHARED_HEAD + """
<body>
  <div style="padding:22px 28px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;">
    <div style="display:flex;align-items:center;gap:12px;">
      <img src="/assets/brand/icons-3d/pages/history.webp" alt="" width="38" height="38" />
      <div>
        <h1 style="margin:0;font:700 22px var(--font-display);color:var(--text-primary);">Version history</h1>
        <p style="margin:2px 0 0;font-size:14px;color:var(--text-secondary);">Restoring creates a new version; existing history stays.</p>
      </div>
    </div>
    <article id="v3-card" class="neumo-card" style="display:none;padding:18px 22px;border-radius:18px;border:1.5px solid var(--accent);">
      <div style="display:flex;align-items:center;gap:10px;">
        <strong style="font-size:17px;">v3 · Brown-butter chocolate chip cookies</strong>
        <span style="padding:3px 10px;border-radius:999px;background:#dfe2d5;color:#2c3b29;font:700 12px var(--font-body);">Current</span>
      </div>
      <div style="font-size:14px;color:var(--text-secondary);margin-top:4px;">Restored from v1 · First bake</div>
    </article>
    <article class="neumo-card" style="padding:18px 22px;border-radius:18px;">
      <div style="display:flex;align-items:center;gap:10px;">
        <strong style="font-size:17px;">v2 · Brown-butter chocolate chip cookies</strong>
        <span id="v2-cur" style="padding:3px 10px;border-radius:999px;background:#dfe2d5;color:#2c3b29;font:700 12px var(--font-body);">Current</span>
      </div>
      <div style="font-size:14px;color:var(--text-secondary);margin-top:4px;">Updated instructions · Brown the butter for a nuttier flavour</div>
    </article>
    <article class="neumo-card" style="padding:18px 22px;border-radius:18px;display:flex;align-items:center;justify-content:space-between;">
      <div>
        <strong style="font-size:17px;display:block;">v1 · Brown-butter chocolate chip cookies</strong>
        <span style="font-size:14px;color:var(--text-secondary);">Initial version · First bake</span>
      </div>
      <button id="do-restore" type="button" class="btn btn-secondary" style="padding:9px 18px;font-size:14px;">Restore</button>
    </article>
    <div id="v-count" style="font-size:14px;color:var(--text-secondary);">2 versions loaded.</div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('do-restore').addEventListener('click', () => {
      document.getElementById('v3-card').style.display = 'block';
      document.getElementById('v2-cur').style.display = 'none';
      document.getElementById('v-count').textContent = '3 versions loaded — v1 and v2 are kept intact.';
    });
  </script>
</body></html>
"""

LINEAGE_HTML = SHARED_HEAD + """
<body>
  <div style="padding:26px 26px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:10px;">
    <article id="node-1" class="neumo-card" style="flex:0 0 272px;padding:18px;border-radius:20px;border:2px solid #6b9a6f;cursor:pointer;transition:transform .2s,box-shadow .2s;box-sizing:border-box;">
      <strong style="font:700 17px/1.25 var(--font-display);display:block;">Brown-butter chocolate chip…</strong>
      <div style="font-size:13px;color:var(--text-secondary);margin:4px 0 10px;">@penguini · Version 1</div>
      <div style="font-size:14px;margin-bottom:14px;">Initial version</div>
      <span style="padding:4px 10px;border-radius:999px;background:#dfe9dc;color:#2b5537;font:700 12px var(--font-body);">Main recipe</span>
    </article>
    <svg style="flex:1;min-width:60px;height:28px;overflow:visible;" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="14" x2="84" y2="14" stroke="#985436" stroke-width="3" vector-effect="non-scaling-stroke" />
      <polygon points="82,6 100,14 82,22" fill="#985436" />
    </svg>
    <article id="node-2" class="neumo-card" style="flex:0 0 272px;padding:18px;border-radius:20px;border:2px solid #6b9a6f;cursor:pointer;transition:transform .2s,box-shadow .2s;box-sizing:border-box;">
      <strong style="font:700 17px/1.25 var(--font-display);display:block;">Brown-butter chocolate chip…</strong>
      <div style="font-size:13px;color:var(--text-secondary);margin:4px 0 10px;">@penguini · Version 2</div>
      <div style="font-size:14px;margin-bottom:14px;">Updated instructions</div>
      <div style="display:flex;gap:8px;">
        <span style="padding:4px 10px;border-radius:999px;background:#dfe9dc;color:#2b5537;font:700 12px var(--font-body);">Main recipe</span>
        <span style="padding:4px 10px;border-radius:999px;background:#e6e2d9;color:var(--text-primary);font:700 12px var(--font-body);">Current</span>
      </div>
    </article>
    <svg style="flex:1;min-width:60px;height:28px;overflow:visible;" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="14" x2="84" y2="14" stroke="#985436" stroke-width="3" vector-effect="non-scaling-stroke" />
      <polygon points="82,6 100,14 82,22" fill="#985436" />
    </svg>
    <article id="node-3" class="neumo-card" style="flex:0 0 272px;padding:18px;border-radius:20px;border:2px solid var(--border-color);cursor:pointer;transition:transform .2s,box-shadow .2s;box-sizing:border-box;">
      <strong style="font:700 17px/1.25 var(--font-display);display:block;">Espresso brown-butter cookies</strong>
      <div style="font-size:13px;color:var(--text-secondary);margin:4px 0 10px;">@robin · Forked from v2</div>
      <div style="font-size:14px;margin-bottom:14px;">Added 1 tsp espresso powder</div>
      <span style="padding:4px 10px;border-radius:999px;background:#f3e1d4;color:#8a4326;font:700 12px var(--font-body);">Fork</span>
    </article>
  </div>
""" + CURSOR_HTML + """
  <script>
    const nodes = ['node-1', 'node-2', 'node-3'].map(id => document.getElementById(id));
    function select(el) {
      for (const n of nodes) { n.style.transform = ''; n.style.borderColor = n.id === 'node-3' ? 'var(--border-color)' : '#6b9a6f'; }
      el.style.transform = 'translateY(-4px)';
      el.style.borderColor = '#985436';
    }
    for (const n of nodes) n.addEventListener('click', () => select(n));
  </script>
</body></html>
"""

COOKIE_ING_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <h1 style="margin:0;font:700 28px var(--font-display);color:var(--text-primary);">Ingredients</h1>
      <div style="display:flex;gap:8px;">
        <button id="m-half" type="button" class="btn btn-secondary" style="padding:6px 12px;font-size:14px;">½x</button>
        <button id="m-1" type="button" class="btn btn-primary" style="padding:6px 12px;font-size:14px;">1x</button>
        <button id="m-2" type="button" class="btn btn-secondary" style="padding:6px 12px;font-size:14px;">2x</button>
      </div>
    </div>
    <p id="mult-note" style="margin:0;font-size:14px;color:var(--text-secondary);">Showing original quantities (1×)</p>
    <ul id="ing-list" style="list-style:none;margin:4px 0 0;padding:0;display:flex;flex-direction:column;gap:16px;font-size:20px;color:var(--text-primary);">
      <li>− <span data-b="200">200</span> g butter</li>
      <li>− <span data-b="300">300</span> g flour</li>
      <li>− <span data-b="180">180</span> g brown sugar</li>
      <li>− <span data-b="2">2</span> eggs</li>
      <li>− <span data-b="160">160</span> g chocolate chips</li>
    </ul>
  </div>
""" + CURSOR_HTML + """
  <script>
    function setScale(m, activeId) {
      for (const id of ['m-half', 'm-1', 'm-2']) document.getElementById(id).className = id === activeId ? 'btn btn-primary' : 'btn btn-secondary';
      for (const el of document.querySelectorAll('#ing-list span[data-b]')) el.textContent = String(Number(el.dataset.b) * m);
      document.getElementById('mult-note').textContent = m === 1 ? 'Showing original quantities (1×)' : `Scaled to ${m}× batch`;
    }
    document.getElementById('m-2').addEventListener('click', () => setScale(2, 'm-2'));
    document.getElementById('m-half').addEventListener('click', () => setScale(0.5, 'm-half'));
    document.getElementById('m-1').addEventListener('click', () => setScale(1, 'm-1'));
  </script>
</body></html>
"""

COOKIE_TARGET_HTML = SHARED_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div style="display:flex;align-items:center;gap:12px;">
      <strong style="font:700 22px var(--font-display);color:var(--text-primary);">▼ Scale Recipe</strong>
      <span id="badge" style="padding:4px 12px;border-radius:999px;background:var(--accent);color:#fff;font:700 14px var(--font-body);">×1.0</span>
    </div>
    <div style="font-size:15px;color:var(--text-secondary);">Multiplier</div>
    <div style="display:flex;gap:10px;">
      <span class="neumo-card" style="padding:10px 16px;border-radius:12px;font-size:16px;">½x</span>
      <span class="neumo-card" style="padding:10px 16px;border-radius:12px;font-size:16px;">1x</span>
      <span class="neumo-card" style="padding:10px 16px;border-radius:12px;font-size:16px;">2x</span>
      <span class="neumo-card" style="padding:10px 16px;border-radius:12px;font-size:16px;">3x</span>
    </div>
    <div style="font-size:15px;color:var(--text-secondary);margin-top:6px;">Or scale by target ingredient</div>
    <select style="padding:12px 16px;border-radius:14px;border:1px solid var(--border-color);background:var(--neumo-surface);font:600 17px var(--font-body);color:var(--text-primary);">
      <option selected>- butter (200 g)</option>
      <option>- flour (300 g)</option>
    </select>
    <div style="display:flex;gap:12px;align-items:center;">
      <input id="t-amt" value="" placeholder="200" style="width:130px;padding:12px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:600 18px var(--font-body);color:var(--text-primary);" />
      <button id="t-apply" type="button" class="btn btn-secondary" style="padding:12px 22px;font-size:17px;">Apply</button>
    </div>
    <div id="t-res" style="font-size:15px;color:var(--accent-ink);font-weight:700;opacity:0;transition:opacity .2s;">Scaled to 0.75× — 150 g butter, 225 g flour</div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('t-apply').addEventListener('click', () => {
      document.getElementById('badge').textContent = '×0.75';
      document.getElementById('t-res').style.opacity = '1';
    });
  </script>
</body></html>
"""

COOKIE_SCALED_HTML = SHARED_HEAD + """
<body>
  <div style="padding:18px 22px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;">
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <strong id="sc-title" style="font:700 21px var(--font-display);color:var(--text-primary);">Scaled Ingredients (×0.75)</strong>
      <button id="sc-reset" type="button" class="btn btn-secondary" style="padding:6px 14px;font-size:13px;">Reset to original</button>
    </div>
    <ul id="sc-list" style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;font-size:18px;color:var(--text-primary);">
      <li>150 g butter</li>
      <li>225 g flour</li>
      <li>135 g brown sugar</li>
      <li>1.5 eggs</li>
      <li>120 g chocolate chips</li>
    </ul>
  </div>
""" + CURSOR_HTML + """
  <script>
    let scaled = true;
    const orig = ['200 g butter', '300 g flour', '180 g brown sugar', '2 eggs', '160 g chocolate chips'];
    const sc = ['150 g butter', '225 g flour', '135 g brown sugar', '1.5 eggs', '120 g chocolate chips'];
    document.getElementById('sc-reset').addEventListener('click', () => {
      scaled = !scaled;
      document.getElementById('sc-title').textContent = scaled ? 'Scaled Ingredients (×0.75)' : 'Original Ingredients (×1.0)';
      document.getElementById('sc-reset').textContent = scaled ? 'Reset to original' : 'Re-apply ×0.75';
      document.getElementById('sc-list').innerHTML = (scaled ? sc : orig).map(t => `<li>${t}</li>`).join('');
    });
  </script>
</body></html>
"""

DISCUSSIONS_MOBILE_HTML = SHARED_HEAD + """
<body>
  <div style="padding:18px 16px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;">
    <div style="display:flex;align-items:center;gap:10px;">
      <img src="/assets/brand/icons-3d/pages/discussion.webp" alt="" width="34" height="34" />
      <h1 style="margin:0;font:700 22px var(--font-display);">Discussion</h1>
    </div>
    <div style="font-size:13px;color:var(--text-secondary);">2 recipe likes · 5 comments</div>
    <textarea id="m-comment" rows="3" placeholder="Ask a question or leave a cooking note…" style="width:100%;box-sizing:border-box;padding:12px;border-radius:14px;border:1px solid var(--border-color);background:var(--neumo-surface);font:400 14px/1.45 var(--font-body);color:var(--text-primary);"></textarea>
    <button id="m-post" type="button" class="btn btn-primary" style="align-self:flex-start;padding:8px 18px;font-size:14px;">Publish</button>

    <article class="neumo-card" style="padding:16px 14px;border-radius:18px;display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;flex-direction:column;gap:6px;">
        <span style="width:32px;height:32px;border-radius:50%;background:var(--accent);color:#fff;font:800 12px var(--font-body);display:inline-flex;align-items:center;justify-content:center;">JJ</span>
        <div style="display:flex;align-items:center;gap:8px;">
          <strong style="font-size:15px;">juniper</strong>
          <span style="padding:2px 9px;border-radius:999px;background:#dfe2d5;font:700 11px var(--font-body);">Version 1</span>
        </div>
        <div style="font-size:12px;color:var(--text-secondary);">Nov 21, 2026 · 16:05 UTC</div>
        <div style="text-align:right;font-size:12.5px;font-weight:700;color:var(--accent-ink);">Collapse thread ^</div>
      </div>
      <p style="margin:0;font-size:14.5px;line-height:1.55;">I followed the recipe exactly. All I did was I substituted every ingredient with applesauce and the texture was very unpleasant. I don’t know what went wrong since I followed the instructions carefully.</p>
      <div style="display:flex;gap:14px;font-size:13px;color:var(--accent-ink);">
        <button id="dm-like" type="button" style="border:0;background:transparent;cursor:pointer;color:inherit;font:700 13px var(--font-body);padding:0;">1 like</button>
        <button id="dm-toggle" type="button" style="border:0;background:transparent;cursor:pointer;color:inherit;font:700 13px var(--font-body);padding:0;">Hide replies ^</button>
      </div>

      <div id="dm-replies" style="border-left:2px solid #b5c3ae;padding-left:14px;display:flex;flex-direction:column;gap:22px;">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <span style="width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;font:800 11px var(--font-body);display:inline-flex;align-items:center;justify-content:center;">OO</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <strong style="font-size:14px;">olive</strong>
            <span style="padding:2px 8px;border-radius:999px;background:#dfe2d5;font:700 11px var(--font-body);">Version 1</span>
          </div>
          <div style="font-size:12px;color:var(--text-secondary);">Nov 21, 2026 · 16:09 UTC</div>
          <div style="text-align:right;font-size:12px;font-weight:700;color:var(--accent-ink);">Collapse thread ^</div>
          <p style="margin:0;font-size:14px;line-height:1.45;">...</p>
          <div style="display:flex;gap:14px;font-size:12.5px;color:var(--text-secondary);"><span>2 likes</span><span style="color:var(--accent-ink);font-weight:700;">Hide replies ^</span></div>
          <div style="border-left:2px solid #b5c3ae;padding-left:14px;display:flex;flex-direction:column;gap:8px;">
            <span style="width:28px;height:28px;border-radius:50%;background:var(--accent);color:#fff;font:800 11px var(--font-body);display:inline-flex;align-items:center;justify-content:center;">SS</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <strong style="font-size:14px;">sage</strong>
              <span style="padding:2px 8px;border-radius:999px;background:#dfe2d5;font:700 11px var(--font-body);">Version 1</span>
            </div>
            <div style="font-size:12px;color:var(--text-secondary);">Nov 21, 2026 · 16:11 UTC</div>
            <div style="text-align:right;font-size:12px;font-weight:700;color:var(--accent-ink);">Collapse thread ^</div>
            <p style="margin:0;font-size:16px;">🤔</p>
            <div style="font-size:12.5px;color:var(--text-secondary);">1 like</div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <span style="width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;font:800 11px var(--font-body);display:inline-flex;align-items:center;justify-content:center;">RR</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <strong style="font-size:14px;">robin</strong>
            <span style="padding:2px 8px;border-radius:999px;background:#dfe2d5;font:700 11px var(--font-body);">Version 1</span>
          </div>
          <div style="font-size:12px;color:var(--text-secondary);">Nov 21, 2026 · 17:28 UTC</div>
          <div style="text-align:right;font-size:12px;font-weight:700;color:var(--accent-ink);">Collapse thread ^</div>
          <p style="margin:0;font-size:14px;line-height:1.5;">you substituted EVERY ingredient with applesauce??</p>
          <div style="display:flex;gap:14px;font-size:12.5px;color:var(--text-secondary);"><span>1 like</span><span style="color:var(--accent-ink);font-weight:700;">Hide replies ^</span></div>
          <div style="border-left:2px solid #b5c3ae;padding-left:14px;display:flex;flex-direction:column;gap:8px;">
            <span style="width:28px;height:28px;border-radius:50%;background:var(--accent);color:#fff;font:800 11px var(--font-body);display:inline-flex;align-items:center;justify-content:center;">JJ</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <strong style="font-size:14px;">juniper</strong>
              <span style="padding:2px 8px;border-radius:999px;background:#dfe2d5;font:700 11px var(--font-body);">Version 1</span>
            </div>
            <div style="font-size:12px;color:var(--text-secondary);">Nov 21, 2026 · 18:02 UTC</div>
            <div style="text-align:right;font-size:12px;font-weight:700;color:var(--accent-ink);">Collapse thread ^</div>
            <p style="margin:0;font-size:14px;line-height:1.5;">yeah I’m trying to limit my intake of carbs and fats</p>
            <div style="font-size:12.5px;color:var(--text-secondary);">2 likes</div>
          </div>
        </div>
      </div>
    </article>

    <article id="m-new" class="neumo-card" style="display:none;padding:14px;border-radius:16px;border:1.5px solid var(--accent);">
      <strong style="font-size:14px;">penguini</strong>
      <p id="m-new-body" style="margin:6px 0 0;font-size:14px;line-height:1.45;"></p>
    </article>
  </div>
""" + CURSOR_HTML + """
  <script>
    let liked = false;
    document.getElementById('dm-like').addEventListener('click', () => {
      liked = !liked;
      document.getElementById('dm-like').textContent = liked ? '2 likes ♥' : '1 like';
    });
    document.getElementById('dm-toggle').addEventListener('click', () => {
      const r = document.getElementById('dm-replies');
      const open = r.style.display !== 'none';
      r.style.display = open ? 'none' : 'flex';
      document.getElementById('dm-toggle').textContent = open ? 'Show replies v' : 'Hide replies ^';
    });
    document.getElementById('m-post').addEventListener('click', () => {
      document.getElementById('m-new-body').textContent = document.getElementById('m-comment').value || 'Browning the butter made all the difference!';
      document.getElementById('m-new').style.display = 'block';
    });
  </script>
</body></html>
"""

IMPORT_HTML = SHARED_HEAD + """
<body>
  <div style="padding:26px 30px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:18px;">
    <div>
      <div style="font:800 12px var(--font-body);letter-spacing:.08em;color:var(--accent-ink);">01 / THE SOURCE</div>
      <h1 style="margin:6px 0 4px;font:700 28px var(--font-display);">Paste your recipe</h1>
      <p style="margin:0;font-size:15px;color:var(--text-secondary);">Start with the page you copied.</p>
    </div>
    <label style="display:flex;flex-direction:column;gap:6px;font:700 15px var(--font-body);">Recipe website · required
      <select id="imp-site" style="padding:12px 16px;border-radius:14px;border:1px solid var(--border-color);background:var(--neumo-surface);font:500 15px var(--font-body);color:var(--text-primary);">
        <option selected>Automatic (URL or generic parser)</option>
        <option>Allrecipes</option>
        <option>Serious Eats</option>
      </select>
    </label>
    <label style="display:flex;flex-direction:column;gap:6px;font:700 15px var(--font-body);">Copied recipe page
      <textarea id="imp-text" rows="9" placeholder="Paste the whole recipe page here…" style="padding:14px 16px;border-radius:16px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:400 14px/1.5 var(--font-body);color:var(--text-primary);resize:none;"></textarea>
    </label>
    <div style="font-size:14px;color:var(--accent-ink);font-weight:700;">▸ Source details · optional</div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid var(--border-color);">
      <span id="imp-status" style="font-size:14px;color:var(--text-secondary);">Import opens a private draft in the editor.</span>
      <button id="imp-btn" type="button" class="btn btn-primary" style="padding:11px 20px;font-size:15px;">Import recipe →</button>
    </div>
    <div style="font-size:13px;color:var(--text-secondary);">Parsing happens in your browser. NOMS does not fetch the source page.</div>
    <section style="padding-top:14px;border-top:1px solid var(--border-color);display:flex;flex-direction:column;gap:12px;">
      <h2 style="margin:0;font:700 19px var(--font-display);">Or import a Noms JSON file</h2>
      <p style="margin:0;font-size:14px;line-height:1.5;color:var(--text-secondary);">Choose a recipe exported from Noms (up to 2 MiB). Import creates a new private draft; existing recipes stay as they are.</p>
      <div style="font:700 15px var(--font-body);">Noms recipe JSON</div>
      <div style="font-size:14px;color:var(--text-primary);">Choose File &nbsp;<span style="color:var(--text-secondary);">No file chosen</span></div>
      <div style="padding:12px;border-radius:14px;border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);text-align:center;font:600 14px var(--font-body);color:color-mix(in srgb,var(--accent-ink) 55%,transparent);">Import JSON as private draft</div>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('imp-btn').addEventListener('click', () => {
      document.getElementById('imp-status').style.color = '#2b6c3e';
      document.getElementById('imp-status').style.fontWeight = '700';
      document.getElementById('imp-status').textContent = 'Parsed 3 ingredients & 2 steps — opening private draft ✓';
    });
  </script>
</body></html>
"""

SETTINGS_HTML = SHARED_HEAD + """
<body>
  <div style="padding:26px 32px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:grid;grid-template-columns:240px minmax(0,1fr);gap:28px;align-items:start;">
    <aside class="neumo-card" style="padding:26px 20px;border-radius:22px;display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;">
      <span style="width:112px;height:112px;border-radius:50%;background:var(--accent);color:#1f1c18;font:800 38px var(--font-body);display:inline-flex;align-items:center;justify-content:center;">PP</span>
      <button type="button" class="btn btn-secondary" style="padding:8px 16px;font-size:14px;">Choose Photo</button>
      <p style="margin:0;font-size:13px;color:var(--text-secondary);">Your photo appears on your public profile.</p>
    </aside>
    <section style="display:flex;flex-direction:column;gap:16px;">
      <label style="display:flex;flex-direction:column;gap:6px;font:700 15px var(--font-body);">Display name
        <input value="Penguini" style="padding:12px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);" />
      </label>
      <label style="display:flex;flex-direction:column;gap:6px;font:700 15px var(--font-body);">Username
        <input value="penguini" style="padding:12px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:500 16px var(--font-body);" />
      </label>
      <label style="display:flex;flex-direction:column;gap:6px;font:700 15px var(--font-body);">Bio
        <textarea id="set-bio" rows="3" placeholder="Tell us about yourself…" style="padding:12px 16px;border-radius:14px;border:0;background:var(--bg-base);box-shadow:var(--elevation-inset);font:400 15px/1.5 var(--font-body);resize:none;"></textarea>
      </label>
      <div style="display:flex;flex-direction:column;gap:4px;">
        <div style="font:600 15px var(--font-body);color:var(--text-primary);">Email</div>
        <div style="padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--neumo-surface) 75%,var(--bg-base));font:500 15px var(--font-body);color:var(--text-secondary);">penguini@example.test</div>
        <div style="font-size:13px;color:var(--text-secondary);">Private account information. Not shown on your public profile.</div>
      </div>
      <div style="display:flex;align-items:center;gap:18px;padding-top:6px;">
        <button id="set-save" type="button" class="btn btn-primary" style="padding:10px 20px;font-size:15px;">Save changes</button>
        <span id="set-msg" style="font:700 14px var(--font-body);color:#2b6c3e;opacity:0;transition:opacity .2s;">Profile saved ✓</span>
        <span style="margin-left:auto;color:var(--accent-ink);font:600 15px var(--font-body);">View public profile →</span>
      </div>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('set-save').addEventListener('click', () => {
      document.getElementById('set-msg').style.opacity = '1';
    });
  </script>
</body></html>
"""


def main():
    def act_sign_in(pg):
        glide_click(pg, "#btn-google", post_wait=1250)
        glide_click(pg, "#btn-github", post_wait=1350)

    def act_cook_profile(pg):
        glide_click(pg, "#like-btn", post_wait=900)
        glide_click(pg, "#open-btn", post_wait=1300)

    def act_library(pg):
        glide_click(pg, "#v-grid", post_wait=1050)
        glide_click(pg, "#v-list", post_wait=650)
        glide_type(pg, "#lib-q", "cookies", delay=60, post_wait=750)
        glide_click(pg, "#add-col", post_wait=1150)

    def act_editor(pg):
        glide_click(pg, "#ed-prep", post_wait=120)
        pg.locator("#ed-prep").fill("15")
        pg.wait_for_timeout(550)
        glide_click(pg, "#ed-cook", post_wait=120)
        pg.locator("#ed-cook").fill("12")
        pg.wait_for_timeout(550)
        glide_type(pg, "#ed-tags", "baking, cookies, dessert", delay=45, post_wait=1150)

    def act_visibility(pg):
        glide_click(pg, "#vis-sel", post_wait=200)
        pg.locator("#vis-sel").select_option("Unlisted")
        pg.wait_for_timeout(450)
        glide_click(pg, "#vis-save", post_wait=1100)
        glide_click(pg, "#vis-sel", post_wait=200)
        pg.locator("#vis-sel").select_option("Public")
        pg.wait_for_timeout(400)
        glide_click(pg, "#vis-save", post_wait=1100)

    def act_history(pg):
        glide_click(pg, "#h-diff", post_wait=1150)
        glide_click(pg, "#h-snap1", post_wait=1350)

    def act_compare(pg):
        glide_click(pg, "#cmp-btn", post_wait=950)
        glide_click(pg, "#cmp-btn", post_wait=1450)

    def act_restore(pg):
        pg.wait_for_timeout(500)
        glide_click(pg, "#restore-btn", post_wait=1650)

    def act_restored(pg):
        glide_click(pg, "#do-restore", post_wait=1850)

    def act_lineage(pg):
        glide_click(pg, "#node-1", post_wait=900)
        glide_click(pg, "#node-2", post_wait=900)
        glide_click(pg, "#node-3", post_wait=1250)

    def act_cookie_ing(pg):
        glide_click(pg, "#m-2", post_wait=1100)
        glide_click(pg, "#m-half", post_wait=1100)
        glide_click(pg, "#m-1", post_wait=900)

    def act_cookie_target(pg):
        glide_type(pg, "#t-amt", "150", delay=90, post_wait=300)
        glide_click(pg, "#t-apply", post_wait=1500)

    def act_cookie_scaled(pg):
        pg.wait_for_timeout(650)
        glide_click(pg, "#sc-reset", post_wait=1350)
        glide_click(pg, "#sc-reset", post_wait=1150)

    def act_disc_mobile(pg):
        glide_type(pg, "#m-comment", "Browning the butter made all the difference!", delay=35, post_wait=250)
        glide_click(pg, "#m-post", post_wait=950)
        glide_click(pg, "#dm-like", post_wait=750)
        glide_click(pg, "#dm-toggle", post_wait=850)
        glide_click(pg, "#dm-toggle", post_wait=950)

    def act_import(pg):
        glide_type(
            pg,
            "#imp-text",
            "Brown-butter cookies\n200 g butter\n300 g flour\n180 g brown sugar\n1. Brown butter.\n2. Bake 12 min.",
            delay=22,
            post_wait=400,
        )
        glide_click(pg, "#imp-btn", post_wait=1500)

    def act_settings(pg):
        glide_type(pg, "#set-bio", "Weekend baker perfecting brown-butter cookies.", delay=38, post_wait=350)
        glide_click(pg, "#set-save", post_wait=1450)

    jobs = [
        ("/sign-in", SIGN_IN_HTML, 750, 304, OUT_DIR / "sign-in.mp4", act_sign_in),
        ("/cook-profile", COOK_PROFILE_HTML, 444, 544, OUT_DIR / "cook-profile.mp4", act_cook_profile),
        ("/library", LIBRARY_HTML, 1316, 530, OUT_DIR / "library.mp4", act_library),
        ("/editor", EDITOR_HTML, 1110, 666, OUT_DIR / "editor.mp4", act_editor),
        ("/visibility", VISIBILITY_HTML, 720, 116, OUT_DIR / "visibility.mp4", act_visibility),
        ("/history", HISTORY_HTML, 1136, 666, OUT_DIR / "history.mp4", act_history),
        ("/compare", COMPARE_HTML, 1032, 226, OUT_DIR / "compare.mp4", act_compare),
        ("/restore", RESTORE_HTML, 1072, 212, OUT_DIR / "restore.mp4", act_restore),
        ("/restored", RESTORED_HTML, 1024, 808, OUT_DIR / "restored.mp4", act_restored),
        ("/lineage", LINEAGE_HTML, 1110, 366, OUT_DIR / "lineage.mp4", act_lineage),
        ("/cookie-ingredients", COOKIE_ING_HTML, 596, 450, OUT_DIR / "cookie-ingredients.mp4", act_cookie_ing),
        ("/cookie-target", COOKIE_TARGET_HTML, 596, 506, OUT_DIR / "cookie-target.mp4", act_cookie_target),
        ("/cookie-scaled", COOKIE_SCALED_HTML, 548, 290, OUT_DIR / "cookie-scaled.mp4", act_cookie_scaled),
        ("/discussions-mobile", DISCUSSIONS_MOBILE_HTML, 370, 1546, OUT_DIR / "discussions-mobile.mp4", act_disc_mobile),
        ("/import", IMPORT_HTML, 690, 1032, OUT_DIR / "import.mp4", act_import),
        ("/settings", SETTINGS_HTML, 1136, 646, OUT_DIR / "settings.mp4", act_settings),
    ]
    pages = {route: html for route, html, *_ in jobs}

    with serve_preview(REPO, pages) as base_url, tempfile.TemporaryDirectory() as tmp:
        root = pathlib.Path(tmp)
        with sync_playwright() as p:
            browser = launch_chromium(p)
            try:
                for idx, (route, _, w, h, out, fn) in enumerate(jobs):
                    record_clip(browser, base_url, route, w, h, out, root / f"l{idx}", fn)
            finally:
                browser.close()

    for _, _, _, _, out, _ in jobs:
        print(f"Encoded {out.relative_to(REPO)}: {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
