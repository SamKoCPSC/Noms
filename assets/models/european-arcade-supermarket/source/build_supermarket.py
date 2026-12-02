"""Rework the neighborhood grocery into approved concept 03. Blender 4.3+."""
from pathlib import Path
import ast
HERE=Path(__file__).resolve().parent
SHARED=HERE.parent.parent/'campsite-market-grocery'/'source'
for helper in ['diorama_common','scene_details','new_details']:
    code=(SHARED/(helper+'.py')).read_text()
    if helper=='scene_details':
        code=code.replace("o.location=(10,-14,10)","o.location=(14,-22,18)")
        code=code.replace("scene.view_settings.exposure=.15","scene.view_settings.exposure=-.20")
        code=code.replace("scene.render.threads=2","scene.render.threads=4")
        code=code.replace("scene.cycles.samples=64","scene.cycles.samples=48")
        code=code.replace("1400 if not night else 650,6","3500 if not night else 650,10")
        code=code.replace("1000 if not night else 700,5","2500 if not night else 700,9")
        code=code.replace("1200 if not night else 450,5","3500 if not night else 450,9")
        code=code.replace("scene.render.resolution_x=1600;scene.render.resolution_y=1400","scene.render.resolution_x=1900;scene.render.resolution_y=1700")
        code=code.replace("scene.render.resolution_percentage=65;scene.cycles.samples=24","scene.render.resolution_percentage=48;scene.cycles.samples=16")
    exec(compile(code,str(SHARED/(helper+'.py')),'exec'))

# Direct data primitives avoid operator-driven dependency updates for shelf stock.
def box(n,loc,dims,m,b=.02):
    x,y,z=[v/2 for v in dims]
    o=mesh(n,[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)],
           [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
    o.location=loc
    if b:bevel(o,b,2)
    return o

def cyl(n,loc,r,h,m,vertices=32):
    v=[(r*cos(i*2*pi/vertices),r*sin(i*2*pi/vertices),z) for z in [-h/2,h/2] for i in range(vertices)]
    f=[tuple(reversed(range(vertices))),tuple(range(vertices,vertices*2))]+[(i,(i+1)%vertices,(i+1)%vertices+vertices,i+vertices) for i in range(vertices)]
    o=mesh(n,v,f,m);o.location=loc;bevel(o,min(.004,h*.12),2);return smooth(o)

def uv(n,loc,sc,m,seg=20,rings=12):
    v=[(sin(pi*j/rings)*cos(2*pi*i/seg),sin(pi*j/rings)*sin(2*pi*i/seg),cos(pi*j/rings)) for j in range(rings+1) for i in range(seg)]
    f=[(j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i) for j in range(rings) for i in range(seg)]
    o=mesh(n,v,f,m);o.location=loc;o.scale=sc;return smooth(o)

def torus(n,loc,r,minor,m,rot=(0,0,0),steps=40):
    v=[((r+minor*cos(j*pi/4))*cos(i*2*pi/steps),(r+minor*cos(j*pi/4))*sin(i*2*pi/steps),minor*sin(j*pi/4)) for i in range(steps) for j in range(8)]
    f=[(i*8+j,((i+1)%steps)*8+j,((i+1)%steps)*8+(j+1)%8,i*8+(j+1)%8) for i in range(steps) for j in range(8)]
    o=mesh(n,v,f,m);o.location=loc;o.rotation_euler=rot;return smooth(o)

# Font labels are geometry in GLB, with no unnecessary extrusion on tiny print.
def text(n,words,loc,size=.12,mat='ivory',rot=(pi/2,0,0),align='CENTER'):
    d=bpy.data.curves.new(n,'FONT');d.body=words;d.align_x=align;d.size=size;d.resolution_u=2
    o=bpy.data.objects.new(n,d);COL.objects.link(o);o.parent=ROOT;o.location=loc;o.rotation_euler=rot;assign(o,mat);return o

OUT=HERE.parent
for folder in ['models','previews']:(OUT/folder).mkdir(exist_ok=True)
M['arcade']=material('Matte cream arcade plaster','#EADBC7',.9)
M['niche']=material('Warm recessed plaster','#D9C3A4',.93)
M['tileA']=material('Warm ivory limestone tile','#DFD4C1',.85)
M['tileB']=material('Subtle beige limestone tile','#D8CAB5',.86)
M['cheese']=material('Golden cheese rind','#DDB551',.82)
M['cheeseCut']=material('Pale cut cheese','#EDDC9B',.85)
M['ham']=material('Rose cured ham','#BE7C70',.82)
M['salami']=material('Salami cut face','#9E564D',.8)
M['riceBag']=material('Rice sack canvas','#C9BA95',.96)
W,D,H=13,12,5.3
collection('01 Rounded platform and limestone floor',offset=(0,0,0))
rounded_slab('Rounded supermarket foundation',(0,0,-.14),W+.18,D+.18,.28,.28,'oak2')
rounded_slab('Continuous floor grout bed',(0,0,.017),W,D,.05,.20,'creamPiping')
for i in range(16):
    for j in range(15):
        box('Individual limestone floor tile',(-W/2+(i+.5)*W/16,-D/2+(j+.5)*D/15,.059),(W/16-.012,D/15-.012,.032),'tileA' if (i+j)%3 else 'tileB',.004)
collection('02 Cream deli arcade and rear wall',offset=(0,-.6,.3))
box('Rear continuous niche wall',(0,6,H/2),(13.15,.15,H),'niche',.02)
box('Rear continuous cornice',(0,5.91,H-.035),(13.2,.28,.16),'arcade',.012)
# Three deeply outlined arches, each with a solid upper spandrel rather than a floating arch.
for x,w in [(-6.375,.25),(-2.15,.40),(2.15,.40),(6.375,.25)]:
    box('Arcade supporting pier',(x,5.87,2.60), (w,.18,5.20),'arcade',.008)
for cx,r in [(-4.3,1.95),(0,1.95),(4.3,1.95)]:
    spring=2.6;front=5.78;back=5.96
    # Strip mesh fills from the curved intrados to the wall crown.
    N=48;verts=[]
    for y in [front,back]:
        for i in range(N+1):
            a=pi-i*pi/N;x=cx+r*cos(a);z=spring+r*sin(a)
            verts.extend([(x,y,z),(x,y,H-.10)])
    L=2*(N+1);faces=[]
    for i in range(N):
        a=2*i
        faces += [(a,a+2,a+3,a+1),(L+a+1,L+a+3,L+a+2,L+a),(a,L+a,L+a+2,a+2)]
    faces += [(0,1,L+1,L),(2*N,L+2*N,L+2*N+1,2*N+1)]
    mesh('Solid arched plaster spandrel',verts,faces,'arcade')
    curve('Soft raised arch molding',[(cx+r*cos(pi-i*pi/64),front-.015,spring+r*sin(pi-i*pi/64)) for i in range(65)],.026,'ivory',poly=True)
box('Rear oak skirting',(0,5.87,.19),(13,.055,.24),'oak2',.006)
collection('03 Asian pantry wall',offset=(.6,0,.2))
box('Left continuous cutaway wall',(-6.5,0,H/2),(.16,12,H),'arcade',.02)
box('Left sage department panel',(-6.39,1.0,2.70),(.045,9.2,4.68),'sageDark',.018)
box('Left top cream coping',(-6.49,0,H-.035),(.25,12,.16),'arcade',.012)
text('Asian pantry large wall lettering','ASIAN PANTRY',(-6.355,.90,4.25),.40,'paper',rot=(pi/2,0,pi/2))
text('Asian pantry subheading','RICE  /  NOODLES  /  TEA',(-6.351,.90,3.88),.13,'paper',rot=(pi/2,0,pi/2))

# Fittings use local front=-Y; rotating +90 degrees faces them into the room.
# Artwork stays as editable curves and type, including in the daylight export.
M['labelInk'] = material('Pantry print • pine ink', '#203E35', .9)
M['lightPrint'] = material('Pantry print • warm ivory', '#FAF2DA', .9)
for key in ('labelInk', 'lightPrint'):
    M[key]['preserve_artwork'] = True


def rice_sack(x, z, title, color):
    # Broad shoulders pinch into a flat folded seam above an oval belly.
    profile = [(0, .105, .09), (.036, .146, .139), (.21, .155, .149),
               (.34, .142, .12), (.396, .127, .025), (.416, .132, .009)]
    sides = 20
    verts = [(x + rx*cos(a), ry*sin(a), z+h)
             for h, rx, ry in profile for a in (i*2*pi/sides for i in range(sides))]
    faces = [(j*sides+i, j*sides+(i+1)%sides, (j+1)*sides+(i+1)%sides, (j+1)*sides+i)
             for j in range(len(profile)-1) for i in range(sides)]
    faces += [tuple(reversed(range(sides))), tuple(range(len(verts)-sides, len(verts)))]
    smooth(mesh('Canvas rice sack', verts, faces, 'riceBag'))
    box('Rice sack folded binding', (x, 0, z+.409), (.274, .025, .031), color, .005)
    stitches = [(x-.123+i*.017, -.014 if i%2 else -.017, z+.408+(.004 if i%2 else -.004))
                for i in range(15)]
    curve('Chain stitch across rice sack', stitches, .0027, 'paper', poly=True)
    box('Rice sack sewn patch', (x, -.143, z+.21), (.197, .011, .132), color, .008)
    text('Rice variety', title, (x, -.150, z+.219), .034, 'lightPrint')
    text('Rice sack weight', 'RICE  /  1 kg', (x, -.151, z+.17), .022, 'lightPrint')


def noodle_carton(x, z):
    # A recessed pocket shows actual noodle folds through a clear front panel.
    w, depth, height = .285, .25, .42
    box('Udon carton back', (x, .06, z+height/2), (w, .13, height), 'bookCream', .007)
    for sign in (-1, 1):
        box('Udon carton side', (x+sign*.131, -.057, z+.21), (.023, .134, height), 'clay', .003)
    box('Udon printed header', (x, -.059, z+.352), (w, .134, .136), 'clay', .004)
    box('Udon folded carton foot', (x, -.059, z+.043), (w, .134, .086), 'clay', .004)
    box('Udon clear window', (x, -.122, z+.185), (.24, .002, .205), 'glass', 0)
    for layer in range(2):
        for row in range(4):
            points = [(x-.103+j*.017, -.035-layer*.042, z+.108+row*.040+.013*sin(j*.86+row+layer))
                      for j in range(13)]
            curve('Udon folded noodle', points, .0105, 'dough', poly=True)
    text('Udon header', 'UDON', (x, -.128, z+.342), .061, 'lightPrint')
    text('Udon noodle weight', 'WHEAT   /   250 g', (x, -.128, z+.033), .022, 'lightPrint')


def tea_caddy(x, z, title, color):
    box('Tea caddy enamel body', (x, 0, z+.16), (.268, .234, .319), color, .026)
    box('Tea caddy slip lid', (x, 0, z+.326), (.280, .245, .033), 'brass', .012)
    text('Tea caddy blend', title, (x, -.119, z+.082), .041, 'lightPrint')
    # A sprig with paired, pointed leaves is printed above the blend name.
    curve('Tea caddy sprig', [(x-.047,-.120,z+.15),(x,-.120,z+.207),(x+.048,-.120,z+.259)],
          .003, 'lightPrint', poly=True)
    for i in range(3):
        xx, zz = x-.031+i*.026, z+.172+i*.028
        for side in (-1, 1):
            leaf = [(xx,-.121,zz), (xx+.022*side,-.121,zz+.008),
                    (xx+.044*side,-.121,zz+.035),(xx+.013*side,-.121,zz+.027)]
            mesh('Tea caddy botanical print', leaf, [(0,1,2,3)], 'lightPrint')


def soy_bottle(x, z, light):
    r, h = (.087, .415) if light else (.110, .345)
    label, cap = ('SHOYU', 'red') if light else ('TAMARI', 'sageDark')
    profile = [(0,0),(.84*r,0),(r,.016),(r,h*.64),(.79*r,h*.72),(.45*r,h*.78),
               (.42*r,h*.92),(0,h*.92)]
    lathe('Soy cruet • '+label, (x,0,z), profile, 'beefCrust', 24)
    cyl('Soy cruet cap', (x,0,z+h*.954), r*.51, h*.10, cap, 20)
    box('Soy vertical label', (x,-r,z+h*.39), (r*1.47,.006,h*.40), 'paper', .007)
    text('Soy variety', label, (x,-r-.004,z+h*.43), .026, 'labelInk')
    text('Soy brew style', 'LIGHT' if light else 'DARK', (x,-r-.005,z+h*.30), .019, 'labelInk')


def asian_shelves():
    width=6.6
    box('Asian shelving solid back',(0,.31,1.75),(width,.06,3.2),'oak2',.012)
    box('Asian bookcase top canopy',(0,0,3.40),(6.68,.78,.06),'oak3',.01)
    for x in [-3.3,-1.1,1.1,3.3]:box('Asian shelving upright',(x,0,1.75),(.075,.72,3.25),'oak',.012)
    for z in [.18,.86,1.54,2.22,2.90]:
        box('Asian pantry shelf',(0,0,z),(width,.77,.065),'oak3',.009)
        box('Asian shelf price strip',(0,-.398,z),(width,.026,.065),'sage',.004)
    for row,z in enumerate([.215,.895,1.575,2.255]):
        for i in range(18):
            x=-3.10+i*.363
            if row == 0:
                title, color = (('JASMINE','teal'),('BROWN','rust'),('SUSHI','sageDark'))[i//6]
                rice_sack(x, z, title, color)
            elif row == 1:
                soy_bottle(x, z, i//3%2 == 0)
            elif (row == 2 and i < 12) or (row == 3 and i < 6):
                noodle_carton(x, z)
            else:
                title, color = ('SENCHA','teal') if i//3%2 else ('OOLONG','plum')
                tea_caddy(x, z, title, color)
    for i in range(9):
        x=-3+i*.74
        pack('Top shelf Asian biscuits',x,0,2.935,.38,.30,.38,['clay','sageLight','honey'][i%3],['MOCHI','RICE CRACKERS','TEA'][i%3])
collection('04 Stocked Asian pantry shelving',start=35,end=80)
local_group('Asian pantry fixture',(-5.99,1.10,0),pi/2,asian_shelves)
collection('05 Rice sacks and bamboo steamers',start=70,end=105)
for i in range(3):
    pill('Large rice sack',(-5.22,-2.65+i*.53,.38),(.52,.42,.62),'riceBag')
    text('Large rice sack print','RICE\n5 kg',(-4.945,-2.65+i*.53,.37),.09,'ink',rot=(pi/2,0,pi/2))
for x,y in [(-5.95,-1.4),(-5.95,-.7)]:
    for j in range(3):steamer('Bamboo steamer merchandise',x,y,3.43+j*.14,.23,False)

def shelf_package(product):
    title, kind, color, size, _ = product
    if kind in ('tin', 'tub', 'jar', 'bottle'):
        radius, height = {'tin':(.119,.28), 'tub':(.138,.33),
                          'jar':(.117,.23), 'bottle':(.104,.39)}[kind]
        shoulder = height*(.68 if kind == 'bottle' else .83)
        neck = radius*{'tin':1, 'tub':1, 'bottle':.44, 'jar':.85}[kind]
        profile = [(0,0),(radius*.94,0),(radius,.012),(radius,shoulder),
                   (neck,height-.046),(neck,height-.026),(0,height-.026)]
        lathe(title+' body',(0,0,0),profile,color,24)
        metal = 'steel' if kind in ('tin','bottle') else 'bookCream'
        cyl(title+' rimmed lid',(0,0,height-.024),neck+.004,.048,metal,24)
        if kind == 'tin':
            cyl(title+' rolled foot',(0,0,.009),radius+.001,.018,'steel',24)
        # Wrap the paper band around the jar and bend the front type to match.
        label_z = shoulder*.53
        band_r = radius+.001
        lathe(title+' paper band',(0,0,label_z),[(band_r,-.051),(band_r,.051)],'lightPrint',24)
        label_r = band_r+.001
        type_size = min(.045,.27/len(title.upper())*1.5)
        label = text('Shelf pack • '+title,title.upper(),(0,-label_r,label_z-.008),type_size,'labelInk')
        # A tangent plane floats off a curved jar at the ends of long words.
        # Wrap the evaluated lettering to the polygonal band and keep the
        # shelf ticket itself as editable type.
        dg = bpy.context.evaluated_depsgraph_get()
        lettering = bpy.data.meshes.new_from_object(label.evaluated_get(dg),depsgraph=dg)
        for v in lettering.vertices:
            a = v.co.x / label_r
            sector = 2*pi/24
            surface = band_r*cos(sector/2)/cos(a % sector-sector/2)+.001
            v.co.x, v.co.y, v.co.z = surface*sin(a), -surface*cos(a), label_z-.008+v.co.y
        obj = bpy.data.objects.new('Curved pack print • '+title,lettering)
        COL.objects.link(obj)
        obj.parent = ROOT
        bpy.data.objects.remove(label,do_unlink=True)
        return

    height = {'sack':.354,'pouch':.325,'carton':.387}[kind]
    if kind == 'carton':
        front = .109
        box(title+' paperboard carton',(0,0,height/2),(.307,2*front,height),color,.007)
        box(title+' folded top flap',(0,.012,height+.001),(.289,.082,.002),'bookCream',.001)
    else:
        # Eight-sided gussets hold a broad printable face below the folded seal.
        front = .104 if kind == 'sack' else .091
        width = .151 if kind == 'sack' else .163
        layers = [(0,.86,.72),(.036,1,1),(.218,1,1),
                  (height-.042,.93,.36),(height-.018,1,.075)]
        verts = []
        for z,sw,sd in layers:
            w,d = width*sw,front*sd
            verts.extend((a*w,b*d,z) for a,b in
                         ((-.85,-1),(.85,-1),(1,-.57),(1,.57),(.85,1),(-.85,1),(-1,.57),(-1,-.57)))
        faces = [tuple(reversed(range(8))),tuple(range(len(verts)-8,len(verts)))]
        faces += [(k+i,k+(i+1)%8,k+8+(i+1)%8,k+8+i)
                  for k in range(0,len(verts)-8,8) for i in range(8)]
        mesh(title+' gusseted pack',verts,faces,color)
        box(title+' top seal',(0,0,height-.009),(2*width,.018,.018),'bookCream',.002)
    box(title+' printed panel',(0,-front-.001,.137),(.251,.002,.137),'lightPrint',0)
    box(title+' label rule',(0,-front-.0024,.109),(.184,.0006,.003),color,0)
    text('Shelf pack • '+title,title.upper(),(0,-front-.003,.146),
         min(.047,.38/len(title)), 'labelInk')
    text('Shelf pack size',size,(0,-front-.003,.089),.026,'labelInk')


# Door bays, ordered from the bottom shelf upwards. A single item record feeds
# both the package artwork and its shelf-edge ticket.
CHILLED_STOCK = (
    (('Whole milk','gable','teal','1 L','3.60'), ('Two percent','gable','sky','1 L','3.40'),
     ('Oat milk','gable','honey','1 L','4.20'), ('Buttermilk','gable','sageDark','1 L','3.90')),
    (('Greek yogurt','jar','mist','500 g','4.80'), ('Plain kefir','bottle','teal','500 ml','3.70'),
     ('Berry yogurt','jar','grape','350 g','4.10'), ('Whipping cream','gable','plum','500 ml','4.50')),
    (('Orange juice','bottle','orange','750 ml','4.60'), ('Apple juice','bottle','honey','750 ml','4.20'),
     ('Grape juice','bottle','grape','750 ml','4.90'), ('Pear nectar','bottle','sageLight','500 ml','4.40')),
    (('Ginger ale','tin','honey','355 ml','1.80'), ('Cherry soda','bottle','clay','330 ml','2.30'),
     ('Lime soda','tin','sageLight','355 ml','1.90'), ('Cola','bottle','bookRust','330 ml','2.20')),
)
FROZEN_STOCK = (
    (('Pork bao','pouch','clay','6 buns','6.40'), ('Sesame bao','pouch','plum','6 buns','5.90'),
     ('Veggie bao','pouch','sageLight','6 buns','6.10'), ('Custard bao','pouch','honey','4 buns','5.40')),
    (('Pork gyoza','tray','clay','12 pcs','7.50'), ('Prawn gyoza','tray','teal','10 pcs','8.20'),
     ('Veggie gyoza','tray','sageDark','12 pcs','6.60'), ('Chicken gyoza','tray','honey','12 pcs','7.10')),
)


def gable_carton(title, color, size):
    w,d = .107,.092
    shoulder, peak = (.243,.310) if size=='500 ml' else (.306,.390)
    outline = [(-w,-d),(w,-d),(w,d),(-w,d)]
    verts = [(x,y,z) for z in (0,shoulder) for x,y in outline]
    verts += [(-w,0,peak),(w,0,peak),(-w+.021,0,shoulder+.017),(w-.021,0,shoulder+.017)]
    faces = [(3,2,1,0)]+[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)]
    faces += [(4,5,9,8),(6,7,8,9),(5,6,11),(6,9,11),(9,5,11),
              (7,4,10),(4,8,10),(8,7,10)]
    mesh('Gable carton • '+title,verts,faces,'paper')
    box('Pinched carton seam',(0,0,peak+.008),(w*2,.010,.017),color,.002)
    box('Dairy printed band',(0,-d-.001,shoulder*.55),(w*1.94,.002,shoulder*.53),color,.001)
    ink = 'lightPrint' if color in ('sageDark', 'plum') else 'labelInk'
    text('Dairy variety',title.upper(),(0,-d-.0027,shoulder*.55),min(.037,.296/len(title)),ink)
    text('Dairy measure',size,(0,-d-.0027,shoulder*.35),.028,ink)


def gyoza_carton(title, color, size):
    box('Frozen gyoza tray sleeve',(0,0,.087),(.338,.208,.174),color,.010)
    box('Gyoza cream panel',(0,-.104,.086),(.304,.004,.142),'lightPrint',.004)
    # Half-moon dumpling and forked pleats printed on the sleeve.
    front = -.107
    cx = -.097
    arc = [(cx+.045*cos(a*pi/12),front,.084+.043*sin(a*pi/12)) for a in range(13)]
    curve('Dumpling outline',arc+[(cx,front,.073),arc[0]],.0026,color,poly=True)
    for j in (3,5,7,9):
        x,_,z = arc[j]
        curve('Gyoza printed pleat',[(x,front,z),(x-.007,front,z-.015)],.0017,color,poly=True)
    text('Gyoza variety',title.upper(),(.049,front,.092),.026,'labelInk')
    text('Gyoza count',size,(.049,front,.049),.025,'labelInk')


def stock_cold_shelf(x, width, level, product, row):
    title,kind,color,size,price = product
    count = 2 if kind in ('pouch','tray') else 3
    def package():
        if kind=='gable':
            gable_carton(title,color,size)
        elif kind=='tray':
            gyoza_carton(title,color,size)
        else:
            shelf_package(product)
    for facing in range(count):
        xx = x+(facing-(count-1)/2)*width/(count+.45)
        local_group('Chilled facing • '+title,(xx,-.065+.025*((facing+row)%3),level+.0175),0,package)
    box('Cold shelf label rail',(x,-.301,level-.013),(width-.096,.016,.066),'sageDark',.003)
    box('Cold price ticket',(x,-.311,level-.013),(.60,.004,.065),'lightPrint',.002)
    text('Cold ticket • '+title,title.upper(),(x-.282,-.314,level-.026),.035,'labelInk',align='LEFT')
    text('Cold price • '+title,'$'+price,(x+.282,-.314,level-.027),.042,'labelInk',align='RIGHT')


def refrigerator(width,doors,kind):
    box('Cold case insulated backing',(0,.32,1.53),(width,.08,2.92),'sageDark',.016)
    box('Cold case interior',(0,.265,1.50),(width-.12,.025,2.66),'ivory',.008)
    for x in [-width/2,width/2]:box('Cold case side casing',(x,0,1.53),(.075,.78,2.92),'steelDark',.012)
    for z in [.12,2.96]:box('Cold case top base',(0,0,z),(width,.78,.09),'sageDark',.012)
    for z in [.28,.86,1.44,2.02]:box('Cold case white shelf',(0,0,z),(width-.10,.60,.035),'ivory',.006)
    dw=width/doors
    for i in range(doors):
        x=-width/2+(i+.5)*dw
        box('Transparent refrigerator door',(x,-.410,1.55),(dw-.07,.012,2.52),'glass',.002)
        for xx in [x-dw/2+.029,x+dw/2-.029]:box('Refrigerator door stile',(xx,-.43,1.55),(.056,.045,2.60),'steelDark',.006)
        for z in [.25,2.85]:box('Refrigerator door rail',(x,-.43,z),(dw,.045,.035),'steelDark',.006)
        handle_x = x+dw/2-.029
        for z in (1.045,1.995):
            box('Handle mounting shoe',(handle_x,-.454,z),(.049,.014,.066),'steelDark',.004)
            rod('Handle mounting post',(handle_x,-.457,z),(handle_x,-.530,z),.014,'steel',16)
        rod('Refrigerator door attached handle',(handle_x,-.530,1.02),(handle_x,-.530,2.02),.017,'steel')
        stock = FROZEN_STOCK if kind=='DUMPLINGS' else CHILLED_STOCK
        for row,(level,product) in enumerate(zip((.28,.86,1.44,2.02),stock[i])):
            stock_cold_shelf(x,dw,level,product,row)
    box('Cold case department header',(0,-.37,3.10),(width+.10,.16,.30),'sageDark',.015)
    text('Cold department title',kind,(0,-.457,3.07),.17,'paper')
collection('06 Dairy and beverages refrigerator bank',start=42,end=90)
local_group('Rear dairy refrigerator',(3.80,5.32,0),0,lambda:refrigerator(4.2,4,'DAIRY  /  BEVERAGES'))
collection('07 Asian frozen dumpling case',start=44,end=91)
local_group('Asian freezer fixture',(-5.99,-4.30,0),pi/2,lambda:refrigerator(1.80,2,'DUMPLINGS'))

collection('08 Deli back counter and pantry',start=40,end=85)
box('Deli preparation base',(-2.65,5.30,.62),(5.3,.70,1.10),'oak2',.025)
box('Deli preparation stone top',(-2.65,5.30,1.20),(5.42,.80,.08),'stone',.015)
for x in [-4.6,-3.7,-2.8,-1.9,-1]:
    box('Deli preparation cupboard door',(x,4.94,.64),(.84,.025,.91),'oak3',.012)
    rod('Deli cupboard brass pull',(x+.23,4.91,.72),(x+.23,4.91,.93),.012,'brass')
for x in [-4.7,-.65]:
    for z in [2.22,2.91]:
        box('Deli wall pantry shelf',(x,5.53,z),(1.20,.39,.05),'oak3',.008)
        for i in range(4):bottle('Deli olive oil bottle',x-.43+i*.28,5.52,z+.03,'sageDark',.39,.08,'OLIVE')
rod('Charcuterie hanging rail',(-3.8,5.49,3.20),(-1.7,5.49,3.20),.026,'steelDark')
for i in range(5):
    x=-3.65+i*.44
    curve('Attached charcuterie hook',[(x,5.49,3.23),(x,5.42,3.26),(x,5.42,3.02)],.009,'steel')
    uv('Hanging cured ham',(x,5.42,2.69),(.14,.13,.32),'beefCrust',20,14)
    uv('Hanging ham tied neck',(x,5.42,2.98),(.055,.055,.09),'fat',16,8)
text('Large deli wall lettering','DELI',(-2.65,5.755,4.83),.45,'ink')
text('Deli wall subheading','CHEESE  /  CHARCUTERIE  /  OLIVES',(-2.65,5.75,4.59),.115,'ink')

M['wax'] = material('Gouda • oxblood wax', '#963C38', .62)


def wheel_sector(name, x, y, z, radius, height, start, sweep, rind, paste, scallop=0):
    # Each cap has its own center, so wide wheels retain an actual missing wedge.
    steps = max(7, round(40 * sweep / 360))
    ring = []
    for j in range(steps + 1):
        angle = math.radians(start + sweep * j / steps)
        r = radius * (1 + scallop * cos(11 * angle))
        ring.append((x + r*cos(angle), y + r*sin(angle)))
    outline = [(x, y), *ring]
    count = len(outline)
    verts = [(px, py, zz) for zz in [z, z + height] for px, py in outline]
    faces = []
    for j in range(1, count - 1):
        faces.extend([(0, j + 1, j), (count, count + j, count + j + 1)])
    for j in range(count):
        k = (j + 1) % count
        faces.append((j, k, count + k, count + j))
    obj = mesh(name, verts, faces, rind)
    obj.data.materials.append(M[paste])
    for i in (len(faces) - count, len(faces) - 1):
        obj.data.polygons[i].material_index = 1
    bevel(obj, .006, 2)


def deli_prep_station():
    # All equipment sits on the stone top at 1.24 m, behind the serving case.
    x, y, z = -3.74, 5.25, 1.24
    rounded_slab('Scale enamel foot', (x,y,z+.043), .59,.43,.086,.06,'sageDark')
    box('Scale pedestal', (x,y,z+.288), (.223,.205,.436), 'sageDark', .031)
    dial = cyl('Scale brass housing', (x,y-.082,z+.295), .202,.143,'brass', 48)
    dial.rotation_euler.x = pi/2
    dial = cyl('Scale ivory dial', (x,y-.159,z+.295), .182,.012,'paper', 48)
    dial.rotation_euler.x = pi/2
    torus('Scale rolled brass bezel', (x,y-.169,z+.295), .182,.009,'brass', rot=(pi/2,0,0))
    for i in range(25):
        a = (225-i*270/24)*pi/180
        inner = .138 if i%4==0 else .154
        def mark(r):
            return (x+r*cos(a), y-.169, z+.295+r*sin(a))
        curve('Scale dial graduation', [mark(inner), mark(.166)], .0025, 'labelInk', poly=True)
        if i%4==0:
            xx, yy, zz = mark(.116)
            text('Scale dial number', str(i//4), (xx,yy-.001,zz-.010), .027, 'labelInk')
    curve('Scale vermilion pointer', [(x+.016,y-.177,z+.31),(x-.096,y-.177,z+.194)], .004, 'clay', poly=True)
    hub = cyl('Scale needle pin', (x,y-.18,z+.295), .014,.010,'brass',16)
    hub.rotation_euler.x = pi/2
    text('Scale dial units', 'kg', (x,y-.169,z+.239), .027, 'labelInk')
    lathe('Scale shallow weighing pan', (x,y,z+.512), [(0,0),(.13,0),(.24,.033),(.283,.066),
          (.281,.075),(.27,.074),(.232,.045),(.127,.013),(0,.013)], 'steel', 40, (1,.76,1))

    x, y = -2.58, 5.24
    rounded_slab('Deli maple wrapping board', (x,y,z+.017), .83,.50,.034,.035,'oak3')
    sheet_z = z+.038
    paper = mesh('Opened sheet of butcher paper',
                 [(x+dx,y+dy,sheet_z+dz) for dx,dy,dz in
                  [(-.28,-.18,.015),(.18,-.204,.008),(.31,-.10,.02),(.264,.16,.012),
                   (.11,.197,.036),(-.245,.18,.044),(-.31,.04,.016),(0,0,0)]],
                 [(7,i,(i+1)%7) for i in range(7)], 'paper')
    paper.modifiers.new('Paper edge','SOLIDIFY').thickness = .002
    wheel_sector('Prep Gouda • partly wrapped wedge', x+.025,y-.105,sheet_z+.003,.251,.122,56,69,'wax','cheeseCut')
    folds = [(x-.091,y+.126,sheet_z+.003),(x+.175,y+.14,sheet_z+.010),
             (x+.109,y+.086,sheet_z+.143),(x+.038,y+.037,sheet_z+.139),
             (x-.037,y+.068,sheet_z+.136)]
    flap = mesh('Gouda folded paper flap',folds,[(0,1,2),(0,2,4),(4,2,3)],'paper')
    flap.modifiers.new('Folded wrapper edge','SOLIDIFY').thickness=.002
    x = -1.48
    for sign in (-1,1):
        box('Paper dispenser foot',(x+sign*.348,y,z+.028),(.07,.33,.056),'sageDark',.012)
        box('Paper dispenser upright',(x+sign*.348,y+.045,z+.153),(.045,.056,.255),'sageDark',.010)
    def spindle(name, radius, length, mat):
        obj=cyl(name,(x,y+.045,z+.257),radius,length,mat,36)
        obj.rotation_euler.y=pi/2
    spindle('Butcher paper steel spindle',.017,.766,'steel')
    spindle('Butcher paper kraft core',.047,.665,'oak2')
    spindle('Butcher paper roll',.132,.625,'paper')
    verts=[(x+dx,y+dy,z+h) for dy,h in [(-.083,.280),(-.097,.229),(-.142,.115),(-.187,.061)]
           for dx in (-.31,.31)]
    mesh('Butcher paper unrolled end',verts,[(i,i+1,i+3,i+2) for i in (0,2,4)],'paper')


deli_prep_station()

collection('09 Glazed European deli service counter',start=50,end=95)
DX,DY=-2.6,3.23
box('Deli recessed plinth',(DX,DY,.20),(5.25,1.06,.25),'walnut2',.02)
box('Deli oak cabinet',(DX,DY,.62),(5.45,1.15,.72),'oak3',.025)
for i in range(45):box('Deli cabinet fluted front',(DX-2.62+i*.119,DY-.585,.65),(.065,.025,.65),'oak2',.009)
box('Deli chilled display bed',(DX,DY,1.04),(5.40,1.10,.10),'ivory',.014)
# Sloped glazing: constant-thickness solid panel, joined to transparent end cheeks.
angle=-.22
o=box('Sloping deli front glass',(DX,DY-.47,1.43),(5.36,.014,.76),'glass',.002);o.rotation_euler.x=angle
box('Deli glass top',(DX,DY+.03,1.80),(5.38,.95,.014),'glass',.002)
for x in [DX-2.70,DX+2.70]:
    pts=[(x,DY-.55,1.06),(x,DY-.39,1.80),(x,DY+.50,1.80),(x,DY+.50,1.06)]
    o=mesh('Deli transparent end cheek',pts,[(0,1,2,3)],'glass');o.modifiers.new('Glass thickness','SOLIDIFY').thickness=.012
    rod('Deli rear glass support',(x,DY+.50,1.06),(x,DY+.50,1.80),.021,'steel')
rod('Deli front top rail',(DX-2.70,DY-.39,1.80),(DX+2.70,DY-.39,1.80),.016,'steel')
box('Deli staff service ledge',(DX,DY+.59,1.11),(5.5,.25,.06),'stone',.012)
# Price tickets are editable type. Keep their ink crisp in the village light bake.
M['ticketInk'] = material('Deli price card • forest ink', '#203C32', .9)
M['ticketInk']['preserve_artwork'] = True
M['brieRind'] = material('Brie • bloomy rind', '#F0E8D8', .95)
M['briePaste'] = material('Brie • buttercream paste', '#E1C882', .78)
M['cheddar'] = material('Clothbound cheddar • ochre paste', '#DFA54F', .83)
M['lean'] = material('Soppressata • peppered lean', '#9B4846', .8)
M['prosciutto'] = material('Prosciutto • rose lean', '#C97771', .8)
M['mortadella'] = material('Mortadella • blush pink', '#DB9890', .82)
M['marble'] = material('Charcuterie • ivory fat', '#E8CCAF', .86)


def folded_slice(name, x, y, z, width, length, phase, lean, fat_edge):
    # A thin ribbon lifted into two loose folds, with a continuous band of fat.
    def surface(t, f):
        taper = .06 + .94 * sin(pi*t)**.57
        xx = (f - .5) * width * taper
        ripple = .5 + .5 * cos(2.8*pi*t + phase + 1.65*f)
        return (x + xx + .014*sin(2*pi*t + phase),
                y + length*(t - .5) + .012*cos(pi*f),
                z + .006 + .087*ripple + .014*(2*f-1)**2)

    fractions = [0, .13, .42, .74, 1]
    verts = [surface(j/16, f) for j in range(17) for f in fractions]
    faces = []
    for j in range(16):
        for col in range(4):
            i = 5*j + col
            faces.append((i, i + 1, i + 6, i + 5))
    obj = mesh(name, verts, faces, lean)
    obj.data.materials.append(M[fat_edge])
    for poly in obj.data.polygons:
        poly.material_index = int(poly.index % 4 == 0)
        poly.use_smooth = True
    obj.modifiers.new('Paper-thin folded edge', 'SOLIDIFY').thickness = .003
    if lean == 'mortadella':
        # Press the pistachios into the same wavy surface as the slice.
        for t, f in [(.18, .63), (.37, .38), (.55, .70), (.73, .51), (.84, .26)]:
            px, py, pz = surface(t, f)
            uv('Mortadella • pistachio', (px, py, pz+.001), (.012, .009, .004), 'avocado', 8, 5)


def deli_ticket(x, y, title, price):
    # The brass backplate mounts to the front lip of the refrigerated case.
    box('Deli ticket brass backplate', (x, y, 1.014), (.607, .042, .190), 'brass', .008)
    box('Deli ticket cream card', (x, y - .025, 1.014), (.589, .010, .174), 'paper', .006)
    box('Deli ticket vermilion rule', (x - .264, y - .032, 1.014), (.010, .002, .125), 'clay', 0)
    text('Deli ticket • ' + title, title, (x - .237, y - .033, 1.037), .057, 'ticketInk', align='LEFT')
    text('Deli price • ' + title, price + ' / 100 g', (x - .237, y - .033, .969), .052, 'ticketInk', align='LEFT')


products = [('WAXED GOUDA', '$3.40'), ('DOUBLE BRIE', '$4.60'), ('AGED CHEDDAR', '$3.80'),
            ('PROSCIUTTO', '$5.20'), ('SOPPRESSATA', '$4.10'), ('MORTADELLA', '$3.30'),
            ('GREEN OLIVES', '$2.40'), ('ANTIPASTI', '$2.80')]
for i, (title, price) in enumerate(products):
    x = DX - 2.32 + i*.66
    box('Deli individual display tray', (x, DY, 1.105), (.57, .72, .035), 'steel', .008)
    if i < 2:
        rind, paste = ('wax', 'cheeseCut') if i == 0 else ('brieRind', 'briePaste')
        height = .18 if i == 0 else .104
        scallop = .017 if i == 1 else 0
        wheel_sector(title + ' opened wheel', x, DY + .095, 1.124, .228, height, -44, 280, rind, paste, scallop)
        wheel_sector(title + ' tasting wedge', x - .044, DY - .108, 1.124, .205, height,
                     -118, 48, rind, paste, scallop)
    elif i == 2:
        box('Cheddar • heel', (x, DY + .12, 1.233), (.406, .330, .217), 'cheddar', .012)
        box('Cheddar • clothbound rind', (x, DY + .12, 1.347), (.404, .328, .014), 'cheese', .006)
        for j in range(4):
            obj = box('Cheddar • fanned cut', (x - .02 + j*.011, DY - .22 + j*.047, 1.138 + j*.014),
                      (.360, .170, .024), 'cheddar', .006)
            obj.rotation_euler.z = -.12 + .075*j
    elif i == 3 or i == 5:
        lean = 'prosciutto' if i == 3 else 'mortadella'
        for j in range(4):
            xx = x - .058 + (j % 2)*.118
            yy = DY - .186 + .123*j
            folded_slice(title + ' • deli fold', xx, yy, 1.125 + j*.014, .31, .31,
                         j*.8 + i*.33, lean, 'marble')
    elif i == 4:
        for j in range(6):
            xx, yy, zz = x + .023*sin(j), DY - .211 + j*.080, 1.137 + j*.014
            cyl('Soppressata • casing', (xx, yy, zz), .142, .022, 'beefCrust', 28)
            cyl('Soppressata • cut', (xx, yy, zz + .012), .135, .004, 'lean', 28)
            for k in range(8):
                a = 2.40*k + j*.77
                r = .114*((k+.5)/8)**.5
                uv('Soppressata • marbling', (xx+r*cos(a), yy+r*sin(a), zz+.015),
                   (.010 + .004*(k%3), .007, .003), 'marble', 8, 5)
    else:
        bowl('Deli olive serving bowl', x, DY, 1.125, .246, 'ivory')
        for j in range(24):
            a, r = j*2.4, .182*((j+.5)/24)**.5
            xx, yy = x + r*cos(a), DY + r*sin(a)
            zz = 1.230 + .052*(1 - (r/.182)**2)
            if i == 7 and j % 3 == 0:
                obj = torus('Antipasti • sweet pepper ring', (xx, yy, zz), .033, .009, 'red', steps=14)
                obj.scale.y = .75
            else:
                color = ('avocado' if j % 4 else 'sage') if i == 6 else ('grape' if j % 2 else 'sageDark')
                obj = uv('Deli • marinated olive', (xx, yy, zz), (.031, .042, .029), color, 12, 8)
                obj.rotation_euler.z = a
    deli_ticket(x, DY - .582, title, price)

def sleeved_baguette(x, y, z, angle):
    def stock():
        # Both shapes share a centerline. The open kraft sleeve fits around the
        # scored loaf, with the bakery stamp on the upper face of the paper.
        loaf = local_group('Baguette inside sleeve', (0,0,.083), 0,
                           lambda:baguette('Basket baguette',0,0,-.075,.66,0))
        loaf.scale = (.83,1,.83)
        count = 24
        verts = []
        for yy, rx, rz in [(.343,.029,.030),(.29,.054,.056),(.16,.078,.075),(-.012,.085,.083)]:
            for i in range(count):
                a = 2*pi*i/count
                lip = .014*cos(a) + .003*(i%2) if yy < 0 else 0
                verts.append((rx*cos(a), yy+lip, .083+rz*sin(a)))
        faces = [(j*count+i,j*count+(i+1)%count,(j+1)*count+(i+1)%count,(j+1)*count+i)
                 for j in range(3) for i in range(count)]
        faces.append(tuple(reversed(range(count))))
        sleeve = mesh('Folded kraft baguette sleeve',verts,faces,'bookRust')
        sleeve.modifiers.new('Paper edge','SOLIDIFY').thickness=.001
        text('Bread sleeve bakery stamp','NOMS',(0,.078,.163),.031,'labelInk',rot=(-.048,0,0))
    local_group('Paper-wrapped basket baguette',(x,y,z),angle,stock)


def sliced_country_loaf(x, y, z):
    # The section is a trimmed oval with a flat sole. Triangulate around each
    # irregular air pocket, then slope its walls into the loaf for real relief.
    from mathutils.geometry import delaunay_2d_cdt
    rng = random.Random(715)
    count = 64
    outline = [(.227*cos(a), .055+.177*max(-.31,sin(a))) for a in
               [2*pi*i/count for i in range(count)]]
    rim = [(xx*.946,(zz-.07)*.925+.07) for xx,zz in outline]
    verts = [(x+xx,y,z+zz) for xx,zz in rim]
    rings = [(0,1.),(.055,1.055),(.145,1.04),(.21,.925),(.26,.68),(.29,.28),(.295,.03)]
    for dy,scale in rings:
        verts.extend((x+xx*scale,y+dy,z+.079+(zz-.079)*scale) for xx,zz in outline)
    faces = [(j*count+i,(j+1)*count+i,(j+1)*count+(i+1)%count,j*count+(i+1)%count)
             for j in range(len(rings)) for i in range(count)]
    faces.append(tuple(reversed(range(len(verts)-count,len(verts)))))
    mesh('Country loaf • browned heel and cut crust',verts,faces,'crust')

    points = [Vector(p) for p in rim]
    loops = [list(range(count))]
    pores = []
    for _ in range(260):
        cx,cz = rng.uniform(-.192,.192),rng.uniform(.029,.201)
        rx,rz = rng.uniform(.006,.018),rng.uniform(.004,.013)
        if ((abs(cx)+rx)/.210)**2 + ((abs(cz-.057)+rz)/.162)**2 > .93:
            continue
        if any(((cx-px)/(rx+prx+.004))**2+((cz-pz)/(rz+prz+.003))**2 < 1 for px,pz,prx,prz in pores):
            continue
        pores.append((cx,cz,rx,rz))
        indices = []
        for i in range(8):
            a = 2*pi*i/8
            r = rng.uniform(.80,1.18)
            indices.append(len(points))
            points.append(Vector((cx+rx*r*cos(a),cz+rz*r*sin(a))))
        loops.append(indices)
        if len(pores) == 50:
            break
    planar,_,triangles,_,_,origins = delaunay_2d_cdt(points,[],loops,1,.000001)
    crumb = [(x+p.x,y,z+p.y) for p in planar]
    faces = [tri for tri,inside in zip(triangles,origins) if inside==[0]]
    mesh('Country sourdough • exposed crumb',crumb,faces,'dough')
    pits, walls = [], []
    for (cx,cz,rx,rz), indices in zip(pores,loops[1:]):
        start = len(pits)
        pits.extend((x+points[i].x,y,z+points[i].y) for i in indices)
        pits.append((x+cx+.2*rx,y+rx*.70,z+cz))
        walls.extend((start+i,start+(i+1)%8,start+8) for i in range(8))
    mesh('Sourdough crumb • recessed air pockets',pits,walls,'breadPore')


collection('10 Bakery baskets beside deli',start=68,end=105)
M['breadPore'] = material('Sourdough • toasted crumb shadow','#B98C63',.94)
cx, cy = -5.95, 5.12
for tier,z in enumerate((.42,1.16)):
    crate('Deli bread basket',cx,cy,z,.68,.90,.30)
    box('Bread basket raised display insert',(cx,cy,z+.132),(.59,.81,.169),'oak2',.009)
    box('Bakery basket liner',(cx,cy,z+.218),(.59,.81,.003),'paper',.001)
    for side in (-1,1):
        sleeved_baguette(cx+side*.143,cy+side*.021,z+.220,side*(.049+.017*tier))
# The rack remains square. Its four posts carry a shelf for the angled top crate.
for dx in (-.329,.329):
    for dy in (-.437,.437):
        rod('Bread rack corner upright',(cx+dx,cy+dy,.10),(cx+dx,cy+dy,1.86),.021,'oak2')
box('Bread rack top shelf',(cx,cy,1.88),(.72,.92,.040),'oak2',.007)

def tasting_basket():
    crate('Country loaf display basket',0,0,0,.65,.65,.26)
    box('Country loaf display insert',(0,0,.146),(.57,.57,.200),'oak2',.006)
    box('Country loaf paper liner',(0,0,.248),(.57,.57,.004),'paper',.001)
    sliced_country_loaf(0,-.205,.250)

local_group('Aisle-facing sourdough basket',(cx+.06,cy-.06,1.90),math.radians(35),tasting_basket)

# Each half-shelf is a run of one product, with its ticket centred below it.
# Title, pack type, colour, pack size and price are shared by package and rail.
AISLE_STOCK = (
    ('PANTRY', 'clay', (
        (('Bread flour','sack','bookCream','1 kg','3.40'), ('Polenta','sack','honey','500 g','2.80')),
        (('Cannellini','tin','sageLight','400 g','2.20'), ('Passata','bottle','tomato','680 ml','4.10')),
        (('Rigatoni','carton','clay','500 g','3.60'), ('Orzo','carton','honey','450 g','3.10')))),
    ('EVERYDAY', 'teal', (
        (('Rolled oats','tub','teal','750 g','5.20'), ('Muesli','carton','sageLight','500 g','4.80')),
        (('Berry jam','jar','grape','250 g','4.60'), ('Clover honey','jar','honey','350 g','6.50')),
        (('House coffee','sack','bookRust','340 g','8.90'), ('Earl Grey','carton','teal','24 bags','4.20')))),
    ('SNACKS', 'grape', (
        (('Sea salt chips','pouch','teal','150 g','3.30'), ('Pretzel bites','pouch','clay','180 g','3.80')),
        (('Roast almonds','tub','grape','200 g','5.40'), ('Cocoa wafers','carton','bookRust','170 g','3.90')),
        (('Sesame crisps','carton','honey','160 g','3.50'), ('Kettle corn','pouch','sageLight','120 g','2.90')))),
)


def aisle(index):
    department, accent, rows = AISLE_STOCK[index]
    length = 4.2
    box('Aisle recessed base',(0,0,.18),(.92,length-.06,.20),'walnut2',.014)
    box('Aisle center divider',(0,0,1.00),(.045,length,1.60),'sageDark',.01)
    for side in (-1,1):
        box('Aisle rounded oak end',(0,side*2.10,1.0),(.98,.075,1.62),'oak3',.018)
        def end_marker():
            box('Department enamel panel',(0,0,0),(.80,.012,.27),accent,.006)
            text('Department • '+department,department,(0,-.007,-.029),.109,'lightPrint')
        local_group('Department sign',(0,side*2.145,1.50),0 if side==-1 else pi,end_marker)
    for row,(level,pair) in enumerate(zip((.30,.83,1.36),rows)):
        box('Aisle double sided shelf',(0,0,level),(1.03,length,.045),'oak3',.008)
        for side in (-1,1):
            box('Aisle shelf edge strip',(side*.526,0,level-.016),(.030,length,.088),'sageDark',.004)
        for bay,product in enumerate(pair):
            title, price = product[0], product[-1]
            center_y = -1 if bay==0 else 1
            for side in (-1,1):
                def ticket():
                    box('Shelf ticket card',(0,0,0),(.77,.003,.085),'lightPrint',.001)
                    box('Department ticket tab',(-.354,-.002,0),(.058,.001,.081),accent,0)
                    text('Shelf ticket • '+title,title.upper(),(-.31,-.0026,-.013),.048,'labelInk',align='LEFT')
                    text('Shelf price • '+title,'$'+price,(.368,-.0026,-.017),.058,'labelInk',align='RIGHT')
                local_group('Shelf rail ticket',(side*.544,center_y,level-.016),side*pi/2,ticket)
            # Link the repeated pack meshes and letterforms in the editable master.
            sample = local_group('Stock • '+title,(0,0,0),0,lambda:shelf_package(product))
            for side in (-1,1):
                for facing in range(5):
                    if facing==0 and (index+bay+row+side)%4==0:
                        continue
                    inset = .026 if (row+facing+bay)%4==0 else 0
                    anchor = bpy.data.objects.new('Facing • '+title,None)
                    COL.objects.link(anchor)
                    anchor.parent = ROOT
                    anchor.location = (side*(.330-inset),center_y+(facing-2)*.357,level+.0225)
                    anchor.rotation_euler.z = side*pi/2
                    for part in sample.children:
                        copy = part.copy()
                        COL.objects.link(copy)
                        copy.parent = anchor
            for part in list(sample.children):
                bpy.data.objects.remove(part,do_unlink=True)
            bpy.data.objects.remove(sample,do_unlink=True)

for i,x in enumerate([-2.55,0,2.55]):
    collection(f'{11+i:02} Grocery aisle {i+1}',start=54+i*6,end=95+i*6)
    local_group('Grocery gondola '+str(i+1),(x,-.65,0),0,lambda i=i:aisle(i))

def butter_lettuce(x, y, z, angle):
    uv('Butter lettuce heart', (x,y,z+.088), (.092,.094,.089), 'avocado', 14, 8)
    # Each cupped leaf opens outwards, then rolls back slightly at the rim.
    for k in range(8):
        a = angle + k*2.40
        inner = k >= 5
        verts = []
        for j in range(7):
            t = j/6
            for i in range(7):
                u = (i-3)/3
                r = .024 + (.076 if inner else .104)*sin(t*1.85) - .017*u*u
                side = u*(.012+.065*sin(t*1.70))
                h = .023 + (.161 if inner else .132)*t + .017*(1-u*u)*sin(pi*t)
                h += t**3*(.014*cos(8*u+k) - .012*u*u)
                verts.append((x+r*cos(a)-side*sin(a), y+r*sin(a)+side*cos(a), z+h))
        faces = [(j*7+i,j*7+i+1,(j+1)*7+i+1,(j+1)*7+i) for j in range(6) for i in range(6)]
        leaf = smooth(mesh('Butter lettuce curled leaf', verts, faces, 'sageLight' if inner else 'leaf'))
        leaf.modifiers.new('Folded leaf edge', 'SOLIDIFY').thickness = .0018


def loose_pear(x, y, z, rng):
    profile = [(0,0),(.054,.005),(.083,.031),(.094,.08),(.085,.129),(.055,.169),
               (.040,.208),(.023,.222),(0,.219)]
    def pear():
        lathe('Market pear', (0,0,0), profile, rng.choice(('cucumber','avocado')), 18)
        curve('Pear bent stem', [(0,0,.216),(.003,0,.231),(.015,.005,.252)], .005, 'walnut')
    obj = local_group('Loose pear', (x,y,z+.008), rng.uniform(-pi,pi), pear)
    obj.rotation_euler.y = rng.uniform(-.43,.43)


def tomato_truss(x, y, z, angle):
    def truss():
        spine = [(-.11,-.181,.174),(-.04,-.08,.194),(.012,.025,.174),(.071,.15,.19),(.11,.225,.201)]
        curve('Tomato truss main vine', spine, .006, 'basil')
        for i, (xx,yy) in enumerate([(-.108,-.111),(.061,-.05),(-.044,.084),(.114,.16)]):
            r = (.089,.081,.085,.072)[i]
            uv('Vine tomato', (xx,yy,r*.87), (r,r*.96,r*.87), 'red' if i%3 else 'tomato', 18,10)
            top = r*1.72
            curve('Tomato fruit stalk', [spine[i],(xx+.008,yy+.009,top+.020),(xx,yy,top)], .004, 'basil')
            star = [(xx,yy,top+.003)]
            for j in range(10):
                a = j*pi/5+i
                reach = r*(.54 if j%2==0 else .13)
                star.append((xx+reach*cos(a), yy+reach*sin(a), top-(.013 if j%2==0 else .002)))
            mesh('Tomato star calyx', star, [(0,j+1,(j+1)%10+1) for j in range(10)], 'basil')
    local_group('Vine tomato cluster', (x,y,z), angle, truss)


def stock_produce(kind, x, y, z, row, rng):
    if kind == 'TOMATOES':
        tomato_truss(x-.145,y-.025,z,.12+row*.17)
        tomato_truss(x+.139,y+.026,z,-.19-row*.10)
        return
    spots = [(a,b) for a in (-1,0,1) for b in (-1,0,1)]
    rng.shuffle(spots)
    if kind == 'LETTUCE':
        for a,b in [(-1,-1),(1,-1),(0,0),(-1,1),(1,1)][:5-row]:
            butter_lettuce(x+a*.179+rng.uniform(-.015,.015), y+b*.166, z, rng.uniform(-pi,pi))
        return
    for a,b in spots[:rng.choice((6,7,8))]:
        xx, yy = x+a*.207+rng.uniform(-.022,.022), y+b*.198+rng.uniform(-.022,.022)
        if kind == 'PEARS':
            loose_pear(xx,yy,z,rng)
        else:
            fruit('Loose '+kind.lower(), xx, yy, z, {'APPLES':'apple','ORANGES':'orange','LEMONS':'lemon'}[kind],
                  rng.uniform(.082,.102))


collection('14 Fresh produce island',start=59,end=100)
PX,PY=-2.65,-4.75
box('Produce island base',(PX,PY,.48),(4.80,1.52,.80),'sageDark',.025)
box('Produce island oak rim',(PX,PY,.91),(4.92,1.64,.08),'oak3',.012)
produce_rng = random.Random(142)
for i, kind in enumerate(('LETTUCE','APPLES','ORANGES','LEMONS','PEARS','TOMATOES')):
    x = PX-2+i*.80
    for row in range(2):
        y, z = PY-.39+row*.78, .95+row*.12
        crate('Individual produce crate', x,y,z,.74,.70,.22)
        stock_produce(kind, x,y,z+.050,row,produce_rng)
    box('Produce ticket frame', (x,PY-.825,1.06), (.69,.065,.142), 'walnut2', .012)
    box('Produce ticket card', (x,PY-.862,1.06), (.651,.009,.109), 'paper', .004)
    text('Produce ticket • '+kind, kind, (x,PY-.868,1.039), .060, 'labelInk')

# Reuse the original grocer's fixtures. Stock and screen contents are authored
# per lane at real-world scale, after the narrow counter has been installed.
original = (SHARED/'grocery_store.py').read_text()
checkout_source = original[original.index('CX,CY=-2.20,-2.36'):original.index("collection('09 Bread")]
checkout_parts = (checkout_source[:checkout_source.index("text('Register Noms heading'")],
                  checkout_source[checkout_source.index("box('Contactless card reader'"):checkout_source.index("pack('Shopping cereal carton'")],
                  checkout_source[checkout_source.index("box('Receipt printer'"):checkout_source.index("box('Receipt paper'")],
                  checkout_source[checkout_source.index("text('Grocer front counter branding'"):])
checkout_code = ''.join(checkout_parts).replace('CX,CY=-2.20,-2.36','CX,CY=0,0').replace('NOMS / CORNER GROCER','NOMS MARKET')


def shopping_list(x, y, z):
    def note():
        box('Folded shopping list', (0,0,.001), (.178,.178,.002), 'paper', .002)
        text('Shopping list title', 'For dinner', (-.073,.053,.0025), .029, 'labelInk', rot=(0,0,-.030), align='LEFT')
        for i, word in enumerate(('tomatoes','udon','tea')):
            item = text('Shopping list item', word, (-.057,.011-.034*i,.0025), .025, 'labelInk',
                 rot=(0,0,(i-1)*.029), align='LEFT')
            item.data.shear = .19
        curve('Shopping list crossed-off tomatoes', [(-.059,.013,.004),(-.009,.021,.004),(.042,.018,.004)],
              .0018,'labelInk',poly=True)
    local_group('Shopper dinner list', (x,y,z), -.14, note)


def packed_bag(x, y, z):
    # Side gussets fold inward around an open mouth; both handles attach to its lips.
    sections = [(.115,.083,.082,0),(.137,.098,.097,.225),(.14,.10,.078,.319)]
    verts = []
    for w,d,inner,h in sections:
        for dx,dy in [(-w,-d),(w,-d),(inner,0),(w,d),(-w,d),(-inner,0)]:
            verts.append((x+dx,y+dy,z+h))
    faces = [(5,4,3,2,1,0)] + [(j*6+i,j*6+(i+1)%6,(j+1)*6+(i+1)%6,(j+1)*6+i)
                                  for j in range(2) for i in range(6)]
    bag = mesh('Packed kraft bag • folded gussets', verts, faces, 'oak2')
    bag.modifiers.new('Kraft paper thickness','SOLIDIFY').thickness=.002
    for side in (-1,1):
        curve('Twisted paper handle',[(x-.080,y+side*.099,z+.302),(x-.073,y+side*.099,z+.420),
              (x,y+side*.091,z+.457),(x+.073,y+side*.099,z+.420),(x+.080,y+side*.099,z+.302)],.005,'walnut2')
    text('Kraft bag stamp','NOMS',(x,y-.101,z+.143),.046,'labelInk')
    # The shared loaf is built flat, with its center .075 m above its origin.
    # Center it before standing it on end so its lower tip sits on the bag floor.
    loaf = local_group('Bread above bag rim', (x,y,z+.269), 0,
                       lambda:baguette('Baguette in packed bag',0,0,-.075,.535,0))
    loaf.scale = (.53,1,.53)
    loaf.rotation_euler = (math.radians(88),math.radians(7),0)


def checkout_scene(lane, x, y):
    fixture = local_group('Compact checkout '+str(lane), (x,y,0), 0,
                          lambda:exec(compile(checkout_code,'original_grocer_checkout','exec'),globals()))
    fixture.scale = (.55,.90,1)
    screen_x = x-1.05*.55
    screen_y = y+.077*.90
    def line(body, dx, z, size, align='LEFT'):
        text('Lane '+str(lane)+' screen • '+body, body, (screen_x+dx,screen_y,z), size, 'labelInk', align=align)
    line('NOMS  /  0'+str(lane),-.116,1.737,.035)
    box('Register screen divider',(screen_x,screen_y+.001,1.717),(.230,.001,.004),'sageDark',0)
    if lane == 1:
        for i,(item,price) in enumerate((('Tomatoes','2.40'),('Udon','3.20'),('Sencha','4.50'))):
            line(item,-.115,1.672-i*.043,.031)
            line(price,.115,1.672-i*.043,.031,'RIGHT')
        line('TOTAL',-.115,1.487,.031)
        line('$10.10',.115,1.487,.036,'RIGHT')
        top = 1.211
        truss = local_group('Checkout tomatoes', (x+.11,y-.01,top), -.9, lambda:tomato_truss(0,0,0,0))
        truss.scale = (.71,)*3
        local_group('Checkout udon', (x+.377,y+.034,top), -.18, lambda:noodle_carton(0,0))
        local_group('Checkout sencha', (x+.633,y-.037,top), .11, lambda:tea_caddy(0,0,'SENCHA','teal'))
        shopping_list(x-.168,y-.327,1.193)
    else:
        line('Welcome!',-.115,1.625,.046)
        line('Ready to scan',-.115,1.548,.032)
        packed_bag(x+.36,y,1.210)
        # Receipt feeds from the printer and droops onto the scanner housing.
        rx, ry = x-.42*.55, y+.30*.90
        path = [(ry-.100,1.365),(ry-.135,1.365),(ry-.166,1.344),(ry-.181,1.301),(ry-.204,1.290)]
        verts = [(rx+dx,yy,zz) for yy,zz in path for dx in (-.046,.046)]
        mesh('Printed receipt curling from printer',verts,[(i,i+2,i+3,i+1) for i in (0,2,4,6)],'paper')
        for i in range(3):
            yy = ry-.108-i*.010
            box('Receipt printed line',(rx,yy,1.3658),(.059-i*.004,.002,.001),'labelInk',0)


for i,x in enumerate((2.00,4.15)):
    collection(f'{15+i:02} Checkout lane {i+1}',start=63+i*7,end=109+i*7)
    checkout_scene(i+1, x, -4.77)
def carry_basket():
    # The wide lip and the four shoulders set the spacing of a nested stack.
    def outline(z):
        t = z/.276
        x,y = .238+.090*t,.151+.079*t
        c = .027
        return [(-x+c,-y),(x-c,-y),(x,-y+c),(x,y-c),
                (x-c,y),(-x+c,y),(-x,y-c),(-x,-y+c)]

    verts,faces = [],[]
    levels = (.013,.049,.126,.143,.223,.253,.276)
    for edge in range(8):
        # Alternate openings and narrow ribs on the four faces.
        spans = 9 if edge in (0,4) else 6
        holes = edge%2==0
        stops = [0]
        if holes:
            for j in range(spans):
                stops.extend(((j+.14)/spans,(j+.86)/spans))
        stops.append(1)
        base = len(verts)
        for z in levels:
            ring = outline(z)
            x,y = ring[edge]
            dx,dy = ring[(edge+1)%8][0]-x,ring[(edge+1)%8][1]-y
            for u in stops:
                verts.append((x+dx*u,y+dy*u,z))
        stride = len(stops)
        for layer in range(len(levels)-1):
            for j in range(stride-1):
                if holes and layer in (1,3) and j%2==1:
                    continue
                k = base+layer*stride+j
                faces.append((k,k+1,k+stride+1,k+stride))
    # Weld shared corners so the shell gets one continuous thickness.
    import bmesh
    shell = mesh('Vented carry basket shell',verts,faces,'teal')
    bm=bmesh.new();bm.from_mesh(shell.data)
    bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.00001)
    bm.to_mesh(shell.data);bm.free()
    shell.modifiers.new('Moulded wall thickness','SOLIDIFY').thickness=.005
    bevel(shell,.002,2)
    rounded_slab('Carry basket floor',(0,0,.008),.487,.310,.016,.024,'teal')
    curve('Reinforced basket lip',[(x,y,.276) for x,y in outline(.276)],.010,'teal',True,True)
    for sx in (-1,1):
        for sy in (-1,1):
            box('Basket nesting shoulder',(sx*.314,sy*.104,.232),(.030,.045,.028),'teal',.003)
    for side in (-1,1):
        path=[(-.332,side*.029,.269),(-.332,side*.184,.287),(-.311,side*.224,.292),
              (-.285,side*.228,.292),(.285,side*.228,.292),(.311,side*.224,.292),
              (.332,side*.184,.287),(.332,side*.029,.269)]
        curve('Folded carry handle',path,.007,'steelDark',poly=True)
        rod('Carry basket grip',(-.103,side*.228,.292),(.103,side*.228,.292),.012,'charcoal',16)
        for sx in (-1,1):
            rod('Basket handle pivot',(sx*.317,side*.029,.269),(sx*.340,side*.029,.269),.012,'steel',16)


collection('17 Shopping carts and hand baskets',start=84,end=125)
cartcode=original[original.index('TX,TY=2.99,-2.32'):original.index("pack('Groceries in trolley'")]
cartcode=cartcode.replace('TX,TY=2.99,-2.32','TX,TY=0,0')
for i in range(2):
    local_group('Open wire shopping cart '+str(i+1),(5.85,-4.85+i*1.25,0),0,lambda:exec(compile(cartcode,'original_grocer_cart','exec'),globals()))
for j in range(3):
    local_group('Nested shopper basket',(5.65,-2.78,.075+j*.068),0,carry_basket)

# Uniform matte surfaces, preserving transmissive glazing and metal hardware.
for key,m in M.items():
    p=m.node_tree.nodes.get('Principled BSDF')
    if p and key not in ['glass','water','tea','cola','led']:
        p.inputs['Roughness'].default_value=max(p.inputs['Roughness'].default_value,.50 if p.inputs['Metallic'].default_value else .78)
scene=bpy.context.scene
scene['design_reference']='Approved concept 03 — Modern European Arcade'
scene['source_model']='campsite-market-grocery/neighborhood-grocery-store'
scene['departments']='European deli; Asian pantry and dumplings; produce; groceries; dairy and beverages'
scene['grocery_aisles']=3;scene['checkout_lanes']=2
finish('european-arcade-supermarket','Noms — Modern European Arcade Supermarket',21.0,(0,0,1.3))
