"""Repaint the small printed surfaces in Crumb & Cozy with Pillow and NumPy."""
from math import cos, pi, sin
from pathlib import Path
import re

import numpy as np
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[4] / 'assets/models/terraced-village/daylight/source/bedroom-props.png'
atlas = Image.new('RGB', (1536, 1024), '#302d2b')


def typeface(size, style='DejaVuSans'):
    return ImageFont.truetype(style + '.ttf', size)


def editor():
    im = Image.new('RGB', (960, 576), '#1f2939')
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 959, 52), fill='#363e52')
    d.rectangle((0, 52, 155, 547), fill='#293344')
    for i, c in enumerate(('#d9988f', '#e1c58b', '#91bdb0')):
        d.ellipse((17+i*22, 19, 29+i*22, 31), fill=c)
    d.text((110, 13), 'Noms  /  recipe_card.rs', font=typeface(21), fill='#eee9df')
    d.text((12, 76), 'EXPLORER', font=typeface(16, 'DejaVuSans-Bold'), fill='#c4c9d5')
    for i, label in enumerate(('noms', '  src', '    recipe_card.rs', '    lib.rs', '  Cargo.toml')):
        d.text((12, 125+i*38), label, font=typeface(15,'DejaVuSansMono'), fill='#a5c7bb' if i==2 else '#ced2d8')
    d.rectangle((156, 53, 392, 91), fill='#344354')
    d.line((156, 53, 392, 53),fill='#b6ceaf',width=3)
    d.text((177, 59), 'recipe_card.rs', font=typeface(19,'DejaVuSansMono'), fill='#f2dfbb')
    lines=('use dioxus::prelude::*;', '', '#[component]', 'pub fn RecipeCard(title: String) -> Element {',
           '    rsx! {', '        article { class: "recipe-card",','            h2 { "{title}" }',
           '            p { "Saved in your recipe archive" }', '            button { "Open recipe" }',
           '        }','    }','}')
    mono=typeface(22,'DejaVuSansMono')
    for row,line in enumerate(lines):
        y=106+row*35
        d.text((193,y),str(row+1),font=typeface(16,'DejaVuSansMono'),fill='#9aa9b8',anchor='rt')
        x=211
        for token in re.findall(r'"[^"]*"|\w+|\s+|.',line):
            color='#efdfbd' if token.startswith('"') else '#ddb1dc' if token in ('use','fn','pub','component') else '#90cfc4' if token in ('RecipeCard','String','Element','article','h2','p','button','rsx') else '#e5eaf0'
            d.text((x,y),token,font=mono,fill=color)
            x+=d.textlength(token,font=mono)
    d.rectangle((0,548,960,576),fill='#435d66')
    d.text((15,550),'main',font=typeface(16,'DejaVuSansMono'),fill='white')
    d.text((935,550),'Rust   UTF-8',font=typeface(16,'DejaVuSansMono'),fill='white',anchor='ra')
    return im


def phone():
    w,h=248,512
    y,x=np.mgrid[:h,:w]
    glow=np.exp(-((x-40)/152)**2-((y-425)/235)**2)
    vals=np.stack([26+39*glow,31+62*glow,49+44*glow],axis=-1)
    im=Image.fromarray(vals.astype('uint8'))
    d=ImageDraw.Draw(im)
    for i in range(4):
        d.rounded_rectangle((18+7*i,29-3*i,22+7*i,32),1,fill='#daf3e6')
    d.text((w/2,90),'SATURDAY',font=typeface(18,'DejaVuSans-Bold'),fill='#dbe7de',anchor='mm')
    d.text((w/2,161),'09:41',font=typeface(72,'DejaVuSansCondensed'),fill='#fff6e9',anchor='mm')
    d.ellipse((82,254,166,338),outline='#659686',width=4)
    d.arc((82,254,166,338),-90,204,fill='#b4e5bb',width=8)
    d.polygon(((132,270),(106,299),(121,299),(117,323),(142,290),(128,290)),fill='#d8f1c7')
    d.text((w/2,369),'Charging',font=typeface(24),fill='#e9f2e6',anchor='mm')
    d.rounded_rectangle((85,485,163,489),2,fill='#dce5e6')
    return im


def crema():
    y,x=np.mgrid[:288,:288]
    r=np.hypot(x-144,y-144)/144
    grain=np.random.default_rng(11).normal(0,1.7,x.shape)
    swirl=np.sin(28*r+.9*np.sin(np.arctan2(y-144,x-144)*4))*np.maximum(0,r-.39)
    shade=10*swirl+grain+13*np.exp(-((r-.91)/.035)**2)
    im=Image.fromarray(np.stack([174+shade,103+shade,55+.7*shade],-1).clip(0,255).astype('uint8'))
    d=ImageDraw.Draw(im)
    # Successive pours fold inward. A thin pull through the center finishes the heart.
    def heart(cx,cy,scale,fill):
        pts=[]
        for i in range(181):
            a=i*2*pi/180
            pts.append((cx+scale*16*sin(a)**3,cy-scale*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))))
        d.polygon(pts, fill=fill)
    for cy,scale,col in [(142,5.7,'#f4dfb3'),(132,4.75,'#b88758'),(128,4.45,'#f9eaca'),
                         (114,3.48,'#c49666'),(112,3.18,'#f6e8c8'),(102,2.42,'#bf8e60'),(102,2.16,'#fff0d0')]:
        heart(144,cy,scale,col)
    d.polygon(((142,97),(148,108),(147,197),(144,241),(142,191)),fill='#fff0d1')
    return im


def shuttle():
    # A repeated print puts a legible face on either side of the rolled paper sleeve.
    # Work at triple size for the small vertical lettering and curved edge of the green spear.
    width, height = 480, 1248
    paper, navy, green = '#f9f9f6', '#202359', '#047940'
    wrap = Image.new('RGB', (width,height), paper)
    d = ImageDraw.Draw(wrap)
    blade = []
    for j in range(145):
        t = j/144
        y = 30+(height-60)*t
        half = 77*sin(pi*t)**.72
        center = 333-12*sin(pi*t)
        blade.append((center-half,center+half,y))
    d.polygon([(a,y) for a,b,y in blade]+[(b,y) for a,b,y in reversed(blade)],fill=green)

    def vertical(word, box, color, font='DejaVuSans-Bold'):
        text = Image.new('L',(1700,180))
        brush = ImageDraw.Draw(text)
        brush.text((4,3),word,font=typeface(124,font),fill=255,stroke_width=0)
        mask = text.crop(text.getbbox()).transpose(Image.Transpose.ROTATE_270)
        x,y,w,h = box
        wrap.paste(color,(x,y,x+w,y+h),mask.resize((w,h),Image.Resampling.LANCZOS))

    def victor_mark(x,y,size):
        for poly in (((0,.48),(.25,.41),(.64,0),(.54,.30),(.17,.62)),
                     ((.15,.69),(.36,.62),(.91,.88),(1,1),(.76,.98),(.17,.79))):
            d.polygon([(x+size*a,y+size*b) for a,b in poly],fill=navy)
    victor_mark(114,116,116)
    vertical('VICTOR',(125,265,100,656),navy)
    vertical('1',(296,306,46,43),'white')
    vertical('CHAMPION NO.1',(299,397,32,480),'white','DejaVuSans')
    d.text((174,974),'Shuttlecocks',font=typeface(18,'DejaVuSansCondensed'),anchor='mm',fill=green)
    for k in range(42):
        x = 118+k*2.8
        if k%7 not in (3,6): d.rectangle((x,1037,x+1+(k%3),1088),fill='#34373c')
    d.text((174,1103),'12  FEATHER',font=typeface(14,'DejaVuSansCondensed'),anchor='mm',fill=navy)
    victor_mark(149,1145,41)
    tile = wrap.resize((160,416),Image.Resampling.LANCZOS)
    im = Image.new('RGB',(320,416))
    # The front of the mesh lies halfway along the wrap, away from its UV seam.
    for x in (-80,80,240): im.paste(tile,(x,0))
    return im


def walnut():
    # Slip-matched boards with arched cathedral grain and fine lengthwise pores.
    y,x=np.mgrid[:352,:352]/351
    board=np.floor(x*4)
    local=(x*4)%1-.5
    wav=.09*np.sin(y*5.6+board*.8)+.045*np.sin(y*12+board*1.9)
    rings=np.hypot((local-wav)*1.5,(y+.35+.22*np.sin(board*2.8))*.74)
    phase=82*rings+.8*np.sin(36*rings)
    fine=np.random.default_rng(27).normal(0,1.45,x.shape)
    pore=np.cos(2*phase)**9
    grain=4.6*np.sin(phase)+1.7*np.sin(2.8*phase)+2*pore+fine+1.4*np.cos(1010*x+y*4)
    val=3*np.sin(board*2.6)+grain
    return Image.fromarray(np.stack([119+val,81+.8*val,54+.7*val],axis=-1).clip(0,255).astype('uint8'))


def book(title,ground,ink):
    im=Image.new('RGB',(398,82),ground)
    d=ImageDraw.Draw(im)
    for x in (16,21,376,381):
        d.line((x,7,x,74),fill='#bb9f71',width=2)
    d.line((28,10,369,10),fill=ink,width=1)
    d.line((28,71,369,71),fill=ink,width=1)
    d.text((198,40),title,font=typeface(27,'DejaVuSerif-Bold'),fill=ink,anchor='mm')
    return im.transpose(Image.Transpose.ROTATE_90)


if __name__=='__main__':
    for im,xy in [(editor(),(0,0)),(phone(),(968,0)),(crema(),(1224,0)),(shuttle(),(0,584))]:
        atlas.paste(im,xy)
    display=Image.new('RGB',(304,94),'#14272b')
    d=ImageDraw.Draw(display)
    d.text((12,41),'320°',font=typeface(66,'DejaVuSansMono'),fill='#9ae4d5',anchor='lm')
    d.text((218,54),'SET',font=typeface(18,'DejaVuSans-Bold'),fill='#cbdab7',anchor='mm')
    atlas.paste(display,(1224,300))
    editions=[('PASTRY','#c6b599','#41342c'),('BREAD','#465c4c','#f4e6bb'),('SPICE','#86503d','#fff0cf'),
              ('GARDEN','#74795c','#ffefd0'),('BREAD','#69526e','#ffe9ca'),('PANTRY','#58483c','#f5dec1'),
              ('COFFEE','#c6b59b','#493c33'),('NOTES','#53654e','#f3e2c1')]
    for i,args in enumerate(editions):
        atlas.paste(book(*args),(336+105*i,588))
    atlas.paste(walnut(),(1176,588))
    atlas.save(OUT,optimize=True)
