"""Close-up fittings for the bedroom. Geometry uses the archived props' local axes."""
from math import atan2, cos, exp, pi, sin, tau
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

ARTWORK = Path(__file__).resolve().parents[4] / 'assets/models/terraced-village/daylight/source/bedroom-props.png'


def replace_mesh(obj, vertices, faces, materials, *, smooth=False):
    mesh = bpy.data.meshes.new(obj.name.split('::')[-2] if '::' in obj.name else obj.name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    for mat in materials:
        mesh.materials.append(mat)
    for modifier in list(obj.modifiers):
        obj.modifiers.remove(modifier)
    obj.data = mesh
    if smooth:
        for face in mesh.polygons:
            face.use_smooth = True
    obj['bake_group'] = 'smallprops'
    return mesh


def detail(room, name, reference):
    obj = bpy.data.objects.new(name, bpy.data.meshes.new(name))
    room.objects.link(obj)
    obj.matrix_world = reference.matrix_world.copy()
    obj['bedroom_prop_detail'] = True
    return obj


def bands(obj, rows, materials, *, caps=False, smooth=True, reverse=False):
    n = len(rows[0])
    faces = [(k*n+i, k*n+(i+1)%n, (k+1)*n+(i+1)%n, (k+1)*n+i)
             for k in range(len(rows)-1) for i in range(n)]
    if caps:
        faces.extend((tuple(reversed(range(n))), tuple(range(n*(len(rows)-1), n*len(rows)))))
    if reverse:
        faces = [tuple(reversed(face)) for face in faces]
    mesh = replace_mesh(obj, [v for row in rows for v in row], faces, materials, smooth=smooth)
    if caps:
        for face in list(mesh.polygons)[-2:]:
            face.use_smooth = False
    return mesh


def turned(obj, profile, material, count=64, *, caps=True):
    rows = [[(r*cos(i*tau/count), r*sin(i*tau/count), z) for i in range(count)] for r,z in profile]
    return bands(obj, rows, [material], caps=caps)


def bead(obj, points, radius, mat, sides=8):
    """Sweep a round section along an open wire with a continuous frame."""
    points = [Vector(p) for p in points]
    rows = []
    axis = Vector((0, 0, 1))
    for i,p in enumerate(points):
        tangent = (points[min(i+1,len(points)-1)] - points[max(i-1,0)]).normalized()
        if abs(axis.dot(tangent)) > .97:
            axis = Vector((1, 0, 0))
        axis = (axis - tangent*axis.dot(tangent)).normalized()
        cross = tangent.cross(axis)
        rows.append([p+radius*(axis*cos(j*tau/sides)+cross*sin(j*tau/sides)) for j in range(sides)])
    return bands(obj, rows, [mat], caps=True)


def ink_material(finish, name, roughness, image):
    mat = finish(name, (.65,.65,.65), roughness=roughness)
    mat['village_live_material'] = True
    nodes = mat.node_tree.nodes
    texture = nodes.new('ShaderNodeTexImage')
    texture.image = image
    mat.node_tree.links.new(texture.outputs['Color'], nodes.get('Principled BSDF').inputs['Base Color'])
    nodes.get('Principled BSDF').inputs['Specular IOR Level'].default_value = .23
    return mat


def map_art(mesh, tile, coords):
    x,y,w,h = tile
    uv = mesh.uv_layers.new(name='UVMap')
    for p in mesh.polygons:
        for loop in p.loop_indices:
            v = mesh.loops[loop].vertex_index
            u,t = coords[v]
            uv.data[loop].uv = ((x+1+(w-2)*u)/1536, 1-(y+h-1-(h-2)*t)/1024)


def panel(room, source, title, tile, corners, material):
    obj = detail(room, title, source)
    mesh = replace_mesh(obj, corners, [(0,1,2,3)], [material])
    map_art(mesh, tile, [(0,0),(1,0),(1,1),(0,1)])
    return obj


def retire_print(obj):
    # Leave the source lettering available to the artist in the native collection.
    obj.hide_render = True
    obj.hide_viewport = True


def ear_pad(obj, velvet, scrim, seam):
    side = 1 if obj.location.x < 2.59 else -1
    # Section from the earcup flange over the pillow and back into the open ear well.
    section = [(-.009,.79),(-.007,.94),(-.003,1.),(.004,1.),(.008,.95),
               (.011,.85),(.0115,.73),(.009,.62),(.005,.57),(-.004,.54),(-.005,.36)]
    rows=[]
    for x,r in section:
        row=[]
        for j in range(80):
            a=tau*j/80
            tuck=(.00065*cos(14*a+.7*sin(3*a)) + .00032*cos(21*a))*exp(-((r-.89)/.19)**2)
            row.append((side*(x+tuck), .0305*r*cos(a), .0405*r*sin(a)))
        rows.append(row)
    mesh=bands(obj,rows,[velvet,scrim,seam],caps=True,reverse=side<0)
    for p in mesh.polygons:
        if 8*80<=p.index<10*80 or p.index==len(mesh.polygons)-1:
            p.material_index=1
        elif 80<=p.index<160:
            p.material_index=2


def rounded_tile(obj, materials):
    mesh=obj.data
    broad=sorted(mesh.polygons,key=lambda f:f.area,reverse=True)[:2]
    if 'Megaminx' in obj.name:
        face=max(broad,key=lambda f:f.normal.dot(f.center))
    else:
        face=max(broad,key=lambda f:f.normal.z)
    rim=[mesh.vertices[i].co.copy() for i in face.vertices]
    center=sum(rim,Vector())/len(rim)
    normal=face.normal.copy()
    rounded=[]
    for j,p in enumerate(rim):
        a=p.lerp(rim[j-1],.19)
        b=p.lerp(rim[(j+1)%len(rim)],.19)
        for step in range(4):
            t=step/3
            rounded.append(a*(1-t)**2+p*(2*(1-t)*t)+b*t*t)
    original=obj.active_material
    if original not in materials:
        satin=original.copy()
        satin['village_live_material']=True
        satin.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.39
        materials[original]=satin
    rows=[[center+(p-center)*s+normal*z for p in rounded] for s,z in
          ((.94,-.00033),(1.,-.00016),(.995,.00031),(.94,.00062))]
    bands(obj,rows,[materials[original]],caps=True)


def lounge(parts, ink, wood_ink, velvet, scrim, seam):
    puzzle_materials={}
    by_name=dict(parts)
    for n,obj in parts:
        if n.startswith('Lounge table larger rounded waln'):
            wood=obj.active_material
            profile=[(.299,.445),(.306,.446),(.317,.450),(.327,.455),(.329,.458),
                     (.327,.4595),(.327,.4612),(.330,.463),(.330,.470),(.328,.474),(.323,.4785),(.319,.480)]
            mesh=turned(obj,profile,wood,112)
            mesh.materials.append(wood_ink)
            mesh.polygons[-1].material_index=1
            map_art(mesh,(1176,588,352,352),[(.5+v.co.x/.660,.5+v.co.y/.660) for v in mesh.vertices])
        elif n.startswith('Nook headphone cushioned ear pad'):
            ear_pad(obj,velvet,scrim,seam)
        elif n.startswith(('3x3 colored facelet','4x4 colored facelet','Megaminx corner facelet',
                           'Megaminx edge facelet','Megaminx central pentagon')):
            rounded_tile(obj,puzzle_materials)
    foam=by_name['Latte heart milk foam art']
    crema=by_name['Latte crema surface']
    foam.matrix_world=crema.matrix_world.copy()
    rows=[]
    coords=[]
    for r,z in ((.00001,.00104),(.016,.00102),(.030,.00094),(.0338,.00080)):
        row=[]
        for j in range(96):
            a=-tau*j/96
            x,y=r*cos(a),r*sin(a)
            row.append((x,y,z))
            coords.append((.5+x/.0676,.5+y/.0676))
        rows.append(row)
    mesh=bands(foam,rows,[ink])
    map_art(mesh,(1224,0,288,288),coords)


def lampshade(room,obj,linen,trim,brass,opal):
    # Closed strip with a linen exterior, a pale lining and two bound hems.
    section=[(.102,.871,0),(.105,.870,1),(.108,.873,1),(.108,.879,1),
             (.106,.882,0),(.081,1.069,0),(.082,1.073,1),(.081,1.079,1),
             (.078,1.080,1),(.076,1.077,1),(.078,1.069,0),(.102,.881,0),(.102,.871,0)]
    rows=[]
    for r,z,_ in section:
        row=[]
        for j in range(144):
            a=j*tau/144
            rr=r+.0037*cos(36*a)
            row.append((rr*cos(a),rr*sin(a),z))
        rows.append(row)
    mesh=bands(obj,rows,[linen,trim])
    for p in mesh.polygons:
        p.material_index=section[p.index//144][2]
    bulb=detail(room,'Lamp · opal bulb',obj)
    turned(bulb,[(.011,.900),(.013,.923),(.019,.934),(.024,.946),(.025,.957),
                 (.023,.968),(.018,.977),(.009,.983),(.002,.984)],opal,40)
    holder=detail(room,'Lamp · brass socket',obj)
    turned(holder,[(.016,.891),(.018,.894),(.016,.914),(.018,.916),(.018,.921),(.013,.923)],brass,40)
    for j in range(3):
        a=tau*j/3
        arm=detail(room,'Lamp · shade support',obj)
        bead(arm,[(r*cos(a),r*sin(a),z) for r,z in ((.015,.916),(.028,.925),(.090,.920),(.098,.920))],.0016,brass)


def nightstands(room,parts,ink,linen,trim,brass,opal):
    by_name=dict(parts)
    move=Vector((2.555,.012,.0145))
    socket=by_name['Left nightstand wall outlet'].matrix_world.translation
    wall=Matrix.Translation((-.125,3.060,.935)) @ Matrix.Rotation(-pi/2,4,'Z') @ Matrix.Translation(-socket)
    for n,obj in parts:
        if 'bedside chest glowing line' in n:
            lampshade(room,obj,linen,trim,brass,opal)
        elif n.endswith('bedside chest body'):
            # Match the lamp base to the new eased walnut top.
            top=detail(room,'Nightstand · overhanging walnut top',obj)
            top.data=obj.data.copy()
            middle = sum(v.co.z for v in top.data.vertices)/len(top.data.vertices)
            for v in top.data.vertices:
                v.co.x*=1.045
                v.co.y*=1.038
                v.co.z=.685-obj.location.z if v.co.z<middle else .7025-obj.location.z
            bevel=top.modifiers.new('Eased walnut edges','BEVEL')
            bevel.width=.004
            bevel.segments=3
            top.modifiers.new('Planar top','WEIGHTED_NORMAL')
            top['bake_group']='smallprops'
        elif n in ('Coffee coaster','Ivory coffee cup','Coffee cup handle','Actual coffee surface'):
            obj.location.z-=.0185
        elif n in ('Recipe notebook linen cover','Notebook quiet title'):
            obj.location.z-=.0105
        elif n.startswith(('Nightstand smartphone','Phone ')):
            obj.location+=move
            if n.startswith(('Phone charging battery','Phone lock screen','Phone charging status','Phone home gesture')):
                retire_print(obj)
        elif n.startswith(('Left nightstand wall outlet','Nightstand outlet screw','Bedside USB C charger',
                           'Charger cable plug shell','Charger front USB C socket')):
            obj.matrix_world=wall@obj.matrix_world
    phone=by_name['Nightstand smartphone face glass']
    # Map the print onto the original round-cornered top. The camera and speaker sit above it.
    mesh=phone.data.copy()
    phone.data=mesh
    mesh.materials.append(ink)
    for p in mesh.polygons:
        if p.normal.z>.99: p.material_index=len(mesh.materials)-1
    for uv in list(mesh.uv_layers):
        mesh.uv_layers.remove(uv)
    map_art(mesh,(968,0,248,512),[(.5+v.co.x/.068,.5+v.co.y/.142) for v in mesh.vertices])
    cable=by_name['Connected bedside charging cable']
    cable.data=cable.data.copy()
    cable.matrix_world=Matrix.Identity(4)
    cable.data.splines.clear()
    spline=cable.data.splines.new('BEZIER')
    points=[(-.1391,2.433,.7067),(-.136,2.412,.705),(-.098,2.411,.7045),(-.09,2.48,.7045),
            (-.093,2.68,.7045),(-.095,2.799,.7045),(-.105,2.861,.680),(-.125,2.921,.724),
            (-.125,2.966,.900),(-.125,2.991,.925)]
    spline.bezier_points.add(len(points)-1)
    for p,co in zip(spline.bezier_points,points):
        p.co=co
        p.handle_left_type=p.handle_right_type='AUTO'
    cable.data.bevel_depth=.0021
    cable['bake_group']='smallprops'


def cabinet(room,parts,ink,satin,brass):
    by_name=dict(parts)
    lcd=by_name['Laptop code editor LCD']
    panel(room,lcd,'Laptop · recipe editor',(0,0,960,576),
          [(-.152,-.00068,-.0905),(.152,-.00068,-.0905),(.152,-.00068,.0905),(-.152,-.00068,.0905)],ink)
    books=sorted((o for n,o in parts if n.startswith('Bookshelf bound volume')),key=lambda o:o.location.x)
    for i,book in enumerate(books):
        half,depth,height=[max(abs(v.co[j]) for v in book.data.vertices) for j in range(3)]
        spine=detail(room,'Book · rounded cloth spine',book)
        vertices=[]
        coords=[]
        for z,t in ((-height+.0008,0),(height-.0008,1)):
            for j in range(15):
                u=j/14
                x=half*(2*u-1)
                y=-depth-.0003-.0047*sin(pi*u)**.7+.0008*exp(-((u-.12)/.05)**2)
                vertices.append((x,y,z))
                coords.append((u,t))
        mesh=replace_mesh(spine,vertices,[(j,j+1,j+16,j+15) for j in range(14)],[ink],smooth=True)
        map_art(mesh,(336+105*i,588,82,398),coords)
    for n,obj in parts:
        if n.startswith(('Laptop Rust code','Laptop editor ','Laptop explorer ','Laptop active ','Book spine title')):
            retire_print(obj)
        elif n.startswith('Inset cabinet door edge grip'):
            # Turn a pair of small projecting edge pulls toward the visitor.
            lo,hi=[Vector(obj.bound_box[k]) for k in (0,6)]
            center=(lo+hi)*.5
            h=(hi.z-lo.z)*.5
            pts=[(center.x,center.y+y,center.z+h*z) for y,z in
                 ((0,-.89),(-.014,-.80),(-.018,-.57),(-.018,.57),(-.014,.80),(0,.89))]
            bead(obj,pts,.003,brass,12)
        elif n.startswith('Display case additional ivory') and obj.type=='MESH' and obj.active_material:
            lo,hi=[Vector(obj.bound_box[k]) for k in (0,6)]
            if 'Soft porcelain ivory' not in obj.active_material.name or max(hi.x-lo.x,hi.y-lo.y)>.055 or hi.z-lo.z>.022:
                continue
            # Dish the keycap between the shoulders and preserve the printed legend height.
            mid=(lo+hi)*.5
            w,h=(hi.x-lo.x)*.5,(hi.y-lo.y)*.5
            outline=[(-.85,-1),(.85,-1),(1,-.84),(1,.84),(.85,1),(-.85,1),(-1,.84),(-1,-.84)]
            rows=[[(mid.x+w*x*s,mid.y+h*y*s,z) for x,y in outline] for s,z in
                  ((.94,lo.z),(1,lo.z+.0005),(.90,hi.z-.0004),(.83,hi.z),(.53,hi.z-.00028),(.14,hi.z-.00057))]
            bands(obj,rows,[satin],caps=True)


def bench(room,parts,ink,steel,rubber,collar):
    by_name=dict(parts)
    handle=by_name['Solder iron handle']
    profile=[(.005,-.059),(.007,-.058),(.009,-.053)]
    for k in range(8):
        z=-.048+.005*k
        profile.extend(((.0100,z),(.0105,z+.0010),(.0091,z+.0028),(.0091,z+.0041)))
    profile.extend(((.0092,-.005),(.0085,.025),(.0075,.048),(.005,.059)))
    turned(handle,profile,rubber,40)
    ferrule=detail(room,'Iron · brushed ferrule',handle)
    turned(ferrule,[(.0057,-.061),(.009,-.060),(.0098,-.0585),(.0098,-.054),(.009,-.052)],collar,40)
    barrel=by_name['Solder iron metal barrel']
    cradle=detail(room,'Iron · spring cradle',barrel)
    cradle.matrix_world=Matrix.Identity(4)
    center=barrel.matrix_world
    points=[]
    for j in range(121):
        t=j/120
        a=tau*4.5*t-pi/2
        r=.011+.002*t
        points.append(center@Vector((r*cos(a),r*sin(a),-.026+.056*t)))
    base=by_name['Solder iron weighted cradle']
    z=max((base.matrix_world@Vector(v)).z for v in base.bound_box)-.001
    points=[Vector((points[0].x,points[0].y,z))]+points+[Vector((points[-1].x,points[-1].y,z))]
    bead(cradle,points,.00165,steel,8)
    spool=by_name['Solder wire spool']
    wire=detail(room,'Solder · wound silver wire',spool)
    points=[]
    for j in range(15*36+1):
        a=tau*j/36
        t=j/(15*36)
        points.append((.0382*cos(a),.0382*sin(a),-.021+.042*t))
    bead(wire,points,.00138,steel,7)
    display=by_name['Soldering station display']
    panel(room,display,'Iron · temperature readout',(1224,300,304,94),
          [(-.058,-.0015,-.015),(.058,-.0015,-.015),(.058,-.0015,.015),(-.058,-.0015,.015)],ink)
    retire_print(by_name['Solder station temperature'])
    knob=by_name['Solder station temperature dial']
    rows=[]
    for z,r in ((-.006,.012),(-.0048,.014),(.0038,.014),(.006,.0127)):
        rows.append([((r+.00055*(j%2))*cos(j*tau/64),(r+.00055*(j%2))*sin(j*tau/64),z) for j in range(64)])
    bands(knob,rows,[collar],caps=True,smooth=False)


def tube(obj,ink,cardboard,facing):
    count=64
    # Duplicate the back seam so mipmapping never interpolates across the front lettering.
    profile=[(.033,-.187),(.033,.186),(.0325,.187),(.0304,.187),(.0302,.185),(.0302,-.18)]
    rows=[[(r*sin(facing-pi+j*tau/count),-r*cos(facing-pi+j*tau/count),z) for j in range(count+1)] for r,z in profile]
    vertices=[p for row in rows for p in row]
    faces=[(k*(count+1)+j,k*(count+1)+j+1,(k+1)*(count+1)+j+1,(k+1)*(count+1)+j)
           for k in range(len(rows)-1) for j in range(count)]
    faces.append(tuple(reversed(range(count))))
    faces.append(tuple(range((len(rows)-1)*(count+1),(len(rows)-1)*(count+1)+count)))
    mesh=replace_mesh(obj,vertices,faces,[ink,cardboard],smooth=True)
    for p in mesh.polygons:
        if p.index>=count: p.material_index=1
    map_art(mesh,(0,584,320,416),[(j/count,min(1,max(0,(z+.187)/.373))) for _,z in profile for j in range(count+1)])


def feather_shuttle(room,source,cork,ivory,quill,thread):
    base=detail(room,'Shuttle · cork nose',source)
    turned(base,[(.001,.153),(.007,.154),(.010,.160),(.0108,.173),(.0102,.177)],cork,40)
    band=detail(room,'Shuttle · green binding',source)
    turned(band,[(.0106,.171),(.0108,.1712),(.0108,.175),(.0106,.1752)],thread,40)
    vertices=[]
    faces=[]
    indices=[]
    for j in range(16):
        a=tau*j/16
        # A swept shaft and a cupped, overlapping vane form each feather.
        start=len(vertices)
        for z,r,w in ((.176,.009,.0007),(.190,.013,.0009),(.199,.016,.0030),
                      (.211,.021,.0050),(.229,.027,.0055),(.237,.0287,.0032),(.239,.029,.0006)):
            twist=a+2.5*(z-.176)
            for u in (-1,-.09,.09,1):
                b=twist+u*w/r
                radius=r+.00063*(1-u*u)
                vertices.append((radius*cos(b),radius*sin(b),z+.0012*u))
        for k in range(6):
            for s in range(3):
                i=start+k*4+s
                faces.append((i,i+1,i+5,i+4))
                indices.append(1 if s==1 else 0)
    plume=detail(room,'Shuttle · sixteen feather vanes',source)
    mesh=replace_mesh(plume,vertices,faces,[ivory,quill],smooth=True)
    for p,i in zip(mesh.polygons,indices):p.material_index=i
    for z,r in ((.190,.0134),(.196,.0154)):
        lace=detail(room,'Shuttle · skirt lacing',source)
        turned(lace,[(r-.0005,z-.0006),(r+.0006,z-.00035),(r+.0006,z+.00035),
                     (r-.0005,z+.0006),(r-.0005,z-.0006)],thread,48,caps=False)


def upgrade_room_props(room,parts,finish,weave):
    image=bpy.data.images.load(str(ARTWORK))
    image.pack()
    ink=ink_material(finish,'Room · printed surfaces',.57,image)
    crema=ink_material(finish,'Latte · poured milk and crema',.32,image)
    steel=finish('Tools · brushed steel',(.50,.55,.58),.73,.32)
    brass=finish('Room · satin brass',(.60,.39,.16),.65,.33)
    rubber=finish('Iron · graphite silicone',(.052,.065,.073),roughness=.72)
    opal=finish('Lamp · opal glass',(.94,.84,.61),roughness=.30)
    cloth=weave('Headphones · graphite velour',(.07,.056,.073),.0022)
    lining=finish('Room · shadowed cloth',(.039,.043,.049),roughness=.90)
    seam=finish('Headphones · seam cord',(.17,.125,.15),roughness=.72)
    linen=weave('Lamp · flax shade',(.73,.60,.43),.0023)
    trim=finish('Lamp · bound ivory hem',(.75,.64,.50),roughness=.76)
    ivory=finish('Room · satin ivory',(.83,.81,.73),roughness=.42)
    cork=finish('Shuttle · natural cork',(.51,.34,.18),roughness=.83)
    quill=finish('Shuttle · feather shaft',(.68,.65,.51),roughness=.66)
    green=finish('Shuttle · waxed green thread',(.065,.24,.16),roughness=.56)
    for m in (rubber,opal,lining,seam,trim,ivory,cork,quill,green):
        m['village_live_material']=True
    lounge(parts,crema,ink,cloth,lining,seam)
    nightstands(room,parts,ink,linen,trim,brass,opal)
    cabinet(room,parts,ink,ivory,brass)
    bench(room,parts,ink,steel,rubber,brass)
    from bedroom_shoes import fit_subaxia
    fit_subaxia(room,parts,finish)
    tubes=sorted((obj for n,obj in parts if n.startswith('Badminton shuttle tube cardboard')),key=lambda o:o.location.x)
    open_tube=tubes[-1]
    lid=finish('Victor · white plastic cap',(.90,.92,.91),roughness=.48)
    lid['village_live_material']=True
    for n,obj in parts:
        if n.startswith(('Shuttle tube brand','Shuttle tube contents','Shuttle tube feather','Shuttle tube printed band')):
            retire_print(obj)
        elif n.startswith('Shuttle tube removable cap'):
            if abs(obj.location.x-open_tube.location.x)<.001 and obj.location.z>.4:
                obj.location=Vector((-1.72,-2.953,.04075))
            # A narrow snap bead and shallow recessed face separate the white cap from the paper.
            turned(obj,[(.032,-.012),(.0337,-.011),(.0342,-.009),(.0342,-.006),(.0336,-.005),
                        (.0336,.008),(.0333,.0093),(.032,.010),(.0305,.010),(.0300,.0092)],lid,80)
        elif n.startswith('Badminton shuttle tube cardboard'):
            tube(obj,ink,cork,(.34,.70,.58)[tubes.index(obj)])
    feather_shuttle(room,open_tube,cork,ivory,quill,green)
