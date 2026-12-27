"""Shared Playwright + ffmpeg helpers for landing page UI preview recordings.

Provides:
- Shared HTML `<head>` builder with Noms fonts and cursor/ripple styles.
- A crisp SVG pointer cursor that glides smoothly to targets before clicking.
- Custom requestAnimationFrame smooth scrolling (no abrupt jumps).
- Local preview HTTP server context manager with proper socket cleanup.
- Reusable clip recording, Chromium launch, and H.264 MP4 encoding.
"""

from contextlib import contextmanager
import http.server
import io
import pathlib
import shutil
import socketserver
import subprocess
import threading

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


def build_head(*stylesheets: str, allow_vertical_scroll: bool = False) -> str:
    scroll_css = (
        "    html, body { margin: 0; padding: 0; background: var(--bg-base); overflow-x: hidden; scrollbar-width: none; }\n"
        "    html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }"
        if allow_vertical_scroll
        else "    html, body { margin: 0; padding: 0; background: var(--bg-base); overflow: hidden; }"
    )
    links = "\n".join(f'  <link rel="stylesheet" href="{href}" />' for href in stylesheets)
    return (
        "<!DOCTYPE html>\n"
        '<html lang="en">\n'
        "<head>\n"
        '  <meta charset="utf-8" />\n'
        '  <meta name="viewport" content="width=device-width, initial-scale=1" />\n'
        "  <style>\n"
        "    @font-face { font-family: Fredoka; font-style: normal; font-weight: 300 700; font-display: swap; src: url('/assets/fonts/Fredoka.ttf') format('truetype'); }\n"
        "    @font-face { font-family: Nunito; font-style: normal; font-weight: 200 1000; font-display: swap; src: url('/assets/fonts/Nunito.ttf') format('truetype'); }\n"
        f"{scroll_css}\n"
        f"{CURSOR_CSS}"
        "  </style>\n"
        f"{links}\n"
        "</head>\n"
    )


def _glide_press(page, selector: str, move_ms: int = 440, press_ms: int = 90):
    loc = page.locator(selector)
    loc.evaluate("el => window.moveCursorTo(el)")
    page.wait_for_timeout(move_ms)
    loc.evaluate("el => window.pressCursorAt(el)")
    page.wait_for_timeout(press_ms)
    return loc


def glide_click(page, selector: str, post_wait: int = 0):
    _glide_press(page, selector).click()
    if post_wait:
        page.wait_for_timeout(post_wait)


def glide_check(page, selector: str, post_wait: int = 0):
    _glide_press(page, selector).check()
    if post_wait:
        page.wait_for_timeout(post_wait)


def glide_type(page, selector: str, text: str, delay: int = 70, post_wait: int = 0):
    loc = _glide_press(page, selector, move_ms=400, press_ms=80)
    loc.click()
    loc.type(text, delay=delay)
    if post_wait:
        page.wait_for_timeout(post_wait)


def glide_eval(page, selector: str, js_expr: str, post_wait: int = 0):
    _glide_press(page, selector)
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


def extract_tacos_bytes(repo: pathlib.Path) -> bytes:
    """Crop the fish taco photo inside the static image-editor preview."""
    from PIL import Image

    with Image.open(repo / "assets/landing/features/image-editor.webp") as img:
        w, h = img.size
        crop = img.crop((int(w * 0.308), int(h * 0.184), int(w * 0.692), int(h * 0.542)))
        buf = io.BytesIO()
        crop.save(buf, format="WEBP", quality=92)
        return buf.getvalue()


@contextmanager
def serve_preview(
    repo: pathlib.Path,
    pages: dict[str, str],
    binary_routes: dict[str, tuple[str, bytes]] | None = None,
):
    """Serve in-memory HTML pages and binary routes alongside static repo assets."""
    binaries = binary_routes or {}

    class PreviewHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(repo), **kwargs)

        def _send_bytes(self, content_type: str, body: bytes):
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            if self.path in pages:
                self._send_bytes("text/html; charset=utf-8", pages[self.path].encode("utf-8"))
                return
            if self.path in binaries:
                content_type, body = binaries[self.path]
                self._send_bytes(content_type, body)
                return
            super().do_GET()

        def log_message(self, format, *args):
            pass

    class ReusableTCPServer(socketserver.TCPServer):
        allow_reuse_address = True

    with ReusableTCPServer(("127.0.0.1", 0), PreviewHandler) as server:
        port = server.server_address[1]
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{port}"
        finally:
            server.shutdown()


def record_clip(
    browser,
    base_url: str,
    route: str,
    width: int,
    height: int,
    out: pathlib.Path,
    tmpdir: pathlib.Path,
    action,
    *,
    initial_wait: int = 650,
    trim_start: float = 0.30,
    crf: int = 24,
    device_scale_factor: int | None = None,
):
    ctx_kwargs = {
        "viewport": {"width": width, "height": height},
        "record_video_dir": str(tmpdir),
        "record_video_size": {"width": width, "height": height},
    }
    if device_scale_factor is not None:
        ctx_kwargs["device_scale_factor"] = device_scale_factor

    ctx = browser.new_context(**ctx_kwargs)
    video_path = None
    try:
        page = ctx.new_page()
        page.goto(f"{base_url}{route}", wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(initial_wait)
        action(page)
        video_path = pathlib.Path(page.video.path())
    finally:
        ctx.close()
    encode_mp4(video_path, out, width, height, trim_start=trim_start, crf=crf)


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
