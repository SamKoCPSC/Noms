"""Fittings for the coffee cabinet, playing-card rack, exercise gear and keyboard bench."""
from math import atan2, ceil, cos, exp, hypot, pi, sin, sqrt, tau

import bpy
from mathutils import Matrix, Vector
from mathutils.geometry import interpolate_bezier

from bedroom_props import bands, bead, detail, replace_mesh, retire_print, turned
from bedroom_watches import circle, rectangle


def wire_bundle(obj, wires, materials, sides=6):
    """Join small swept wires into one mesh while keeping the strands individually editable."""
    vertices, faces, finishes = [], [], []
    for path, radius, finish in wires:
        points = [Vector(p) for p in path]
        start = len(vertices)
        axis = Vector((0, 0, 1))
        for i, p in enumerate(points):
            tangent = (points[min(i+1,len(points)-1)] - points[max(0,i-1)]).normalized()
            if abs(tangent.dot(axis)) > .98:
                axis = Vector((1,0,0))
            axis = (axis-tangent*axis.dot(tangent)).normalized()
            normal = tangent.cross(axis)
            vertices.extend(p+radius*(axis*cos(j*tau/sides)+normal*sin(j*tau/sides)) for j in range(sides))
        for i in range(len(points)-1):
            for j in range(sides):
                a=start+i*sides+j
                b=start+i*sides+(j+1)%sides
                faces.append((a,b,b+sides,a+sides))
                finishes.append(finish)
    mesh=replace_mesh(obj,vertices,faces,materials,smooth=True)
    for face,index in zip(mesh.polygons,finishes):
        face.material_index=index


# The spout and handle share a diameter. Turn it slightly toward the aisle so the
# lip, opening and handle can all be seen from the front of the coffee cabinet.
PITCHER_AXIS = Vector((cos(.23), sin(.23), 0))
PITCHER_CENTER = Vector((.600, .025, 0))


def pitcher(obj, steel, brushed):
    # Radius, elevation, depth of the pressed pouring channel. Following the
    # sheet over the lip and back to the floor leaves a genuinely hollow vessel.
    outside = [
        (.0460, .6160, 0), (.0495, .6164, 0), (.0524, .6176, 0),
        (.0547, .6198, 0), (.0560, .6232, 0), (.0564, .6280, 0),
        (.0563, .6430, 0), (.0541, .6740, 0), (.0509, .7060, .0005),
        (.0485, .7300, .0030), (.0477, .7430, .0078), (.0475, .7510, .0124),
        (.0475, .7535, .0142), (.0473, .7540, .0144),
    ]
    inside = [
        (.0469, .7541, .0144), (.0465, .7538, .0143), (.0464, .7533, .0141),
        (.0464, .7510, .0124), (.0466, .7430, .0078), (.0474, .7300, .0030),
        (.0498, .7060, .0005), (.0530, .6740, 0), (.0552, .6430, 0),
        (.0553, .6280, 0), (.0547, .6240, 0), (.0531, .6215, 0),
        (.0495, .6195, 0), (.0455, .6191, 0),
    ]
    segments = 96
    side = Vector((-PITCHER_AXIS.y, PITCHER_AXIS.x, 0))
    rows = []
    for radius, z, press in outside + inside:
        row = []
        for j in range(segments):
            a = tau*j/segments
            delta = a - pi
            fold = exp(-(abs(delta)/.35)**1.55)
            radial = radius*cos(a) - press*fold
            across = radius*sin(a)*(1 - .30*fold*press/.0144)
            row.append(PITCHER_CENTER + radial*PITCHER_AXIS + across*side
                       + Vector((0, 0, z - .19*press*fold)))
        rows.append(row)
    mesh = bands(obj, rows, [steel, brushed], caps=True)
    uv = mesh.uv_layers.new(name='UVMap')
    # The spun finish runs around the interior. Unwrap the wall continuously,
    # including the seam where the last quad wraps back to the first vertex.
    for face in mesh.polygons:
        if face.index == len(mesh.polygons)-1:
            face.material_index = 1
            # The flat bottom gets an even finish at the final tool pass.
            for loop in face.loop_indices:
                uv.data[loop].uv = (.5, .014)
        elif len(outside)*segments <= face.index < len(mesh.polygons)-2:
            face.material_index = 1
            station = face.index % segments
            for loop in face.loop_indices:
                vertex = mesh.loops[loop].vertex_index
                u = station if vertex % segments == station else station+1
                v = (mesh.vertices[vertex].co.z - .6191) / (.7541 - .6191)
                uv.data[loop].uv = (u/segments, v)


def spun_finish(material):
    # Small, seamless grain. A few broken circumferential strokes survive a
    # close-up while ordinary mip filtering blends them at tour distance.
    width, height = 96, 256
    image = bpy.data.images.new('Pitcher brushed steel', width, height, alpha=False)
    pixels = []
    for y in range(height):
        for x in range(width):
            angle = tau*x/width
            line = sin(y*2.18 + .43*sin(3*angle)) * (.63 + .37*cos(2*angle + y*.13))
            fine = sin(y*2.91 + sin(angle + y*.52))
            tone = .66 + .024*line + .012*fine
            pixels.extend((tone, tone*.993, tone*.984, 1))
    image.pixels.foreach_set(pixels)
    image.pack()
    tree = material.node_tree
    texture = tree.nodes.new('ShaderNodeTexImage')
    texture.image = image
    tree.links.new(texture.outputs['Color'], tree.nodes.get('Principled BSDF').inputs['Base Color'])


def pitcher_handle(room, old, steel):
    # Bend one sheet into a rectangular loop with a long, slightly raked back.
    # The two cropped ends meet the sidewall below the lip and above the heel.
    bends = [
        ((.0472,.7430), (.056,.7450), (.069,.7482), (.077,.7495)),
        ((.077,.7495), (.082,.7503), (.0852,.7485), (.0850,.7430)),
        ((.0850,.7430), (.0843,.7260), (.0806,.6980), (.0790,.6870)),
        ((.0790,.6870), (.0783,.6812), (.0764,.6787), (.0715,.6762)),
        ((.0715,.6762), (.0655,.6735), (.0580,.6708), (.0539,.6690)),
    ]
    points = []
    for bend in bends:
        controls = [PITCHER_CENTER + r*PITCHER_AXIS + Vector((0, 0, z)) for r,z in bend]
        curve = interpolate_bezier(*controls, 10)
        points.extend(curve[1:] if points else curve)
    width = Vector((-PITCHER_AXIS.y, PITCHER_AXIS.x, 0))
    # Divide the broad faces so the cut ends can actually follow the cylinder.
    edge = rectangle(0, 0, .0195, .00155, .00033)
    across = (-.0048, 0, .0048)
    section = [edge[0], *((x, edge[0][1]) for x in across), *edge[1:5],
               *((x, edge[4][1]) for x in reversed(across)), *edge[5:]]
    rows = []
    for i, p in enumerate(points):
        tangent = (points[min(i+1,len(points)-1)]-points[max(0,i-1)]).normalized()
        normal = tangent.cross(width).normalized()
        # Curve the cut edge to the vessel so even the corners of the strap meet it.
        along = (p-PITCHER_CENTER).dot(PITCHER_AXIS)
        root_radius = bends[0][0][0] if i < len(points)//2 else bends[-1][-1][0]
        wrap = max(0, 1 - (along-root_radius)/.009)
        rows.append([p + x*width + y*normal - PITCHER_AXIS*(wrap*x*x/(2*along))
                     for x,y in section])
    strap = detail(room, 'Pitcher · formed stainless handle', old)
    bands(strap, rows, [steel], caps=True)
    retire_print(old)


def carafe(obj):
    # Support the straight side normals at each end, with a thin inner wall around the screen.
    profile=((.006,1.019),(.042,1.019),(.045,1.0198),(.047,1.022),
             (.048,1.027),(.048,1.030),(.048,1.231),(.048,1.2365),
             (.0477,1.2382),(.0471,1.2388),(.04655,1.2382),(.0464,1.2367),
             (.0464,1.231),(.0464,1.031),(.046,1.027),(.044,1.0245),
             (.041,1.024),(.006,1.024))
    rows=[]
    for r,z in profile:
        row=[]
        for j in range(96):
            a=j*tau/96
            delta=atan2(sin(a+pi/2),cos(a+pi/2))
            spout=max(0,(z-1.231)/.008)*exp(-(delta/.29)**2)
            row.append((.670+r*cos(a),r*sin(a)-.009*spout,z+.0017*spout))
        rows.append(row)
    bands(obj,rows,[obj.active_material],caps=True)


def portafilter(room, basket, steel):
    center=(.870,.046)
    profile=((.025,.616),(.028,.617),(.031,.634),(.0325,.646),
             (.033,.650),(.0327,.6515),(.0311,.6518),(.0304,.650),
             (.0293,.644),(.0251,.627),(.0246,.626),(.022,.6255))
    rows=[[(center[0]+x,center[1]+y,z) for x,y in circle(r,96)] for r,z in profile]
    bands(basket,rows,[steel])
    # Each grid cell surrounds a real hole. The rolled annulus overlaps the outermost cells.
    vertices, faces=[],[]
    pitch=.0032
    for row in range(-7,8):
        for col in range(-7,8):
            if hypot(col*pitch,row*pitch)>.0236: continue
            x,y=center[0]+col*pitch,center[1]+row*pitch
            start=len(vertices)
            # Square cells meet edge to edge. Midpoints and corners alternate around their perimeter.
            for j in range(8):
                a=j*tau/8
                dx,dy=cos(a),sin(a)
                limit=max(abs(dx),abs(dy))
                vertices.append((x+.5*pitch*dx/limit,y+.5*pitch*dy/limit,.626))
            vertices.extend((x+dx,y+dy,.626) for dx,dy in circle(.00082,8))
            vertices.extend((x+dx,y+dy,.6254) for dx,dy in circle(.00066,8))
            for j in range(8):
                k=(j+1)%8
                faces.extend(((start+j,start+k,start+8+k,start+8+j),
                              (start+8+j,start+8+k,start+16+k,start+16+j)))
    plate=detail(room,'Basket · perforated steel floor',basket)
    replace_mesh(plate,vertices,faces,[steel])


def press_filter(room,rod,steel):
    collar=detail(room,'French press · crimped filter edge',rod)
    turned(collar,[(.0387,-.1205),(.0433,-.1205),(.0441,-.1200),(.0441,-.1184),
                   (.0434,-.1178),(.0387,-.1178),(.0387,-.1205)],steel,caps=False)
    wires=[]
    pitch=.0022
    for k in range(-18,19):
        offset=k*pitch
        extent=sqrt(.042**2-offset**2)
        steps=max(4,ceil(2*extent/(pitch*.5)))
        for cross in (False,True):
            path=[]
            for j in range(steps+1):
                along=extent*(2*j/steps-1)
                over=.00022*cos(along*pi/pitch+k*pi)
                path.append((offset,along,-.1191+over) if cross else (along,offset,-.1191-over))
            wires.append((path,.00031,0))
    disc=detail(room,'French press · woven plunger screen',rod)
    wire_bundle(disc,wires,[steel],4)
    hub=detail(room,'French press · filter retaining nut',rod)
    turned(hub,[(.0047,-.122),(.0065,-.121),(.0065,-.117),(.0056,-.1165)],steel,6)


def card_carton(room,box,paper):
    # A hollow single-sheet carton leaves room for the folded closure and its side tabs.
    profile=((.068,.030,-.0555),(.070,.032,-.0544),(.070,.032,.0553),
             (.0697,.0317,.0555),(.0687,.0307,.0555),(.0684,.0304,.0548),(.0684,.0304,.046))
    rows=[[(x,y,z) for x,y in rectangle(0,0,w,d,.0013)] for w,d,z in profile]
    bands(box,rows,[paper],caps=True,smooth=False)
    tabs=detail(room,'Card carton · folded dust flaps',box)
    vertices,faces=[],[]
    for side in (-1,1):
        start=len(vertices)
        for x,y,z in ((.0342,-.0137,.05465),(.0342,.0135,.05465),(.018,.011,.0531),
                      (.014,.007,.0528),(.015,-.008,.0528),(.021,-.0124,.0534)):
            vertices.append((side*x,y,z))
        faces.append(tuple(start+i for i in (range(6) if side>0 else reversed(range(6)))))
    replace_mesh(tabs,vertices,faces,[paper])
    # The manufacturer's glue joint runs down the rear of the right side panel.
    seam=detail(room,'Card carton · glued side seam',box)
    vertices=[(.0351,.006,-.052),(.0351,.013,-.054),(.0351,.013,.053),(.0351,.006,.0495)]
    replace_mesh(seam,vertices,[(0,1,2,3)],[paper])


def card_closure(flap,paper):
    # Slight bow across the lid with rounded, clipped shoulders and a turned-in front tongue.
    levels=[(.0143,.00025,.0329),(.0130,.00035,.0331),(.009,-.0015,.0325),
            (-.007,-.00165,.0325),(-.0128,-.00165,.0318),(-.0145,-.0021,.0285),
            (-.0146,-.0050,.0265)]
    rows=[[(u*w,y,z+.00032*(1-u*u)) for u in (-1,-.95,-.5,0,.5,.95,1)] for y,z,w in levels]
    vertices=[v for row in rows for v in row]
    faces=[(r*7+j,(r+1)*7+j,(r+1)*7+j+1,r*7+j+1) for r in range(len(rows)-1) for j in range(6)]
    replace_mesh(flap,vertices,faces,[paper],smooth=True)


def seal_strip(seal):
    ink=seal.active_material
    # A revenue seal bends over the front edge onto the recessed flap.
    profile=[(-.01245,-.0107),(-.01245,-.004),(-.01197,-.0033),(-.0111,-.0021),
             (-.0104,-.00185),(.006,-.00184),(.014,-.00175)]
    rows=[[(x,y,z) for x in (-.009,.009)] for y,z in profile]
    replace_mesh(seal,[v for r in rows for v in r],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(rows)-1)],[ink])


def knurled_handle(obj,steel):
    radius=max(v.co.x for v in obj.data.vertices)
    half=max(v.co.z for v in obj.data.vertices)
    grip=half*.76
    turned(obj,[(radius*.89,-half),(radius,-half+.001),(radius,-grip-.002),
                (radius*.94,-grip),(radius*.94,grip),(radius,grip+.002),(radius,half-.001),
                (radius*.89,half)],steel)
    # Staggered axial rings form a continuous two-direction diamond cut. Each tooth has a flat tip.
    around=24
    rows=max(6,round(2*grip/.0026))
    vertices, faces=[],[]
    for k in range(rows+1):
        for j in range(around):
            a=(j+.5*(k%2))*tau/around
            vertices.append((radius*.955*cos(a),radius*.955*sin(a),grip*(2*k/rows-1)))
    for k in range(1,rows):
        for j in range(around):
            middle=j+(k%2)
            rim=[(k-1)*around+middle%around,k*around+(j+1)%around,
                 (k+1)*around+middle%around,k*around+j]
            a=(middle+.5*((k+1)%2))*tau/around
            center=Vector((radius*1.04*cos(a),radius*1.04*sin(a),grip*(2*k/rows-1)))
            start=len(vertices)
            for i in rim:
                vertices.append(center.lerp(Vector(vertices[i]),.27))
            for m in range(4):
                faces.append((rim[m],rim[(m+1)%4],start+(m+1)%4,start+m))
            faces.append(tuple(start+m for m in range(4)))
    return vertices,faces


def jump_rope(room,parts,cord,tracer,steel):
    by_name=dict(parts)
    source=by_name['Shelf coiled jump rope']
    # One continuous spiral connects the bearings. The radial spacing also keeps the turns apart.
    angles=(-2.34, -.65+3*tau)
    coil=[]
    for i in range(721):
        t=i/720
        a=angles[0]+(angles[1]-angles[0])*t
        r=.048+.023*t
        coil.append(Vector((.220+r*cos(a),.064+r*sin(a),.6071+.0004*sin(2*a))))
    def cubic(p0,p1,p2,p3):
        return interpolate_bezier(Vector(p0),Vector(p1),Vector(p2),Vector(p3),55)
    start=Vector((.162,-.050,.616))
    end=Vector((.292,-.038,.616))
    # Lead direction at the coil is tangent to the first and last turns.
    path=list(cubic(start,(.162,-.009,.616),coil[0]-(coil[1]-coil[0]).normalized()*.023,coil[0]))[:-1]
    path.extend(coil)
    path.extend(cubic(coil[-1],coil[-1]+(coil[-1]-coil[-2]).normalized()*.027,(.292,-.002,.613),end)[1:])
    accumulated=0
    strands=[[] for _ in range(6)]
    up=Vector((0,0,1))
    for i,p in enumerate(path):
        if i: accumulated+=(p-path[i-1]).length
        tangent=(path[min(i+1,len(path)-1)]-path[max(0,i-1)]).normalized()
        side=tangent.cross(up).normalized()
        normal=side.cross(tangent).normalized()
        twist=accumulated*tau/.025
        for j,strand in enumerate(strands):
            hand=1 if j<3 else -1
            a=hand*twist+(j%3)*tau/3
            radius=.00185+hand*.00038*cos(3*twist)
            strand.append(p+radius*(side*cos(a)+normal*sin(a)))
    sleeve=detail(room,'Jump rope · six braided strands',source)
    wire_bundle(sleeve,[(strand,.00098,1 if i==1 else 0) for i,strand in enumerate(strands)],[cord,tracer],5)
    for name,obj in parts:
        if name.startswith(('Shelf coiled jump rope','Shelf jump rope left lead','Shelf jump rope right lead')):
            retire_print(obj)
    for p in (start,end):
        socket=detail(room,'Jump rope · swivel ferrule',source)
        socket.matrix_world=source.matrix_world @ Matrix.Translation(p) @ Matrix.Rotation(-pi/2,4,'X')
        turned(socket,[(.008,-.006),(.008,-.002),(.007,-.001),(.006,0),(.005,.002),
                       (.0044,.004),(.0039,.005),(.003,.005),(.0028,.004)],steel,caps=False)


def extractor(room,parts,steel,graphite,carbon):
    by_name=dict(parts)
    housing=by_name['Solder fume extractor housing']
    # In housing coordinates the inlet faces -Y. Roll the flange into the cavity.
    profile=((.190,.240,.0525),(.198,.248,.050),(.200,.250,.047),
             (.200,.250,-.048),(.197,.247,-.0525),(.175,.216,-.0525),
             (.170,.211,-.0495),(.160,.201,-.034))
    rows=[[(x,y,z) for x,z in rectangle(0,0,w,h,.008)] for w,h,y in profile]
    bands(housing,rows,[graphite],caps=True,smooth=False)
    backing=by_name['Fume extractor carbon filter']
    backing.matrix_world=housing.matrix_world @ Matrix.Translation((0,-.0365,0))
    mesh=backing.data.copy()
    backing.data=mesh
    for v in mesh.vertices:
        v.co.y*=.32
    mesh.materials.clear()
    mesh.materials.append(carbon)
    backing['bake_group']='smallprops'
    for name,obj in parts:
        if name.startswith('Fume extractor grille'):
            retire_print(obj)
    # Perforated cartridge in front of the charcoal block. Hexagonal cells share an open mouth.
    vertices,faces=[],[]
    cell=.006
    for row in range(-10,11):
        for col in range(-8,9):
            x=sqrt(3)*cell*(col+.5*(row%2))
            z=row*1.5*cell
            if abs(x)>.074 or abs(z)>.094:continue
            start=len(vertices)
            for radius,y in ((cell,-.0423),(cell*.84,-.0423),(cell*.80,-.039)):
                vertices.extend((x+radius*cos((j+.5)*tau/6),y,z+radius*sin((j+.5)*tau/6)) for j in range(6))
            for j in range(6):
                k=(j+1)%6
                faces.extend(((start+j,start+k,start+6+k,start+6+j),(start+6+j,start+6+k,start+12+k,start+12+j)))
    cartridge=detail(room,'Extractor · open honeycomb cartridge',housing)
    replace_mesh(cartridge,vertices,faces,[carbon])
    paths=[]
    for r in (.017,.034,.051,.068,.078):
        paths.append(([(r*cos(i*tau/96),-.055,r*sin(i*tau/96)) for i in range(97)],.00105,0))
    for sx,sz in ((1,1),(-1,1),(1,-1),(-1,-1)):
        paths.append(([(sx*.007,-.0562,sz*.009),(sx*.054,-.0562,sz*.067),
                       (sx*.084,-.053,sz*.108)],.00125,0))
        bolt=detail(room,'Extractor · grille fastener',housing)
        bolt.matrix_world=housing.matrix_world @ Matrix.Translation((sx*.084,-.0535,sz*.108)) @ Matrix.Rotation(pi/2,4,'X')
        turned(bolt,[(.0033,-.0009),(.0036,0),(.0032,.0016),(.0013,.0018),(.0012,.0004)],steel,12)
    guard=detail(room,'Extractor · formed wire guard',housing)
    wire_bundle(guard,paths,[steel],7)


def keycap_puller(room,obj,steel,grip):
    # Use the center of the source U-shaped wire; it sets each tool's position on the mat.
    ends=obj.data.splines[0].points
    x=(ends[0].co.x+ends[-1].co.x)/2
    # The far bight catches under the keycap and the two opposing loops converge at the handle.
    wires=[]
    for s in (-1,1):
        path=[(-.0036,-.272,.0025),(-.0094,-.259,.0016),(-.0112,-.240,.0016),
              (-.0114,-.235,.0021),(-.010,-.233,.0027),(-.006,-.232,.0035),
              (.006,-.232,.0035),(.010,-.233,.0027),(.0114,-.235,.0021),
              (.0112,-.240,.0016),(.0094,-.259,.0016),(.0036,-.272,.0025)]
        wires.append(([(x+dx,dy+(s+1)*.0015,.8056+dz+(s+1)*.0013) for dx,dy,dz in path],.00072,0))
    jaws=detail(room,'Keycap puller · sprung jaws',obj)
    wire_bundle(jaws,wires,[steel],8)
    handle=detail(room,'Keycap puller · molded handle',obj)
    handle.matrix_world=obj.matrix_world @ Matrix.Translation((x,-.271,.8103)) @ Matrix.Rotation(pi/2,4,'X')
    profile=[(.004,0),(.006,.002),(.0062,.005),(.0059,.007),(.0064,.014),
             (.0078,.020),(.0084,.036),(.0075,.041),(.006,.043)]
    rows=[[(dx,dy*.58,z) for dx,dy in circle(r,32)] for r,z in profile]
    bands(handle,rows,[grip],caps=True)
    retire_print(obj)


def lid_print(room,cap,ink):
    # Two lines sit inside the recessed field; the print geometry stays crisp on the tour's GLB.
    for word,size,y in [('SWITCH',.0040,.0035),('LUBE',.0090,-.0030)]:
        font=bpy.data.curves.new('Jar lid lettering','FONT')
        font.body=word
        font.size=size
        font.align_x='CENTER'
        font.align_y='CENTER'
        text=bpy.data.objects.new('Lid type source',font)
        bpy.context.scene.collection.objects.link(text)
        mesh=bpy.data.meshes.new_from_object(text.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        print_obj=detail(room,'Lubricant · lid print',cap)
        print_obj.data=mesh
        print_obj.matrix_world=cap.matrix_world @ Matrix.Translation((0,y,.00303))
        mesh.materials.append(ink)
        print_obj['bake_group']='smallprops'
        bpy.data.objects.remove(text,do_unlink=True)
        bpy.data.curves.remove(font)


def lube_jar(jar,cap,porcelain,violet):
    turned(jar,[(.019,-.015),(.022,-.0145),(.023,-.0127),(.023,.0088),(.0226,.010),
                (.0198,.012),(.0193,.0153),(.018,.0153),(.0176,.012)],porcelain)
    profile=((.0223,-.0038,0),(.0239,-.0031,0),(.0243,-.0025,0),(.0242,-.0019,1),
             (.0242,.0023,1),(.0238,.0030,0),(.0227,.0035,0),(.0193,.0035,0),
             (.0188,.0029,0),(.001,.0029,0))
    rows=[]
    for radius,z,flutes in profile:
        rows.append([((radius+flutes*.00045*cos(48*a))*cos(a),(radius+flutes*.00045*cos(48*a))*sin(a),z)
                     for a in [i*tau/192 for i in range(192)]])
    bands(cap,rows,[violet],caps=True)


def upgrade_shelf_props(room,parts,finish):
    def live(name,color,metallic=0,roughness=.55):
        mat=finish(name,color,metallic,roughness)
        mat['village_live_material']=True
        return mat
    steel=live('Cabinet · satin stainless steel',(.58,.64,.65),.62,.35)
    shader=steel.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Anisotropic'].default_value=.35
    graphite=live('Bench · graphite housing',(.073,.080,.083),.26,.41)
    carbon=live('Bench · charcoal cartridge',(.028,.032,.033),.08,.83)
    grip=live('Bench · aubergine tool grip',(.13,.083,.18),roughness=.60)
    paper=finish('Cards · uncoated ivory paper',(.81,.765,.674),roughness=.79)
    nodes=paper.node_tree.nodes
    noise=nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value=3600
    coord=nodes.new('ShaderNodeTexCoord')
    paper.node_tree.links.new(coord.outputs['Object'],noise.inputs['Vector'])
    bump=nodes.new('ShaderNodeBump')
    bump.inputs['Distance'].default_value=.000055
    bump.inputs['Strength'].default_value=.22
    paper.node_tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
    paper.node_tree.links.new(bump.outputs['Normal'],nodes.get('Principled BSDF').inputs['Normal'])
    by_name=dict(parts)
    polished = live('Pitcher · polished stainless sheet', (.85,.84,.82), .71, .225)
    brushed = live('Pitcher · brushed stainless interior', (.40,.39,.38), .64, .38)
    # The sheltered cavity receives less reflected window light than the shell.
    polished['village_coffee_shelf_reflection'] = .90
    brushed['village_coffee_shelf_reflection'] = .42
    spun_finish(brushed)
    pitcher(by_name['Stainless milk steaming jug'], polished, brushed)
    pitcher_handle(room, by_name['Steaming jug open loop handle'], polished)
    carafe(by_name['Display empty French press'])
    portafilter(room,by_name['Espresso portafilter basket'],steel)
    press_filter(room,by_name['French press plunger'],steel)
    base=by_name['Espresso tamper polished base']
    turned(base,[(.022,-.006),(.0245,-.0058),(.025,-.0053),(.025,.002),(.0248,.003),
                 (.024,.0035),(.024,.0044),(.0245,.0047),(.023,.006),(.010,.006)],steel)
    knob=by_name['Tamper walnut grip']
    turned(knob,[(.008,-.030),(.011,-.028),(.0115,-.021),(.014,-.012),(.019,-.001),
                 (.0228,.010),(.023,.017),(.021,.023),(.016,.028),(.008,.030),(.001,.0305)],knob.active_material)
    cord=live('Rope · charcoal braid',(.068,.077,.083),roughness=.81)
    tracer=live('Rope · flax tracer',(.55,.43,.28),roughness=.77)
    jump_rope(room,parts,cord,tracer,steel)
    extractor(room,parts,steel,graphite,carbon)
    jars=[]
    caps=[]
    inks={}
    for name,obj in parts:
        if name.startswith('Collector playing card tuck case'):
            card_carton(room,obj,paper)
        elif name.startswith('Jerry Nugget top tuck flap'):
            card_closure(obj,paper)
        elif name.startswith('Jerry Nugget top seal'):
            seal_strip(obj)
        elif name.startswith('Jerry Nugget'):
            # Keep all the original faces, lettering and ink colours sharp in the glTF.
            source=obj.active_material
            if source not in inks:
                inks[source]=source.copy()
                inks[source]['village_live_material']=True
            obj.data=obj.data.copy()
            obj.data.materials[0]=inks[source]
        elif name.startswith(('Portafilter basket perforation','Shelf dumbbell knurled grip ring')):
            retire_print(obj)
        elif name.startswith(('Shelf dumbbell chrome handle','Dumbbell chrome handle')):
            vertices,faces=knurled_handle(obj,steel)
            teeth=detail(room,'Dumbbell · diamond-cut grip',obj)
            replace_mesh(teeth,vertices,faces,[steel])
        elif name.startswith('Wire keycap puller'):
            keycap_puller(room,obj,steel,grip)
        elif name.startswith('Switch lubricant pot'):
            jars.append(obj)
        elif name.startswith('Lubricant pot purple cap'):
            caps.append(obj)
    marking=live('Bench · warm ivory lid ink',(.90,.86,.74),roughness=.64)
    jars.sort(key=lambda o:o.matrix_world.translation.y)
    caps.sort(key=lambda o:o.matrix_world.translation.y)
    for jar,cap in zip(jars,caps,strict=True):
        lube_jar(jar,cap,jar.active_material,grip)
        lid_print(room,cap,marking)
