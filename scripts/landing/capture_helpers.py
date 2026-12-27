"""Shared Playwright + ffmpeg helpers for landing page UI preview recordings.

Provides:
- A crisp SVG pointer cursor that glides smoothly to targets before clicking.
- A warm click ripple and press feedback.
- Custom requestAnimationFrame smooth scrolling (no abrupt jumps).
- Portable Chromium launch and H.264 MP4 encoding.
"""

import pathlib
import shutil
import subprocess

CURSOR_CSS = """
    .demo-cursor {
      position: fixed;
      left: -60px;
      top: -60px;
      width: 24px;
      height: 24px;
      pointer-events: none;
      z-index: 10000;
      opacity: 0;
      transform: translate(-3px, -2px) scale(1);
      filter: drop-shadow(0 3px 5px rgba(32, 28, 22, 0.32));
      transition:
        left 420ms cubic-bezier(.22, 1, .36, 1),
        top 420ms cubic-bezier(.22, 1, .36, 1),
        transform 120ms ease,
        opacity 200ms ease;
    }
    .demo-cursor.is-visible { opacity: 1; }
    .demo-cursor.is-clicking { transform: translate(-3px, -2px) scale(0.84); }
    .tap-ring {
      position: fixed;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 2.5px solid var(--accent-ink);
      background: color-mix(in srgb, var(--accent-ink) 18%, transparent);
      transform: translate(-50%, -50%) scale(0.45);
      opacity: 0;
      pointer-events: none;
      z-index: 9999;
      transition: transform 280ms cubic-bezier(.22, 1, .36, 1), opacity 280ms ease;
    }
    .tap-ring.is-active {
      transform: translate(-50%, -50%) scale(1.15);
      opacity: 1;
    }
"""

CURSOR_HTML = """
  <div id="tap" class="tap-ring"></div>
  <svg id="demo-cursor" class="demo-cursor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 2.5L4 19.5L8.7 15.2L12.1 21.8L14.8 20.4L11.4 13.8L17.8 13.8Z"
          fill="#26231d" stroke="#fffaf2" stroke-width="1.6" stroke-linejoin="round" />
  </svg>
  <script>
    (() => {
      const cursor = document.getElementById('demo-cursor');
      const ring = document.getElementById('tap');
      let placed = false;

      function coords(el) {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }

      window.moveCursorTo = (el) => {
        const { x, y } = coords(el);
        if (!placed) {
          cursor.style.transition = 'none';
          cursor.style.left = Math.max(24, x - 70) + 'px';
          cursor.style.top = Math.max(24, y + 55) + 'px';
          cursor.getBoundingClientRect();
          cursor.style.transition = '';
          placed = true;
        }
        cursor.classList.add('is-visible');
        cursor.style.left = x + 'px';
        cursor.style.top = y + 'px';
      };

      window.pressCursorAt = (el) => {
        const { x, y } = coords(el);
        cursor.classList.add('is-visible', 'is-clicking');
        ring.style.left = x + 'px';
        ring.style.top = y + 'px';
        ring.classList.add('is-active');
        setTimeout(() => {
          cursor.classList.remove('is-clicking');
          ring.classList.remove('is-active');
        }, 220);
      };

      window.smoothScrollTo = (targetY, duration = 900) => new Promise(resolve => {
        const startY = window.scrollY;
        const delta = targetY - startY;
        if (Math.abs(delta) < 1 || duration <= 0) {
          window.scrollTo(0, targetY);
          resolve();
          return;
        }
        const start = performance.now();
        const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        function frame(now) {
          const t = Math.min(1, (now - start) / duration);
          window.scrollTo(0, startY + delta * ease(t));
          if (t < 1) requestAnimationFrame(frame);
          else resolve();
        }
        requestAnimationFrame(frame);
      });
    })();
  </script>
"""


def glide_click(page, selector: str, post_wait: int = 0):
    loc = page.locator(selector)
    handle = loc.element_handle()
    page.evaluate("el => window.moveCursorTo(el)", handle)
    page.wait_for_timeout(440)
    page.evaluate("el => window.pressCursorAt(el)", handle)
    page.wait_for_timeout(90)
    loc.click()
    if post_wait:
        page.wait_for_timeout(post_wait)


def glide_check(page, selector: str, post_wait: int = 0):
    loc = page.locator(selector)
    handle = loc.element_handle()
    page.evaluate("el => window.moveCursorTo(el)", handle)
    page.wait_for_timeout(440)
    page.evaluate("el => window.pressCursorAt(el)", handle)
    page.wait_for_timeout(90)
    loc.check()
    if post_wait:
        page.wait_for_timeout(post_wait)


def glide_type(page, selector: str, text: str, delay: int = 70, post_wait: int = 0):
    loc = page.locator(selector)
    handle = loc.element_handle()
    page.evaluate("el => window.moveCursorTo(el)", handle)
    page.wait_for_timeout(400)
    page.evaluate("el => window.pressCursorAt(el)", handle)
    page.wait_for_timeout(80)
    loc.click()
    loc.type(text, delay=delay)
    if post_wait:
        page.wait_for_timeout(post_wait)


def glide_eval(page, selector: str, js_expr: str, post_wait: int = 0):
    loc = page.locator(selector)
    handle = loc.element_handle()
    page.evaluate("el => window.moveCursorTo(el)", handle)
    page.wait_for_timeout(440)
    page.evaluate("el => window.pressCursorAt(el)", handle)
    page.wait_for_timeout(90)
    page.evaluate(js_expr)
    if post_wait:
        page.wait_for_timeout(post_wait)


def smooth_scroll(page, target_y: float, duration_ms: int = 900, post_wait: int = 0):
    page.evaluate("([y, d]) => window.smoothScrollTo(y, d)", [target_y, duration_ms])
    if post_wait:
        page.wait_for_timeout(post_wait)


def launch_chromium(playwright):
    browser_path = shutil.which("google-chrome") or shutil.which("chromium")
    kwargs = {"args": ["--no-sandbox"]}
    if browser_path:
        kwargs["executable_path"] = browser_path
    return playwright.chromium.launch(**kwargs)


def encode_mp4(
    webm_path: pathlib.Path,
    mp4_path: pathlib.Path,
    width: int,
    height: int,
    trim_start: float = 0.30,
    crf: int = 24,
):
    mp4_path.parent.mkdir(parents=True, exist_ok=True)
    even_w = width - (width % 2)
    even_h = height - (height % 2)
    cmd = [
        "ffmpeg", "-y", "-ss", f"{trim_start:.2f}", "-i", str(webm_path),
        "-vf", f"scale={even_w}:{even_h}:flags=lanczos,fps=30",
        "-c:v", "libx264", "-profile:v", "high", "-level", "4.0",
        "-pix_fmt", "yuv420p", "-crf", str(crf), "-preset", "slow",
        "-movflags", "+faststart", "-an", str(mp4_path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
