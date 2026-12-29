"""Generate paired .webp posters and looping H.264 .mp4 previews for 10 core /how-to workflows.

Each route renders both its initial-state .webp poster (2x DPR downscaled to exact even pixels)
and its animated .mp4 clip from the same HTML template so the poster matches the first video frame:
  - assets/how-to/ingredient-autocomplete.{webp,mp4} (920x520)
  - assets/how-to/ingredient-options.{webp,mp4} (920x620)
  - assets/how-to/pantry-check.{webp,mp4} (820x620)
  - assets/how-to/pantry-cookable.{webp,mp4} (1060x580)
  - assets/how-to/missing-grocery-list.{webp,mp4} (960x640)
  - assets/how-to/search-suggestions.{webp,mp4} (920x440)
  - assets/how-to/search-scopes.{webp,mp4} (1060x580)
  - assets/how-to/meal-plan-views.{webp,mp4} (1080x620)
  - assets/how-to/meal-plan-grocery.{webp,mp4} (960x580)
  - assets/how-to/draft-merge.{webp,mp4} (1020x640)
"""

import io
import pathlib
import sys
import tempfile
from PIL import Image
from playwright.sync_api import sync_playwright

REPO = pathlib.Path(__file__).resolve().parents[2]
OUT_DIR = REPO / "assets/how-to"
BASE_STYLES = ("/assets/main.css", "/assets/tailwind.css", "/assets/brand/ui.css")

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


def page_head(*extra_styles: str) -> str:
    return build_head(*BASE_STYLES, *extra_styles)


def capture_poster(browser, base_url: str, route: str, width: int, height: int, out_webp: pathlib.Path):
    """Capture a crisp 2x-downscaled .webp poster matching exact logical (width, height)."""
    ctx = browser.new_context(
        viewport={"width": width, "height": height},
        device_scale_factor=2,
    )
    try:
        page = ctx.new_page()
        page.goto(f"{base_url}{route}", wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(200)
        raw = page.screenshot(type="png")
    finally:
        ctx.close()
    out_webp.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(io.BytesIO(raw)) as img:
        resized = img.resize((width, height), Image.Resampling.LANCZOS)
        resized.save(out_webp, format="WEBP", quality=88, method=6)
    print(f"Captured {out_webp.relative_to(REPO)}: {width}x{height} ({out_webp.stat().st_size:,} bytes)")


def run_paired_jobs(jobs):
    """Serve each HTML template once and record its paired .webp poster and .mp4 clip."""
    pages = {f"/{slug}": html for slug, html, *_ in jobs}
    with serve_preview(REPO, pages) as base_url, tempfile.TemporaryDirectory() as tmp:
        root = pathlib.Path(tmp)
        with sync_playwright() as p:
            browser = launch_chromium(p)
            try:
                for idx, (slug, _, w, h, fn) in enumerate(jobs):
                    route = f"/{slug}"
                    capture_poster(browser, base_url, route, w, h, OUT_DIR / f"{slug}.webp")
                    out_mp4 = OUT_DIR / f"{slug}.mp4"
                    record_clip(browser, base_url, route, w, h, out_mp4, root / f"job{idx}", fn)
                    print(f"Encoded {out_mp4.relative_to(REPO)}: {out_mp4.stat().st_size:,} bytes")
            finally:
                browser.close()


EDITOR_HEAD = page_head("/assets/recipe-editor.css", "/assets/ingredient-autocomplete.css")
PANTRY_HEAD = page_head("/assets/recipe-detail.css", "/assets/pantry.css", "/assets/grocery.css")
SEARCH_HEAD = page_head("/assets/search.css", "/assets/ingredient-autocomplete.css")
MEAL_HEAD = page_head("/assets/meal-plan.css", "/assets/grocery.css")
MERGE_HEAD = page_head("/assets/recipe-editor.css")


# 1. Ingredient editor & autocomplete (#autocomplete)
INGREDIENT_AUTOCOMPLETE_HTML = EDITOR_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="recipe-editor__panel recipe-editor__ingredients neumo-raised" style="padding:20px 24px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <h2 style="margin:0;font:700 22px var(--font-display);color:var(--text-primary);">Ingredients</h2>
        <span style="font-size:13px;color:var(--text-secondary);">Type to pick matching ingredients &amp; units</span>
      </div>

      <div class="recipe-ingredient-compact" style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-radius:14px;background:var(--bg-base);box-shadow:var(--elevation-raised-compact);">
        <div class="recipe-ingredient-compact-text">
          <p class="editor-measure" style="margin:0;font-size:15px;"><strong>300 g</strong> all-purpose flour</p>
        </div>
        <span style="font-size:13px;color:var(--text-secondary);">Confirmed ✓</span>
      </div>

      <div id="edit-row" class="recipe-ingredient-editor" style="padding:16px 18px;border-radius:16px;background:var(--neumo-surface);box-shadow:var(--elevation-raised-compact);display:flex;flex-direction:column;gap:12px;">
        <div style="display:grid;grid-template-columns:2.1fr .9fr 1fr;gap:12px;align-items:start;">
          <div style="position:relative;">
            <label style="display:block;font:700 13px var(--font-body);color:var(--text-secondary);margin-bottom:5px;">Ingredient</label>
            <input id="ing-name" class="neumo-inset input input--shared" placeholder="Ingredient name" value="" style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;font-size:15px;" />
            <ul id="ing-list" class="ingredient-autocomplete__list neumo-raised" role="listbox" aria-label="Ingredient suggestions" style="display:none;position:absolute;left:0;right:0;top:100%;margin:6px 0 0;padding:6px;list-style:none;border-radius:14px;background:var(--overlay-opaque);z-index:20;">
              <li><button id="opt-butter" type="button" style="width:100%;text-align:left;padding:9px 12px;border:0;border-radius:10px;background:color-mix(in srgb,var(--accent) 14%,transparent);cursor:pointer;font:700 14px var(--font-body);color:var(--text-primary);">🧈 butter</button></li>
              <li><button type="button" style="width:100%;text-align:left;padding:9px 12px;border:0;border-radius:10px;background:transparent;cursor:pointer;font:600 14px var(--font-body);color:var(--text-secondary);">🥛 buttermilk</button></li>
              <li><button type="button" style="width:100%;text-align:left;padding:9px 12px;border:0;border-radius:10px;background:transparent;cursor:pointer;font:600 14px var(--font-body);color:var(--text-secondary);">🥜 peanut butter</button></li>
            </ul>
          </div>
          <div>
            <label style="display:block;font:700 13px var(--font-body);color:var(--text-secondary);margin-bottom:5px;">Amount</label>
            <input id="ing-amt" class="neumo-inset input input--shared" placeholder="e.g. 2" value="" style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;font-size:15px;" />
          </div>
          <div style="position:relative;">
            <label style="display:block;font:700 13px var(--font-body);color:var(--text-secondary);margin-bottom:5px;">Unit</label>
            <input id="ing-unit" class="neumo-inset input input--shared" placeholder="Unit" value="" style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;font-size:15px;" />
            <ul id="unit-list" class="ingredient-autocomplete__list neumo-raised" role="listbox" aria-label="Unit suggestions" style="display:none;position:absolute;left:0;right:0;top:100%;margin:6px 0 0;padding:6px;list-style:none;border-radius:14px;background:var(--overlay-opaque);z-index:20;">
              <li><button id="opt-g" type="button" style="width:100%;text-align:left;padding:9px 12px;border:0;border-radius:10px;background:color-mix(in srgb,var(--accent) 14%,transparent);cursor:pointer;font:700 14px var(--font-body);color:var(--text-primary);">gram <span style="color:var(--text-secondary);font-weight:500;">(g)</span></button></li>
              <li><button type="button" style="width:100%;text-align:left;padding:9px 12px;border:0;border-radius:10px;background:transparent;cursor:pointer;font:600 14px var(--font-body);color:var(--text-secondary);">kilogram (kg)</button></li>
            </ul>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:6px;">
          <p id="ing-preview" class="recipe-ingredient-preview" style="margin:0;font-size:14px;color:var(--text-secondary);">Enter an ingredient to preview how cooks will read it.</p>
          <button id="ing-done" type="button" class="btn btn-primary touch-target" style="padding:8px 18px;font-size:14px;">Done</button>
        </div>
      </div>

      <div id="confirmed-row" class="recipe-ingredient-compact" style="display:none;align-items:center;justify-content:space-between;padding:12px 16px;border-radius:14px;background:var(--bg-base);box-shadow:var(--elevation-raised-compact);border:1.5px solid #6b9a6f;">
        <div class="recipe-ingredient-compact-text">
          <p class="editor-measure" style="margin:0;font-size:15px;"><strong>200 g</strong> butter</p>
        </div>
        <span style="font-size:13px;font-weight:700;color:#2b5537;">Confirmed ✓</span>
      </div>

      <button type="button" class="btn btn-secondary" style="align-self:flex-start;padding:9px 16px;font-size:14px;">+ Add Ingredient</button>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    const nEl = document.getElementById('ing-name');
    const aEl = document.getElementById('ing-amt');
    const uEl = document.getElementById('ing-unit');
    const prev = document.getElementById('ing-preview');
    function syncPrev() {
      const parts = [aEl.value.trim(), uEl.value.trim(), nEl.value.trim()].filter(Boolean);
      prev.textContent = parts.length ? 'Preview: ' + parts.join(' ') : 'Enter an ingredient to preview how cooks will read it.';
      prev.style.color = parts.length ? 'var(--text-primary)' : 'var(--text-secondary)';
      prev.style.fontWeight = parts.length ? '600' : '400';
    }
    nEl.addEventListener('input', () => {
      document.getElementById('ing-list').style.display = nEl.value.trim().length >= 2 ? 'block' : 'none';
      syncPrev();
    });
    document.getElementById('opt-butter').addEventListener('click', () => {
      nEl.value = 'butter';
      document.getElementById('ing-list').style.display = 'none';
      syncPrev();
    });
    aEl.addEventListener('input', syncPrev);
    uEl.addEventListener('input', () => {
      document.getElementById('unit-list').style.display = uEl.value.trim().length >= 1 ? 'block' : 'none';
      syncPrev();
    });
    document.getElementById('opt-g').addEventListener('click', () => {
      uEl.value = 'g';
      document.getElementById('unit-list').style.display = 'none';
      syncPrev();
    });
    document.getElementById('ing-done').addEventListener('click', () => {
      document.getElementById('edit-row').style.display = 'none';
      document.getElementById('confirmed-row').style.display = 'flex';
    });
  </script>
</body></html>
"""

# 2. Ingredient modifiers, optional toggle & substitutions (#ingredient-options)
INGREDIENT_OPTIONS_HTML = EDITOR_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="recipe-editor__panel neumo-raised" style="padding:20px 24px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div style="display:grid;grid-template-columns:2fr .8fr .8fr auto;gap:12px;align-items:end;">
        <div>
          <label style="display:block;font:700 13px var(--font-body);color:var(--text-secondary);margin-bottom:5px;">Ingredient</label>
          <input value="butter" readonly class="neumo-inset input input--shared" style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;font-size:15px;" />
        </div>
        <div>
          <label style="display:block;font:700 13px var(--font-body);color:var(--text-secondary);margin-bottom:5px;">Amount</label>
          <input value="200" readonly class="neumo-inset input input--shared" style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;font-size:15px;" />
        </div>
        <div>
          <label style="display:block;font:700 13px var(--font-body);color:var(--text-secondary);margin-bottom:5px;">Unit</label>
          <input value="g" readonly class="neumo-inset input input--shared" style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;font-size:15px;" />
        </div>
        <label style="display:inline-flex;align-items:center;gap:8px;padding:10px 4px;font:600 14px var(--font-body);cursor:pointer;">
          <input id="opt-chk" type="checkbox" style="width:17px;height:17px;" /> Optional
        </label>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <button id="mod-toggle" type="button" class="recipe-ingredient-modifier-toggle touch-target" style="border:0;background:transparent;cursor:pointer;font:700 14px var(--font-body);color:var(--accent-ink);padding:4px 0;">▸ Modifiers</button>
        <p id="opt-preview" style="margin:0;font:600 14px var(--font-body);color:var(--text-primary);">Preview: 200 g butter</p>
      </div>

      <div id="mod-sec" style="display:none;padding:14px 16px;border-radius:14px;background:var(--bg-base);box-shadow:var(--elevation-inset);flex-direction:column;gap:10px;">
        <p style="margin:0;font-size:13px;color:var(--text-secondary);">add extra details about the ingredient</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <label style="display:flex;flex-direction:column;gap:5px;font:600 13px var(--font-body);color:var(--text-secondary);">Text before ingredient
            <input id="mod-before" placeholder="e.g. unsalted" class="neumo-inset input" style="padding:9px 12px;border-radius:10px;font-size:14px;color:var(--text-primary);" />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font:600 13px var(--font-body);color:var(--text-secondary);">Text after ingredient
            <input id="mod-after" placeholder="e.g. browned and cooled" class="neumo-inset input" style="padding:9px 12px;border-radius:10px;font-size:14px;color:var(--text-primary);" />
          </label>
        </div>
      </div>

      <details id="sub-details" class="recipe-ingredient-details" style="padding:14px 16px;border-radius:16px;background:var(--neumo-surface);box-shadow:var(--elevation-raised-compact);">
        <summary id="sub-summary" style="cursor:pointer;font:700 15px var(--font-body);display:flex;align-items:center;justify-content:space-between;">
          <span>Substitutions <span id="sub-badge" style="display:none;margin-left:8px;padding:2px 9px;border-radius:999px;background:#dfe9dc;color:#213524;font-size:12px;">1</span></span>
          <span style="font-size:13px;color:var(--text-secondary);">add alternative ingredients</span>
        </summary>
        <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">
          <div id="sub-row" style="display:none;padding:12px;border-radius:12px;background:var(--bg-base);box-shadow:var(--elevation-inset);flex-direction:column;gap:8px;">
            <strong style="font-size:13px;color:var(--text-secondary);">Substitution 1</strong>
            <div style="display:grid;grid-template-columns:2fr .8fr .8fr;gap:10px;">
              <input id="sub-name" placeholder="Ingredient name" class="neumo-inset input" style="padding:8px 12px;border-radius:10px;font-size:14px;" />
              <input id="sub-amt" value="200" class="neumo-inset input" style="padding:8px 12px;border-radius:10px;font-size:14px;" />
              <input id="sub-unit" value="g" class="neumo-inset input" style="padding:8px 12px;border-radius:10px;font-size:14px;" />
            </div>
          </div>
          <button id="add-sub" type="button" class="btn btn-secondary touch-target" style="align-self:flex-start;padding:8px 14px;font-size:13px;">Add substitution</button>
        </div>
      </details>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    function updatePreview() {
      const bef = document.getElementById('mod-before').value.trim();
      const aft = document.getElementById('mod-after').value.trim();
      const opt = document.getElementById('opt-chk').checked;
      let line = '200 g ' + (bef ? bef + ' ' : '') + 'butter' + (aft ? ', ' + aft : '');
      if (opt) line += ' (optional)';
      document.getElementById('opt-preview').textContent = 'Preview: ' + line;
    }
    document.getElementById('mod-toggle').addEventListener('click', () => {
      const s = document.getElementById('mod-sec');
      const open = s.style.display === 'flex';
      s.style.display = open ? 'none' : 'flex';
      document.getElementById('mod-toggle').textContent = open ? '▸ Modifiers' : '▾ Modifiers';
    });
    document.getElementById('mod-before').addEventListener('input', updatePreview);
    document.getElementById('mod-after').addEventListener('input', updatePreview);
    document.getElementById('opt-chk').addEventListener('change', updatePreview);
    document.getElementById('add-sub').addEventListener('click', () => {
      document.getElementById('sub-row').style.display = 'flex';
      document.getElementById('sub-badge').style.display = 'inline-block';
      document.getElementById('add-sub').textContent = 'Substitution added ✓';
    });
  </script>
</body></html>
"""

# 3. On-recipe pantry check (#pantry-check)
PANTRY_CHECK_HTML = PANTRY_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="neumo-raised" style="padding:20px 24px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <h2 style="margin:0;font:700 24px var(--font-display);">Ingredients</h2>
        <button id="pc-toggle" type="button" class="btn btn-secondary touch-target" style="padding:8px 16px;font-size:14px;font-weight:700;">Check pantry <span id="pc-sign">+</span></button>
      </div>
      <div id="pc-panel" style="display:none;padding:16px 18px;border-radius:16px;background:var(--bg-base);box-shadow:var(--elevation-inset);flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <label for="pc-sel" style="font:700 14px var(--font-body);color:var(--text-secondary);">Pantry</label>
          <select id="pc-sel" style="padding:8px 14px;border-radius:12px;border:1px solid var(--border-color);background:var(--neumo-surface);font:600 14px var(--font-body);color:var(--text-primary);">
            <option value="home" selected>Home kitchen</option>
            <option value="cabin">Weekend cabin</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <p id="pc-verdict" role="status" style="margin:0;font:700 16px var(--font-body);color:#8a4326;">Missing ingredients</p>
          <ul id="pc-missing" style="margin:0;padding:0;list-style:none;display:flex;gap:8px;flex-wrap:wrap;">
            <li style="padding:5px 12px;border-radius:10px;background:#f3dad3;color:#682b1c;font:700 13px var(--font-body);">chocolate chips</li>
            <li style="padding:5px 12px;border-radius:10px;background:#f3dad3;color:#682b1c;font:700 13px var(--font-body);">brown sugar</li>
          </ul>
          <p id="pc-opt-head" style="margin:4px 0 0;font:700 13px var(--font-body);color:var(--text-secondary);">Optional ingredients missing</p>
          <ul id="pc-opt" style="margin:0;padding:0;list-style:none;display:flex;gap:8px;">
            <li style="padding:5px 12px;border-radius:10px;background:#ece6da;color:var(--text-primary);font:600 13px var(--font-body);">flaky sea salt</li>
          </ul>
          <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-secondary);">Quantities aren’t checked. Ingredient names ignore capitalization. Equipment isn’t checked.</p>
          <div style="display:flex;gap:10px;padding-top:4px;">
            <button id="pc-list-btn" type="button" class="btn btn-secondary touch-target" style="padding:8px 14px;font-size:13.5px;">Create list from missing ingredients</button>
            <span class="btn btn-secondary" style="padding:8px 14px;font-size:13.5px;">Edit this pantry</span>
          </div>
        </div>
      </div>
      <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;font-size:16px;color:var(--text-primary);">
        <li>• <strong>200 g</strong> butter</li>
        <li>• <strong>300 g</strong> all-purpose flour</li>
        <li>• <strong>180 g</strong> brown sugar</li>
        <li>• <strong>2</strong> eggs</li>
        <li>• <strong>160 g</strong> chocolate chips</li>
      </ul>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('pc-toggle').addEventListener('click', () => {
      const p = document.getElementById('pc-panel');
      const open = p.style.display === 'flex';
      p.style.display = open ? 'none' : 'flex';
      document.getElementById('pc-sign').textContent = open ? '+' : '−';
    });
    document.getElementById('pc-sel').addEventListener('change', (e) => {
      const v = document.getElementById('pc-verdict');
      const m = document.getElementById('pc-missing');
      const oh = document.getElementById('pc-opt-head');
      if (e.target.value === 'cabin') {
        v.textContent = 'Optional ingredients missing';
        v.style.color = '#2b5537';
        m.style.display = 'none';
        oh.style.display = 'none';
      } else {
        v.textContent = 'Missing ingredients';
        v.style.color = '#8a4326';
        m.style.display = 'flex';
        oh.style.display = 'block';
      }
    });
    document.getElementById('pc-list-btn').addEventListener('click', () => {
      document.getElementById('pc-list-btn').textContent = 'Opening grocery builder →';
    });
  </script>
</body></html>
"""

# 4. Pantry "What can I cook?" (#cookable)
PANTRY_COOKABLE_HTML = PANTRY_HEAD + """
<body>
  <div style="padding:20px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="pantry-cookable neumo-raised" style="padding:22px 26px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div>
        <h2 style="margin:0;font:700 24px var(--font-display);">What can I cook?</h2>
        <p style="margin:4px 0 0;font-size:14px;color:var(--text-secondary);">Recipes you own or have saved in collections, using the ingredients available in this pantry.</p>
      </div>
      <div class="pantry-cookable-views" role="group" aria-label="Recipe availability" style="display:flex;gap:10px;">
        <button id="tab-cookable" type="button" class="btn btn-primary" style="padding:9px 16px;font-size:14px;display:inline-flex;align-items:center;gap:8px;">
          Cookable <span id="cnt-cookable" style="padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.25);font-size:12px;">2</span>
        </button>
        <button id="tab-almost" type="button" class="btn btn-secondary" style="padding:9px 16px;font-size:14px;display:inline-flex;align-items:center;gap:8px;">
          Almost cookable <span id="cnt-almost" style="padding:2px 8px;border-radius:999px;background:#e6e0d5;font-size:12px;">2</span>
        </button>
      </div>

      <div id="grid-cookable" style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <article class="neumo-card" style="padding:18px;border-radius:18px;display:flex;flex-direction:column;gap:8px;">
          <span style="align-self:flex-start;padding:4px 10px;border-radius:999px;background:#dfe9dc;color:#213524;font:700 12px var(--font-body);">All ingredients available</span>
          <h3 style="margin:2px 0 0;font:700 19px var(--font-display);">Classic vanilla cheesecake</h3>
          <p style="margin:0;font-size:14px;color:var(--text-secondary);">Silky cheesecake with a pressed graham crust · 8 servings</p>
          <span style="font-size:13px;color:var(--text-secondary);margin-top:4px;">@penguini</span>
        </article>
        <article class="neumo-card" style="padding:18px;border-radius:18px;display:flex;flex-direction:column;gap:8px;">
          <span style="align-self:flex-start;padding:4px 10px;border-radius:999px;background:#f4e6d2;color:#7a4b15;font:700 12px var(--font-body);">1 optional ingredient missing</span>
          <h3 style="margin:2px 0 0;font:700 19px var(--font-display);">Miso mushroom ramen</h3>
          <p style="margin:0;font-size:14px;color:var(--text-secondary);">Rich savory broth with soft-boiled eggs · 2 servings</p>
          <span style="font-size:13px;color:var(--text-secondary);margin-top:4px;">Missing optional: scallions</span>
        </article>
      </div>

      <div id="grid-almost" style="display:none;grid-template-columns:1fr 1fr;gap:16px;">
        <article class="neumo-card" style="padding:18px;border-radius:18px;display:flex;flex-direction:column;gap:10px;">
          <span style="align-self:flex-start;padding:4px 10px;border-radius:999px;background:#f3dad3;color:#682b1c;font:700 12px var(--font-body);">Missing ingredient</span>
          <h3 style="margin:0;font:700 19px var(--font-display);">Brown-butter chocolate chip cookies</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span style="padding:4px 10px;border-radius:8px;background:#f3dad3;color:#682b1c;font:700 12.5px var(--font-body);">chocolate chips</span>
          </div>
          <span style="color:var(--accent-ink);font:700 13.5px var(--font-body);">Review missing ingredients →</span>
        </article>
        <article class="neumo-card" style="padding:18px;border-radius:18px;display:flex;flex-direction:column;gap:10px;">
          <span style="align-self:flex-start;padding:4px 10px;border-radius:999px;background:#f3dad3;color:#682b1c;font:700 12px var(--font-body);">Missing ingredients · Substitutions available</span>
          <h3 style="margin:0;font:700 19px var(--font-display);">Roasted tomato pasta</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span style="padding:4px 10px;border-radius:8px;background:#f3dad3;color:#682b1c;font:700 12.5px var(--font-body);">heavy cream</span>
          </div>
          <span style="color:var(--accent-ink);font:700 13.5px var(--font-body);">Review missing ingredients →</span>
        </article>
      </div>
      <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">Optional ingredients don’t block matches. Ingredient names ignore capitalization. Quantities and equipment aren’t checked.</p>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    const tCook = document.getElementById('tab-cookable');
    const tAlm = document.getElementById('tab-almost');
    const cCook = document.getElementById('cnt-cookable');
    const cAlm = document.getElementById('cnt-almost');
    const gCook = document.getElementById('grid-cookable');
    const gAlm = document.getElementById('grid-almost');
    tAlm.addEventListener('click', () => {
      tAlm.className = 'btn btn-primary'; tCook.className = 'btn btn-secondary';
      cAlm.style.background = 'rgba(255,255,255,.25)'; cCook.style.background = '#e6e0d5';
      gCook.style.display = 'none'; gAlm.style.display = 'grid';
    });
    tCook.addEventListener('click', () => {
      tCook.className = 'btn btn-primary'; tAlm.className = 'btn btn-secondary';
      cCook.style.background = 'rgba(255,255,255,.25)'; cAlm.style.background = '#e6e0d5';
      gAlm.style.display = 'none'; gCook.style.display = 'grid';
    });
  </script>
</body></html>
"""

# 5. Missing-ingredients grocery list builder (#missing-list)
MISSING_GROCERY_HTML = PANTRY_HEAD + """
<body>
  <div style="padding:18px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;">
    <section class="neumo-raised" style="padding:20px 24px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div>
        <div style="font:700 12px var(--font-body);letter-spacing:.06em;color:var(--accent-ink);text-transform:uppercase;">Grocery lists / New list</div>
        <h1 style="margin:4px 0 0;font:700 24px var(--font-display);">Create a grocery list.</h1>
      </div>
      <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:14px;align-items:end;">
        <label style="display:flex;flex-direction:column;gap:5px;font:700 13.5px var(--font-body);">List name
          <input id="gl-name" value="Cookie baking run" class="neumo-inset input" style="padding:10px 14px;border-radius:12px;font-size:15px;" />
        </label>
        <div class="neumo-card" style="padding:10px 14px;border-radius:14px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <strong style="display:block;font-size:14px;">Brown-butter cookies</strong>
            <span style="font-size:12px;color:var(--text-secondary);">Base: 12 servings</span>
          </div>
          <span style="padding:5px 10px;border-radius:10px;background:var(--bg-base);box-shadow:var(--elevation-inset);font:700 14px var(--font-body);">12</span>
        </div>
      </div>

      <section aria-label="Ingredient options" style="padding:14px 16px;border-radius:16px;background:var(--bg-base);box-shadow:var(--elevation-inset);display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <label style="display:inline-flex;align-items:center;gap:8px;font:700 14px var(--font-body);">
            <input type="checkbox" checked style="width:17px;height:17px;" /> Only missing ingredients
          </label>
          <div style="display:inline-flex;align-items:center;gap:8px;">
            <span style="font-size:13px;color:var(--text-secondary);">Compare with pantry</span>
            <span style="padding:6px 12px;border-radius:10px;background:var(--neumo-surface);border:1px solid var(--border-color);font:600 13.5px var(--font-body);">Home kitchen</span>
          </div>
        </div>
        <label style="display:inline-flex;align-items:center;gap:8px;font:600 14px var(--font-body);cursor:pointer;">
          <input id="gl-opt" type="checkbox" checked style="width:17px;height:17px;" /> Include optional ingredients
        </label>
      </section>

      <details id="gl-preview" class="neumo-card" style="padding:14px 16px;border-radius:16px;">
        <summary id="gl-summary" style="cursor:pointer;font:700 15px var(--font-body);">Review copied ingredients (3)</summary>
        <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;font-size:14.5px;">
          <div style="display:flex;justify-content:space-between;padding:6px 10px;border-radius:10px;background:var(--bg-base);"><strong>chocolate chips</strong><span>160 g</span></div>
          <div style="display:flex;justify-content:space-between;padding:6px 10px;border-radius:10px;background:var(--bg-base);"><strong>brown sugar</strong><span>180 g</span></div>
          <div id="gl-opt-row" style="display:flex;justify-content:space-between;padding:6px 10px;border-radius:10px;background:var(--bg-base);"><strong>flaky sea salt <small style="color:var(--text-secondary);font-weight:500;">(optional)</small></strong><span>1 tsp</span></div>
        </div>
      </details>

      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:4px;">
        <span id="gl-msg" style="font:700 14px var(--font-body);color:#2b5537;opacity:0;transition:opacity .2s;">Created grocery list with 2 missing items ✓</span>
        <div style="display:flex;gap:10px;">
          <span class="btn btn-secondary" style="padding:9px 16px;font-size:14px;">Cancel</span>
          <button id="gl-create" type="button" class="btn btn-primary" style="padding:9px 20px;font-size:14px;">Create list</button>
        </div>
      </div>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('gl-opt').addEventListener('change', (e) => {
      document.getElementById('gl-opt-row').style.display = e.target.checked ? 'flex' : 'none';
      document.getElementById('gl-summary').textContent = e.target.checked
        ? 'Review copied ingredients (3)'
        : 'Review copied ingredients (2)';
    });
    document.getElementById('gl-create').addEventListener('click', () => {
      document.getElementById('gl-msg').style.opacity = '1';
      document.getElementById('gl-create').textContent = 'List created ✓';
    });
  </script>
</body></html>
"""

# 6. Search bar suggestions (#search-suggestions)
SEARCH_SUGGESTIONS_HTML = SEARCH_HEAD + """
<body>
  <div style="padding:22px 26px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;">
    <div class="neumo-raised" style="padding:14px 20px;border-radius:20px;display:flex;align-items:center;gap:16px;">
      <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
        <img src="/assets/brand/icons-3d/pages/noms-logo.webp" alt="" width="28" height="35" />
        <strong style="font:700 20px var(--font-display);color:var(--accent-ink);">Noms</strong>
      </div>
      <div style="position:relative;flex:1;">
        <input id="sq-in" type="search" placeholder="Search Noms…" class="neumo-inset input" style="width:100%;box-sizing:border-box;padding:11px 16px;border-radius:14px;font-size:15px;" />
        <ul id="sq-pop" class="ingredient-autocomplete__list neumo-raised" role="listbox" aria-label="Recipe title suggestions" style="display:none;position:absolute;left:0;right:0;top:100%;margin:8px 0 0;padding:8px;list-style:none;border-radius:16px;background:var(--overlay-opaque);z-index:20;">
          <li><button id="sq-opt1" type="button" style="width:100%;text-align:left;padding:10px 14px;border:0;border-radius:10px;background:color-mix(in srgb,var(--accent) 14%,transparent);cursor:pointer;font:700 15px var(--font-body);color:var(--text-primary);">Brown-butter chocolate chip cookies</button></li>
          <li><button type="button" style="width:100%;text-align:left;padding:10px 14px;border:0;border-radius:10px;background:transparent;cursor:pointer;font:600 15px var(--font-body);color:var(--text-secondary);">Brown-butter sage gnocchi</button></li>
          <li><button type="button" style="width:100%;text-align:left;padding:10px 14px;border:0;border-radius:10px;background:transparent;cursor:pointer;font:600 15px var(--font-body);color:var(--text-secondary);">Brown-butter banana bread</button></li>
        </ul>
      </div>
      <button type="button" class="btn btn-primary" style="padding:10px 18px;font-size:14px;">Search</button>
    </div>

    <div id="sq-result" class="neumo-card" style="display:none;padding:18px 20px;border-radius:18px;border:1.5px solid var(--accent);align-items:center;justify-content:space-between;">
      <div>
        <span style="padding:3px 9px;border-radius:999px;background:#dfe9dc;color:#213524;font:700 12px var(--font-body);">1 matching recipe</span>
        <h2 style="margin:8px 0 4px;font:700 21px var(--font-display);">Brown-butter chocolate chip cookies</h2>
        <p style="margin:0;font-size:14px;color:var(--text-secondary);">Nutty brown butter, a soft middle, and crisp golden edges · 12 servings · @penguini</p>
      </div>
      <span class="btn btn-secondary" style="padding:8px 14px;font-size:13.5px;">Open →</span>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    const inp = document.getElementById('sq-in');
    const pop = document.getElementById('sq-pop');
    inp.addEventListener('input', () => {
      pop.style.display = inp.value.trim().length >= 2 ? 'block' : 'none';
    });
    document.getElementById('sq-opt1').addEventListener('click', () => {
      inp.value = 'Brown-butter chocolate chip cookies';
      pop.style.display = 'none';
      document.getElementById('sq-result').style.display = 'flex';
    });
  </script>
</body></html>
"""

# 7. Search scopes, filters & sort (#search-scopes)
SEARCH_SCOPES_HTML = SEARCH_HEAD + """
<body>
  <div style="padding:20px 26px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <div>
        <h1 style="margin:0;font:700 25px var(--font-display);">Search Noms</h1>
        <p style="margin:2px 0 0;font-size:14px;color:var(--text-secondary);">Find recipes, collections and cooks in one place.</p>
      </div>
      <nav aria-label="Search type" style="display:flex;gap:8px;">
        <button id="sc-all" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:13.5px;">All</button>
        <button id="sc-rec" type="button" class="btn btn-primary" style="padding:8px 14px;font-size:13.5px;">Recipes</button>
        <button id="sc-col" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:13.5px;">Collections</button>
        <button id="sc-usr" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:13.5px;">Cooks</button>
      </nav>
    </div>

    <div class="neumo-card" style="padding:14px 18px;border-radius:18px;display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:12px;">
          <button id="flt-btn" type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:13.5px;font-weight:700;">Filters</button>
          <div id="chip-row" style="display:none;align-items:center;gap:8px;">
            <button id="chip-time" type="button" style="border:0;cursor:pointer;padding:5px 11px;border-radius:999px;background:#dfe9dc;color:#213524;font:700 12.5px var(--font-body);">Time 0-30 ×</button>
            <button id="clear-btn" type="button" style="border:0;background:transparent;cursor:pointer;color:var(--accent-ink);font:700 12.5px var(--font-body);">Clear filters</button>
          </div>
        </div>
        <label style="display:inline-flex;align-items:center;gap:8px;font:600 13.5px var(--font-body);color:var(--text-secondary);">Sort by
          <select id="sort-sel" style="padding:7px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--neumo-surface);font:600 13.5px var(--font-body);color:var(--text-primary);">
            <option value="rel" selected>Relevance</option>
            <option value="quick">Quickest</option>
            <option value="new">Newest</option>
          </select>
        </label>
      </div>

      <div id="flt-fields" style="display:none;grid-template-columns:repeat(3,1fr);gap:12px;padding-top:10px;border-top:1px solid var(--border-color);">
        <label style="display:flex;flex-direction:column;gap:4px;font:700 12.5px var(--font-body);color:var(--text-secondary);">Total time
          <select id="time-sel" style="padding:8px 10px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font:600 13.5px var(--font-body);color:var(--text-primary);">
            <option value="any" selected>Any time</option>
            <option value="30">Under 30 min</option>
            <option value="60">30–60 min</option>
          </select>
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font:700 12.5px var(--font-body);color:var(--text-secondary);">Servings
          <select style="padding:8px 10px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font:600 13.5px var(--font-body);color:var(--text-primary);">
            <option selected>Any servings</option>
            <option>1–2</option>
            <option>3–4</option>
          </select>
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font:700 12.5px var(--font-body);color:var(--text-secondary);">Visibility
          <select style="padding:8px 10px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-base);font:600 13.5px var(--font-body);color:var(--text-primary);">
            <option selected>All visible</option>
            <option>Public only</option>
          </select>
        </label>
      </div>
    </div>

    <div id="res-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:14px;">
      <article id="card-cake" class="neumo-card" style="padding:16px;border-radius:16px;">
        <span style="font-size:12px;font-weight:700;color:var(--text-secondary);">75 min · 8 servings</span>
        <h3 style="margin:4px 0;font:700 18px var(--font-display);">Classic vanilla cheesecake</h3>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Slow-baked creamy cheesecake on graham crust.</p>
      </article>
      <article id="card-ramen" class="neumo-card" style="padding:16px;border-radius:16px;">
        <span style="font-size:12px;font-weight:700;color:var(--accent-ink);">25 min · 2 servings</span>
        <h3 style="margin:4px 0;font:700 18px var(--font-display);">Miso mushroom ramen</h3>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Quick weeknight broth with crispy mushrooms.</p>
      </article>
    </div>

    <div id="col-grid" style="display:none;grid-template-columns:repeat(2,1fr);gap:14px;">
      <article class="neumo-card" style="padding:16px;border-radius:16px;">
        <span style="font-size:12px;font-weight:700;color:#2b5537;">Collection · 6 recipes</span>
        <h3 style="margin:4px 0;font:700 18px var(--font-display);">Weekend baking</h3>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Cookies, tarts, and layer cakes by @penguini.</p>
      </article>
      <article class="neumo-card" style="padding:16px;border-radius:16px;">
        <span style="font-size:12px;font-weight:700;color:#2b5537;">Collection · 9 recipes</span>
        <h3 style="margin:4px 0;font:700 18px var(--font-display);">30-minute dinners</h3>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Fast noodles, stir-fries, and sheet-pan meals.</p>
      </article>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    document.getElementById('flt-btn').addEventListener('click', () => {
      const f = document.getElementById('flt-fields');
      f.style.display = f.style.display === 'grid' ? 'none' : 'grid';
    });
    document.getElementById('sort-sel').addEventListener('change', (e) => {
      const grid = document.getElementById('res-grid');
      const ramen = document.getElementById('card-ramen');
      const cake = document.getElementById('card-cake');
      if (e.target.value === 'quick') {
        grid.insertBefore(ramen, cake);
      } else {
        grid.insertBefore(cake, ramen);
      }
    });
    document.getElementById('time-sel').addEventListener('change', (e) => {
      const under30 = e.target.value === '30';
      document.getElementById('chip-row').style.display = under30 ? 'flex' : 'none';
      document.getElementById('card-cake').style.display = under30 ? 'none' : 'block';
    });
    document.getElementById('clear-btn').addEventListener('click', () => {
      document.getElementById('time-sel').value = 'any';
      document.getElementById('chip-row').style.display = 'none';
      document.getElementById('card-cake').style.display = 'block';
    });
    document.getElementById('sc-col').addEventListener('click', () => {
      document.getElementById('sc-col').className = 'btn btn-primary';
      document.getElementById('sc-rec').className = 'btn btn-secondary';
      document.getElementById('flt-fields').style.display = 'none';
      document.getElementById('res-grid').style.display = 'none';
      document.getElementById('col-grid').style.display = 'grid';
    });
  </script>
</body></html>
"""

# 8. Meal plan calendar views (#calendar-views)
MEAL_VIEWS_HTML = MEAL_HEAD + """
<body>
  <div style="padding:18px 22px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <div class="neumo-card" style="padding:12px 16px;border-radius:18px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
      <div role="group" aria-label="Calendar view" style="display:inline-flex;padding:4px;border-radius:14px;background:var(--bg-base);box-shadow:var(--elevation-inset);gap:4px;">
        <button id="vw-week" type="button" class="btn btn-primary" style="padding:7px 14px;font-size:13.5px;">Week</button>
        <button id="vw-month" type="button" class="btn btn-secondary" style="padding:7px 14px;font-size:13.5px;box-shadow:none;background:transparent;">Month</button>
        <button id="vw-quarter" type="button" class="btn btn-secondary" style="padding:7px 14px;font-size:13.5px;box-shadow:none;background:transparent;">Quarter</button>
        <button id="vw-year" type="button" class="btn btn-secondary" style="padding:7px 14px;font-size:13.5px;box-shadow:none;background:transparent;">Year</button>
      </div>
      <strong id="vw-range" style="font:700 18px var(--font-display);">Dec 28 – Jan 3, 2027</strong>
      <span class="btn btn-primary" style="padding:8px 14px;font-size:13px;">Generate grocery list</span>
    </div>

    <div id="pane-week" style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;flex:1;">
      <section class="neumo-card" style="padding:14px;border-radius:16px;border:1.5px solid var(--accent);">
        <div style="display:flex;justify-content:space-between;margin-bottom:10px;"><strong>Mon 28</strong><span style="padding:2px 8px;border-radius:999px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;">Today</span></div>
        <div style="padding:10px;border-radius:12px;background:#dfe9dc;font:700 13.5px var(--font-body);margin-bottom:8px;">Miso mushroom ramen<div style="font-weight:500;font-size:12px;color:var(--text-secondary);">Dinner · 2 serv</div></div>
        <div style="padding:8px;border-radius:10px;border:1px dashed var(--border-color);text-align:center;font-size:12.5px;color:var(--text-secondary);">+ Add</div>
      </section>
      <section class="neumo-card" style="padding:14px;border-radius:16px;">
        <div style="margin-bottom:10px;"><strong>Tue 29</strong></div>
        <div style="padding:10px;border-radius:12px;background:#f3dad3;font:700 13.5px var(--font-body);margin-bottom:8px;">Roasted tomato pasta<div style="font-weight:500;font-size:12px;color:var(--text-secondary);">Dinner · 4 serv</div></div>
      </section>
      <section class="neumo-card" style="padding:14px;border-radius:16px;">
        <div style="margin-bottom:10px;"><strong>Wed 30</strong></div>
        <div style="padding:10px;border-radius:12px;background:#dfe9dc;font:700 13.5px var(--font-body);margin-bottom:8px;">Crispy fish tacos<div style="font-weight:500;font-size:12px;color:var(--text-secondary);">Dinner · 4 serv</div></div>
      </section>
      <section class="neumo-card" style="padding:14px;border-radius:16px;">
        <div style="margin-bottom:10px;"><strong>Thu 31</strong></div>
        <div style="padding:10px;border-radius:12px;background:#f4e6d2;font:700 13.5px var(--font-body);margin-bottom:8px;">Vanilla cheesecake<div style="font-weight:500;font-size:12px;color:var(--text-secondary);">Dessert · 8 serv</div></div>
      </section>
    </div>

    <div id="pane-month" class="neumo-card" style="display:none;padding:14px;border-radius:18px;flex-direction:column;gap:8px;flex:1;">
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;font:700 12px var(--font-body);color:var(--text-secondary);text-align:center;">
        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;flex:1;">
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>14</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#dfe9dc;font-weight:700;">Curry</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>15</strong></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>16</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#f3dad3;font-weight:700;">Gnocchi</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>17</strong></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>18</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#dfe9dc;font-weight:700;">Chili</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>19</strong></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>20</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#f4e6d2;font-weight:700;">Tart</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>21</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#dfe9dc;font-weight:700;">Ramen</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>22</strong></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>23</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#f3dad3;font-weight:700;">Pasta</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>24</strong></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>25</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#f4e6d2;font-weight:700;">Cookies</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>26</strong></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>27</strong></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);border:1.5px solid var(--accent);font-size:12px;"><strong>28</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#dfe9dc;font-weight:700;">Ramen</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>29</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#f3dad3;font-weight:700;">Pasta</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>30</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#dfe9dc;font-weight:700;">Tacos</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);font-size:12px;"><strong>31</strong><div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#f4e6d2;font-weight:700;">Cake</div></div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);opacity:.5;font-size:12px;">1</div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);opacity:.5;font-size:12px;">2</div>
        <div style="padding:8px;border-radius:10px;background:var(--bg-base);opacity:.5;font-size:12px;">3</div>
      </div>
    </div>

    <div id="pane-quarter" style="display:none;flex-direction:column;gap:12px;flex:1;">
      <style>#pane-quarter .q-days span { padding: 6px 0; border-radius: 6px; }</style>
      <div style="display:flex;justify-content:space-between;font-size:14px;"><strong>28 meals planned</strong><span style="color:var(--text-secondary);">Click any month to open Month view, or any day to jump into its week.</span></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;flex:1;">
        <article class="neumo-card" style="padding:16px;border-radius:16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;"><strong>October</strong><span style="font-size:12.5px;color:var(--text-secondary);">8 meals</span></div>
          <div class="q-days" style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;font-size:12px;">
            <span style="background:#dfe9dc;font-weight:700;">5</span><span>6</span><span style="background:#c5d8bf;font-weight:700;">7</span><span>8</span><span>9</span><span style="background:#dfe9dc;font-weight:700;">10</span><span>11</span>
            <span>12</span><span style="background:#dfe9dc;font-weight:700;">13</span><span>14</span><span>15</span><span style="background:#c5d8bf;font-weight:700;">16</span><span>17</span><span>18</span>
            <span style="background:#dfe9dc;font-weight:700;">19</span><span>20</span><span>21</span><span style="background:#dfe9dc;font-weight:700;">22</span><span>23</span><span>24</span><span>25</span>
          </div>
        </article>
        <article class="neumo-card" style="padding:16px;border-radius:16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;"><strong>November</strong><span style="font-size:12.5px;color:var(--text-secondary);">9 meals</span></div>
          <div class="q-days" style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;font-size:12px;">
            <span>2</span><span style="background:#dfe9dc;font-weight:700;">3</span><span>4</span><span style="background:#c5d8bf;font-weight:700;">5</span><span>6</span><span>7</span><span>8</span>
            <span style="background:#dfe9dc;font-weight:700;">9</span><span>10</span><span>11</span><span style="background:#9db894;font-weight:700;">12</span><span>13</span><span>14</span><span>15</span>
            <span>16</span><span>17</span><span style="background:#dfe9dc;font-weight:700;">18</span><span>19</span><span style="background:#c5d8bf;font-weight:700;">20</span><span>21</span><span>22</span>
          </div>
        </article>
        <article id="q-dec" class="neumo-card" style="padding:16px;border-radius:16px;border:1.5px solid var(--accent);cursor:pointer;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;"><strong>December →</strong><span style="font-size:12.5px;color:var(--accent-ink);font-weight:700;">11 meals</span></div>
          <div class="q-days" style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;font-size:12px;">
            <span style="background:#dfe9dc;font-weight:700;">14</span><span>15</span><span style="background:#c5d8bf;font-weight:700;">16</span><span>17</span><span style="background:#dfe9dc;font-weight:700;">18</span><span>19</span><span style="background:#9db894;font-weight:700;">20</span>
            <span style="background:#dfe9dc;font-weight:700;">21</span><span>22</span><span style="background:#c5d8bf;font-weight:700;">23</span><span>24</span><span style="background:#9db894;font-weight:700;">25</span><span>26</span><span>27</span>
            <span style="background:#c5d8bf;font-weight:700;">28</span><span style="background:#c5d8bf;font-weight:700;">29</span><span style="background:#dfe9dc;font-weight:700;">30</span><span style="background:#9db894;font-weight:700;">31</span><span style="opacity:.45;">1</span><span style="opacity:.45;">2</span><span style="opacity:.45;">3</span>
          </div>
        </article>
      </div>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    const tabs = ['vw-week', 'vw-month', 'vw-quarter', 'vw-year'];
    function show(mode) {
      for (const id of tabs) {
        const b = document.getElementById(id);
        const on = id === 'vw-' + mode;
        b.className = on ? 'btn btn-primary' : 'btn btn-secondary';
        b.style.background = on ? '' : 'transparent';
        b.style.boxShadow = on ? '' : 'none';
      }
      document.getElementById('pane-week').style.display = mode === 'week' ? 'grid' : 'none';
      document.getElementById('pane-month').style.display = mode === 'month' ? 'flex' : 'none';
      document.getElementById('pane-quarter').style.display = (mode === 'quarter' || mode === 'year') ? 'flex' : 'none';
      document.getElementById('vw-range').textContent =
        mode === 'week' ? 'Dec 28 – Jan 3, 2027' :
        mode === 'month' ? 'December 2026' :
        mode === 'quarter' ? 'Q4 2026 · Oct – Dec' : '2026';
    }
    document.getElementById('vw-week').addEventListener('click', () => show('week'));
    document.getElementById('vw-month').addEventListener('click', () => show('month'));
    document.getElementById('vw-quarter').addEventListener('click', () => show('quarter'));
    document.getElementById('vw-year').addEventListener('click', () => show('year'));
    document.getElementById('q-dec').addEventListener('click', () => show('month'));
  </script>
</body></html>
"""

# 9. Send planned meals to a grocery list (#meal-plan-grocery)
MEAL_GROCERY_HTML = MEAL_HEAD + """
<body>
  <div style="padding:20px 26px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;align-items:center;justify-content:center;">
    <form class="neumo-raised" style="width:100%;max-width:740px;padding:24px 28px;border-radius:22px;display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <h2 style="margin:0;font:700 23px var(--font-display);">Choose days to shop for</h2>
        <span style="font-size:13px;color:var(--text-secondary);">Dec 28 – Jan 3</span>
      </div>

      <div>
        <div style="font:700 13px var(--font-body);color:var(--text-secondary);margin-bottom:8px;">Quick presets</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="mp-full" type="button" class="btn btn-primary" style="padding:7px 14px;font-size:13.5px;">Full week</button>
          <button id="mp-monwed" type="button" class="btn btn-secondary" style="padding:7px 14px;font-size:13.5px;">Mon–Wed</button>
          <button id="mp-thusun" type="button" class="btn btn-secondary" style="padding:7px 14px;font-size:13.5px;">Thu–Sun</button>
          <span class="btn btn-secondary" style="padding:7px 14px;font-size:13.5px;">Custom range…</span>
        </div>
      </div>

      <div>
        <div style="font:700 13px var(--font-body);color:var(--text-secondary);margin-bottom:8px;">Days</div>
        <div id="mp-days" style="display:flex;gap:8px;flex-wrap:wrap;">
          <span data-d="0" style="padding:6px 12px;border-radius:10px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Mon</span>
          <span data-d="1" style="padding:6px 12px;border-radius:10px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Tue</span>
          <span data-d="2" style="padding:6px 12px;border-radius:10px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Wed</span>
          <span data-d="3" style="padding:6px 12px;border-radius:10px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Thu</span>
          <span data-d="4" style="padding:6px 12px;border-radius:10px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Fri</span>
          <span data-d="5" style="padding:6px 12px;border-radius:10px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Sat</span>
          <span data-d="6" style="padding:6px 12px;border-radius:10px;background:#dfe9dc;color:#213524;font:700 13px var(--font-body);">Sun</span>
        </div>
      </div>

      <div class="neumo-card" style="padding:14px 16px;border-radius:16px;display:flex;flex-direction:column;gap:8px;">
        <strong id="mp-count" style="font-size:14px;color:var(--accent-ink);">4 recipes</strong>
        <div style="display:flex;justify-content:space-between;font-size:14px;"><span>Miso mushroom ramen (v2)</span><strong>2 serv</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:14px;"><span>Roasted tomato pasta (v1)</span><strong>4 serv</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:14px;"><span>Crispy fish tacos (v1)</span><strong>4 serv</strong></div>
        <div id="mp-r4" style="display:flex;justify-content:space-between;font-size:14px;"><span>Classic vanilla cheesecake (v1)</span><strong>8 serv</strong></div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:4px;">
        <span id="mp-status" style="font:700 13.5px var(--font-body);color:#2b5537;opacity:0;transition:opacity .2s;">Loading 3 planned recipes in grocery builder…</span>
        <button id="mp-go" type="button" class="btn btn-primary" style="padding:10px 20px;font-size:14.5px;">Open in grocery builder →</button>
      </div>
    </form>
  </div>
""" + CURSOR_HTML + """
  <script>
    function setPreset(activeId, activeDays, countText, showR4) {
      for (const id of ['mp-full', 'mp-monwed', 'mp-thusun']) {
        document.getElementById(id).className = id === activeId ? 'btn btn-primary' : 'btn btn-secondary';
      }
      for (const span of document.querySelectorAll('#mp-days span')) {
        const on = activeDays.includes(Number(span.dataset.d));
        span.style.background = on ? '#dfe9dc' : 'var(--bg-base)';
        span.style.color = on ? '#213524' : 'var(--text-secondary)';
      }
      document.getElementById('mp-count').textContent = countText;
      document.getElementById('mp-r4').style.display = showR4 ? 'flex' : 'none';
    }
    document.getElementById('mp-monwed').addEventListener('click', () => setPreset('mp-monwed', [0, 1, 2], '3 recipes', false));
    document.getElementById('mp-full').addEventListener('click', () => setPreset('mp-full', [0, 1, 2, 3, 4, 5, 6], '4 recipes', true));
    document.getElementById('mp-go').addEventListener('click', () => {
      document.getElementById('mp-status').style.opacity = '1';
      document.getElementById('mp-go').textContent = 'Opening builder ✓';
    });
  </script>
</body></html>
"""

# 10. Two-tab draft merge review (#merge-draft)
DRAFT_MERGE_HTML = MERGE_HEAD + """
<body>
  <div style="padding:18px 24px;background:var(--bg-base);min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;">
    <aside class="draft-conflict-notice" role="alert" style="padding:14px 18px;border-radius:16px;background:#f3dad3;border:1.5px solid #c96f53;display:flex;align-items:center;justify-content:space-between;gap:14px;">
      <div>
        <strong style="display:block;font-size:15px;color:#5c2416;">Newer changes were saved elsewhere</strong>
        <p style="margin:2px 0 0;font-size:13.5px;color:#682b1c;">Autosave is paused. Review and merge the changes to continue saving.</p>
      </div>
      <span class="btn btn-primary" style="padding:8px 14px;font-size:13.5px;flex-shrink:0;">Review changes</span>
    </aside>

    <div class="neumo-raised" style="padding:20px 24px;border-radius:20px;display:flex;flex-direction:column;gap:14px;">
      <div>
        <h2 style="margin:0;font:700 22px var(--font-display);">Review draft changes</h2>
        <p style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">Independent changes are selected for you. Choose which version to keep wherever both versions changed differently.</p>
      </div>

      <fieldset style="border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;">
        <legend style="font:700 15px var(--font-body);margin-bottom:2px;">Title</legend>
        <p style="margin:0;font-size:13px;color:#8a4326;">Changed in both versions. Choose which to keep.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <label id="m-yours" style="padding:12px 14px;border-radius:14px;background:var(--bg-base);box-shadow:var(--elevation-raised-compact);border:2px solid transparent;cursor:pointer;display:flex;flex-direction:column;gap:4px;">
            <span><input id="r-yours" type="radio" name="title_pick" style="margin-right:8px;" /><strong>Your changes</strong></span>
            <span style="font-size:14px;color:var(--text-primary);">Extra-chewy brown-butter cookies</span>
          </label>
          <label id="m-saved" style="padding:12px 14px;border-radius:14px;background:var(--bg-base);box-shadow:var(--elevation-raised-compact);border:2px solid transparent;cursor:pointer;display:flex;flex-direction:column;gap:4px;">
            <span><input id="r-saved" type="radio" name="title_pick" style="margin-right:8px;" /><strong>Saved changes</strong></span>
            <span style="font-size:14px;color:var(--text-primary);">Brown-butter chocolate chip cookies</span>
          </label>
        </div>
      </fieldset>

      <fieldset style="border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;">
        <legend style="font:700 15px var(--font-body);margin-bottom:2px;">Cooking time</legend>
        <p style="margin:0;font-size:13px;color:var(--text-secondary);">Only the saved version changed. Saved changes are selected.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <label style="padding:10px 14px;border-radius:14px;background:var(--bg-base);border:2px solid transparent;display:flex;justify-content:space-between;font-size:14px;">
            <span><strong>Your changes</strong></span><span style="color:var(--text-secondary);">10 min</span>
          </label>
          <label style="padding:10px 14px;border-radius:14px;background:#dfe9dc;border:2px solid #4a6f47;display:flex;justify-content:space-between;font-size:14px;">
            <span><strong>Saved changes ✓</strong></span><span>12 min</span>
          </label>
        </div>
      </fieldset>

      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:6px;">
        <p id="dm-status" role="status" style="margin:0;font:600 13.5px var(--font-body);color:#8a4326;">Choose a version for every conflicting field before saving.</p>
        <div style="display:flex;gap:10px;">
          <span class="btn btn-secondary" style="padding:9px 16px;font-size:14px;">Keep editing</span>
          <button id="dm-save" type="button" disabled class="btn btn-primary" style="padding:9px 18px;font-size:14px;opacity:.5;">Save merged draft</button>
        </div>
      </div>
    </div>
  </div>
""" + CURSOR_HTML + """
  <script>
    function pick(which) {
      document.getElementById('m-yours').style.borderColor = which === 'yours' ? 'var(--accent)' : 'transparent';
      document.getElementById('m-saved').style.borderColor = which === 'saved' ? 'var(--accent)' : 'transparent';
      const btn = document.getElementById('dm-save');
      btn.disabled = false;
      btn.style.opacity = '1';
      document.getElementById('dm-status').textContent = 'Ready to save merged draft.';
      document.getElementById('dm-status').style.color = '#2b5537';
    }
    document.getElementById('r-yours').addEventListener('change', () => pick('yours'));
    document.getElementById('r-saved').addEventListener('change', () => pick('saved'));
    document.getElementById('dm-save').addEventListener('click', () => {
      document.getElementById('dm-save').textContent = 'Merged draft saved ✓';
      document.getElementById('dm-status').textContent = 'Autosave resumed on latest revision ✓';
    });
  </script>
</body></html>
"""


def main():
    def act_ing_ac(pg):
        glide_type(pg, "#ing-name", "but", delay=75, post_wait=350)
        glide_click(pg, "#opt-butter", post_wait=350)
        glide_type(pg, "#ing-amt", "200", delay=70, post_wait=250)
        glide_type(pg, "#ing-unit", "g", delay=80, post_wait=350)
        glide_click(pg, "#opt-g", post_wait=400)
        glide_click(pg, "#ing-done", post_wait=1250)

    def act_ing_opts(pg):
        glide_click(pg, "#mod-toggle", post_wait=350)
        glide_type(pg, "#mod-after", "browned and cooled", delay=36, post_wait=300)
        glide_check(pg, "#opt-chk", post_wait=350)
        glide_click(pg, "#sub-summary", post_wait=400)
        glide_click(pg, "#add-sub", post_wait=350)
        glide_type(pg, "#sub-name", "plant-based butter", delay=36, post_wait=1150)

    def act_pantry_check(pg):
        glide_click(pg, "#pc-toggle", post_wait=900)
        glide_click(pg, "#pc-sel", post_wait=180)
        pg.locator("#pc-sel").select_option("cabin")
        pg.wait_for_timeout(850)
        pg.locator("#pc-sel").select_option("home")
        pg.wait_for_timeout(450)
        glide_click(pg, "#pc-list-btn", post_wait=1100)

    def act_pantry_cookable(pg):
        pg.wait_for_timeout(650)
        glide_click(pg, "#tab-almost", post_wait=1350)
        glide_click(pg, "#tab-cookable", post_wait=1150)

    def act_missing_list(pg):
        glide_click(pg, "#gl-summary", post_wait=750)
        glide_click(pg, "#gl-opt", post_wait=850)
        glide_click(pg, "#gl-create", post_wait=1250)

    def act_search_sugg(pg):
        glide_type(pg, "#sq-in", "brown-butter", delay=55, post_wait=550)
        glide_click(pg, "#sq-opt1", post_wait=1350)

    def act_search_scopes(pg):
        glide_click(pg, "#sort-sel", post_wait=160)
        pg.locator("#sort-sel").select_option("quick")
        pg.wait_for_timeout(550)
        glide_click(pg, "#flt-btn", post_wait=350)
        glide_click(pg, "#time-sel", post_wait=180)
        pg.locator("#time-sel").select_option("30")
        pg.wait_for_timeout(750)
        glide_click(pg, "#clear-btn", post_wait=550)
        glide_click(pg, "#sc-col", post_wait=1150)

    def act_meal_views(pg):
        pg.wait_for_timeout(550)
        glide_click(pg, "#vw-month", post_wait=950)
        glide_click(pg, "#vw-quarter", post_wait=1050)
        glide_click(pg, "#q-dec", post_wait=1150)

    def act_meal_grocery(pg):
        pg.wait_for_timeout(500)
        glide_click(pg, "#mp-monwed", post_wait=950)
        glide_click(pg, "#mp-go", post_wait=1250)

    def act_draft_merge(pg):
        pg.wait_for_timeout(550)
        glide_click(pg, "#m-yours", post_wait=850)
        glide_click(pg, "#dm-save", post_wait=1350)

    jobs = [
        ("ingredient-autocomplete", INGREDIENT_AUTOCOMPLETE_HTML, 920, 520, act_ing_ac),
        ("ingredient-options", INGREDIENT_OPTIONS_HTML, 920, 620, act_ing_opts),
        ("pantry-check", PANTRY_CHECK_HTML, 820, 620, act_pantry_check),
        ("pantry-cookable", PANTRY_COOKABLE_HTML, 1060, 580, act_pantry_cookable),
        ("missing-grocery-list", MISSING_GROCERY_HTML, 960, 640, act_missing_list),
        ("search-suggestions", SEARCH_SUGGESTIONS_HTML, 920, 440, act_search_sugg),
        ("search-scopes", SEARCH_SCOPES_HTML, 1060, 580, act_search_scopes),
        ("meal-plan-views", MEAL_VIEWS_HTML, 1080, 620, act_meal_views),
        ("meal-plan-grocery", MEAL_GROCERY_HTML, 960, 580, act_meal_grocery),
        ("draft-merge", DRAFT_MERGE_HTML, 1020, 640, act_draft_merge),
    ]
    run_paired_jobs(jobs)


if __name__ == "__main__":
    main()
