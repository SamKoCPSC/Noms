import sys,os,random,math
from pathlib import Path
from math import sin,cos,pi,atan2,hypot,tau
import bpy, bmesh
from mathutils import Vector
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here))
import importlib, studio
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
small='draft' in args
white='fff3dc';dark='263c43';glass='476777';brass='e7ae4e';blue='1566b3';wood='9a5938';tile='ba5335';black='1f2b32';red='bf4132';mint='6daca2'
def B(x,y,z,w,d,h,c,b=.012,a=0,n='Block'):
    return studio.box(n,(x,y,z),(w,d,h),c,b,a)
def bar(a,b,w,c,depth=None,n='Beam'):
    v=Vector(b)-Vector(a)
    ob=studio.box(n,(Vector(a)+Vector(b))/2,(w,depth or w,v.length),c,min(.009,w*.16))
    ob.rotation_euler=v.to_track_quat('Z','Y').to_euler()
    return ob
def O(x,y,z,r,c,sy=1,sz=1):
    return studio.ball('Detail',(x,y,z),(r,r*sy,r*sz),c)
def R(a,b,r,c):
    return studio.rod('Pipe',a,b,r,c,10)
def D(x,y,z,r,h,c):
    return studio.disc('Cylinder',(x,y,z),r,h,c,32,.008)
def path(pts,r,c):
    studio.tube('Bent trim',pts,r,c)
def panel(points,c,t=.09,n='Panel'):
    me=bpy.data.meshes.new(n)
    me.from_pydata(points,[],[tuple(range(len(points)))])
    ob=studio.put(n,(0,0,0),me,c)
    if t:
        m=ob.modifiers.new('Thickness','SOLIDIFY')
        m.thickness=t;m.offset=0
        m=ob.modifiers.new('Soft edges','BEVEL');m.segments=2;m.width=.009
    return ob
def front(x,y,z,r,c,th=.045):
    ob=D(x,y,z,r,th,c);ob.rotation_euler.x=pi/2
def arch(x,y,z,r,c,w=.065):
    path([(x+r*cos(pi*i/32),y,z+r*sin(pi*i/32)) for i in range(33)],w,c)
def blocks(items,n):
    # Batch the brick courses into a single editable mesh.
    vs=[];fs=[];cols=[];inds=[]
    for x,y,z,w,d,h,c in items:
        if c not in cols: cols.append(c)
        k=len(vs)
        vs.extend((x+a*w*.5,y+b*d*.5,z+e*h*.5) for e in (-1,1) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1)))
        fs.extend(tuple(k+i for i in face) for face in ((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)))
        inds.extend([cols.index(c)]*6)
    m=bpy.data.meshes.new(n);m.from_pydata(vs,[],fs)
    for c in cols:m.materials.append(studio.mat(c))
    m.polygons.foreach_set('material_index',inds)
    return studio.put(n,(0,0,0),m)
def tone(c,f):
    return ''.join('%02x'%min(255,round(int(c[i:i+2],16)*f)) for i in (0,2,4))
def wall(x,y,w,d,h,c,finish='plain',z=0):
    B(x,y+d/2,z+h/2,w,d,h,c if finish!='brick' else tone(c,1.16),.018,n='Facade')
    items=[]
    for side in range(2):
        W=(w,d)[side]
        def plank(u,v,l,t,col):
            if side:items.append((x+w/2+.013,y+u,z+v,.03,l,t,col))
            else:items.append((x-w/2+u,y-.013,z+v,l,.03,t,col))
        if finish=='brick':
            rows=round(h/.147);dy=h/rows
            for j in range(rows):
                u=-.182*(j%2)
                while u<W:
                    a=max(0,u);b=min(W,u+.364)
                    if b-a>.015:plank((a+b)/2,dy*(j+.5),b-a-.009,dy-.009,tone(c,random.choice((.94,1,1,1.04,1.07))))
                    u+=.364
        if finish=='lap':
            rows=round(h/.17)
            for j in range(rows):plank(W/2,(j+.5)*h/rows,W,h/rows-.012,tone(c,1.08))
        if finish=='batten':
            for j in range(round(W/.165)):plank((j+.5)*W/round(W/.165),h/2,.038,h,tone(c,.81))
    if items:blocks(items,'Cladding')
def gable(x,y,w,d,z,h,c,f,trim,over=.26,ribs=True):
    # gable end facing the road
    for yy in (y,y+d):
        panel([(x-w/2,yy,z-.04),(x+w/2,yy,z-.04),(x,yy,z+h)],f,.10)
    for s in (-1,1):
        X=x+s*(w/2+over);Z=z-over*h*2/w
        a=y-over;b=y+d+over
        panel([(x,a,z+h),(X,a,Z),(X,b,Z),(x,b,z+h)],c,.135)
        bar((x,a-.045,z+h),(X,a-.045,Z),.124,trim,.156)
        bar((X,a,Z),(X,b,Z),.135,trim)
        if ribs:
            for i in range(1,round((b-a)/.33)):
                yy=a+i*.33
                R((x,yy,z+h+.065),(X,yy,Z+.065),.022,tone(c,1.18))
    R((x,a-.09,z+h+.063),(x,b,z+h+.063),.078,c)
def hip(x,y,w,d,z,h,c,trim,over=.3):
    a=x-w/2-over;b=x+w/2+over;l=y-over;r=y+d+over
    u=max(.08,(w-d)*.5);q=y+d/2
    low=[(a,l,z),(b,l,z),(b,r,z),(a,r,z)]
    high=[(x-u,q,z+h),(x+u,q,z+h)] 
    for i,j in enumerate((0,1,1,0)):
        e=low[i];k=low[(i+1)%4];A=high[j];F=high[1-j] if i%2==0 else A
        panel([e,k,F]+([A] if F!=A else []),c,.128)
        bar(e,k,.153,trim)
        R(e,A,.08,tone(c,1.12))
        for n in range(1,9):
            t=n/9
            p=Vector(e).lerp(Vector(A),t);v=Vector(k).lerp(Vector(F),t)
            p.z+=.062;v.z+=.062
            bar(p,v,.034,tone(c,.87))
    R(*high,.097,tone(c,1.12))
def lean(x,y,w,d,z,h,c,trim,over=.26):
    X=x-w/2;Y=x+w/2
    for yy in [y,y+d]:
        panel([(X,yy,z-.05),(Y,yy,z-.05),(Y,yy,z+max(h,0)+.01),(X,yy,z-min(h,0)+.01)],wallcol,.12)
    o=over;a=X-o;b=Y+o;l=y-o;r=y+d+o
    A=z-min(h,0)-h*o/w;Z=z+max(h,0)+h*o/w
    panel([(a,l,A),(b,l,Z),(b,r,Z),(a,r,A)],c,.155)
    bar((a,l-.05,A),(b,l-.05,Z),.185,trim)
    for xx,zz in ((a,A),(b,Z)):
        B(xx,(l+r)/2,zz,.118,r-l,.149,trim)
        if zz>z: B(X if xx==a else Y,y+d/2,(z+zz)*.5,.09,d,zz-z-.05,wallcol)
    for i in range(int(d/.39)+1):R((a,y+i*.39,A+.077),(b,y+i*.39,Z+.077),.023,trim)
def flat(x,y,w,d,z,c,trim,o=.16):
    B(x,y+d/2,z,w+o*2,d+o*2,.26,c,.025)
    B(x,y+d/2,z+.123,w+o*2+.04,d+o*2+.04,.055,trim)
def vent(x,y,z,r,trim):
    front(x,y,z,r,trim,.09);front(x,y-.06,z,r*.8,dark)
    for i in range(-2,3):
        B(x,y-.094,z+i*r*.24,2*r*(.64-(i*.24)**2)**.5,.026,.023,trim)
def chimney(x,y,z,c,trim):
    B(x,y,z-.96,.51,.65,1.94,c)
    for i in range(2):B(x,y,z-.12+i*.145,.62,.77,.081,trim)
    for s in (-1,1):D(x,y+.154*s,z+.113,.105,.205,tile)
def awning(x,y,z,w,d,c,striped=False,h=.32):
    n=max(2,round(w/.249)) if striped else 1
    for j in range(n):
        xx=x+(j-(n-1)/2)*w/n;col=c if j%2==0 else white
        ob=B(xx,y-d/2,z-h/2,w/n+.005,hypot(d,h),.079,col)
        ob.rotation_euler.x=atan2(h,d)
        B(xx,y-d,z-h-.065,w/n+.005,.06,.141,col)
        if striped:front(xx,y-d-.011,z-h-.122,w/n*.49,col,.06)
    for s in [-1,1]:
        X=x+s*(w*.5-.117);bar((X,y,z-h-.4),(X,y-d+.08,z-h-.02),.042,dark)
def rock(x,y,z,r,c,sz=1):
    if c not in meshes:
        m=bpy.data.meshes.new('Leaves')
        bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1);bm.to_mesh(m);bm.free()
        meshes[c]=m
    ob=studio.put('Foliage',(x,y,z),meshes[c],c)
    ob.rotation_euler.z=random.random()*6.28;ob.scale=(r,r*.91,r*sz)
def flower(x,y,z,r):
    O(x,y,z,r,random.choice([flowercol,white,'ffcd57']),1,.78)
def planter(x,y,z,w):
    B(x,y,z,w,.294,.196,wood)
    B(x,y,z+.09,w+.046,.321,.049,tone(wood,1.3))
    for j in range(11):
        X=x+w*(j-5)/11
        rock(X,y,z+.173,.119,'49764b')
        flower(X,y-.058,z+.241+random.random()*.074,.051)
def tree(x,y,s):
    R((x,y,-.05),(x+.162,y,2.65*s),.103*s,wood)
    for j in range(6):
        a=2.4*j
        p=(x+s*.54*sin(a),y+s*.56*cos(a),s*(2.39+.246*j))
        R((x,y,1.45*s),p,.059*s,wood)
        rock(*p,s*(.85+random.random()*.257),leaves[j%3],1.11)
    rock(x,y,3.72*s,s*1.04,leaves[2])
def bush(x,y,r,bloom=True):
    for i in range(5):
        a=tau*i/5
        rock(x+r*.44*cos(a),y+r*.5*sin(a),r*.42,r*random.uniform(.47,.67),random.choice(leaves))
    if bloom:
        for i in range(11):
            a=2.4*i
            flower(x+r*.77*cos(a),y+r*.77*sin(a),r*random.uniform(.59,1.054),random.uniform(.035,.066))
def tuft(x,y,r):
    for i in range(9):
        a=i*2.4;v=sin(a)*r;u=cos(a)*r;h=random.uniform(.92,2.26)*r
        panel([(x,y,.02),(x+u*.43-v*.23,y+v*.43+u*.23,h*.48),(x+u,y+v,h),(x+u*.43+v*.23,y+v*.43-u*.23,h*.48)],random.choice(leaves),0)
def setup(i):
    global scene,meshes,leaves,flowercol
    bpy.ops.wm.read_factory_settings(use_empty=True);importlib.reload(studio)
    scene=studio.scene;meshes={};random.seed(i*79)
    leaves=[['347459','5c9449','a1bb58'],['376e65','659c79','91b967'],['677632','a5ac3e','dabe4a'],['336955','51836c','77a68b']][(i-1)%4]
    flowercol=['f07760','ee85ab','fff3d4','f26652'][i%4]
    scene.world=bpy.data.worlds.new('Summer');scene.world.use_nodes=True
    sky=scene.world.node_tree.nodes['Background']
    sky.inputs[0].default_value=(.79,.888,1,1);sky.inputs[1].default_value=.83
    data=bpy.data.lights.new('Afternoon','SUN');data.energy=3.72;data.angle=.17;data.color=(1,.852,.684)
    ob=studio.put('Afternoon',(-5,-8,10),data)
    ob.rotation_euler=Vector((5,7,-10)).to_track_quat('-Z','Y').to_euler()
    camera=bpy.data.cameras.new('Concept');camera.type='ORTHO';camera.ortho_scale=15.92
    cam=studio.put('Street view',(8,-21,9.85),camera)
    cam.rotation_euler=(Vector((.289,.44,1.475))-cam.location).to_track_quat('-Z','Y').to_euler()
    scene.camera=cam
    scene.render.engine='CYCLES';scene.cycles.samples=2 if small else 5
    scene.cycles.use_denoising=True;scene.cycles.max_bounces=3;scene.cycles.diffuse_bounces=2
    scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast'
    scene.view_settings.exposure=.09
    scene.render.resolution_x=1200;scene.render.resolution_y=834;scene.render.resolution_percentage=46 if small else 100
    scene.render.image_settings.file_format='PNG'
    scene.render.filepath=str(here/('small' if small else 'renders')/f'{i:02d}.png')
    scene.render.threads_mode='FIXED';scene.render.threads=4
from math import sqrt
navy='113263'; cherry='df2928'; ivory='fff0cd'; coal='243038'; ochre='ffa827'; gray='c3cad1'; pine='17584b';marine='16669c'
pick=random.choice
def glow(c,p=1.5):return studio.mat(c,glow=p)
def label(s,x,y,z,width,c,face='ExtraBold',h=1,angle=0):
    if face not in fonts:
        fn='dejavu/DejaVuSerif-Bold.ttf' if face=='serif' else 'open-sans/OpenSans-'+face+'.ttf'
        fonts[face]=bpy.data.fonts.load('/usr/share/fonts/truetype/'+fn)
    ob=studio.text(s,(x,y,z),1,c,angle)
    ob.data.font=fonts[face];ob.data.resolution_u=6
    ob.data.extrude=.012;ob.data.bevel_depth=.002
    # Fit the sign by local bounds, independent of the face normal.
    mesh=bpy.data.meshes.new_from_object(ob)
    ww=max(p.co.x for p in mesh.vertices)-min(p.co.x for p in mesh.vertices)
    hh=max(p.co.y for p in mesh.vertices)-min(p.co.y for p in mesh.vertices)
    bpy.data.meshes.remove(mesh)
    ob.scale=(width/ww,min(width/ww*1.24,h/hh),.74)
    return ob
def pie(x,y,z,r):
    front(x,y,z,r,'cc5b1a',.072)
    front(x,y-.036,z,.9*r,'951b12')
    front(x,y-.059,z,.84*r,'ffbb35')
    for j in range(7):
        a=j*tau/7
        front(x+.59*r*cos(a),y-.078,z+.59*r*sin(a),r*.146,cherry,.034)
    front(x,y-.08,z,r*.154,cherry,.038)
    for j in range(8):
        a=j*tau/8+.13
        R((x,y-.106,z),(x+r*.98*cos(a),y-.106,z+r*.98*sin(a)),.015*r,'922710')
def sliceart(x,y,z,s,neon=False):
    c=glow('ff9c31',3) if neon else 'ffc03c'
    outline=glow('ffd675',3.7) if neon else 'ffad39'
    edge=glow('ff3c69',4) if neon else 'b3430e'
    pts=[(x+s*u,y,z+s*v) for u,v in [(-.51,.38),(-.33,.455),(-.12,.49),(.15,.51),(.36,.49),(.55,.45),(-.08,-.55)]]
    panel(pts,'372047' if neon else c,s*.085)
    path([(a,b-.05*s,d)for a,b,d in pts[-2:]+pts[:1]],.028*s,outline)
    path([(a,b-.07*s,d)for a,b,d in pts[:-1]],.076*s,edge)
    for u,v in [(-.218,.217),(.162,.265),(-.05,-.069)]:
        if neon:path([(x+s*(u+.092*cos(j*tau/24)),y-.079*s,z+s*(v+.092*sin(j*tau/24)))for j in range(25)],.019*s,edge)
        else:front(x+u*s,y-s*.082,z+v*s,.109*s,cherry,.04)
    for u,v in [(.243,-.023),(.097,-.246),(-.374,.127)]:
        path([(x+s*u,y-.04,z+s*(v+.073)),(x+s*u,y-.04,z+s*(v-.09))],s*.028,outline)
def poster(x,y,z,bg=cherry,w=.84):
    B(x,y,z,w+.05,.054,w*1.3+.05,ivory)
    B(x,y-.032,z,w,.02,w*1.3,bg)
    label('1,024',x,y-.06,z+.425*w,w*.82,ivory,h=.258*w)
    label('S L I C E S',x,y-.06,z+.205*w,w*.75,ivory,h=.089*w)
    pie(x,y-.067,z-.088*w,.218*w)
    label('ONE PIZZA',x,y-.059,z-.466*w,w*.79,ivory,h=.119*w)
def menu(x,y,c):
    for s in [-1,1]:
        bar((x+s*.347,y-.216,0),(x+s*.347,y,1.152),.056,wood)
        bar((x+s*.347,y+.345,0),(x+s*.347,y,1.152),.056,wood)
    poster(x,y-.136,.667,c,.646)
    B(x,y-.1,1.145,.831,.087,.065,wood)
def pot(x,y,s,c='bb623a'):
    studio.turn('Planter',(x,y,.01),[(0,s*.189),(.36*s,s*.25),(.414*s,.257*s)],c)
    D(x,y,.386*s,.27*s,.07*s,c)
    for j in range(7):
        a=tau*j/7
        rock(x+.14*s*cos(a),y+.14*s*sin(a),s*(.535+.164*random.random()),.157*s,pick(leaves),1.41)
        if j%2:flower(x+.19*s*cos(a),y+.19*s*sin(a),s*.805,.069*s)
    rock(x,y,.75*s,.175*s,leaves[1],1.41)
def boxes(x,y,z,n):
    for j in range(n):
        Z=z+.029+j*.06
        B(x,y,Z,.416,.397,.06,white,.006)
        B(x,y,Z+.015,.432,.402,.027,cherry,.005)
def scooter(x,y,col=cherry):
    for a in [-.54,.54]:
        Y=y;X=x+a
        front(X,Y,.246,.242,'202531',.138);front(X,Y-.025,.246,.155,gray,.136);front(X,Y-.084,.246,.105,coal);front(X,Y-.111,.246,.048,gray)
        path([(X+.263*cos(q*pi/16),Y-.063,.248+.268*sin(q*pi/16))for q in range(17)],.04,col)
    B(x,y,.299,.891,.284,.096,col,.042)
    B(x-.408,y,.487,.786,.384,.328,col,.135)
    B(x-.335,y,.706,.689,.355,.131,'32272a',.056)
    B(x+.277,y,.558,.144,.349,.624,col,.055).rotation_euler.y=.227
    R((x+.55,y,.24),(x+.29,y,.98),.044,gray)
    R((x+.311,y-.31,1.011),(x+.311,y+.31,1.011),.032,black)
    O(x+.365,y,1,.125,col,1.31,1)
    O(x+.462,y,1.01,.05,lit,2.14,1.7)
    R((x+.33,y-.2,.941),(x+.42,y-.25,1.231),.012,coal)
    front(x+.424,y-.246,1.231,.069,gray)
    B(x-.832,y,.874,.52,.464,.488,col,.042)
    B(x-.832,y,1.077,.551,.474,.04,white)
    sliceart(x-.839,y-.252,.865,.243)
    front(x-.71,y-.207,.498,.066,lit)
    R((x-.2,y,.276),(x-.249,y-.192,.006),.017,black)
def cafe(x,y,c,umbrella=False):
    D(x,y,.734,.464,.078,wood);D(x,y,.364,.052,.728,coal);D(x,y,.038,.27,.061,coal)
    for k in [-1,1]:
        X=x+.718*k
        D(X,y,.442,.242,.084,c)
        for s in [-1,1]:
            for t in [-1,1]:R((X+s*.135,y+t*.135,.433),(X+s*.164,y+t*.164,0),.024,coal)
            R((X+.173*k,y+.156*s,.423),(X+.222*k,y+.156*s,.857),.023,coal)
        B(X+.207*k,y,.762,.063,.419,.209,c,.025)
    if umbrella:
        R((x,y,.72),(x,y,2.556),.035,wood)
        for j in range(12):
            a=j*tau/12;b=(j+1)*tau/12
            col=c if j%2 else white
            p=(x+cos(a)*1.166,y+sin(a)*1.166,2.076);q=(x+cos(b)*1.166,y+sin(b)*1.166,2.076)
            panel([(x,y,2.502),p,q],col,.034)
            panel([p,q,(q[0],q[1],1.907),(p[0],p[1],1.907)],col,.022)
    else:boxes(x,y,.773,2)
def fest(a,b,count=14):
    pts=[tuple(Vector(a).lerp(Vector(b),j/count)-Vector((0,0,.21*sin(j*pi/count)))) for j in range(count+1)]
    path(pts,.014,black)
    for x,y,z in pts:O(x,y,z-.054,.048,lit,1,1.32)
def street():
    studio.group('Site • sidewalk and garden')
    B(0,1,-.393,80,80,.30,'98b763')
    B(0,-6.51,-.175,70,5.36,.133,'797e81')
    B(0,-1.925,-.134,70,3.921,.207,'a39682')
    for j in range(-8,9):
        for k in range(4):
            B(j*1.08,-.49-.957*k,-.052,1.07,.949,.099,pick(['e1d7bc','dbd0b9','dcd4c4']),.013)
        B(j*1.08,-3.848,-.072,1.071,.191,.16,'f5ebd7')
        if j%2:B(j*1.08,-5.922,-.103,1.065,.112,.012,'f8efcf')
    B(0,-4.178,-.103,55,.079,.012,'fae1a9')
    B(0,3.69,-.141,7.52,7.46,.274,'807560')
    for x,y,s in [(-5.86,2.4,1.22),(-6.13,6,1.36),(6.5,6.6,1.27),(7.3,3.15,.87),(-2,10.617,1.53),(1,11,1.47),(7,10,1.43)]:tree(x,y,s)
    for j in range(13):
        x=pick([1,-1])*(4.17+random.random()*2.25);bush(x,.697+random.random()*5,.42+.32*random.random(),False)
    for j in range(7):
        bush(4.14,.39+j*.904,.512,j%2==0)
    for k in [-1,1]:
        for j in range(8):
            tuft(k*(3.881+j*.255),.205,.168)
        bush(k*4.692,.14,.574)
    for j in range(7):rock(-8+j*2.35,15,.27,3.546,'819e74',1.283)
def window(x,y,z,w,h,c,side=False):
    def sub(u,v,t,l,d,a,k):
        if side:B(x+t,y+u,z+v,d,l,a,k)
        else:B(x+u,y-t,z+v,l,d,a,k)
    sub(0,0,0,w,.067,h,'233b47')
    sub(0,0,.041,w-.102,.067,h-.094,glass)
    for k in [-1,1]:
        sub(k*(w-.062)/2,0,.086,.079,.101,h+.03,c)
        sub(0,k*(h-.059)/2,.088,w,.095,.077,c)
    sub(0,-h/2,.121,w+.145,.19,.093,c)
    sub(0,.187*h,.084,w-.063,.044,.058,c)
    if side or w>1.75:sub(0,0,.092,.077,.067,h,c)
def body(c,frame,base,finish='plain',H=3.45):
    studio.group('Shop • 7.12 m frontage')
    wall(0,0,7.13,7.36,H,c,finish)
    B(0,3.683,.114,7.216,7.396,.228,base)
    B(0,-.034,.376,7.174,.085,.694,base)
    B(0,-.065,.719,7.257,.152,.085,frame)
    B(3.59,3.643,.56,.089,7.34,1.12,base)
    B(3.606,3.646,1.114,.1,7.38,.071,frame)
    for x,w in [(-2.812,1.273),(-1.501,1.342),(-.163,1.314),(2.639,1.625)]:
        window(x,-.091,1.594,w,1.717,frame)
    window(3.621,1.414,1.672,1.944,1.505,frame,True)
    B(3.659,1.402,.916,.18,2.137,.1,frame)
    # Door at the same offset as the pickup lobby.
    B(1.154,-.112,1.23,1.304,.156,2.46,frame)
    B(1.154,-.205,1.221,1.129,.04,1.977,glass)
    B(1.154,-.214,.12,1.24,.069,.23,frame)
    B(1.154,-.241,1.08,1.162,.064,.095,frame)
    B(1.154,-.213,2.326,1.272,.06,.195,frame)
    label('P U S H',1.154,-.282,1.084,.346,lit,h=.065)
    B(1.154,-.62,.013,1.379,.797,.024,coal)
    for a in [.887,1.308]:R((.774,-.23,a),(.774,-.342,a),.023,brass)
    R((.774,-.342,.884),(.774,-.342,1.308),.026,brass)
    for x in [-2.826,-1.501,-.163,2.626]:
        R((x,-.189,2.341),(x,-.189,1.984),.011,coal)
        studio.turn('Pendant',(x,-.19,1.927),[(0,.118),(.16,.034)],brass,16)
        O(x,-.173,1.926,.059,lit)
    for X in [-1.5,-.16,1.154,2.63]:
        y=-.227 if X==1.154 else -.168
        for x,w in [(X-.391,.133),(X-.212,.043)]:
            panel([(x,y,1.142),(x+w,y,1.142),(x+w+.433,y,1.876),(x+.433,y,1.876)],'496c79',0)
    for j in range(3):
        B(-1.48,-.199,1.281+j*.058,.691,.05,.026,ivory)
    label('PICKUP',-1.48,-.205,1.597,.893,lit,'ExtraBoldItalic',.202)
    poster(-2.813,-.211,1.431,cherry,.742)
    B(2.645,-.207,1.443,1.016,.052,.409,coal,.044)
    label('OPEN',2.645,-.246,1.448,.77,glow('ff552c',4.6),h=.264)
    B(2.645,-.249,1.268,.86,.022,.018,glow('4dcaff',3))
    for x in [-1.511,-.162]:
        B(x,-.181,.972,1.226,.029,.068,ivory)
        B(x,-.185,1.038,1.226,.029,.033,red)
def sign(z,bg,ink,edge,face='ExtraBoldItalic',y=-.229,w=6.833,logo=True,x=0,h=.875):
    B(x,y,z,w,.204,h,edge,.069)
    B(x,y-.105,z,w-.104,.054,h-.104,bg,.034)
    if logo:pie(x-w*.5+h*.62,y-.191,z,h*.367)
    label('JUST ONE MORE SLICE',x+(.242 if logo else 0),y-.162,z,w-(h*1.38 if logo else .47),ink,face,h*.574)
def canopy(w,y,z,c,edge,x=0,d=.85):
    B(x,y-d*.5,z,w,d,.149,c,.032)
    B(x,y-d,z,w+.02,.062,.063,edge,.013)
def rooftop(x,y,z):
    B(x,y,z+.29,1.344,1.006,.576,'a8b2ac',.034)
    B(x,y,z+.554,1.416,1.072,.082,'737f80')
    for j in range(6):B(x,y-.512,z+.117+j*.063,1.041,.032,.029,coal)
    D(x+1.355,y,z+.426,.156,.862,'a4abb0');D(x+1.355,y,z+.819,.217,.117,coal)
def style1():
    body('b7634c',navy,navy,'brick',3.711)
    flat(0,0,7.194,7.42,3.724,navy,cherry)
    # Recessed roof deck with clean parapet rim, brick oven chimney, and skylight.
    B(0,3.676,3.86,7.155,7.365,.07,"5b656e")
    for x in [-3.54,3.54]:
        B(x,3.68,3.95,.18,7.38,.16,navy,.016)
        B(x,3.68,4.04,.22,7.42,.045,ivory,.008)
    for y in [.08,7.28]:
        B(0,y,3.95,6.88,.18,.16,navy,.016)
        B(0,y,4.04,6.84,.22,.045,ivory,.008)
    chimney(1.75,4.95,5.08,'b7634c',ivory)
    # Framed roof skylight for interest from elevated village overview angles.
    B(-1.25,3.75,3.97,2.25,1.52,.18,navy,.022)
    B(-1.25,3.75,4.06,2.08,1.35,.045,glass,.008)
    for u in [-.68,0,.68]:
        B(-1.25+u,3.75,4.078,.065,1.34,.045,ivory,.008)
    B(-1.25,3.75,4.075,2.08,.065,.04,ivory,.008)
    for z,k in [(3.464,cherry),(3.526,white)]:
        B(0,-.075,z,7.275,.101,.058,k)
        B(3.624,3.633,z,.114,7.474,.061,k)
    sign(3.039,navy,lit,white,h=.839)
    awning(-1.467,-.105,2.661,4.21,.786,cherry,True,.244)
    awning(2.636,-.105,2.661,1.776,.785,cherry,True,.244)
    canopy(1.34,-.164,2.57,cherry,lit,1.154)
    for x in [.44,1.86]:
        B(x,-.19,1.82,.11,.20,.05,brass,.008)
        O(x,-.27,1.94,.075,lit,1,1.32)
    scooter(-2.22,-1.829);pot(-3.62,-1.05,.96,navy);pot(3.316,-.552,1,navy);menu(2.517,-1.298,navy)

    B(3.628,4.306,2.365,.095,3.46,1.51,white,.035)
    B(3.668,4.306,2.365,.075,3.348,1.398,navy,.025)
    label('PIZZA',3.726,4.306,2.387,2.866,lit,'ExtraBoldItalic',.795,pi/2)
def render(i):
    global lit,fonts,leaves,glass,flowercol
    setup(i)
    fonts={};lit=glow('fff4d4',1.095)
    leaves=['367659','599741','8cb94f'];flowercol='ff8153'
    random.seed(194)
    glass='315365'
    sc=studio.scene
    sc.camera.location=(7.704,-20.793,8.298)
    sc.camera.rotation_euler=(Vector((.24,1.484,2.148))-sc.camera.location).to_track_quat('-Z','Y').to_euler()
    sc.camera.data.ortho_scale=12.65
    if i in [3,4,5,6,7,10]:
        sc.camera.location.z+=.567;sc.camera.data.ortho_scale=13.58
    if i in [3,10]:
        sc.camera.location.z+=.45;sc.camera.data.ortho_scale=14.07
    sc.render.resolution_x=1280;sc.render.resolution_y=884
    sc.cycles.samples=2 if small else 4
    sc.cycles.max_bounces=3
    sc.render.resolution_percentage=52 if small else 100
    sc.view_settings.look='AgX - Medium High Contrast'
    street()
    globals()['style'+str(i)]()
    if not small:
        bpy.ops.file.pack_all()
        bpy.ops.wm.save_as_mainfile(filepath=str(here/'models'/f'{i:02d}.blend'),compress=True)
    bpy.ops.render.render(write_still=True)
exec((here/'styles.py').read_text())
render(int(args[0]))
