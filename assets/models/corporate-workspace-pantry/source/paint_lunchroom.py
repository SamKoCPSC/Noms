"""Regenerate the close-up art from the editable editor text in the archived Blender room."""
import re
from pathlib import Path

import bpy
from PIL import Image, ImageDraw, ImageFont

ROOM = Path(__file__).resolve().parents[1]
OUTPUT = ROOM / 'models/lunchroom-print.png'
image = Image.new('RGB', (2048, 1120), '#263235')
draw = ImageDraw.Draw(image)


def lettering(x, y, words, size, color, face='DejaVuSansMono.ttf'):
    draw.text((x, y), words, font=ImageFont.truetype(face, size), fill=color)


def editor(index, x, y, title, code):
    draw.rectangle((x, y, x + 1023, y + 559), fill='#1d2b30')
    draw.rectangle((x, y, x + 1023, y + 60), fill='#304347')
    lettering(x + 28, y + 13, title, 27, '#f8e8c8', 'DejaVuSans-Bold.ttf')
    lettering(x + 795, y + 19, ['Rust', 'TypeScript', 'Rust'][index], 19, '#bccec9')
    for row in range(12):
        baseline = y + 76 + row * 34
        lettering(x + 20, baseline + 2, f'{row+1:2d}', 19, '#8ba49a')
        line = code.get(row, '')
        color = '#d6e3df'
        if re.search(r'\b(fn|type|function|async)\b', line):
            color = '#e8bd8a'
        elif 'assert' in line or '#[' in line:
            color = '#a4d1af'
        lettering(x + 78, baseline, line, 24, color)
    draw.rectangle((x, y + 509, x + 1023, y + 559), fill='#345249')
    lettering(x + 27, y + 520, 'main', 19, '#e1e7d6')
    lettering(x + 815, y + 520, 'UTF-8', 18, '#c1d1c6')


bpy.ops.wm.open_mainfile(filepath=str(ROOM / 'models/corporate-workspace-pantry.blend'), load_ui=False)
scene = bpy.context.scene
scene.frame_set(160)
titles = sorted((o for o in scene.objects if o.name.startswith('Screen editor title')), key=lambda o: o.matrix_world.translation.y)
lines = [o for o in scene.objects if o.name.startswith('Editor code line')]
assert len(titles) == 3 and len(lines) == 32
for i, title in enumerate(titles):
    position = title.matrix_world.translation
    code = {round((1.423 - o.matrix_world.translation.z) / .027): o.data.body
            for o in lines if abs(o.matrix_world.translation.y - position.y) < .03}
    assert len(code) >= 10
    editor(i, (i % 2) * 1024, (i // 2) * 560, title.data.body, code)

for i, (message, accent, paper) in enumerate([
        (('Soup in', 'the fridge'), '#486a55', '#e5dfc8'),
        (('Potluck', 'Friday!'), '#80432d', '#e9c277'),
        (('Oat milk', 'is shared'), '#30584c', '#b8c8a8')]):
    x, y = 1024 + i * 336, 560
    draw.rectangle((x, y, x + 335, y + 299), fill=paper)
    draw.line((x+27, y+244, x+302, y+240), fill=accent, width=3)
    lettering(x+24, y+66, message[0], 47, accent, 'DejaVuSans-Bold.ttf')
    lettering(x+24, y+145, message[1], 43, accent, 'DejaVuSans-Oblique.ttf')
image.save(OUTPUT, optimize=True)
