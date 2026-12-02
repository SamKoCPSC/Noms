"""Counter goods for Gather & Graze. Dimensions are metres in each cart's frame."""
from random import Random

for key, color in {
    'ticketInk':'#302521', 'ticketStock':'#FFF0D3', 'bagKraft':'#BD8B58',
    'bagCrease':'#A1754B','cheddar':'#DFAC56','briePaste':'#F1D695',
    'brieRind':'#EBE5D3','bluePaste':'#E9DDBB','blueVein':'#608780',
    'pulp':'#BAA88B','kidney':'#8B4941','chickpea':'#C99E60','lentil':'#BD7650',
    'splitPea':'#83965A','pickle':'#6D863E','brine':'#C3AC56','char':'#764631','crimp':'#C48746',
    'pastryFold':'#D79C50'
}.items():
    M[key] = material(key,color)
# These millimetre-wide marks keep their edges when the mobile lightmap is resized.
for key in ('ticketInk', 'blueVein', 'char', 'crimp', 'pastryFold', 'brieRind', 'briePaste'):
    M[key]['village_live_material'] = True


def ring_mesh(name, rings, mat, rounded=True):
    n=len(rings[0])
    faces=[tuple(reversed(range(n)))]
    faces.extend((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i)
                 for j in range(len(rings)-1) for i in range(n))
    faces.append(tuple(range((len(rings)-1)*n,len(rings)*n)))
    o=mesh(name,[p for row in rings for p in row],faces,mat)
    if rounded:
        smooth(o)
        o.data.polygons[0].use_smooth=o.data.polygons[-1].use_smooth=False
    return o


def printed(name, words, x, y, z, size, width):
    o = text(name, words, (x, y, z), size, 'ticketInk')
    o.data.align_y = 'CENTER'
    o.data.extrude = 0
    o.data.bevel_depth = 0
    bpy.context.view_layer.update()
    points = [Vector(p) for p in o.bound_box]
    left, right = min(p.x for p in points), max(p.x for p in points)
    bottom, top = min(p.y for p in points), max(p.y for p in points)
    # Use the visible glyphs, including slash overhang and side bearings.
    o.scale.x = min(1, width / (right - left))
    o.location.x -= o.scale.x * (left + right) / 2
    o.location.z -= (bottom + top) / 2
    return o


def shop_bag(x,y,z,w=.26,d=.17,h=.34,opened=True):
    # The gussets tuck inward between front and back. The upper edges are open.
    rings=[]
    for a,b,fold,elevation in ((.44,.43,.01,0),(.49,.48,.045,h*.18),(.5,.5,.075,h)):
        if not opened and elevation==h: b=.105
        rings.append([(x+u*w,y+v*d,z+elevation-(.012 if elevation==h and i in (2,5) else 0))
                      for i,(u,v) in enumerate(((-a,-b),(a,-b),(a-fold,0),(a,b),(-a,b),(-a+fold,0)))])
    n=6
    faces=[tuple(reversed(range(n)))]+[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i)
                                        for j in range(2) for i in range(n)]
    o=mesh('Gusseted market bag',[p for row in rings for p in row],faces,'bagKraft')
    o.modifiers.new('Paper edge','SOLIDIFY').thickness=.0014
    if opened:
        for side in (-1,1):
            yy=y+side*d*.48
            curve('Twisted paper handle',[(x-.065,yy,z+h-.012),(x-.067,yy,z+h+.047),
                  (x-.043,yy,z+h+.090),(x+.044,yy,z+h+.090),(x+.064,yy,z+h+.047),(x+.064,yy,z+h-.012)],.0045,'bagCrease')
    else:
        box('Folded bag seal',(x,y,z+h+.003),(w*.99,.046,.026),'bagCrease',.005)


def market_reference(relative_path):
    # The standalone gallery ZIP includes copies of the two shared sources.
    packaged = R / 'assets' / Path(relative_path).name
    return packaged if packaged.is_file() else R.parents[3] / relative_path


_BAKESHOP={}
def bakery_stock(source,loc,w,d,h,angle=0):
    # Share the actual scored crowns, coil profiles and fluted pastry meshes from stop 8.
    if not _BAKESHOP:
        names=['Case sourdough • leaf','Case sourdough • window','Case baguette','Case baguette.001',
               'Hand-rolled cinnamon bun','Hand-rolled cinnamon bun.001','Tartlet • fluted shortcrust shell']
        library=market_reference('assets/models/modern-baking-lab/models/modern-baking-lab.blend')
        with bpy.data.libraries.load(str(library),link=False) as (available,loaded):
            assert set(names)<=set(available.objects)
            loaded.objects=names.copy()
        for name,src in zip(names,loaded.objects):
            data=src.data.copy()
            pts=[v.co for v in data.vertices]
            lo,hi=(Vector([fn(p[k] for p in pts) for k in range(3)]) for fn in (min,max))
            center=Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z))
            data.transform(Matrix.Translation(-center))
            _BAKESHOP[name]=(data,hi-lo)
            bpy.data.objects.remove(src,do_unlink=True)
    data,span=_BAKESHOP[source]
    obj=bpy.data.objects.new('Market '+source,data)
    COL.objects.link(obj);obj.parent=ROOT;obj.location=loc
    obj.scale=(w/span.x,d/span.y,h/span.z);obj.rotation_euler.z=angle
    return obj


def cheddar_wedge(n,x,y,z):
    footprint=[(-.157,-.128),(.159,-.128),(.020,.157)]
    wedge=ring_mesh(n+' cheddar cut', [[(x+u,y+v,z+level) for u,v in footprint] for level in (0,.158)],'cheddar',False)
    for i,(cx,cy,cz,r) in enumerate([(-.082,-.129,.093,.025),(.053,-.129,.064,.020),
                                     (.012,-.048,.160,.030),(-.048,-.062,.160,.015),(.021,.048,.160,.018)]):
        tool=uv('Cheese eye cutter',(x+cx,y+cy,z+cz),(r,r*.8,r*.75),'cheddar',16,10)
        cut=wedge.modifiers.new('Rounded eye '+str(i),'BOOLEAN');cut.operation='DIFFERENCE';cut.object=tool
        bpy.context.view_layer.objects.active=wedge
        bpy.ops.object.modifier_apply(modifier=cut.name)
        bpy.data.objects.remove(tool,do_unlink=True)
    bevel(wedge,.002,2)


def brie(x,y,z):
    # A removed tasting wedge exposes paste between the two bloomy rind layers.
    outline=[(0,0)]+[(.218*cos(-.83+5.20*i/56),.218*sin(-.83+5.20*i/56)) for i in range(57)]
    for lo,hi,r,mat in [(0,.012,.986,'brieRind'),(.012,.148,1,'briePaste'),(.148,.164,.986,'brieRind')]:
        o=ring_mesh('Cut Brie', [[(x+u*r,y+v*r,z+a) for u,v in outline] for a in (lo,hi)],mat,False)
        if mat=='briePaste':
            o.data.materials.append(M['brieRind'])
            for face in list(o.data.polygons)[2:-2]:face.material_index=1;face.use_smooth=True
        bevel(o,.0025,2)


def blue_cheese(x,y,z):
    w,d,h=.286,.285,.211
    box('Blue cheese cut face',(x,y,z+h/2),(w,d,h),'bluePaste',.004)
    # Thin irregular ribbons join over the same corner onto the cut face.
    rng=Random(311)
    for i in range(4):
        xx=x-.105+i*.067
        path=[(xx+rng.uniform(-.016,.016),y+.103-j*.041,z+h+.0007) for j in range(6)]
        path.extend([(xx,y-d/2-.0008,z+h-.003),
                     *[(xx+rng.uniform(-.018,.018),y-d/2-.0008,z+h-.023-j*.032) for j in range(5)]])
        for branch in [path,[(path[8][0],path[8][1],path[8][2]),(xx+.020,path[8][1],z+.106),(xx+.033,path[8][1],z+.088)]]:
            verts=[]
            for j,(px,py,pz) in enumerate(branch):
                width=.0004 if j in (0,len(branch)-1) else rng.uniform(.0009,.0026)
                verts.extend([(px-width,py,pz),(px+width,py,pz)])
            mesh('Blue-green vein',verts,[(j,j+1,j+3,j+2) for j in range(0,len(verts)-2,2)],'blueVein')


def kernels(name,specs,mats):
    # Disconnected solids batched into a single editable mesh per jar.
    verts=[];faces=[];slots=[]
    for x,y,z,rx,ry,rz,angle,slot in specs:
        start=len(verts);segments=9
        for j in range(6):
            elevation=-pi/2+j*pi/5
            for i in range(segments):
                a=i*2*pi/segments
                u=rx*cos(a)*cos(elevation);v=ry*sin(a)*cos(elevation)
                verts.append((x+cos(angle)*u-sin(angle)*v,y+sin(angle)*u+cos(angle)*v,z+rz*sin(elevation)))
        for j in range(5):
            for i in range(segments):
                a=start+j*segments+i;b=start+j*segments+(i+1)%segments
                faces.append((a,b,b+segments,a+segments));slots.append(slot)
    o=smooth(mesh(name,verts,faces,mats[0]))
    for mat in mats[1:]:o.data.materials.append(M[mat])
    o.data.polygons.foreach_set('material_index',slots)


def market_jar(x,y,z,word,kind,h=.27):
    r=.099
    lathe(word+' glass',(x,y,z),[(0,0),(.084,0),(r,.017),(r,h-.036),(.086,h-.017),(.084,h),(0,h)],'glass',32)
    cyl(word+' twist lid',(x,y,z+h+.009),.089,.020,'brass',32)
    if kind in ('honey','red','brine'):
        lathe(word+' preserve',(x,y,z+.009),[(0,0),(.085,0),(.092,.013),(.092,h-.055),(.087,h-.058),(0,h-.058)],kind,32)
    if kind in ('pickle','kidney','chickpea','lentil','splitPea'):
        rng=Random(word);specs=[]
        if kind=='pickle':
            for i in range(6):
                a=i*2*pi/6
                specs.append((x+.052*cos(a),y+.05*sin(a),z+h*.42,.024,.023,.098+i%2*.012,a,i%2))
            mats=['pickle','basil']
        else:
            rows=6 if kind=='lentil' else 5
            for j in range(rows):
                for i in range(15):
                    a=(i+.5*(j%2))*2*pi/15
                    specs.append((x+.074*cos(a),y+.074*sin(a),z+.032+j*.035,.021,.015,.012 if kind=='lentil' else .018,a+.7,i%9==0))
            for i in range(15):
                a=2.4*i;rad=.065*math.sqrt(i/15)
                specs.append((x+rad*cos(a),y+rad*sin(a),z+.032+(rows-1)*.035+rng.uniform(0,.008),.021,.014,.013,a,0))
            mats=[kind,'crustLight']
        kernels(word+' jar contents',specs,mats)
    box(word+' paper label',(x,y-r-.001,z+.128),(.148,.004,.078),'ticketStock',.004)
    printed(word+' single label',word,x,y-r-.004,z+.128,.026 if len(word)>8 else .032, .137)


def egg_carton(x,y,z):
    # A pressed pulp tray has a well underneath every egg, including the empty one.
    cols,rows=56,32;verts=[];faces=[]
    centers=[(-.27+i*.18,-.115+j*.23) for j in range(2) for i in range(4)]
    for j in range(rows+1):
        v=(j/rows-.5)*.474
        for i in range(cols+1):
            u=(i/cols-.5)*.738
            r=min(math.hypot((u-a)/.085,(v-b)/.095) for a,b in centers)
            dz=.010+.082*min(1,r*r)
            edge=max(abs(u)/.369,abs(v)/.237)
            dz+=.014*max(0,(edge-.93)/.07)
            verts.append((x+u,y+v,z+dz))
            if i and j:
                k=len(verts)-1;faces.append((k-cols-2,k-cols-1,k,k-1))
    o=smooth(mesh('Pressed pulp egg cups',verts,faces,'pulp'));o.modifiers.new('Molded lip','SOLIDIFY').thickness=.010
    for i,(u,v) in enumerate(centers):
        if i==3:continue
        profile=[(.067*sin(pi*j/16)*(1+.15*cos(pi*j/16)),.171*(1-cos(pi*j/16))/2) for j in range(17)]
        lathe('Farm egg',(x+u,y+v,z+.026),profile,'dough' if i%3 else 'paper',28)


def grilled_bite(x,y,z,i,j):
    rng=Random(51*i+13*j)
    angle=rng.uniform(-.16,.16);sides=9
    outline=[(.076*cos(k*2*pi/sides+angle)*rng.uniform(.89,1.1),
              .052*sin(k*2*pi/sides+angle)*rng.uniform(.90,1.12)) for k in range(sides)]
    rings=[[(x+a*r,y+b*r,z+level+rng.uniform(-.003,.003)) for a,b in outline]
           for level,r in ((0,.75),(.011,1),(.077,1.05),(.092,.84))]
    o=ring_mesh('Grilled skewer bite',rings,('beefCrust','tomato','cucumber','beefCrust')[j],False)
    bevel(o,.005,2)
    if j in (0,3):
        for offset in (-.022,.016):
            curve('Grill sear',[(x+offset-.009,y-.024,z+.095),(x+offset,y,z+.096),
                                 (x+offset+.007,y+.023,z+.095)],.0032,'char',poly=True)


def samosa(x,y,z,angle):
    def fold():
        rings=[]
        for level,scale,lean in ((0,.83,0),(.017,1,0),(.057,.96,.002),(.125,.62,.016),(.162,.19,.028)):
            ring=[]
            for i in range(24):
                a=i*2*pi/24;r=(1+.20*cos(3*a))*.135*scale
                ring.append((r*cos(a)+lean,.83*r*sin(a),level+.002*sin(3*a)))
            rings.append(ring)
        ring_mesh('Folded samosa pastry',rings,'pastryFold')
        pts=[(-.126+.24*t/12,-.025+.016*sin(pi*t/12),.027+.131*sin(pi*t/12)**.85) for t in range(13)]
        curve('Samosa pinched seam',pts,.006,'crimp',poly=True)
    local_group('Hand folded samosa',(x,y,z),angle,fold)


def spring_roll(x,y,z,angle):
    def wrap():
        rings=[]
        for u,r in ((-.122,.042),(-.105,.049),(.085,.051),(.117,.045)):
            rings.append([(u,r*cos(i*2*pi/24),.051+r*sin(i*2*pi/24)) for i in range(24)])
        o=ring_mesh('Spring roll wrapper',rings,'pastryFold')
        o.data.materials.append(M['dough']);o.data.polygons[-1].material_index=1
        for i,mat in enumerate(('basil','orange','sageLight','basil','orange','dough')):
            a=i*2.4
            uv('Cut vegetable filling',(.118,.025*cos(a),.051+.026*sin(a)),(.0027,.010,.007),mat,10,6)
        curve('Rolled wrapper seam',[(-.102,-.025,.093),(-.036,-.003,.103),(.040,.007,.102),(.097,.022,.094)],.0023,'crimp',poly=True)
    local_group('Open spring roll',(x,y,z),angle,wrap)


for key, color in {
    'butterPaper': '#F5E7C4', 'butterFold': '#DABB88',
    'yogurtCup': '#F4EEE6', 'yogurtBerry': '#B25E76', 'yogurtVanilla': '#547D7A',
    'paprikaPaper': '#D69B6E', 'pepperPaper': '#ACAE89',
    'pouchCrimp': '#DDC395', 'bagelCrust': '#C58A43', 'pretzelCrust': '#A96433',
    'coarseSalt': '#F8ECD5', 'dumplingDough': '#F4DFC0', 'dumplingLight': '#F9E8CD',
    'dumplingWheat': '#E6CAAB',
}.items():
    M[key] = material(key, color, .7)
    # Fine folds and narrow highlights remain visible in the compressed tour.
    M[key]['village_live_material'] = True
M['yogurtFoil'] = material('Yogurt brushed foil edge', '#D9DBD9', .42, .48)


def butter_parcel(x, y, z, index):
    # Chamfered paper-wrapped block with overlapping envelope folds at each end.
    width, length, height = .27, .23, .106
    outline = [(-.5,-.41),(-.40,-.5),(.42,-.5),(.5,-.40),
               (.5,.40),(.39,.5),(-.41,.5),(-.5,.40)]
    rings = []
    for level, scale in ((0,.93),(.011,1),(.092,1),(height,.94)):
        rings.append([(x+u*width*scale,y+v*length*scale,z+level) for u,v in outline])
    parcel = ring_mesh('Butter parcel · folded paper', rings, 'butterPaper', False)
    bevel(parcel, .002, 2)
    for side in (-1, 1):
        edge = y+side*.113
        tip = x+side*(.011 if index else -.019)
        verts = [(x-.106,edge,z+.017),(x+.101,edge,z+.019),
                 (x+.097,edge,z+.091),(tip,edge+side*.004,z+.065),
                 (x-.101,edge,z+.090),(tip,edge-side*.043,z+height+.001)]
        fold = mesh('Butter parcel · overlapping end folds', verts,
                    [(0,1,3),(1,2,3),(0,3,4),(4,3,2,5)], 'butterPaper')
        fold.modifiers.new('Paper thickness', 'SOLIDIFY').thickness = .001
        curve('Butter parcel · folded edge', [verts[i] for i in (0,3,2,5)], .0014, 'butterFold', poly=True)
    band_center = x+(.013 if index else -.013)
    profile = [(-.114,.019),(-.116,.080),(-.111,.092),(-.102,height+.001),
               (.102,height+.001),(.111,.092),(.116,.080),(.114,.019)]
    verts = [(band_center+offset,y+u,z+v) for u,v in profile for offset in (-.035,.035)]
    band = mesh('Butter parcel · wrapped paper band', verts,
                [(i,i+1,i+3,i+2) for i in range(0,len(verts)-2,2)], 'butterFold')
    band.modifiers.new('Band thickness', 'SOLIDIFY').thickness = .001


def yogurt_tub(x, y, z, berry):
    radius = .088
    foil_height = .147
    flavor = 'yogurtBerry' if berry else 'yogurtVanilla'
    lathe('Yogurt tub · tapered paper cup', (x,y,z),
          [(0,0),(.065,0),(.068,.007),(.084,.130),(radius,.135),(radius,.141),(0,.141)],
          'yogurtCup', 40)
    lathe('Yogurt tub · printed side band', (x,y,z),
          [(.073,.039),(.080,.090)], flavor, 40)
    tab_angle = -1.9 if berry else -.74
    rings = []
    for elevation, scale in ((.140,.985),(.143,1),(.149,.998),(foil_height+.004,.982)):
        row = []
        for i in range(64):
            angle = 2*pi*i/64
            tab = .026*max(0,cos(angle-tab_angle))**155
            ripple = .00065*cos(37*angle)
            r = scale*(radius+tab+ripple)
            row.append((x+r*cos(angle),y+r*sin(angle),z+elevation+.002*(tab/.026)))
        rings.append(row)
    lid = ring_mesh('Yogurt tub · foil seal and pull tab', rings, 'yogurtFoil')
    lid.data.materials.append(M[flavor])
    lid.data.polygons[-1].material_index = 1
    lathe('Yogurt tub · printed lid ring', (x,y,z+.1513),
          [(.068,0),(.067,.0006),(.064,.0006),(.063,0)], 'yogurtCup', 40)


def spice_sachet(x, y, z, name, mat):
    # The side gussets collapse where the two faces meet at the crimped seals.
    rows = [(0,.095,.036),(.007,.103,.039),(.025,.108,.048),(.078,.109,.052),
            (.151,.107,.045),(.194,.106,.027),(.208,.103,.019),(.221,.105,.018)]
    verts, faces = [], []
    columns = 26
    for side in (-1,1):
        start = len(verts)
        for j,(height,half_width,depth) in enumerate(rows):
            for i in range(columns+1):
                u = 2*i/columns-1
                crimp = .0012*(-1)**i if j in (0,1,6,7) else 0
                bulge = depth*(1-.70*abs(u)**5)
                lean = .014*height + .005*sin(pi*u)*sin(pi*height/.221)
                verts.append((x+u*half_width,y+side*(bulge+crimp)+lean,z+height+u*.003))
        for j in range(len(rows)-1):
            for i in range(columns):
                a=start+j*(columns+1)+i
                face=(a,a+1,a+columns+2,a+columns+1)
                faces.append(face if side<0 else tuple(reversed(face)))
    stride = columns+1
    panel = stride*len(rows)
    for i in (0,columns):
        for j in range(len(rows)-1):
            a = j*stride+i
            loop=(a,a+panel,a+panel+stride,a+stride)
            faces.append(tuple(reversed(loop)) if i==0 else loop)
    for row in (0,len(rows)-1):
        for i in range(columns):
            a = row*stride+i
            edge=(a,a+1,a+1+panel,a+panel)
            faces.append(tuple(reversed(edge)) if row==0 else edge)
    sachet = mesh(name+' · crimped spice pouch', verts, faces, mat)
    sachet.data.materials.append(M['pouchCrimp'])
    for face in sachet.data.polygons:
        # The two shallow end seams catch diffuse light in the alternating ridges.
        end_seal = max(sachet.data.vertices[i].co.z for i in face.vertices) < z+.012
        end_seal |= min(sachet.data.vertices[i].co.z for i in face.vertices) > z+.201
        face.material_index = int(end_seal)
        face.use_smooth = not end_seal
    box(name+' · paper sticker', (x,y-.0525,z+.117), (.151,.004,.053), 'yogurtCup', .003)
    printed(name+' · spice label',name,x,y-.0555,z+.117,.021,.132)


def swept_dough(name, centers, widths, mat, closed=False):
    rings = []
    for i, center in enumerate(centers):
        before = centers[i-1] if closed or i else center
        after = centers[(i+1)%len(centers)] if closed else centers[min(i+1,len(centers)-1)]
        axis = (after-before).normalized()
        across = Vector((0,0,1)).cross(axis).normalized()
        up = axis.cross(across)
        width = widths[i]
        rings.append([tuple(center+width*(across*cos(a)+up*.85*sin(a)))
                      for a in (2*pi*j/14 for j in range(14))])
    if not closed:
        return ring_mesh(name,rings,mat)
    count = len(rings)
    faces = [(j*14+i,j*14+(i+1)%14,((j+1)%count)*14+(i+1)%14,((j+1)%count)*14+i)
             for j in range(count) for i in range(14)]
    return smooth(mesh(name,[p for ring in rings for p in ring],faces,mat))


def market_bagel(x, y, z, index):
    rng = Random(311+index)
    phase = index*1.58
    axes = (rng.uniform(.082,.089),rng.uniform(.074,.086))
    def shape(angle):
        wiggle = 1+.059*sin(3*angle+phase)+.034*cos(5*angle-phase)
        width = .037*(1+.12*cos(2*angle+phase)+.065*sin(5*angle))
        height = width*.85+.003+.004*sin(3*angle+phase)
        center = Vector((x+axes[0]*wiggle*cos(angle),y+axes[1]*wiggle*sin(angle),z+height))
        return center,width
    centers, widths = zip(*(shape(2*pi*i/56) for i in range(56)))
    swept_dough('Hand-rolled bagel', centers, widths, 'bagelCrust', closed=True)
    for _ in range(28):
        angle = rng.uniform(0,2*pi)
        center,width=shape(angle)
        a=rng.uniform(-.78,.78)
        seed = uv('Bagel sesame seed',
                  (center.x+.7*width*sin(a)*cos(angle),center.y+.7*width*sin(a)*sin(angle),
                   center.z+.85*width*cos(a)+.001),
                  (.0047,.0020,.0017),'coarseSalt',8,5)
        seed.rotation_euler.z = angle+rng.uniform(-1.7,1.7)


def market_pretzel(x, y, z, index):
    # Start and finish on opposite shoulders. A raised second strand crosses the first.
    points = [(-.130,.052,.032),(-.074,.015,.033),(.028,-.064,.032),
              (.125,-.105,.034),(.188,-.059,.036),(.182,.038,.036),
              (.105,.110,.036),(0,.132,.035),(-.115,.100,.036),
              (-.183,.025,.036),(-.182,-.064,.035),(-.113,-.104,.034),
              (-.042,-.074,.046),(.002,-.039,.091),(.055,.001,.067),(.119,.052,.036)]
    angle = -.11 if index else .10
    stretch = .96 if index else 1
    path=[Vector((x+u*cos(angle)-v*sin(angle),y+stretch*(u*sin(angle)+v*cos(angle)),
                  z+h+.003*sin(j+index))) for j,(u,v,h) in enumerate(points)]
    from mathutils.geometry import interpolate_bezier
    centers=[]
    for i,(first,last) in enumerate(zip(path,path[1:])):
        incoming=(last-path[max(0,i-1)])/6
        outgoing=(path[min(i+2,len(path)-1)]-first)/6
        centers.extend(interpolate_bezier(first,first+incoming,last-outgoing,last,6)[:-1])
    centers.append(path[-1])
    widths=[.031+.003*sin(i*.18+index)-.010*max(0,1-min(i,len(centers)-1-i)/8)
            for i in range(len(centers))]
    swept_dough('Hand-twisted pretzel',centers,widths,'pretzelCrust')
    rng=Random(583+index)
    for i in range(4,len(centers)-5,3):
        p=centers[i]
        salt = box('Pretzel coarse salt',(p.x+rng.uniform(-.008,.008),p.y+rng.uniform(-.008,.008),
                   p.z+.84*widths[i]),(.007,.006,.004),'coarseSalt',0)
        salt.rotation_euler.z=rng.uniform(0,pi)


def folded_dumpling(x, y, z, radius, index):
    # Pinch the wrapper into a slightly off-centre top with individually spaced folds.
    rng = Random(625+index)
    pleats = (8,10,9,11,8,10)[index]
    phase = rng.uniform(0,2*pi)
    lean_x,lean_y = rng.uniform(-.19,.19),rng.uniform(-.15,.15)
    height = radius*(1.30+.10*(index%3))
    profile = ((.36,0),(.73,.04),(.91,.16),(1,.33),(.98,.48),(.87,.64),
               (.71,.79),(.51,.91),(.30,.99),(.13,1.020),(.026,1.027))
    rings = []
    for r,t in profile:
        row = []
        for i in range(pleats*7):
            angle = 2*pi*i/(pleats*7)
            gather = -.13*max(0,cos(pleats*angle+phase+2.2*t+.82*sin(3*angle)))**3*t
            breadth = r*(1+gather+.053*cos(3*angle+phase)+.032*sin(2*angle))
            xx = x+radius*(breadth*cos(angle)+lean_x*t*t)
            yy = y+radius*(breadth*sin(angle)+lean_y*t*t)
            zz = z+height*(t+.030*r*t*cos(pleats*angle+phase+2*t))
            row.append((xx,yy,zz))
        rings.append(row)
    color = ('dumplingDough','dumplingLight','dumplingWheat')[index%3]
    ring_mesh('Hand-pinched dumpling',rings,color)
