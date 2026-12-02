"""Regenerate the close-up art from the editable editor text in the archived Blender room."""
import re
import sys
from pathlib import Path

import bpy
from PIL import Image, ImageDraw, ImageFont

ROOM = Path(__file__).resolve().parents[1]
OUTPUT = ROOM / 'models/lunchroom-print.png'
sys.path.insert(0, str(ROOM.parents[2] / 'tools/about/village/daylight'))
from lunchroom_print import NOTEBOOK, PALETTES, SIZE, keys

image = Image.new('RGB', (SIZE, SIZE), '#263235')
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
# Ruled cream paper, blue-black pen and rust pencil on the planner's desk.
for page, (x,y,w,h) in enumerate(NOTEBOOK):
    draw.rectangle((x,y,x+w-1,y+h-1), fill='#ece4cb')
    for line_y in range(y+155,y+h-38,66):
        draw.line((x+12,line_y,x+w-13,line_y),fill='#b9c8c1',width=2)
    draw.line((x+31,y+27,x+31,y+h-22), fill='#d5a99c', width=2)
    ink = '#273f4b'
    rust = '#95553e'
    lettering(x+44,y+18,('TEST KITCHEN','TASTING NOTES')[page],24,rust,'DejaVuSansCondensed-Bold.ttf')
    script = 'Z003-MediumItalic.otf'
    title, lines = (
        ('Lemon biscuits', ['100 g butter', '50 g sugar', '150 g flour', 'zest of 1 lemon']),
        ('Batch no. 3', ['Chill 20 min', 'Bake at 170°C', 'Check at 12 min', 'Edges golden!'])
    )[page]
    lettering(x+41,y+75,title,56,ink,script)
    for i,line in enumerate(lines):
        lettering(x+47+(i%2)*4,y+178+i*66,line,48,ink,script)
    if page == 0:
        # A quick pen sketch of a lemon with a leaf under the ingredient list.
        draw.ellipse((x+79,y+536,x+234,y+652),outline=rust,width=5)
        draw.arc((x+87,y+544,x+226,y+644),25,151,fill=rust,width=3)
        draw.line([(x+202,y+545),(x+209,y+527),(x+241,y+499)],fill=ink,width=5)
        draw.polygon([(x+215,y+524),(x+233,y+496),(x+270,y+493),(x+249,y+517)],fill='#718974')
    else:
        draw.rounded_rectangle((x+48,y+548,x+79,y+580),4,outline=rust,width=3)
        draw.line([(x+54,y+561),(x+64,y+574),(x+83,y+543)],fill=ink,width=5)
        lettering(x+92,y+529,'Keep this one',43,ink,script)
    lettering(x+w-56,y+h-49,str(18+page),23,rust,'DejaVuSans-Oblique.ttf')

shifted = dict(zip('1234567890-=', '!@#$%^&*()_+'))
for desk,palette in enumerate(PALETTES):
    for row, _, _, legend, tone, (x,y,w,h) in keys(desk):
        draw.rectangle((x,y,x+w-1,y+h-1),fill=palette[tone])
        dark_ink = desk == 1 or (tone == 2 and desk != 1)
        ink = '#233137' if dark_ink else '#f2edd9'
        if legend:
            size = 32 if len(legend)==1 else 23
            font = ImageFont.truetype('DejaVuSans-Bold.ttf',size)
            draw.text((x+w/2,y+h/2+2),legend,font=font,fill=ink,anchor='mm')
            if row == 0 and legend in shifted:
                lettering(x+6,y+1,shifted[legend],15,ink)
image.save(OUTPUT, optimize=True)
