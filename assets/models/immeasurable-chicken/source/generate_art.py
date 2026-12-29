"""Generate crisp, 2x-supersampled menu boards, posters, portrait, and scorecard
for Immeasurable Chicken.

Run before build.py:
    python3 assets/models/immeasurable-chicken/source/generate_art.py
"""

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent / "textures"
OUT.mkdir(parents=True, exist_ok=True)

FONT_SANS_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
FONT_SANS_REG = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
FONT_SANS_ITAL = "/usr/share/fonts/truetype/liberation/LiberationSans-BoldItalic.ttf"
FONT_SERIF_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
FONT_SERIF_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
FONT_MONO_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

# Palette matching the shop's Cajun orange, deep teal, warm ivory, and charcoal
C_ORANGE = (214, 92, 38)
C_ORANGE_DARK = (176, 68, 24)
C_ORANGE_LIGHT = (238, 126, 62)
C_TEAL = (28, 86, 98)
C_TEAL_DARK = (19, 60, 69)
C_IVORY = (250, 244, 229)
C_CREAM = (242, 232, 208)
C_WHITE = (255, 253, 248)
C_CHARCOAL = (36, 42, 48)
C_MUTED = (104, 108, 112)
C_GOLD = (242, 194, 78)
C_GOLD_DARK = (196, 142, 38)
C_RED = (196, 46, 42)
C_BURGUNDY = (126, 35, 42)
C_CHICKEN_BASE = (212, 134, 46)
C_CHICKEN_DARK = (158, 86, 22)
C_CHICKEN_LIGHT = (240, 178, 84)
C_CHICKEN_CRISP = (182, 104, 30)
C_BISCUIT_BASE = (232, 186, 108)
C_BISCUIT_TOP = (206, 142, 56)
C_BISCUIT_DARK = (162, 104, 36)
C_SHRIMP_TAIL = (224, 98, 76)


def font(path, size):
    return ImageFont.truetype(path, size)


def save_supersampled(img, name, target_size):
    out = img.resize(target_size, Image.Resampling.LANCZOS)
    p = OUT / name
    out.save(p, "PNG", optimize=True)
    print(f"GENERATED {p.name} {target_size}")


def add_subtle_paper_grain(img, strength=5, seed=7):
    rng = random.Random(seed)
    px = img.load()
    w, h = img.size
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            d = rng.randint(-strength, strength)
            r, g, b = px[x, y][:3]
            val = (
                max(0, min(255, r + d)),
                max(0, min(255, g + d)),
                max(0, min(255, b + d)),
            )
            px[x, y] = val
            if x + 1 < w:
                px[x + 1, y] = val
            if y + 1 < h:
                px[x, y + 1] = val
                if x + 1 < w:
                    px[x + 1, y + 1] = val


def draw_star(draw, cx, cy, r_outer, r_inner, fill):
    pts = []
    for i in range(10):
        ang = math.radians(-90 + i * 36)
        r = r_outer if i % 2 == 0 else r_inner
        pts.append((cx + r * math.cos(ang), cy + r * math.sin(ang)))
    draw.polygon(pts, fill=fill)


def draw_crispy_drumstick(draw, cx, cy, scale=1.0, angle_deg=-25, seed=11):
    """Draw a richly shaded, realistic crispy fried chicken drumstick."""
    rng = random.Random(seed)
    rad = math.radians(angle_deg)
    ca, sa = math.cos(rad), math.sin(rad)

    def pt(lx, ly):
        return (cx + (lx * ca - ly * sa) * scale, cy + (lx * sa + ly * ca) * scale)

    # Bone shaft & knuckles
    bone_pts = [pt(lx, ly) for lx, ly in [(-72, -8), (-20, -10), (-20, 10), (-72, 8)]]
    draw.polygon(bone_pts, fill=(244, 236, 218), outline=(186, 172, 148))
    for kx, ky in [(-76, -8), (-76, 8)]:
        bx, by = pt(kx, ky)
        r = 12 * scale
        draw.ellipse([bx - r, by - r, bx + r, by + r], fill=(246, 239, 222), outline=(186, 172, 148))

    # Deep warm underside contour
    for i in range(16):
        t = i / 15.0
        lx = -26 + t * 90
        rx = (16 + 26 * math.sin(t * math.pi) ** 0.72) * scale
        bx, by = pt(lx, 6)
        draw.ellipse([bx - rx, by - rx * 0.82, bx + rx, by + rx * 0.82], fill=(166, 92, 26))

    # Mid-tone crispy batter puffs
    lobes = []
    for i in range(34):
        t = rng.uniform(0.05, 0.96)
        envelope = 14 + 27 * (math.sin(t * math.pi) ** 0.65)
        lx = -24 + t * 88
        ly = rng.uniform(-envelope * 0.54, envelope * 0.52)
        r = rng.uniform(10, 18) * scale * (0.65 + 0.48 * math.sin(t * math.pi))
        bx, by = pt(lx, ly)
        col = (218, 142, 48) if ly < 2 else (192, 114, 34)
        lobes.append((ly, bx, by, r, col))
    lobes.sort(key=lambda item: -item[0])
    for _, bx, by, r, col in lobes:
        draw.ellipse([bx - r, by - r, bx + r, by + r], fill=col)

    # Soft golden top highlights + subtle warm crunch flecks (no harsh polka dots)
    for i in range(20):
        t = rng.uniform(0.14, 0.88)
        lx = -16 + t * 74
        ly = rng.uniform(-20, -2)
        r = rng.uniform(6, 12) * scale
        bx, by = pt(lx, ly)
        draw.ellipse([bx - r, by - r * 0.72, bx + r, by + r * 0.72], fill=(242, 182, 86))
    for i in range(16):
        t = rng.uniform(0.16, 0.86)
        lx = -18 + t * 78
        ly = rng.uniform(-16, 14)
        r = rng.uniform(2.0, 3.6) * scale
        bx, by = pt(lx, ly)
        draw.ellipse([bx - r, by - r, bx + r, by + r], fill=(172, 98, 28))


def draw_biscuit(draw, cx, cy, scale=1.0, seed=21):
    """Draw a flaky, golden-baked layered cheddar biscuit with craggy dome."""
    rng = random.Random(seed)
    w, h = 68 * scale, 52 * scale
    # Soft contact shadow
    draw.ellipse([cx - w * 1.0, cy + h * 0.25, cx + w * 1.0, cy + h * 0.82], fill=(176, 160, 138))
    # Lower flaky biscuit cylinder
    draw.rounded_rectangle([cx - w * 0.86, cy - h * 0.04, cx + w * 0.86, cy + h * 0.58], radius=18 * scale, fill=(238, 198, 126), outline=(178, 124, 52), width=max(1, int(2 * scale)))
    # Flaky split middle seam
    draw.line([(cx - w * 0.82, cy + h * 0.05), (cx + w * 0.82, cy + h * 0.05)], fill=(176, 118, 44), width=max(2, int(4 * scale)))
    # Craggy domed top built from overlapping warm lobes
    for lx, ly, rx, ry, col in [
        (-0.46, -0.22, 0.44, 0.30, (214, 150, 62)),
        (0.44, -0.20, 0.44, 0.30, (206, 142, 56)),
        (0.0, -0.32, 0.62, 0.34, (224, 162, 70)),
        (-0.12, -0.38, 0.44, 0.22, (242, 194, 108)),
    ]:
        bx, by = cx + lx * w, cy + ly * h
        draw.ellipse([bx - rx * w, by - ry * h, bx + rx * w, by + ry * h], fill=col)
    # Melted cheddar bits & subtle parsley flecks
    for _ in range(12):
        fx = cx + rng.uniform(-w * 0.66, w * 0.66)
        fy = cy + rng.uniform(-h * 0.42, h * 0.38)
        fr = rng.uniform(3.0, 5.2) * scale
        col = (232, 118, 36) if rng.random() > 0.25 else (98, 134, 62)
        draw.ellipse([fx - fr, fy - fr * 0.55, fx + fr, fy + fr * 0.55], fill=col)


def draw_shrimp(draw, cx, cy, scale=1.0, seed=31):
    """Draw a crispy curled butterfly shrimp with fanned pink tail."""
    rng = random.Random(seed)
    tail1 = [(cx + 24 * scale, cy - 2 * scale), (cx + 58 * scale, cy - 28 * scale), (cx + 46 * scale, cy - 2 * scale)]
    tail2 = [(cx + 24 * scale, cy + 2 * scale), (cx + 56 * scale, cy + 16 * scale), (cx + 44 * scale, cy - 2 * scale)]
    draw.polygon(tail1, fill=C_SHRIMP_TAIL, outline=(176, 60, 44))
    draw.polygon(tail2, fill=(238, 124, 98), outline=(176, 60, 44))
    pts = [(-30, 8, 22), (-16, -12, 24), (4, -14, 21), (20, -4, 16)]
    for lx, ly, r in pts:
        x, y = cx + lx * scale, cy + (ly + 3) * scale
        rr = r * scale
        draw.ellipse([x - rr, y - rr, x + rr, y + rr], fill=(172, 96, 26))
    for lx, ly, r in pts:
        x, y = cx + lx * scale, cy + (ly - 2) * scale
        rr = r * 0.92 * scale
        draw.ellipse([x - rr, y - rr, x + rr, y + rr], fill=(222, 146, 52))
    for _ in range(14):
        lx = rng.uniform(-34, 18)
        ly = rng.uniform(-22, 10)
        rr = rng.uniform(4, 8) * scale
        draw.ellipse([cx + lx * scale - rr, cy + ly * scale - rr, cx + lx * scale + rr, cy + ly * scale + rr], fill=(244, 188, 92))


def draw_bucket(draw, cx, cy, scale=1.0):
    """Draw a Cajun orange-and-white striped fried chicken bucket overflowing with chicken."""
    draw_crispy_drumstick(draw, cx - 34 * scale, cy - 72 * scale, scale=0.82 * scale, angle_deg=-52, seed=41)
    draw_crispy_drumstick(draw, cx + 28 * scale, cy - 68 * scale, scale=0.85 * scale, angle_deg=35, seed=42)
    draw_crispy_drumstick(draw, cx - 2 * scale, cy - 84 * scale, scale=0.90 * scale, angle_deg=-8, seed=43)

    top_w, bot_w, h = 92 * scale, 68 * scale, 134 * scale
    y0, y1 = cy - 48 * scale, cy - 48 * scale + h
    body = [(cx - top_w, y0), (cx + top_w, y0), (cx + bot_w, y1), (cx - bot_w, y1)]
    draw.polygon(body, fill=C_WHITE)

    stripes = 7
    for i in range(stripes):
        if i % 2 == 1:
            continue
        t0, t1 = i / stripes, (i + 1) / stripes
        tx0 = cx - top_w + t0 * 2 * top_w
        tx1 = cx - top_w + t1 * 2 * top_w
        bx0 = cx - bot_w + t0 * 2 * bot_w
        bx1 = cx - bot_w + t1 * 2 * bot_w
        draw.polygon([(tx0, y0), (tx1, y0), (bx1, y1), (bx0, y1)], fill=C_ORANGE)

    draw.rounded_rectangle([cx - 64 * scale, cy - 4 * scale, cx + 64 * scale, cy + 44 * scale], radius=10 * scale, fill=C_IVORY, outline=C_TEAL, width=max(2, int(3 * scale)))
    draw.text((cx, cy + 12 * scale), "IMMEASURABLE", fill=C_TEAL, font=font(FONT_SANS_BOLD, int(13 * scale)), anchor="mm")
    draw.text((cx, cy + 30 * scale), "CHICKEN", fill=C_ORANGE_DARK, font=font(FONT_SANS_BOLD, int(19 * scale)), anchor="mm")

    draw.rounded_rectangle([cx - top_w - 6 * scale, y0 - 10 * scale, cx + top_w + 6 * scale, y0 + 10 * scale], radius=8 * scale, fill=C_IVORY, outline=(196, 184, 162), width=max(1, int(2 * scale)))
    draw.polygon(body, outline=(170, 152, 132), width=max(1, int(2 * scale)))


# ============================================================================
# 1. MENU BOARD 1 — IMMEASURABLE BOX $4.99 (640 x 380)
# ============================================================================
def make_menu_deal():
    W, H = 1280, 760
    img = Image.new("RGB", (W, H), C_ORANGE)
    d = ImageDraw.Draw(img)

    for x in range(-H, W + H, 64):
        d.polygon([(x, 0), (x + 26, 0), (x - H + 26, H), (x - H, H)], fill=(204, 84, 32))
    d.rectangle([22, 22, W - 22, H - 22], outline=C_GOLD, width=6)
    d.rectangle([34, 34, W - 34, H - 34], outline=C_IVORY, width=2)

    d.rounded_rectangle([64, 58, 690, 128], radius=14, fill=C_TEAL)
    d.text((377, 93), "CHEF'S FEATURED COMBO  ·  LIMITED TIME", fill=C_GOLD, font=font(FONT_SANS_BOLD, 25), anchor="mm")

    d.text((68, 158), "IMMEASURABLE", fill=C_WHITE, font=font(FONT_SANS_BOLD, 74))
    d.text((68, 238), "SHRIMP & BISCUIT BOX", fill=C_GOLD, font=font(FONT_SANS_BOLD, 52))

    d.rounded_rectangle([68, 332, 486, 524], radius=24, fill=C_TEAL_DARK, outline=C_GOLD, width=5)
    d.text((104, 360), "$", fill=C_GOLD, font=font(FONT_SANS_BOLD, 66))
    d.text((150, 336), "4", fill=C_WHITE, font=font(FONT_SANS_BOLD, 148))
    d.text((246, 358), ".99", fill=C_GOLD, font=font(FONT_SANS_BOLD, 76))
    d.text((277, 494), "CARRYOUT & DRIVE-THRU ONLY", fill=C_IVORY, font=font(FONT_SANS_BOLD, 20), anchor="mm")

    d.text((74, 554), "•  Cheddar Biscuit Butterfly Shrimp (tiny)", fill=C_IVORY, font=font(FONT_SANS_BOLD, 26))
    d.text((74, 592), "•  1 Signature Flaky Cheddar Biscuit", fill=C_IVORY, font=font(FONT_SANS_BOLD, 26))
    d.text((74, 630), "•  1 Cup of Water (strongly advised)  ·  540 Cal", fill=C_GOLD, font=font(FONT_SANS_REG, 24))

    d.ellipse([716, 128, 1216, 628], fill=C_IVORY, outline=C_GOLD, width=8)
    d.ellipse([732, 144, 1200, 612], outline=C_ORANGE, width=3)

    bx, by = 964, 444
    d.polygon([(bx - 165, by - 45), (bx + 165, by - 45), (bx + 135, by + 95), (bx - 135, by + 95)], fill=C_WHITE, outline=C_CHARCOAL, width=3)
    for s in range(5):
        if s % 2 == 0:
            t0, t1 = s / 5, (s + 1) / 5
            d.polygon([
                (bx - 165 + t0 * 330, by - 45),
                (bx - 165 + t1 * 330, by - 45),
                (bx - 135 + t1 * 270, by + 95),
                (bx - 135 + t0 * 270, by + 95),
            ], fill=C_ORANGE)
    d.polygon([(bx - 165, by - 45), (bx + 165, by - 45), (bx + 195, by - 175), (bx - 135, by - 175)], fill=C_CREAM, outline=C_CHARCOAL, width=3)
    draw_shrimp(d, bx - 44, by - 78, scale=1.52, seed=51)
    draw_biscuit(d, bx + 68, by - 72, scale=1.18, seed=52)
    d.rounded_rectangle([bx - 134, by - 110, bx - 84, by - 55], radius=10, fill=C_WHITE, outline=C_CHARCOAL, width=2)
    d.ellipse([bx - 130, by - 116, bx - 88, by - 94], fill=C_RED)

    d.rectangle([34, H - 84, W - 34, H - 34], fill=C_TEAL)
    d.text((W // 2, H - 59), "ESTABLISHED 2017  ·  SUIT-FRIENDLY NAPKINS INCLUDED", fill=C_IVORY, font=font(FONT_SANS_BOLD, 24), anchor="mm")

    add_subtle_paper_grain(img, 4, seed=1)
    save_supersampled(img, "ic-menu-deal.png", (960, 570))


# ============================================================================
# 2. MENU BOARD 2 — FRIED CHICKEN & SHRIMP (640 x 380)
# ============================================================================
def make_menu_chicken():
    W, H = 1280, 760
    img = Image.new("RGB", (W, H), C_IVORY)
    d = ImageDraw.Draw(img)

    # Clean non-overlapping header with MILD OR SPICY badge pill
    d.rectangle([0, 0, W, 138], fill=C_TEAL)
    d.rectangle([0, 138, W, 152], fill=C_ORANGE)
    d.text((54, 69), "FRIED CHICKEN & SHRIMP", fill=C_WHITE, font=font(FONT_SANS_BOLD, 56), anchor="lm")
    d.rounded_rectangle([948, 40, 1228, 98], radius=14, fill=C_ORANGE)
    d.text((1088, 69), "MILD OR SPICY", fill=C_WHITE, font=font(FONT_SANS_BOLD, 28), anchor="mm")

    items = [
        ("2 PC. SIGNATURE CHICKEN", "6.49", "Leg & thigh + 1 biscuit  ·  680 Cal", "SPICY"),
        ("3 PC. CRISPY TENDERS", "7.29", "Hand-battered + dipping sauce  ·  590 Cal", "MILD"),
        ("BUTTERFLY SHRIMP BOX", "6.99", "Cheddar biscuit breading + biscuit  ·  540 Cal", "NEW"),
        ("SPICY CHICKEN SANDWICH", "5.99", "Brioche bun, pickles & spicy mayo  ·  700 Cal", "HOT"),
        ("8 PC. FAMILY BUCKET", "18.99", "Mixed pieces, 4 biscuits & 2 sides  ·  3120 Cal", None),
        ("12 PC. FEAST BUCKET", "25.99", "Mixed pieces, 6 biscuits & 3 sides  ·  4640 Cal", None),
    ]
    y = 184
    for name, price, desc, badge in items:
        d.text((56, y), name, fill=C_CHARCOAL, font=font(FONT_SANS_BOLD, 31))
        if badge:
            tw = d.textlength(name, font=font(FONT_SANS_BOLD, 31))
            bx = 68 + int(tw)
            bcol = C_RED if badge in ("SPICY", "HOT") else (C_TEAL if badge == "MILD" else C_ORANGE)
            d.rounded_rectangle([bx, y + 3, bx + 84, y + 31], radius=7, fill=bcol)
            d.text((bx + 42, y + 17), badge, fill=C_WHITE, font=font(FONT_SANS_BOLD, 18), anchor="mm")
        d.text((818, y), f"${price}", fill=C_ORANGE_DARK, font=font(FONT_SANS_BOLD, 33), anchor="ra")
        d.text((56, y + 38), desc, fill=C_MUTED, font=font(FONT_SANS_REG, 22))
        d.line([(56, y + 74), (818, y + 74)], fill=(224, 212, 188), width=2)
        y += 88

    d.rounded_rectangle([858, 184, 1230, 698], radius=22, fill=C_CREAM, outline=C_ORANGE, width=4)
    draw_bucket(d, 1044, 472, scale=1.35)
    d.rounded_rectangle([896, 618, 1192, 674], radius=12, fill=C_ORANGE)
    d.text((1044, 646), "FRESH FROM THE FRYER", fill=C_WHITE, font=font(FONT_SANS_BOLD, 22), anchor="mm")

    d.text((56, H - 38), "2,000 calories a day is used for general nutrition advice. Ask about our review guarantee.", fill=C_MUTED, font=font(FONT_SANS_REG, 19))

    add_subtle_paper_grain(img, 4, seed=2)
    save_supersampled(img, "ic-menu-chicken.png", (960, 570))


# ============================================================================
# 3. MENU BOARD 3 — BISCUITS, SIDES & DRINKS (640 x 380)
# ============================================================================
def make_menu_sides():
    W, H = 1280, 760
    img = Image.new("RGB", (W, H), C_IVORY)
    d = ImageDraw.Draw(img)

    d.rectangle([0, 0, W, 138], fill=C_ORANGE)
    d.rectangle([0, 138, W, 152], fill=C_TEAL)
    d.text((54, 69), "BISCUITS, SIDES & BEVERAGES", fill=C_WHITE, font=font(FONT_SANS_BOLD, 52), anchor="lm")
    d.rounded_rectangle([992, 40, 1228, 98], radius=14, fill=C_TEAL)
    d.text((1110, 69), "REG  /  LRG", fill=C_GOLD, font=font(FONT_SANS_BOLD, 26), anchor="mm")

    sides = [
        ("CHEDDAR BISCUIT (1 / 4)", "1.29 / 3.99", "Flaky & famously dry  ·  210 Cal ea."),
        ("CAJUN SEASONED FRIES", "2.99 / 4.49", "Crispy skin-on Louisiana spice  ·  320 Cal"),
        ("MASHED POTATOES & GRAVY", "3.29 / 4.99", "Whipped with savory Cajun gravy  ·  240 Cal"),
        ("RED BEANS & RICE", "3.29 / 4.99", "Slow-simmered classic side  ·  280 Cal"),
        ("HOMESTYLE COLESLAW", "2.79 / 4.29", "Crisp cabbage & sweet dressing  ·  190 Cal"),
    ]
    y = 184
    for name, price, desc in sides:
        d.text((56, y), name, fill=C_CHARCOAL, font=font(FONT_SANS_BOLD, 30))
        d.text((818, y), price, fill=C_TEAL, font=font(FONT_SANS_BOLD, 30), anchor="ra")
        d.text((56, y + 36), desc, fill=C_MUTED, font=font(FONT_SANS_REG, 22))
        d.line([(56, y + 70), (818, y + 70)], fill=(224, 212, 188), width=2)
        y += 82

    d.rounded_rectangle([54, 600, 820, 718], radius=16, fill=C_TEAL_DARK)
    d.text((80, 618), "BEVERAGES", fill=C_GOLD, font=font(FONT_SANS_BOLD, 24))
    d.text((80, 654), "Sweet Tea / Fountain Drink ........... $2.49", fill=C_WHITE, font=font(FONT_SANS_BOLD, 25))
    d.text((80, 686), "Cup of Water (Recommended w/ Biscuit) .. FREE", fill=C_GOLD, font=font(FONT_SANS_REG, 22))

    d.rounded_rectangle([858, 184, 1230, 718], radius=22, fill=C_CREAM, outline=C_TEAL, width=4)
    # Iced fountain cup with red straw (top left of card)
    cx, cy = 950, 326
    d.line([(cx + 12, cy - 110), (cx - 4, cy - 30)], fill=C_RED, width=10)
    d.polygon([(cx - 46, cy - 42), (cx + 46, cy - 42), (cx + 34, cy + 72), (cx - 34, cy + 72)], fill=C_WHITE, outline=C_CHARCOAL, width=3)
    d.polygon([(cx - 42, cy - 6), (cx + 42, cy - 6), (cx + 38, cy + 32), (cx - 38, cy + 32)], fill=C_TEAL)
    d.rounded_rectangle([cx - 52, cy - 52, cx + 52, cy - 36], radius=6, fill=C_IVORY, outline=C_CHARCOAL, width=2)

    # Mashed potato & gravy side cup (top right of card)
    gx, gy = 1122, 344
    d.polygon([(gx - 68, gy - 18), (gx + 68, gy - 18), (gx + 54, gy + 72), (gx - 54, gy + 72)], fill=C_WHITE, outline=C_CHARCOAL, width=3)
    d.polygon([(gx - 64, gy + 12), (gx + 64, gy + 12), (gx + 58, gy + 44), (gx - 58, gy + 44)], fill=C_ORANGE)
    d.ellipse([gx - 68, gy - 42, gx + 68, gy + 4], fill=(246, 236, 206), outline=C_CHARCOAL, width=3)
    d.ellipse([gx - 48, gy - 32, gx + 48, gy - 4], fill=(138, 76, 34))

    # Two flaky biscuits in foreground
    draw_biscuit(d, 992, 520, scale=1.50, seed=61)
    draw_biscuit(d, 1114, 566, scale=1.20, seed=62)
    d.rounded_rectangle([896, 640, 1192, 694], radius=12, fill=C_TEAL)
    d.text((1044, 667), "BAKED GOLDEN ALL DAY", fill=C_GOLD, font=font(FONT_SANS_BOLD, 22), anchor="mm")

    add_subtle_paper_grain(img, 4, seed=3)
    save_supersampled(img, "ic-menu-sides.png", (960, 570))


# ============================================================================
# 4. FRAMED PORTRAIT — REVIEWER OF THE MONTH (480 x 640)
# ============================================================================
def make_reviewer_portrait():
    W, H = 960, 1280
    img = Image.new("RGB", (W, H), C_IVORY)
    d = ImageDraw.Draw(img)

    d.rectangle([38, 38, W - 38, H - 38], outline=C_TEAL, width=8)
    d.rectangle([58, 58, W - 58, H - 58], outline=C_GOLD_DARK, width=3)

    d.rectangle([108, 112, W - 108, 860], fill=(224, 218, 204), outline=(182, 174, 158), width=4)
    d.ellipse([230, 176, 730, 676], fill=(236, 231, 218))

    cx = W // 2
    suit_pts = [
        (cx - 285, 860),
        (cx - 270, 560),
        (cx - 210, 484),
        (cx - 95, 452),
        (cx + 95, 452),
        (cx + 210, 484),
        (cx + 270, 560),
        (cx + 285, 860),
    ]
    d.polygon(suit_pts, fill=(84, 90, 98), outline=(54, 58, 64), width=4)
    d.polygon([(cx - 88, 452), (cx + 88, 452), (cx, 742)], fill=C_WHITE)
    d.polygon([(cx - 92, 440), (cx - 12, 496), (cx - 64, 532)], fill=C_WHITE, outline=(196, 196, 198), width=3)
    d.polygon([(cx + 92, 440), (cx + 12, 496), (cx + 64, 532)], fill=C_WHITE, outline=(196, 196, 198), width=3)
    d.polygon([(cx - 26, 484), (cx + 26, 484), (cx + 16, 534), (cx - 16, 534)], fill=C_BURGUNDY)
    d.polygon([(cx - 18, 534), (cx + 18, 534), (cx + 36, 752), (cx, 800), (cx - 36, 752)], fill=C_BURGUNDY)
    for y_s in range(556, 756, 44):
        d.line([(cx - 28, y_s + 14), (cx + 28, y_s - 10)], fill=C_GOLD, width=6)
    d.polygon([(cx - 94, 452), (cx - 158, 554), (cx - 118, 574), (cx - 146, 606), (cx, 760), (cx - 28, 760)], fill=(64, 69, 76))
    d.polygon([(cx + 94, 452), (cx + 158, 554), (cx + 118, 574), (cx + 146, 606), (cx, 760), (cx + 28, 760)], fill=(64, 69, 76))
    d.polygon([(cx + 112, 618), (cx + 190, 618), (cx + 165, 584), (cx + 132, 594)], fill=C_WHITE)
    d.line([(cx + 106, 620), (cx + 196, 620)], fill=(48, 52, 58), width=6)

    # Aristocratic margin inside the gold frame
    d.text((cx, 944), "REVIEWER OF THE MONTH", fill=C_CHARCOAL, font=font(FONT_SERIF_BOLD, 44), anchor="mm")
    d.line([(180, 994), (W - 180, 994)], fill=C_GOLD_DARK, width=5)
    d.text((cx, 1054), "RUNNING ON EMPTY  ·  FOOD REVIEW", fill=C_TEAL, font=font(FONT_SANS_BOLD, 32), anchor="mm")
    d.text((cx, 1118), "“Going in with measured expectations.”", fill=C_MUTED, font=font(FONT_SERIF_REG, 29), anchor="mm")
    d.text((cx, 1178), "EST. 2017", fill=C_ORANGE_DARK, font=font(FONT_SANS_BOLD, 28), anchor="mm")

    add_subtle_paper_grain(img, 5, seed=4)
    save_supersampled(img, "ic-portrait.png", (600, 800))


# ============================================================================
# 5. SCORECARD CLIPBOARD SHEET — 3.5 / 10 DAY RUINED (420 x 560)
# ============================================================================
def make_scorecard():
    W, H = 840, 1120
    img = Image.new("RGB", (W, H), (252, 249, 240))
    d = ImageDraw.Draw(img)

    for y in range(210, H - 80, 52):
        d.line([(56, y), (W - 56, y)], fill=(214, 224, 232), width=3)
    d.line([(72, 160), (72, H - 60)], fill=(232, 168, 164), width=3)

    d.text((W // 2, 114), "OFFICIAL TASTING SCORECARD", fill=C_TEAL_DARK, font=font(FONT_SERIF_BOLD, 39), anchor="mm")
    d.line([(56, 152), (W - 56, 152)], fill=C_CHARCOAL, width=5)

    rows = [
        ("ITEM:", "Cheddar Biscuit Butterfly Shrimp"),
        ("VENUE:", "Immeasurable Chicken (Drive-Thru)"),
        ("PRESENTATION:", "[x] Suspiciously lightweight box"),
        ("SHRIMP SIZE:", "[x] Comically microscopic"),
        ("BISCUIT:", "[x] Dangerously dry (water req.)"),
        ("MOOD:", "[x] Utterly devastated"),
    ]
    y = 198
    for k, v in rows:
        d.text((92, y), k, fill=C_TEAL, font=font(FONT_SANS_BOLD, 25))
        d.text((318, y), v, fill=C_CHARCOAL, font=font(FONT_SANS_REG, 25))
        y += 62

    d.line([(56, 608), (W - 56, 608)], fill=C_CHARCOAL, width=4)
    d.text((96, 646), "FINAL VERDICT:", fill=C_CHARCOAL, font=font(FONT_SANS_BOLD, 32))
    d.ellipse([172, 704, 668, 906], outline=C_RED, width=10)
    d.text((420, 804), "3.5 / 10", fill=C_CHARCOAL, font=font(FONT_SERIF_BOLD, 86), anchor="mm")

    stamp = Image.new("RGBA", (540, 140), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stamp)
    sd.rounded_rectangle([8, 8, 532, 132], radius=16, outline=(196, 36, 36, 235), width=10)
    sd.text((270, 70), "DAY RUINED", fill=(196, 36, 36, 235), font=font(FONT_SANS_BOLD, 66), anchor="mm")
    stamp = stamp.rotate(6, expand=True, resample=Image.Resampling.BICUBIC)
    img.paste(stamp, (150, 916), stamp)

    add_subtle_paper_grain(img, 4, seed=5)
    save_supersampled(img, "ic-scorecard.png", (540, 720))


# ============================================================================
# 6. EXTERIOR WINDOW POSTER — BISCUIT BOX $4.99 (384 x 512, <=512 for preview)
# ============================================================================
def make_window_poster():
    W, H = 768, 1024
    img = Image.new("RGB", (W, H), C_IVORY)
    d = ImageDraw.Draw(img)

    d.rectangle([20, 20, W - 20, H - 20], outline=C_ORANGE, width=18)
    d.rectangle([48, 48, W - 48, 224], fill=C_TEAL)
    d.text((W // 2, 104), "BISCUIT", fill=C_WHITE, font=font(FONT_SANS_BOLD, 74), anchor="mm")
    d.text((W // 2, 178), "COMBO BOX", fill=C_GOLD, font=font(FONT_SANS_BOLD, 56), anchor="mm")

    d.ellipse([128, 260, W - 128, 700], fill=C_CREAM, outline=C_ORANGE_LIGHT, width=6)
    draw_shrimp(d, W // 2 - 70, 430, scale=1.8, seed=71)
    draw_biscuit(d, W // 2 + 52, 505, scale=1.95, seed=72)
    draw_biscuit(d, W // 2 - 92, 565, scale=1.45, seed=73)

    d.rounded_rectangle([72, 728, W - 72, 906], radius=24, fill=C_ORANGE)
    d.text((W // 2, 818), "$4.99", fill=C_WHITE, font=font(FONT_SANS_BOLD, 132), anchor="mm")
    d.text((W // 2, 954), "HOT & CRISPY · CARRYOUT", fill=C_TEAL_DARK, font=font(FONT_SANS_BOLD, 34), anchor="mm")

    add_subtle_paper_grain(img, 4, seed=6)
    save_supersampled(img, "ic-poster.png", (384, 512))


# ============================================================================
# 7. EXTERIOR A-FRAME CHALKBOARD — MY DAY IS RUINED COMBO (384 x 512)
# ============================================================================
def make_aframe_chalkboard():
    W, H = 768, 1024
    img = Image.new("RGB", (W, H), (36, 44, 48))
    d = ImageDraw.Draw(img)

    d.rounded_rectangle([32, 32, W - 32, H - 32], radius=24, outline=(228, 222, 206), width=6)
    d.rounded_rectangle([50, 50, W - 50, H - 50], radius=16, outline=(120, 128, 130), width=2)

    draw_star(d, 154, 124, 20, 9, C_GOLD)
    draw_star(d, W - 154, 124, 20, 9, C_GOLD)
    d.text((W // 2, 124), "TODAY'S SPECIAL", fill=C_GOLD, font=font(FONT_SANS_BOLD, 38), anchor="mm")
    d.line([(120, 168), (W - 120, 168)], fill=(195, 190, 178), width=3)

    d.text((W // 2, 266), "MY DAY", fill=C_WHITE, font=font(FONT_SERIF_BOLD, 92), anchor="mm")
    d.text((W // 2, 376), "IS RUINED", fill=C_ORANGE_LIGHT, font=font(FONT_SERIF_BOLD, 92), anchor="mm")
    d.text((W // 2, 476), "COMBO", fill=C_WHITE, font=font(FONT_SANS_BOLD, 74), anchor="mm")

    draw_shrimp(d, W // 2 - 74, 650, scale=1.65, seed=81)
    draw_biscuit(d, W // 2 + 82, 665, scale=1.45, seed=82)

    d.line([(120, 790), (W - 120, 790)], fill=(195, 190, 178), width=3)
    d.text((W // 2, 856), "SHRIMP + BISCUIT · $4.99", fill=C_GOLD, font=font(FONT_SANS_BOLD, 40), anchor="mm")
    d.text((W // 2, 926), "“Going in since 2017”", fill=(210, 214, 216), font=font(FONT_SERIF_REG, 32), anchor="mm")

    add_subtle_paper_grain(img, 7, seed=8)
    save_supersampled(img, "ic-aframe.png", (384, 512))


# ============================================================================
# 8. POS REGISTER SCREEN (320 x 220)
# ============================================================================
def make_pos_screen():
    W, H = 640, 440
    img = Image.new("RGB", (W, H), (22, 36, 44))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 64], fill=C_TEAL)
    d.text((24, 32), "ORDER #2017  ·  CARRYOUT", fill=C_WHITE, font=font(FONT_SANS_BOLD, 26), anchor="lm")
    d.text((W - 24, 32), "LIVE", fill=C_GOLD, font=font(FONT_SANS_BOLD, 24), anchor="rm")
    d.text((28, 108), "1x  IMMEASURABLE BOX", fill=C_WHITE, font=font(FONT_MONO_BOLD, 26))
    d.text((W - 28, 108), "$4.99", fill=C_GOLD, font=font(FONT_MONO_BOLD, 26), anchor="ra")
    d.text((48, 148), "+ Cheddar Biscuit Shrimp", fill=(176, 198, 206), font=font(FONT_MONO_BOLD, 20))
    d.text((48, 178), "+ Cup of Water (FREE)", fill=(176, 198, 206), font=font(FONT_MONO_BOLD, 20))
    d.line([(28, 248), (W - 28, 248)], fill=(68, 92, 104), width=3)
    d.text((28, 280), "TOTAL", fill=C_WHITE, font=font(FONT_SANS_BOLD, 38))
    d.text((W - 28, 280), "$4.99", fill=(116, 232, 162), font=font(FONT_MONO_BOLD, 42), anchor="ra")
    d.rounded_rectangle([28, 356, 300, 412], radius=12, fill=C_ORANGE)
    d.text((164, 384), "PAY NOW", fill=C_WHITE, font=font(FONT_SANS_BOLD, 26), anchor="mm")
    d.rounded_rectangle([340, 356, 612, 412], radius=12, fill=C_TEAL)
    d.text((476, 384), "EXTRA NAPKINS", fill=C_GOLD, font=font(FONT_SANS_BOLD, 24), anchor="mm")
    save_supersampled(img, "ic-pos.png", (480, 330))


if __name__ == "__main__":
    make_menu_deal()
    make_menu_chicken()
    make_menu_sides()
    make_reviewer_portrait()
    make_scorecard()
    make_window_poster()
    make_aframe_chalkboard()
    make_pos_screen()
