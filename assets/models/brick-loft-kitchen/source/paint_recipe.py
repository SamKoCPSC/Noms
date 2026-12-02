"""Repaint the packed two-page notebook spread with Pillow and DejaVu fonts."""
from math import cos, sin, pi
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

out = Path(__file__).resolve().parent / 'tomato-ribbons.png'
im = Image.new('RGB', (1440, 900), '#f3ead4')
draw = ImageDraw.Draw(im)
ink, green, rust = '#332e28', '#405d45', '#a2402b'

def words(x, y, value, size, face='Serif', fill=ink):
    font = ImageFont.truetype('DejaVu' + face + '.ttf', size)
    draw.text((x, y), value, font=font, fill=fill, stroke_width=0)

# Two facing leaves, with the fold along the image center.
for x in range(689, 752):
    shade = abs(720-x)/32
    tint = tuple(int(c*(.88+.12*shade)) for c in (243,234,212))
    draw.line((x,0,x,900), fill=tint)
words(48,34,'SECOND HELPINGS',36,'Sans-Bold',green)
words(44,108,'Tomato',96,'Serif-Bold')
words(44,220,'ribbons',94,'Serif-Italic',rust)
draw.line((51,349,619,349),fill=rust,width=4)
# Pen-and-wash illustration of a cluster of vine tomatoes.
for cx,cy,r in [(228,594,112),(406,541,95),(452,676,65)]:
    draw.ellipse((cx-r,cy-r,cx+r,cy+r),fill='#c86643',outline=rust,width=6)
    draw.arc((cx-r+15,cy-r+12,cx+r-15,cy+r-8),105,230,fill='#e6a277',width=7)
    leaf=[]
    for j in range(10):
        a=j*pi/5-.5; k=r*(.39 if j%2==0 else .11)
        leaf.append((cx+k*cos(a),cy-.60*r+.6*k*sin(a)))
    draw.polygon(leaf,fill=green)
draw.line([(238,535),(284,449),(346,453),(403,484)],fill=green,width=9)
words(54,798,'Basil  /  garlic  /  olive oil',38,'Serif-Italic',green)
words(774,45,'IN THE KITCHEN',35,'Sans-Bold',green)
for j,(verb,lines) in enumerate([('Blister',['Tomatoes + garlic','in olive oil.']),('Toss',['Add hot ribbons','and pasta water.']),('Finish',['Tear over basil.','Serve right away.'])]):
    y=134+j*246
    words(775,y,verb,64,'Serif-Bold',rust);draw.line((778,y+88,1370,y+88),fill='#b6a589',width=3)
    for line_i,line in enumerate(lines):words(777,y+99+line_i*55,line,43)
im.save(out,optimize=True)
