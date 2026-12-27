"""Record and encode looping UI preview videos for the landing page's cooking section.

Uses Noms's real stylesheets, fonts, and mobile cooking/checklist markup in Chromium,
then encodes compact, loop-friendly H.264 MP4s with ffmpeg.
"""

import pathlib
import sys
import tempfile
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from capture_helpers import (
    CURSOR_HTML,
    build_head,
    glide_check,
    glide_click,
    launch_chromium,
    record_clip,
    serve_preview,
)

REPO = pathlib.Path(__file__).resolve().parents[2]
CHECKLIST_OUT = REPO / "assets/landing/features/ingredient-checklist.mp4"
COOK_MOBILE_OUT = REPO / "assets/landing/cook-mobile.mp4"

SHARED_HEAD = build_head("/assets/main.css", "/assets/mobile.css")

CHECKLIST_HTML = SHARED_HEAD + """
<body>
  <div class="app-shell mobile-focused" style="min-height:100vh;padding:10px 14px 14px;background:var(--bg-base);display:flex;flex-direction:column;">
    <div style="font:700 17px/1.3 var(--font-body);color:var(--text-primary);margin:0 0 12px 2px;">Mobile ingredient checklist</div>
    <section class="neumo-card" style="flex:1;padding:22px 20px 12px;border-radius:22px;box-shadow:none;border:1px solid var(--border-color);background:var(--neumo-surface);display:flex;flex-direction:column;">
      <div class="mobile-scaling" style="display:flex;gap:18px;">
        <div class="mobile-scaling-heading">
          <span style="font:600 20px var(--font-body);color:var(--text-primary);">Servings</span>
          <div class="mobile-servings-stepper" role="group" aria-label="Servings" style="padding:6px 8px;gap:8px;">
            <button id="dec" type="button" aria-label="Decrease servings" style="font-size:24px;">−</button>
            <strong id="servings" style="font:700 20px var(--font-body);color:var(--text-primary);min-width:34px;">2</strong>
            <button id="inc" type="button" aria-label="Increase servings" style="font-size:24px;">+</button>
          </div>
        </div>
        <p style="margin:2px 0 8px;font-size:18px;line-height:1.55;color:var(--text-secondary);">
          Adjustments are for this cooking session; the saved recipe stays the same.
        </p>
      </div>
      <ul id="checklist" style="list-style:none;margin:10px 0 0;padding:0;flex:1;display:flex;flex-direction:column;justify-content:space-between;">
        <li class="recipe-detail__list-item">
          <label class="mobile-ingredient" style="font-size:19px;padding:22px 0;gap:14px;"><input type="checkbox" data-idx="0" style="width:26px;height:26px;flex:0 0 26px;" /><span data-base="200" data-unit="g" data-name="wheat noodles">200 g wheat noodles</span></label>
        </li>
        <li class="recipe-detail__list-item">
          <label class="mobile-ingredient" style="font-size:19px;padding:22px 0;gap:14px;"><input type="checkbox" data-idx="1" style="width:26px;height:26px;flex:0 0 26px;" /><span data-base="2" data-unit="tbsp" data-name="chili oil">2 tbsp chili oil</span></label>
        </li>
        <li class="recipe-detail__list-item">
          <label class="mobile-ingredient" style="font-size:19px;padding:22px 0;gap:14px;"><input type="checkbox" data-idx="2" style="width:26px;height:26px;flex:0 0 26px;" /><span data-base="3" data-unit="cloves" data-name="garlic">3 cloves garlic</span></label>
        </li>
        <li class="recipe-detail__list-item">
          <label class="mobile-ingredient" style="font-size:19px;padding:22px 0;gap:14px;"><input type="checkbox" data-idx="3" style="width:26px;height:26px;flex:0 0 26px;" /><span data-base="1" data-unit="tbsp" data-name="soy sauce">1 tbsp soy sauce</span></label>
        </li>
        <li class="recipe-detail__list-item" style="border-bottom:0;">
          <label class="mobile-ingredient" style="font-size:19px;padding:22px 0;gap:14px;"><input type="checkbox" data-idx="4" style="width:26px;height:26px;flex:0 0 26px;" /><span data-base="1" data-unit="" data-name="spring onion">1 spring onion</span></label>
        </li>
      </ul>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    let servings = 2;
    const servingsEl = document.getElementById('servings');
    const items = [...document.querySelectorAll('#checklist span[data-base]')];
    function renderAmounts() {
      servingsEl.textContent = String(servings);
      const scale = servings / 2;
      for (const el of items) {
        const amt = Number(el.dataset.base) * scale;
        const unit = el.dataset.unit ? el.dataset.unit + ' ' : '';
        el.textContent = `${amt} ${unit}${el.dataset.name}`;
      }
    }
    document.getElementById('inc').addEventListener('click', () => { servings = Math.min(8, servings + 1); renderAmounts(); });
    document.getElementById('dec').addEventListener('click', () => { servings = Math.max(1, servings - 1); renderAmounts(); });
  </script>
</body>
</html>
"""

COOK_MOBILE_HTML = SHARED_HEAD + """
<body>
  <div class="app-shell mobile-focused">
    <section class="mobile-cooking" style="display:block;">
      <header class="mobile-cooking-header">
        <h2 id="mobile-cooking-title" style="margin:0;">Miso mushroom ramen</h2>
        <button id="mobile-cooking-close" type="button" class="btn btn-secondary touch-target">Close</button>
      </header>
      <p id="progress" class="mobile-cooking-progress">STEP 1 OF 3</p>
      <div id="step-text" class="mobile-cooking-step" style="transition:opacity 200ms ease, transform 220ms cubic-bezier(.22,1,.36,1);">
        Simmer the eggs for 7 minutes, cool in cold water, and peel. Brown the sliced mushrooms in a lightly oiled pan.
      </div>
      <details id="ingredients-drawer" class="neumo-card">
        <summary style="cursor:pointer;font-weight:600;">Ingredients · original quantities</summary>
        <ul style="list-style:none;margin:12px 0 0;padding:0;">
          <li class="recipe-detail__list-item" style="padding:8px 0;font-size:14px;">2 soft-boiled eggs</li>
          <li class="recipe-detail__list-item" style="padding:8px 0;font-size:14px;">200 g shiitake mushrooms, sliced</li>
          <li class="recipe-detail__list-item" style="padding:8px 0;font-size:14px;">200 g ramen noodles</li>
          <li class="recipe-detail__list-item" style="padding:8px 0;font-size:14px;">750 ml vegetable stock</li>
          <li class="recipe-detail__list-item" style="padding:8px 0;font-size:14px;border-bottom:0;">3 tbsp white miso paste</li>
        </ul>
      </details>
      <div class="mobile-recipe-bar">
        <button id="prev-btn" type="button" class="btn btn-secondary touch-target" disabled>Previous</button>
        <button id="next-btn" type="button" class="btn btn-primary touch-target">Next step</button>
      </div>
    </section>
  </div>
""" + CURSOR_HTML + """
  <script>
    const STEPS = [
      "Simmer the eggs for 7 minutes, cool in cold water, and peel. Brown the sliced mushrooms in a lightly oiled pan.",
      "Bring the stock to a simmer. Cook the noodles separately, then whisk the miso into the stock off the heat.",
      "Divide the noodles between bowls. Pour over the broth and top with mushrooms, halved eggs, and sliced spring onion."
    ];
    let step = 0;
    const progressEl = document.getElementById('progress');
    const stepTextEl = document.getElementById('step-text');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    function renderStep(next) {
      stepTextEl.style.opacity = '0';
      stepTextEl.style.transform = 'translateY(8px)';
      setTimeout(() => {
        step = next;
        progressEl.textContent = `STEP ${step + 1} OF ${STEPS.length}`;
        stepTextEl.textContent = STEPS[step];
        prevBtn.disabled = step === 0;
        nextBtn.textContent = step + 1 < STEPS.length ? 'Next step' : 'Finish cooking';
        stepTextEl.style.opacity = '1';
        stepTextEl.style.transform = 'none';
      }, 140);
    }

    nextBtn.addEventListener('click', () => {
      if (step + 1 < STEPS.length) renderStep(step + 1);
    });
    prevBtn.addEventListener('click', () => {
      if (step > 0) renderStep(step - 1);
    });
  </script>
</body>
</html>
"""


def act_checklist(page):
    for _ in range(2):
        glide_click(page, "#inc", post_wait=450)
    page.wait_for_timeout(300)
    for idx in (0, 1, 2):
        glide_check(page, f'input[data-idx="{idx}"]', post_wait=550)
    page.wait_for_timeout(1100)


def act_cook_mobile(page):
    glide_click(page, "#ingredients-drawer summary", post_wait=1100)
    glide_click(page, "#ingredients-drawer summary", post_wait=500)
    glide_click(page, "#next-btn", post_wait=1450)
    glide_click(page, "#next-btn", post_wait=1600)


def main():
    pages = {
        "/checklist": CHECKLIST_HTML,
        "/cook-mobile": COOK_MOBILE_HTML,
    }
    with serve_preview(REPO, pages) as base_url, tempfile.TemporaryDirectory() as tmp:
        tmpdir = pathlib.Path(tmp)
        with sync_playwright() as p:
            browser = launch_chromium(p)
            try:
                record_clip(
                    browser, base_url, "/checklist", 440, 732, CHECKLIST_OUT, tmpdir / "checklist",
                    act_checklist, initial_wait=600, trim_start=0.35, crf=23, device_scale_factor=1,
                )
                record_clip(
                    browser, base_url, "/cook-mobile", 390, 780, COOK_MOBILE_OUT, tmpdir / "cook-mobile",
                    act_cook_mobile, initial_wait=900, trim_start=0.35, crf=23, device_scale_factor=1,
                )
            finally:
                browser.close()

    for out in (CHECKLIST_OUT, COOK_MOBILE_OUT):
        print(f"Encoded {out.relative_to(REPO)}: {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
