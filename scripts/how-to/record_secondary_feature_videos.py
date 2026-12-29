"""Generate paired .webp posters and looping H.264 .mp4 previews for 6 secondary /how-to workflows.

Each route renders both its initial-state .webp poster (2x DPR downscaled to exact even pixels)
and its animated .mp4 clip from the same HTML template:
  - assets/how-to/add-to-collection.{webp,mp4} (780x560)
  - assets/how-to/subcollections.{webp,mp4} (1040x540)
  - assets/how-to/step-photo.{webp,mp4} (960x560)
  - assets/how-to/export-recipe-json.{webp,mp4} (720x560)
  - assets/how-to/export-cookbook.{webp,mp4} (720x600)
  - assets/how-to/theme-toggle.{webp,mp4} (980x560)
"""

import pathlib
import sys

REPO = pathlib.Path(__file__).resolve().parents[2]

sys.path.insert(0, str(REPO / "scripts/landing"))
sys.path.insert(0, str(REPO / "scripts/how-to"))
from capture_helpers import CURSOR_HTML, glide_check, glide_click
from record_core_feature_videos import page_head, run_paired_jobs

COLLECTIONS_HEAD = page_head("/assets/collections.css")
EDITOR_HEAD = page_head("/assets/recipe-editor.css")
EXPORT_HEAD = page_head("/assets/recipe-export-dialog.css")
THEME_HEAD = page_head()


# 1. Add a recipe to collections (#add-collection)
ADD_COLLECTION_HTML = COLLECTIONS_HEAD + """
<body>
  <div style="padding:14px 20px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">
    <div class="feedback-surface collection-picker neumo-raised" role="dialog" aria-label="Add to collection" style="position:static;width:100%;max-width:560px;padding:16px 22px;border-radius:20px;display:flex;flex-direction:column;gap:10px;">
      <div>
        <h2 style="margin:0;font:700 20px var(--font-display);">Add to collection</h2>
        <p style="margin:2px 0 0;font:700 14px var(--font-body);color:var(--text-primary);">Brown-butter chocolate chip cookies</p>
        <p style="margin:2px 0 0;font-size:12.5px;color:var(--text-secondary);">Choose collections to add this recipe to. Existing memberships stay unchanged.</p>
      </div>

      <label style="display:flex;flex-direction:column;gap:4px;font:700 12.5px var(--font-body);color:var(--text-secondary);">Find a collection
        <input type="search" placeholder="Search collection paths" class="neumo-inset input input--shared" style="padding:8px 12px;border-radius:12px;font-size:13.5px;" />
      </label>

      <fieldset style="border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;">
        <legend style="font:700 12.5px var(--font-body);color:var(--text-secondary);margin-bottom:3px;">Collections</legend>
        <div style="display:flex;align-items:center;gap:8px;">
          <button id="exp-baking" type="button" aria-label="Expand Baking" style="width:26px;height:26px;border:0;border-radius:8px;background:var(--bg-base);box-shadow:var(--elevation-raised-compact);cursor:pointer;font-size:13px;color:var(--text-primary);">▸</button>
          <label style="flex:1;display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:11px;background:#dfe9dc;font:700 13.5px var(--font-body);">
            <span><input type="checkbox" checked disabled style="margin-right:8px;" />Baking</span>
            <small style="color:#2b5537;font-weight:700;">Already added</small>
          </label>
        </div>

        <div id="sub-cookies-row" style="display:none;align-items:center;gap:8px;margin-left:56px;">
          <label id="lbl-cookies" style="flex:1;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:11px;background:var(--bg-base);cursor:pointer;font:600 13.5px var(--font-body);">
            <input id="chk-cookies" type="checkbox" style="width:16px;height:16px;" />Cookies
          </label>
        </div>

        <div style="display:flex;align-items:center;gap:8px;margin-left:34px;">
          <label id="lbl-friends" style="flex:1;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:11px;background:var(--bg-base);cursor:pointer;font:600 13.5px var(--font-body);">
            <input id="chk-friends" type="checkbox" style="width:16px;height:16px;" />Cooking for friends
          </label>
        </div>
      </fieldset>

      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:6px;border-top:1px solid var(--border-color);">
        <span id="col-sel-status" style="font:700 13.5px var(--font-body);color:var(--text-secondary);">0 selected</span>
        <div style="display:flex;gap:10px;">
          <span class="btn btn-secondary" style="padding:7px 14px;font-size:13px;">Cancel</span>
          <button id="col-submit" type="button" disabled class="btn btn-primary" style="padding:7px 16px;font-size:13px;opacity:.5;">Add to 0</button>
        </div>
      </div>
    </div>

    <div id="col-toast" style="opacity:0;transition:opacity .25s;padding:8px 16px;border-radius:12px;background:#dfe9dc;color:#213524;font:700 13.5px var(--font-body);box-shadow:var(--elevation-raised-compact);">Added to 2 collection(s). ✓</div>
  </div>
""" + CURSOR_HTML + """
  <script>
    function sync() {
      const n = (document.getElementById('chk-cookies').checked ? 1 : 0) +
                (document.getElementById('chk-friends').checked ? 1 : 0);
      document.getElementById('lbl-cookies').style.background = document.getElementById('chk-cookies').checked ? '#dfe9dc' : 'var(--bg-base)';
      document.getElementById('lbl-friends').style.background = document.getElementById('chk-friends').checked ? '#dfe9dc' : 'var(--bg-base)';
      document.getElementById('col-sel-status').textContent = n + ' selected';
      const btn = document.getElementById('col-submit');
      btn.disabled = n === 0;
      btn.style.opacity = n === 0 ? '.5' : '1';
      btn.textContent = 'Add to ' + n;
    }
    document.getElementById('exp-baking').addEventListener('click', () => {
      const row = document.getElementById('sub-cookies-row');
      const open = row.style.display === 'flex';
      row.style.display = open ? 'none' : 'flex';
      document.getElementById('exp-baking').textContent = open ? '▸' : '▾';
    });
    document.getElementById('chk-cookies').addEventListener('change', sync);
    document.getElementById('chk-friends').addEventListener('change', sync);
    document.getElementById('col-submit').addEventListener('click', () => {
      document.getElementById('col-submit').textContent = 'Added ✓';
      document.getElementById('col-toast').style.opacity = '1';
    });
  </script>
</body></html>
"""

# 2. Nested subcollections & reorder controls (#nest)
SUBCOLLECTIONS_HTML = COLLECTIONS_HEAD + """
<body>
  <div style="padding:20px 26px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;">
    <nav style="font:600 13.5px var(--font-body);color:var(--text-secondary);">Collections / <strong style="color:var(--text-primary);">Baking</strong></nav>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;">
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="/assets/brand/icons-3d/pages/collections.webp" alt="" width="44" height="44" />
        <div>
          <h1 style="margin:0;font:700 26px var(--font-display);">Baking</h1>
          <div style="display:flex;align-items:center;gap:10px;margin-top:4px;font-size:13.5px;color:var(--text-secondary);">
            <span style="padding:2px 9px;border-radius:999px;background:#dfe9dc;color:#213524;font-weight:700;">Public</span>
            <span>By @penguini</span>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:10px;">
        <span class="btn btn-secondary" style="padding:8px 14px;font-size:13.5px;">Edit</span>
        <span class="btn btn-primary" style="padding:8px 14px;font-size:13.5px;">＋ Add recipes</span>
      </div>
    </div>

    <section class="neumo-raised" style="padding:18px 22px;border-radius:20px;display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div>
          <h2 style="margin:0;font:700 20px var(--font-display);">Subcollections</h2>
          <p style="margin:2px 0 0;font-size:13.5px;color:var(--text-secondary);">Smaller albums inside this collection.</p>
        </div>
        <button id="new-sub-btn" type="button" class="btn btn-secondary touch-target" style="padding:8px 14px;font-size:13.5px;font-weight:700;">＋ New subcollection</button>
      </div>

      <div id="sub-list" style="display:flex;flex-direction:column;gap:12px;">
        <div id="card-cookies" class="neumo-card sub-row" style="padding:14px 16px;border-radius:16px;display:flex;align-items:center;justify-content:space-between;gap:14px;transition:border-color .2s;border:1.5px solid transparent;">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="/assets/brand/icons-3d/pages/album.webp" alt="" width="44" height="44" />
            <div>
              <strong style="font:700 17px var(--font-display);display:block;">Cookies &amp; Bars</strong>
              <span style="font-size:13px;color:var(--text-secondary);">6 recipes · 1 subcollection</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="padding:3px 9px;border-radius:999px;background:#dfe9dc;color:#213524;font:700 12px var(--font-body);">Public</span>
            <button type="button" disabled class="btn btn-secondary sub-up" style="padding:6px 10px;opacity:.4;">↑</button>
            <button id="down-cookies" type="button" class="btn btn-secondary sub-down" style="padding:6px 10px;">↓</button>
          </div>
        </div>

        <div id="card-tarts" class="neumo-card sub-row" style="padding:14px 16px;border-radius:16px;display:flex;align-items:center;justify-content:space-between;gap:14px;transition:border-color .2s;border:1.5px solid transparent;">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="/assets/brand/icons-3d/pages/album.webp" alt="" width="44" height="44" />
            <div>
              <strong style="font:700 17px var(--font-display);display:block;">Tarts &amp; Cheesecakes</strong>
              <span style="font-size:13px;color:var(--text-secondary);">4 recipes · 0 subcollections</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="padding:3px 9px;border-radius:999px;background:#dfe9dc;color:#213524;font:700 12px var(--font-body);">Public</span>
            <button id="up-tarts" type="button" class="btn btn-secondary sub-up" style="padding:6px 10px;">↑</button>
            <button type="button" disabled class="btn btn-secondary sub-down" style="padding:6px 10px;opacity:.4;">↓</button>
          </div>
        </div>

        <div id="card-bread" class="neumo-card sub-row" style="display:none;padding:14px 16px;border-radius:16px;border:1.5px solid #6b9a6f;align-items:center;justify-content:space-between;gap:14px;">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="/assets/brand/icons-3d/pages/album.webp" alt="" width="44" height="44" />
            <div>
              <strong style="font:700 17px var(--font-display);display:block;">Sourdough &amp; Breads</strong>
              <span style="font-size:13px;color:var(--text-secondary);">0 recipes · 0 subcollections</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="padding:3px 9px;border-radius:999px;background:#ece6da;color:var(--text-primary);font:700 12px var(--font-body);">Private</span>
            <button type="button" class="btn btn-secondary sub-up" style="padding:6px 10px;">↑</button>
            <button type="button" disabled class="btn btn-secondary sub-down" style="padding:6px 10px;opacity:.4;">↓</button>
          </div>
        </div>
      </div>

      <p id="sub-status" role="status" style="margin:0;font:700 13.5px var(--font-body);color:#2b5537;min-height:18px;"></p>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    function syncArrows() {
      const visible = [...document.querySelectorAll('#sub-list .sub-row')]
        .filter(el => el.style.display !== 'none');
      visible.forEach((row, idx) => {
        const up = row.querySelector('.sub-up');
        const down = row.querySelector('.sub-down');
        up.disabled = idx === 0;
        up.style.opacity = idx === 0 ? '.4' : '1';
        down.disabled = idx === visible.length - 1;
        down.style.opacity = idx === visible.length - 1 ? '.4' : '1';
      });
    }
    document.getElementById('up-tarts').addEventListener('click', () => {
      const list = document.getElementById('sub-list');
      const tarts = document.getElementById('card-tarts');
      const cookies = document.getElementById('card-cookies');
      list.insertBefore(tarts, cookies);
      tarts.style.borderColor = 'var(--accent)';
      syncArrows();
      document.getElementById('sub-status').textContent = 'Folder order saved ✓';
    });
    document.getElementById('new-sub-btn').addEventListener('click', () => {
      document.getElementById('card-bread').style.display = 'flex';
      syncArrows();
      document.getElementById('sub-status').textContent = 'Added “Sourdough & Breads” inside Baking ✓';
    });
  </script>
</body></html>
"""

# 3. Attach a photo to a step (#step-photo)
STEP_PHOTO_HTML = EDITOR_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="recipe-editor__panel neumo-raised" style="padding:20px 24px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div>
        <h2 style="margin:0;font:700 22px var(--font-display);">Method</h2>
        <p id="sp-status" role="status" style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">Photos are added in selection order. Open a photo to adjust it.</p>
      </div>

      <div style="display:grid;grid-template-columns:40px minmax(0,1fr) 44px;gap:12px;align-items:start;">
        <span style="width:38px;height:38px;border-radius:50%;background:#dfe9dc;color:#213524;font:700 16px var(--font-body);display:inline-flex;align-items:center;justify-content:center;">1</span>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <textarea readonly rows="2" class="neumo-inset input" style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;font:500 15px/1.45 var(--font-body);resize:none;">Melt the butter over medium heat, swirling until fragrant and golden-brown milk solids form at the bottom.</textarea>
          <div style="display:flex;gap:8px;align-items:center;">
            <span style="padding:5px 11px;border-radius:10px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Butter ×</span>
            <span style="color:var(--accent-ink);font:700 13.5px var(--font-body);">+ Add input</span>
          </div>

          <div id="sp-strip" style="display:none;gap:12px;flex-wrap:wrap;padding-top:4px;">
            <div class="neumo-card" style="width:214px;padding:10px;border-radius:16px;border:1.5px solid #6b9a6f;display:flex;flex-direction:column;gap:6px;">
              <div style="width:100%;aspect-ratio:16/9;border-radius:10px;background:radial-gradient(circle at 45% 45%,#f4c762 0%,#d78b30 48%,#8c4a16 82%,#4a2610 100%);position:relative;overflow:hidden;box-shadow:inset 0 0 12px rgba(0,0,0,.22);">
                <div style="position:absolute;inset:0;background:radial-gradient(circle at 38% 58%,rgba(110,52,14,.55) 0 4px,transparent 5px),radial-gradient(circle at 56% 42%,rgba(96,42,10,.5) 0 3px,transparent 4px),radial-gradient(circle at 64% 62%,rgba(120,58,16,.5) 0 3.5px,transparent 4.5px),radial-gradient(circle at 48% 36%,rgba(255,244,210,.55) 0 7px,transparent 14px);"></div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;white-space:nowrap;">
                <strong style="color:var(--text-primary);">browned-butter.webp</strong>
                <span style="color:var(--text-secondary);">142 KB</span>
              </div>
              <div style="display:flex;justify-content:space-between;gap:4px;">
                <span class="btn btn-secondary" style="padding:3px 9px;font-size:12px;">←</span>
                <span class="btn btn-secondary" style="padding:3px 9px;font-size:12px;">→</span>
                <span class="btn btn-secondary" style="padding:3px 9px;font-size:12px;color:#8a2c1c;">✕</span>
              </div>
            </div>
          </div>
        </div>

        <div style="position:relative;">
          <button id="step-menu-btn" type="button" class="btn btn-secondary touch-target" aria-label="Step 1 actions" style="width:42px;height:42px;padding:0;font-size:20px;line-height:1;">⋯</button>
          <div id="step-menu" class="feedback-surface neumo-raised" style="display:none;position:absolute;right:0;top:48px;width:200px;padding:8px;border-radius:16px;background:var(--overlay-opaque);z-index:20;flex-direction:column;gap:4px;">
            <button id="add-step-photo" type="button" style="width:100%;text-align:left;padding:9px 12px;border:0;border-radius:10px;background:color-mix(in srgb,var(--accent) 14%,transparent);cursor:pointer;font:700 14px var(--font-body);color:var(--text-primary);">Add step photo</button>
            <button type="button" style="width:100%;text-align:left;padding:8px 12px;border:0;border-radius:10px;background:transparent;font:600 14px var(--font-body);color:var(--text-secondary);">Insert step below</button>
            <button type="button" style="width:100%;text-align:left;padding:8px 12px;border:0;border-radius:10px;background:transparent;font:600 14px var(--font-body);color:#8a2c1c;">Remove step</button>
          </div>
        </div>
      </div>

      <button type="button" class="btn btn-secondary" style="align-self:flex-start;padding:8px 16px;font-size:14px;">+ Add Step</button>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('step-menu-btn').addEventListener('click', () => {
      const m = document.getElementById('step-menu');
      m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
    });
    document.getElementById('add-step-photo').addEventListener('click', () => {
      document.getElementById('step-menu').style.display = 'none';
      const st = document.getElementById('sp-status');
      st.textContent = 'Uploading step photos… Keep this editor open until uploading finishes.';
      st.style.color = 'var(--accent-ink)';
      setTimeout(() => {
        document.getElementById('sp-strip').style.display = 'flex';
        st.textContent = 'Step photo attached — open the thumbnail to crop or adjust ✓';
        st.style.color = '#2b5537';
      }, 450);
    });
  </script>
</body></html>
"""

# 4. Export recipe JSON / ZIP backup (#json-recipe)
EXPORT_JSON_HTML = EXPORT_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;align-items:center;justify-content:center;">
    <div class="modal-card neumo-raised" style="width:100%;max-width:620px;padding:24px 28px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div>
        <h2 style="margin:0;font:700 24px var(--font-display);">Export recipe</h2>
        <p style="margin:4px 0 0;font-size:14px;color:var(--text-secondary);">Take a copy of the current saved recipe. Choose the format that fits what you want to do next.</p>
      </div>

      <fieldset style="border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;">
        <legend style="font:700 14px var(--font-body);margin-bottom:4px;">Format</legend>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <label style="padding:14px;border-radius:16px;background:var(--bg-base);border:2px solid var(--accent);display:flex;flex-direction:column;gap:4px;">
            <strong style="font-size:16px;">● JSON</strong>
            <small style="font-size:13px;color:var(--text-secondary);">Back up &amp; re-import into Noms</small>
          </label>
          <label style="padding:14px;border-radius:16px;background:var(--bg-base);border:2px solid transparent;display:flex;flex-direction:column;gap:4px;">
            <strong style="font-size:16px;">○ HTML</strong>
            <small style="font-size:13px;color:var(--text-secondary);">Read, share &amp; print offline</small>
          </label>
        </div>
      </fieldset>

      <p style="margin:0;font-size:13.5px;line-height:1.45;color:var(--text-secondary);">JSON keeps structured content, image links and edits for Noms re-import. Linked images may become unavailable.</p>

      <label id="ej-row" style="padding:12px 14px;border-radius:14px;background:var(--bg-base);box-shadow:var(--elevation-inset);display:flex;align-items:center;gap:10px;cursor:pointer;font:700 14.5px var(--font-body);">
        <input id="ej-imgs" type="checkbox" style="width:18px;height:18px;" /> Download saved images too
      </label>

      <p style="margin:0;font-size:13px;line-height:1.45;color:var(--text-secondary);">With images selected, download a ZIP with <code>recipe.json</code> and saved image files for manual recovery.</p>

      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:6px;">
        <span id="ej-msg" style="font:700 13.5px var(--font-body);color:#2b5537;opacity:0;transition:opacity .2s;">Downloaded recipe-backup.zip ✓</span>
        <div style="display:flex;gap:10px;">
          <span class="btn btn-secondary" style="padding:9px 16px;font-size:14px;">Cancel</span>
          <button id="ej-dl" type="button" class="btn btn-primary" style="padding:9px 20px;font-size:14px;">Download JSON</button>
        </div>
      </div>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('ej-imgs').addEventListener('change', (e) => {
      document.getElementById('ej-dl').textContent = e.target.checked ? 'Download ZIP' : 'Download JSON';
    });
    document.getElementById('ej-dl').addEventListener('click', () => {
      document.getElementById('ej-dl').textContent = 'Downloaded ✓';
      document.getElementById('ej-msg').style.opacity = '1';
    });
  </script>
</body></html>
"""

# 5. Export collection as cookbook / individual HTML pages (#cookbook)
EXPORT_COOKBOOK_HTML = EXPORT_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;align-items:center;justify-content:center;">
    <div class="modal-card neumo-raised" style="width:100%;max-width:620px;padding:24px 28px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div>
        <h2 style="margin:0;font:700 24px var(--font-display);">Export collection</h2>
        <p style="margin:4px 0 0;font-size:14px;color:var(--text-secondary);">Export this collection and its subcollections with their ordered saved recipes.</p>
      </div>

      <fieldset style="border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;">
        <legend style="font:700 14px var(--font-body);margin-bottom:4px;">Format</legend>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <label id="cb-json" style="padding:13px;border-radius:16px;background:var(--bg-base);border:2px solid var(--accent);cursor:pointer;display:flex;flex-direction:column;gap:3px;">
            <strong style="font-size:15.5px;">JSON</strong>
            <small style="font-size:12.5px;color:var(--text-secondary);">Back up and re-import into Noms.</small>
          </label>
          <label id="cb-html" style="padding:13px;border-radius:16px;background:var(--bg-base);border:2px solid transparent;cursor:pointer;display:flex;flex-direction:column;gap:3px;">
            <strong style="font-size:15.5px;">HTML</strong>
            <small style="font-size:12.5px;color:var(--text-secondary);">Read, share and print offline.</small>
          </label>
        </div>
      </fieldset>

      <div id="cb-html-opts" style="display:none;flex-direction:column;gap:10px;">
        <label style="display:flex;flex-direction:column;gap:5px;font:700 14px var(--font-body);">HTML layout
          <select id="cb-layout" class="neumo-inset input" style="padding:10px 14px;border-radius:12px;font-size:14.5px;background:var(--neumo-surface);color:var(--text-primary);">
            <option value="unified" selected>One unified document (.html)</option>
            <option value="individual">Individual documents (.zip)</option>
          </select>
        </label>
        <p id="cb-desc" style="margin:0;font-size:13.5px;line-height:1.45;color:var(--text-secondary);">One cookbook with a contents list and links to each recipe. Convenient for sharing or printing the whole collection.</p>
        <label style="display:inline-flex;align-items:center;gap:8px;font:700 14px var(--font-body);">
          <input type="checkbox" checked style="width:17px;height:17px;" /> Include saved recipe images
        </label>
      </div>

      <p id="cb-json-note" style="margin:0;font-size:13.5px;line-height:1.45;color:var(--text-secondary);">Up to 100 collections, 100 recipes, 1,000 memberships and 8 MiB per file.</p>

      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:6px;">
        <span id="cb-msg" style="font:700 13.5px var(--font-body);color:#2b5537;opacity:0;transition:opacity .2s;">Downloaded baking-cookbook.zip ✓</span>
        <div style="display:flex;gap:10px;">
          <span class="btn btn-secondary" style="padding:9px 16px;font-size:14px;">Cancel</span>
          <button id="cb-dl" type="button" class="btn btn-primary" style="padding:9px 20px;font-size:14px;">Download JSON</button>
        </div>
      </div>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('cb-html').addEventListener('click', () => {
      document.getElementById('cb-json').style.borderColor = 'transparent';
      document.getElementById('cb-html').style.borderColor = 'var(--accent)';
      document.getElementById('cb-json-note').style.display = 'none';
      document.getElementById('cb-html-opts').style.display = 'flex';
      document.getElementById('cb-dl').textContent = 'Download HTML';
    });
    document.getElementById('cb-layout').addEventListener('change', (e) => {
      const ind = e.target.value === 'individual';
      document.getElementById('cb-desc').textContent = ind
        ? 'A ZIP with one standalone HTML file per recipe and a collection index. Extract it, then open index.html or share individual recipe files.'
        : 'One cookbook with a contents list and links to each recipe. Convenient for sharing or printing the whole collection.';
      document.getElementById('cb-dl').textContent = ind ? 'Download HTML ZIP' : 'Download HTML';
    });
    document.getElementById('cb-dl').addEventListener('click', () => {
      document.getElementById('cb-dl').textContent = 'Downloaded ✓';
      document.getElementById('cb-msg').style.opacity = '1';
    });
  </script>
</body></html>
"""

# 6. Light / dark mode toggle (#theme)
THEME_TOGGLE_HTML = THEME_HEAD + """
<body>
  <div style="padding:18px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:18px;">
    <header class="neumo-raised" style="padding:12px 18px;border-radius:20px;display:flex;align-items:center;justify-content:space-between;gap:16px;background:var(--surface);">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="/assets/brand/icons-3d/pages/noms-logo.webp" alt="" width="30" height="37" />
        <strong style="font:700 22px var(--font-display);color:var(--accent-ink);">Noms</strong>
      </div>
      <nav style="display:flex;gap:18px;font:700 14.5px var(--font-body);color:var(--text-secondary);">
        <span>Home</span><span>Dashboard</span><span>Kitchen</span><span>Explore</span>
      </nav>
      <div style="display:flex;gap:10px;align-items:center;">
        <button id="nav-theme" type="button" class="btn btn-primary" aria-label="Toggle theme" style="padding:8px 13px;font-size:15px;">🌙</button>
        <button id="nav-menu" type="button" class="btn btn-primary" style="padding:8px 14px;font-size:14px;">☰ Menu</button>
      </div>
    </header>

    <div style="display:grid;grid-template-columns:1.35fr .95fr;gap:18px;flex:1;align-items:start;">
      <div style="display:flex;flex-direction:column;gap:14px;">
        <article class="neumo-card" style="padding:18px 20px;border-radius:20px;">
          <span style="font:700 12px var(--font-body);color:var(--accent-ink);text-transform:uppercase;letter-spacing:.06em;">Featured recipe</span>
          <h2 style="margin:6px 0 6px;font:700 22px var(--font-display);color:var(--text-primary);">Brown-butter chocolate chip cookies</h2>
          <p style="margin:0;font-size:14.5px;line-height:1.5;color:var(--text-secondary);">Nutty brown butter, a soft middle, and crisp golden edges. Ready in 27 minutes.</p>
        </article>
        <article class="neumo-card" style="padding:18px 20px;border-radius:20px;">
          <span style="font:700 12px var(--font-body);color:var(--accent-ink);text-transform:uppercase;letter-spacing:.06em;">From your pantry</span>
          <h3 style="margin:6px 0 4px;font:700 19px var(--font-display);color:var(--text-primary);">Miso mushroom ramen</h3>
          <p style="margin:0;font-size:14px;color:var(--text-secondary);">All ingredients available · 2 servings · @penguini</p>
        </article>
      </div>

      <aside id="nav-drawer" class="feedback-surface neumo-raised" style="padding:18px 20px;border-radius:20px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid var(--border-color);">
          <strong style="font:700 17px var(--font-display);color:var(--text-primary);">Navigation</strong>
          <span style="font-size:14px;color:var(--text-secondary);">@penguini</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;font:600 14.5px var(--font-body);color:var(--text-secondary);">
          <span style="padding:6px 10px;border-radius:10px;background:var(--bg-base);color:var(--text-primary);">Dashboard</span>
          <span style="padding:6px 10px;">Collections</span>
          <span style="padding:6px 10px;">Kitchen</span>
          <span style="padding:6px 10px;">Settings</span>
        </div>
        <div style="padding-top:8px;border-top:1px solid var(--border-color);">
          <button id="drawer-theme" type="button" class="btn btn-secondary" style="width:100%;padding:10px 14px;font-size:14.5px;font-weight:700;">🌙 Dark Mode</button>
        </div>
      </aside>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    function toggleTheme() {
      const dark = document.documentElement.classList.toggle('dark');
      document.getElementById('nav-theme').textContent = dark ? '☀️' : '🌙';
      document.getElementById('drawer-theme').textContent = dark ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
    document.getElementById('drawer-theme').addEventListener('click', toggleTheme);
    document.getElementById('nav-theme').addEventListener('click', toggleTheme);
  </script>
</body></html>
"""


def main():
    def act_add_col(pg):
        glide_click(pg, "#exp-baking", post_wait=450)
        glide_check(pg, "#chk-cookies", post_wait=450)
        glide_check(pg, "#chk-friends", post_wait=500)
        glide_click(pg, "#col-submit", post_wait=1250)

    def act_subcollections(pg):
        pg.wait_for_timeout(500)
        glide_click(pg, "#up-tarts", post_wait=950)
        glide_click(pg, "#new-sub-btn", post_wait=1250)

    def act_step_photo(pg):
        pg.wait_for_timeout(450)
        glide_click(pg, "#step-menu-btn", post_wait=550)
        glide_click(pg, "#add-step-photo", post_wait=1550)

    def act_export_json(pg):
        pg.wait_for_timeout(500)
        glide_check(pg, "#ej-imgs", post_wait=850)
        glide_click(pg, "#ej-dl", post_wait=1250)

    def act_export_cookbook(pg):
        pg.wait_for_timeout(450)
        glide_click(pg, "#cb-html", post_wait=700)
        glide_click(pg, "#cb-layout", post_wait=180)
        pg.locator("#cb-layout").select_option("individual")
        pg.wait_for_timeout(850)
        glide_click(pg, "#cb-dl", post_wait=1250)

    def act_theme(pg):
        pg.wait_for_timeout(600)
        glide_click(pg, "#drawer-theme", post_wait=1450)
        glide_click(pg, "#drawer-theme", post_wait=1050)

    jobs = [
        ("add-to-collection", ADD_COLLECTION_HTML, 780, 560, act_add_col),
        ("subcollections", SUBCOLLECTIONS_HTML, 1040, 540, act_subcollections),
        ("step-photo", STEP_PHOTO_HTML, 960, 560, act_step_photo),
        ("export-recipe-json", EXPORT_JSON_HTML, 720, 560, act_export_json),
        ("export-cookbook", EXPORT_COOKBOOK_HTML, 720, 600, act_export_cookbook),
        ("theme-toggle", THEME_TOGGLE_HTML, 980, 560, act_theme),
    ]
    run_paired_jobs(jobs)


if __name__ == "__main__":
    main()
