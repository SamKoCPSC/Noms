"""Record and encode looping UI preview videos for the landing page's cooking section.

Uses Noms's real stylesheets, fonts, and mobile cooking/checklist markup in Chromium,
then encodes compact, loop-friendly H.264 MP4s with ffmpeg.
"""

import http.server
import pathlib
import shutil
import socketserver
import subprocess
import tempfile
import threading
from playwright.sync_api import sync_playwright

REPO = pathlib.Path(__file__).resolve().parents[2]
CHECKLIST_OUT = REPO / "assets/landing/features/ingredient-checklist.mp4"
COOK_MOBILE_OUT = REPO / "assets/landing/cook-mobile.mp4"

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
  <link rel="stylesheet" href="/assets/mobile.css" />
</head>
"""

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
  <div id="tap" class="tap-ring"></div>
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
    window.tapAt = (el) => {
      const r = el.getBoundingClientRect();
      const ring = document.getElementById('tap');
      ring.style.left = (r.left + r.width / 2) + 'px';
      ring.style.top = (r.top + r.height / 2) + 'px';
      ring.classList.add('is-active');
      setTimeout(() => ring.classList.remove('is-active'), 260);
    };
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
  <div id="tap" class="tap-ring"></div>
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
    window.tapAt = (el) => {
      const r = el.getBoundingClientRect();
      const ring = document.getElementById('tap');
      ring.style.left = (r.left + r.width / 2) + 'px';
      ring.style.top = (r.top + r.height / 2) + 'px';
      ring.classList.add('is-active');
      setTimeout(() => ring.classList.remove('is-active'), 260);
    };
  </script>
</body>
</html>
"""


class PreviewHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(REPO), **kwargs)

    def do_GET(self):
        pages = {
            "/checklist": CHECKLIST_HTML,
            "/cook-mobile": COOK_MOBILE_HTML,
        }
        if self.path in pages:
            body = pages[self.path].encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def log_message(self, format, *args):
        pass


def encode_mp4(webm_path: pathlib.Path, mp4_path: pathlib.Path, width: int, height: int, trim_start: float = 0.25):
    mp4_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-ss",
        f"{trim_start:.2f}",
        "-i",
        str(webm_path),
        "-vf",
        f"scale={width}:{height}:flags=lanczos,fps=30",
        "-c:v",
        "libx264",
        "-profile:v",
        "high",
        "-level",
        "4.0",
        "-pix_fmt",
        "yuv420p",
        "-crf",
        "23",
        "-preset",
        "slow",
        "-movflags",
        "+faststart",
        "-an",
        str(mp4_path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def record_checklist(browser, base_url: str, tmpdir: pathlib.Path):
    ctx = browser.new_context(
        viewport={"width": 440, "height": 732},
        record_video_dir=str(tmpdir),
        record_video_size={"width": 440, "height": 732},
        device_scale_factor=1,
    )
    page = ctx.new_page()
    page.goto(f"{base_url}/checklist", wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(700)

    # Bump servings 2 -> 3 -> 4
    inc = page.locator("#inc")
    for _ in range(2):
        page.evaluate("el => window.tapAt(el)", inc.element_handle())
        inc.click()
        page.wait_for_timeout(650)

    page.wait_for_timeout(450)

    # Check off first 3 ingredients cleanly
    for idx in [0, 1, 2]:
        box = page.locator(f'input[data-idx="{idx}"]')
        page.evaluate("el => window.tapAt(el)", box.element_handle())
        box.check()
        page.wait_for_timeout(850)

    page.wait_for_timeout(1200)
    video_path = pathlib.Path(page.video.path())
    ctx.close()
    encode_mp4(video_path, CHECKLIST_OUT, 440, 732, trim_start=0.35)


def record_cook_mobile(browser, base_url: str, tmpdir: pathlib.Path):
    ctx = browser.new_context(
        viewport={"width": 390, "height": 780},
        record_video_dir=str(tmpdir),
        record_video_size={"width": 390, "height": 780},
        device_scale_factor=1,
    )
    page = ctx.new_page()
    page.goto(f"{base_url}/cook-mobile", wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(1100)

    # Briefly open and close the ingredients drawer on Step 1
    summary = page.locator("#ingredients-drawer summary")
    page.evaluate("el => window.tapAt(el)", summary.element_handle())
    summary.click()
    page.wait_for_timeout(1300)
    page.evaluate("el => window.tapAt(el)", summary.element_handle())
    summary.click()
    page.wait_for_timeout(650)

    # Advance to Step 2 and Step 3
    next_btn = page.locator("#next-btn")
    page.evaluate("el => window.tapAt(el)", next_btn.element_handle())
    next_btn.click()
    page.wait_for_timeout(1800)

    page.evaluate("el => window.tapAt(el)", next_btn.element_handle())
    next_btn.click()
    page.wait_for_timeout(1900)

    video_path = pathlib.Path(page.video.path())
    ctx.close()
    encode_mp4(video_path, COOK_MOBILE_OUT, 390, 780, trim_start=0.35)


def main():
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
                record_checklist(browser, base_url, tmpdir / "checklist")
                record_cook_mobile(browser, base_url, tmpdir / "cook-mobile")
                browser.close()
    finally:
        server.shutdown()

    for out in (CHECKLIST_OUT, COOK_MOBILE_OUT):
        print(f"Encoded {out.relative_to(REPO)}: {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
