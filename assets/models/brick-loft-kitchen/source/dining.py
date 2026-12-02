"""The dining peninsula as seen from a stool and from the cooking aisle."""
tabletop = 1.1025
plate_floor = tabletop + .018

def outlined_solid(name, outline, bottom, height, finish):
    # Counterclockwise outline in the horizontal plane.
    n = len(outline)
    vertices = [(x,y,z) for z in (bottom,bottom+height) for x,y in outline]
    faces = [tuple(reversed(range(n))),tuple(range(n,n*2))]
    faces += [(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)]
    o=mesh(name,vertices,faces,finish)
    return bevel(o,min(height*.23,.003),2)

def leaf(name,x,y,z,length,width,rise,angle,finish):
    # A folded blade with ruffled edges and a raised midrib.
    verts=[]
    for i in range(9):
        t=i/8
        for side in (-1,0,1):
            u=(t-.5)*length
            v=side*width*(.04+.96*sin(pi*t))*(1+.11*sin(i*2.1))
            h=rise*(t+.34*sin(pi*t)) + (.002+rise*.27)*abs(side)*sin(pi*t)
            verts.append((x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle),z+h))
    faces=[(3*i+j,3*i+j+3,3*i+j+4,3*i+j+1) for i in range(8) for j in range(2)]
    o=smooth(mesh(name,verts,faces,finish))
    solid=o.modifiers.new('Leaf thickness','SOLIDIFY');solid.thickness=.0013
    return o

collection('12 Dining place settings',offset=(0,-.7,.25))
for x in [-.70,1.85]:
    plate('Dining stoneware plate',x,-1.37,tabletop,.19)
    mug('Coffee cup',x+.27,-1.18,tabletop,.052,.11)
    y=-1.39
    for dx in [-.238,.233]:
        box('Flatware satin handle',(x+dx,y-.061,tabletop+.0035),(.016,.127,.007),'brushed',.003)
    fx=x-.238
    outlined_solid('Fork shoulder',[(fx-.007,y-.007),(fx+.007,y-.007),(fx+.019,y+.042),
                                     (fx+.018,y+.055),(fx-.018,y+.055),(fx-.019,y+.042)],tabletop+.001,.007,'brushed')
    for j in range(4):
        tx=fx+(j-1.5)*.009
        outlined_solid('Tapered fork tine',[(tx-.0032,y+.049),(tx+.0032,y+.049),(tx+.0011,y+.109),(tx-.0011,y+.109)],tabletop+.002,.005,'brushed')
    kx=x+.233
    outlined_solid('Dinner knife blade',[(kx-.007,y-.005),(kx+.006,y-.005),(kx+.007,y+.111),
                                         (kx-.003,y+.121),(kx-.013,y+.106),(kx-.014,y+.036)],tabletop+.001,.005,'brushed')

bowl('Salad bowl',.55,-1.15,tabletop,.25,'darkPlate')
# Fold a bed of leaves from the bowl floor up; the outer leaves lean on the wall.
for count,radius,level in [(7,.061,.024),(11,.133,.039),(9,.121,.063)]:
    for i in range(count):
        a=2*pi*i/count+level*30
        leaf('Ruffled salad leaf',.55+radius*cos(a),-1.15+radius*sin(a),tabletop+level,
             .16,.042+.008*(i%3),.040+.010*(i%3),a,['herb','leafDark','basil'][i%3])
for i in range(5):
    a=i*2*pi/5+.28
    uv('Salad cherry tomato',(.55+.115*cos(a),-1.15+.115*sin(a),tabletop+.108),(.026,.023,.022),'tomato',16,10)

collection('13 Handwritten recipe notebook',offset=(0,-.8,.25))
cx,cy=-.055,-1.39
box('Sewn recipe book cover',(cx,cy,tabletop+.006),(.433,.298,.012),'leafDark',.005)
box('Recipe book page edges',(cx,cy,tabletop+.015),(.424,.288,.017),'paper',.004)
art=material('Tomato ribbons printed pages','#FFFFFF',.88)
art['preserve_artwork']=True
nodes=art.node_tree.nodes
image=nodes.new('ShaderNodeTexImage');image.image=bpy.data.images.load(str(HERE/'tomato-ribbons.png'));image.image.pack()
art.node_tree.links.new(image.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color'])
# The printed leaf curves down to the top of the page block at its outside edges.
strips=[(-.21,.0243),(-.14,.028),(-.055,.030),(0,.0245),(.055,.030),(.14,.028),(.21,.0243)]
verts=[(cx+dx,cy+dy,tabletop+z) for dx,z in strips for dy in [-.143,.143]]
pages=mesh('Open tomato ribbons recipe',verts,[(j,j+2,j+3,j+1) for j in range(0,12,2)],art)
uvmap=pages.data.uv_layers.new(name='UVMap')
for polygon in pages.data.polygons:
    for loop in polygon.loop_indices:
        v=verts[pages.data.loops[loop].vertex_index]
        uvmap.data[loop].uv=((v[0]-cx)/.42+.5,(v[1]-cy)/.286+.5)
rod('Recipe pencil',(.19,-1.49,tabletop+.005),(.226,-1.269,tabletop+.005),.005,'oak2',8)
rod('Sharpened graphite tip',(.226,-1.269,tabletop+.005),(.228,-1.256,tabletop+.005),.002,'ink',8)

collection('14 Shared food on dining counter',offset=(0,-.65,.3))
# Wide strands twist back onto each other. The first coil rests on the plate.
for j in range(6):
    angle=j*1.03
    verts=[]
    for i in range(79):
        t=i/78;a=angle+t*2*pi*1.55
        r=.097-.053*t + .011*sin(a*3+j)
        x=-.70+r*cos(a);y=-1.37+.81*r*sin(a)
        z=plate_floor+.003+j*.004+t*.013+.004*sin(pi*t)**2*(1+sin(a*3))
        for side in [-1,1]:
            verts.append((x+side*.007*cos(a),y+side*.007*sin(a),z+side*.002*sin(a*2)))
    ribbon=smooth(mesh('Pasta curled tagliatelle',verts,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(78)],'pasta'))
    mod=ribbon.modifiers.new('Pasta thickness','SOLIDIFY');mod.thickness=.002
for j in range(8):
    a=j*2.4;r=.066*(j/8)**.5
    uv('Tomato ragout',(-.70+r*cos(a),-1.37+.76*r*sin(a),plate_floor+.035),(.031,.023,.012),'sauce',16,8)
for i in range(4):
    leaf('Torn basil',-.70+.027*cos(i*2),-1.37+.023*sin(i*2),plate_floor+.042,.049,.013,.009,i*2.4,'herb')

# Tapered fillet, with separate face colors on the seared skin and flesh.
profile=[(-.112,.031,.031),(-.089,.053,.046),(-.047,.060,.055),(.01,.059,.054),(.070,.048,.044),(.111,.031,.023)]
verts=[]
for u,w,h in profile:
    verts.extend([(1.85+u,-1.416+v,plate_floor+z) for v,z in
                  [(-w*.83,0),(w*.83,0),(w,.012),(w*.78,h*.90),(w*.20,h),(-w*.62,h*.98),(-w,h*.67),(-w,.012)]])
faces=[tuple(reversed(range(8)))]
for i in range(len(profile)-1):
    for j in range(8):faces.append((8*i+j,8*i+(j+1)%8,8*i+8+(j+1)%8,8*i+8+j))
faces.append(tuple(range(len(verts)-8,len(verts))))
fish=mesh('Grilled salmon fillet',verts,faces,'salmon')
fish.data.materials.append(M['sear'])
for i in range(len(profile)-1):
    for j in [0,1,7]:fish.data.polygons[1+8*i+j].material_index=1
bevel(fish,.0025,2)
for u,w,h in profile[1:-1]:
    curve('Salmon flake seam',[(1.85+u+.008,-1.416-.66*w,plate_floor+h*.965),
                               (1.85+u-.006,-1.416,plate_floor+h),
                               (1.85+u+.010,-1.416+.68*w,plate_floor+h*.929)],.0017,'salmonFat')
for i in range(4):
    y=-1.306+i*.018
    rod('Asparagus spear',(1.752,y,plate_floor+.006),(1.918,y+.009,plate_floor+.006),.006,'basil',12)
    for j in range(3):
        x=1.919+j*.007
        o=uv('Asparagus folded bud',(x,y+.009,plate_floor+.007),(.011-j*.0016,.008-j*.0013,.007-j*.001),'leafDark' if j%2 else 'herb',12,8)
    for j in range(3):
        leaf('Asparagus scale',1.79+.041*j,y+.004,plate_floor+.009,.014,.003,.003,.16,'herb')
lx,ly=1.949,-1.459
cyl('Lemon rind',(lx,ly,plate_floor+.004),.030,.008,'lemon',32)
cyl('Lemon pith',(lx,ly,plate_floor+.008),.0268,.0016,'paper',32)
for j in range(8):
    a=2*pi*j/8
    pts=[(lx+.003*cos(a+.38),ly+.003*sin(a+.38))]
    pts += [(lx+.025*cos(a+.05+k*.22),ly+.025*sin(a+.05+k*.22)) for k in range(4)]
    outlined_solid('Lemon segment',pts,plate_floor+.0087,.0007,'honey')

board_z=tabletop+.024
rounded_slab('Garlic bread serving board',(-.10,-.911,tabletop+.012),.59,.29,.024,.028,'oak2')
for j in range(4):
    x=-.304+j*.136;y=-.912+.015*sin(j*2.2);angle=.18*(j-1.5)
    def bread_outline(scale):
        pts=[]
        for k in range(18):
            a=2*pi*k/18
            u=.066*cos(a)*(1+.07*sin(3*a+j))*scale;v=.097*sin(a)*scale
            pts.append((x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle)))
        return pts
    outlined_solid('Baguette slice crust',bread_outline(1),board_z,.026,'crust')
    outlined_solid('Toasted garlic crumb',bread_outline(.92),board_z+.025,.002,'gold')
    for k in range(11):
        a=k*2.40;r=.053*((k+.5)/11)**.5
        px=x+r*cos(a);py=y+1.24*r*sin(a)
        uv('Bread crumb pocket',(px,py,board_z+.027),(.0035+.001*(k%3),.003,.0009),'crustLight',10,6)
    for k in range(4):
        a=k*2.4+j
        uv('Garlic parsley butter',(x+.034*cos(a),y+.05*sin(a),board_z+.028),(.008,.004,.0015),'herb' if k%2 else 'dough',12,6)

plate('Roasted vegetable serving platter',1.22,-1.43,tabletop,.225,'ceramic',1.2,.72)
for i in range(12):
    a=i*2.4;r=.168*((i+.4)/12)**.5
    x=1.22+r*cos(a);y=-1.43+.53*r*sin(a)
    if i%3==0:
        cyl('Roasted zucchini round',(x,y,plate_floor+.010),.029,.020,'leafDark',20)
        cyl('Seared squash flesh',(x,y,plate_floor+.020),.025,.002,'avocado',20)
        for j in [-1,1]:
            o=box('Zucchini grill stripe',(x+j*.009,y,plate_floor+.0214),(.003,.030,.0008),'sear',.0003);o.rotation_euler.z=.33
    elif i%3==1:
        pts=[(x+.032*cos(a+j*2*pi/5),y+.023*sin(a+j*2*pi/5)) for j in range(5)]
        outlined_solid('Roast sweet potato wedge',pts,plate_floor,.029,'orange')
        top=[(x+.78*(u-x),y+.78*(v-y)) for u,v in pts]
        outlined_solid('Caramelized sweet potato face',top,plate_floor+.028,.002,'gold')
    else:
        uv('Blistered cherry tomato',(x,y,plate_floor+.020),(.028,.025,.021),'tomato',18,10)
        for j in range(3):
            uv('Roasted tomato blister',(x+.011*cos(j*2),y+.012*sin(j*2),plate_floor+.037),(.006,.003,.002),'sauce',10,6)
