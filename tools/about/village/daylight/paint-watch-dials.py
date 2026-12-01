"""Draw the six printed watch faces. Run with Pillow, NumPy and the DejaVu fonts."""
from functools import lru_cache
from math import cos, radians, sin
from pathlib import Path

import numpy as np
from PIL import Image, ImageColor, ImageDraw, ImageFont

OUTPUT = Path(__file__).resolve().parents[4] / 'assets/models/terraced-village/daylight/source/watch-dials.png'
SIZE, CENTER, RADIUS = 512, 256, 246
FACES = (
    ('silver-diver', '#dbd9d4', '#163547', '#113958'),
    ('blue-registers', '#16465b', '#e7eef0', '#c4d0d3'),
    ('glacier-registers', '#8adbd9', '#17333d', '#1e242c'),
    ('green-compass', '#18382f', '#e9d6a3', '#203b35'),
    ('wave-diver', '#f4f3ef', '#171b20', '#303339'),
    ('panda-registers', '#e1dfd5', '#222831', '#1f272c'),
)
# Printed dial / bezel boundary as a fraction of the 246-pixel face radius.
INNER = (188, 231, 204, 210, 189, 202)


@lru_cache(None)
def font(size, family):
    return ImageFont.truetype(family + '.ttf', size)


def dial_point(cx, cy, radius, angle):
    a = radians(angle)
    return (cx + sin(a) * radius, cy - cos(a) * radius)


def text(image, xy, value, size, color, family='DejaVuSansCondensed', angle=0):
    # Rotate the inscription around its own center before positioning it on the chapter ring.
    f = font(size * 2, family)
    l, t, r, b = f.getbbox(value)
    pad = 4
    stamp = Image.new('RGBA', (r - l + 2*pad, b - t + 2*pad))
    ImageDraw.Draw(stamp).text((pad-l, pad-t), value, font=f, fill=color)
    stamp = stamp.resize((max(1, stamp.width//2), max(1, stamp.height//2)), Image.Resampling.LANCZOS)
    if angle:
        stamp = stamp.rotate(-angle, Image.Resampling.BICUBIC, expand=True)
    image.paste(stamp, (round(xy[0]-stamp.width/2), round(xy[1]-stamp.height/2)), stamp)


def circle(draw, x, y, r, fill, outline=None, width=1):
    draw.ellipse((x-r, y-r, x+r, y+r), fill, outline, width)


def radial_mark(draw, cx, cy, angle, start, end, width, fill):
    a = radians(angle)
    ends = [dial_point(cx, cy, r, angle) for r in (start, end)]
    dx, dy = cos(a)*width/2, sin(a)*width/2
    p, q = ends
    draw.polygon([(p[0]-dx,p[1]-dy),(p[0]+dx,p[1]+dy),
                  (q[0]+dx,q[1]+dy),(q[0]-dx,q[1]-dy)], fill=fill)


def ground(index, color, ring):
    y, x = np.mgrid[:SIZE, :SIZE] - CENTER
    radius, angle = np.hypot(x,y), np.arctan2(y,x)
    grain = np.random.default_rng(50+index).normal(0, 1.5 if index!=2 else 4.0, x.shape)
    brush = 1 + .065*np.cos(2*angle+.5) + .018*np.sin(376*angle)
    if index == 4:
        brush = 1 + .012*np.cos(y/1.8 + 1.9*np.cos(x/24))
    inside = np.array(ImageColor.getrgb(color)) * brush[:,:,None] + grain[:,:,None]
    outside = np.array(ImageColor.getrgb(ring)) * (1 + .105*np.cos(angle+2.4))[:,:,None]
    rgb = np.where((radius<=INNER[index])[:,:,None], inside, outside)
    return Image.fromarray(rgb.clip(0,255).astype('uint8'))


def subdial(image, x, y, r, light, labels, needle_angle):
    draw = ImageDraw.Draw(image)
    face, ink = ('#e3e6df','#28383e') if light else ('#252b34','#ece9da')
    circle(draw,x,y,r,'#818c8f')
    circle(draw,x,y,r-2,face)
    for radius in range(r-5, 8, -4):
        circle(draw,x,y,radius,None,'#cdd3ce' if light else '#343a43')
    for i in range(30):
        radial_mark(draw,x,y,i*12,r-(7 if i%5==0 else 4),r-2,1,ink)
    for i, number in enumerate(labels):
        text(image,dial_point(x,y,r*.65,120*i),number,12,ink)
    radial_mark(draw,x,y,needle_angle,-5,r*.75,2,ink)
    circle(draw,x,y,3,ink)


def bezel(image, index):
    draw = ImageDraw.Draw(image)
    if index in (0,4):
        for i in range(60):
            deg = i*6
            if i % 10 and i % 5:
                circle(draw,*dial_point(CENTER,CENTER,202,deg),1.8,'#fcfae9')
            elif i % 10:
                radial_mark(draw,CENTER,CENTER,deg,200,234,5,'#f4f2e3')
        for n in (10,20,30,40,50):
            text(image,dial_point(CENTER,CENTER,218,n*6),str(n),28,'#f9f8ee',angle=n*6)
        draw.polygon([(241,24),(271,24),(256,52)],fill='#eef1de')
        circle(draw,256,33,5,'#b6c1ae','#758482')
    elif index in (2,5):
        text(image,(292,26),'TACHYMETER',10,'white',angle=10)
        for a,n in [(37,'500'),(62,'360'),(85,'270'),(111,'200'),(142,'160'),(174,'130'),
                    (205,'110'),(233,'100'),(261,'90'),(291,'80'),(322,'70'),(345,'65')]:
            text(image,dial_point(CENTER,CENTER,225,a),n,13,'#f3f3e9',angle=a)
            radial_mark(draw,CENTER,CENTER,a,205,214,2,'#faf6ea')
    elif index == 3:
        for i in range(72):
            radial_mark(draw,CENTER,CENTER,i*5,224 if i%3 else 219,230,1,'#c6b58b')
        for a,mark in enumerate(('N','NE','E','SE','S','SW','W','NW')):
            text(image,dial_point(CENTER,CENTER,233,45*a),mark,10,'#cb6150' if a==0 else '#e5cc96',angle=45*a)


def paint(index):
    _, base, ink, ring = FACES[index]
    image = ground(index,base,ring)
    draw = ImageDraw.Draw(image)
    r = INNER[index]
    bezel(image,index)
    circle(draw,CENTER,CENTER,r,None,'#a9aeaa',2)
    if index==4:
        # Embossed waves stop at the minute track.
        for row in range(-150, 165, 15):
            span = int(max(0,158**2-row**2)**.5)
            pts=[(CENTER+x,CENTER+row+4*sin(x/23)) for x in range(-span,span+1,2)]
            if len(pts)>1: draw.line(pts,fill='#d1d2cf',width=2)
    for i in range(60):
        radial_mark(draw,CENTER,CENTER,6*i,r-(11 if i%5==0 else 7),r-2,2,ink)
    if index in (1,2,5):
        size={1:56,2:51,5:48}[index]
        for dx, dy, labels, a in [(-.49,.035,('60','20','40'),6),(.49,.035,('30','10','20'),130),
                                   (0,.51,('12','4','8'),-60)]:
            subdial(image, CENTER+r*dx,CENTER+r*dy,size,index==1,labels,a)
    for h in range(12):
        a=h*30
        if index==3:
            if h%2==0:
                text(image,dial_point(CENTER,CENTER,r-39,a),str(h or 12),30,ink,'DejaVuSerif')
            elif h!=3:
                tip=dial_point(CENTER,CENTER,r-46,a)
                draw.polygon([dial_point(CENTER,CENTER,r-20,a-2),dial_point(CENTER,CENTER,r-20,a+2),tip],fill=ink)
            continue
        if index==4 and h not in (0,3,6,9):
            circle(draw,*dial_point(CENTER,CENTER,r-33,a),10, '#fffbed', '#242a2d',3)
        else:
            for offset in ((-3.1,3.1) if h==0 and index in (0,2,4) else (0,)):
                width = 13 if index in (0,4) else 8
                edge = '#374042' if index in (0,2,4,5) else '#83969b'
                radial_mark(draw,CENTER,CENTER,a+offset,r-42,r-16,width,edge)
                radial_mark(draw,CENTER,CENTER,a+offset,r-39,r-18,width-4,'#eeeede')
    a=(134,135,135,90,180,135)[index]
    x,y=dial_point(CENTER,CENTER,r*.75,a)
    draw.rounded_rectangle((x-13,y-10,x+13,y+10),3,'#e6e4d9',outline='#7f8782',width=2)
    text(image,(x,y),('6','8','7','6','10','9')[index],13,'#23292b')
    brands=('SEIKO','TISSOT','CITIZEN','SEIKO','Ω','SEIKO')
    y=CENTER-r*.47
    text(image,(CENTER,y),brands[index],31 if index==4 else 24,ink,'DejaVuSerif-Bold')
    secondary=('','1853','Eco-Drive','Alpinist','OMEGA','')
    if secondary[index]:
        text(image,(CENTER,y+24),secondary[index],16,ink,'DejaVuSerif-Italic' if index in (2,3) else 'DejaVuSans')
    if index==4:
        text(image,(CENTER,y+49),'Seamaster',16,'#94362d','DejaVuSerif-Italic')
    lower={0:('AUTOMATIC 3 DAYS',"DIVER’S 300m"),3:('AUTOMATIC','20 BAR'),4:('CO-AXIAL','300m / 1000ft')}
    if index in lower:
        for i,line in enumerate(lower[index]):
            text(image,(CENTER,CENTER+r*.39+i*15),line,11,ink)
    elif index==1:
        text(image,(CENTER,CENTER+r*.81),'PRX',12,ink,'DejaVuSans-BoldOblique')
    return image


if __name__ == '__main__':
    atlas=Image.new('RGB',(SIZE*3,SIZE*2))
    for idx in range(6):
        atlas.paste(paint(idx),(idx%3*SIZE,idx//3*SIZE))
    atlas.save(OUTPUT,optimize=True)
