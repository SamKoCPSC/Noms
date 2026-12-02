"""Build the Lunchroom Lab's close-up props in the archived room's coordinates."""
import hashlib
from math import cos, exp, pi, sin, tau
from pathlib import Path
from random import Random

PRINT = Path(__file__).resolve().parents[4] / 'assets/models/corporate-workspace-pantry/models/lunchroom-print.png'


def lunchroom_revision():
    sources = [Path(__file__), Path(__file__).with_name('lunchroom_fittings.py'),
               Path(__file__).with_name('lunchroom_print.py'), PRINT]
    return hashlib.sha256(b''.join(path.read_bytes() for path in sources)).hexdigest()


def material(name, rgb, roughness=.76, metal=0):
    import bpy
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*rgb, 1)
    shader.inputs['Roughness'].default_value = roughness
    shader.inputs['Metallic'].default_value = metal
    return mat


def model(room, name, vertices, faces, materials, *, indices=(), placement=None, group='details', smooth=False):
    import bpy
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    for mat in materials:
        mesh.materials.append(mat)
    if len(indices):
        mesh.polygons.foreach_set('material_index', indices)
    if smooth:
        mesh.polygons.foreach_set('use_smooth', [True] * len(faces))
    obj = bpy.data.objects.new(name, mesh)
    room.objects.link(obj)
    if placement is not None:
        obj.matrix_world = placement
    obj['bake_group'] = group
    return obj


def strip_faces(count, rows):
    return [(j*count+i, j*count+(i+1)%count, (j+1)*count+(i+1)%count, (j+1)*count+i)
            for j in range(rows-1) for i in range(count)]


def baked_crumb():
    # Millimetre-sized air pockets break the cut face without peppering the crust.
    crumb = material('Sandwich · cut sourdough crumb', (.82, .65, .39))
    tree = crumb.node_tree
    shader = tree.nodes.get('Principled BSDF')
    coord = tree.nodes.new('ShaderNodeTexCoord')
    pores = tree.nodes.new('ShaderNodeTexVoronoi')
    pores.inputs['Scale'].default_value = 235
    tree.links.new(coord.outputs['Object'], pores.inputs['Vector'])
    ramp = tree.nodes.new('ShaderNodeValToRGB')
    dark, light = ramp.color_ramp.elements
    dark.position, dark.color = .15, (.43,.28,.14,1)
    light.position, light.color = .47, (.84,.68,.43,1)
    ramp.color_ramp.interpolation = 'EASE'
    tree.links.new(pores.outputs['Distance'], ramp.inputs['Fac'])
    tree.links.new(ramp.outputs[0], shader.inputs['Base Color'])
    bump = tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .19
    bump.inputs['Distance'].default_value = .0017
    tree.links.new(ramp.outputs[0], bump.inputs['Height'])
    tree.links.new(bump.outputs[0], shader.inputs['Normal'])
    return crumb


def loaf_outline(seed):
    from mathutils import Vector
    corners = [Vector((-.091,-.084)), Vector((.094,-.084)), Vector((-.091,.101))]
    points = []
    for i, a in enumerate(corners):
        b, c = corners[(i+1)%3], corners[(i+2)%3]
        start, end = a.lerp(b,.085), b.lerp(a,.085)
        for j in range(12):
            p = start.lerp(end,j/12)
            outward = Vector((b.y-a.y, a.x-b.x)).normalized()
            bulge = sin(pi*j/12) * (.0024+.0014*sin(seed+i*2+j*.72))
            points.append(p + outward * bulge)
        after = b.lerp(c,.085)
        for j in range(5):
            t = j/5
            points.append((1-t)**2*end + 2*t*(1-t)*b + t*t*after)
    return points


def bread(room, placement, seed, base, mats):
    from mathutils import Vector
    outline = loaf_outline(seed)
    center = Vector((-.028,-.021))
    vertices, faces, colors = [], [], []
    count = len(outline)
    # The knife-cut diagonal shows crumb all the way to its edge. The baked
    # perimeter on the two outside edges wraps over onto the top of the slice.
    for radius, height in ((.976,0), (1,.003), (1,.0145), (.983,.0175), (.914,.0185), (.49,.0192)):
        for i, p in enumerate(outline):
            cut = max(0, min(1, (p.x+p.y+.003)/.011))
            r = radius + (1-radius)*cut*.75 if radius > .9 else radius
            x,y = center.lerp(p,r)
            vertices.append((x,y,base+height+.0009*sin(i*tau/count*3+seed)*min(height/.006,1)))
    faces.extend(strip_faces(count,6))
    for ring in range(5):
        for i,p in enumerate(outline):
            cut = (p + outline[(i+1)%count])*.5
            colors.append(0 if cut.x+cut.y > .003 or ring==4 else (1 if ring in (1,2) else 2))
    faces += [tuple(reversed(range(count))), tuple(range(5*count,6*count))]
    colors += [0,0]
    model(room,'Deli wedge · country bread',vertices,faces,mats,indices=colors,placement=placement,group='lunch')


def filling(room, placement, seed, name, mat, height, outline_scale, wave, billow, phase):
    # Each concentric row turns down at the lip, leaving a thin visible edge.
    from mathutils import Vector
    points = loaf_outline(seed)
    center = Vector((-.028,-.021))
    rows = []
    for radius, dz in ((1,-.003),(1,0),(.86,.001),(.49,.0008)):
        row = []
        for i,p in enumerate(points):
            a = tau*i/len(points) + phase
            radius_here = outline_scale*radius*(1 + wave*sin(7*a+.4*sin(3*a)) + wave*.36*sin(13*a))
            x,y = center.lerp(p,radius_here)
            row.append((x+.002*cos(phase),y+.003*sin(phase),
                        height+dz+billow*radius*(.75*sin(3*a)+.36*sin(7*a))))
        rows.append(row)
    n=len(points)
    faces=strip_faces(n,len(rows))+[tuple(reversed(range(n))),tuple(range(3*n,4*n))]
    model(room,name,[v for row in rows for v in row],faces,[mat],placement=placement,group='lunch',smooth=True)


def sandwiches(room, roots, palette):
    from mathutils import Matrix, Vector
    middle = Vector((.18,-.90,0))
    for i, root in enumerate(roots):
        rng = Random(250+i)
        shift = root.matrix_world.translation.copy() - middle
        shift.x *= .765
        shift.y *= .765
        position = middle + shift + Vector((rng.uniform(-.007,.007),rng.uniform(-.007,.007),-.0015))
        yaw = root.matrix_world.to_euler().z + rng.uniform(-.145,.145)
        placement = Matrix.Translation(position) @ Matrix.Rotation(yaw,4,'Z')
        seed = rng.uniform(0,tau)
        bread(room,placement,seed,0,palette['bread'])
        filling(room,placement,seed,'Deli wedge · cheddar',palette['cheese'],.023,1.015,.018,.002,seed)
        for j in range(2):
            filling(room,placement,seed,'Deli wedge · folded ham',palette['ham'][j],
                    .030+.006*j,1.045,.078,.0065,seed+1.2*j)
        filling(room,placement,seed,'Deli wedge · sliced tomato',palette['tomato'],.041,.96,.039,.003,seed+.4)
        for j in range(2):
            filling(room,placement,seed,'Deli wedge · ruffled lettuce',palette['leaf'][j],
                    .047+.004*j,1.035+.025*j,.116,.005,seed+1.6*j)
        crown = placement @ Matrix.Translation((.002*cos(seed),.003*sin(seed),0)) @ Matrix.Rotation(.034*sin(seed),4,'Z')
        bread(room,crown,seed+.2,.052,palette['bread'])



def platter(room, glaze):
    # Turn the inner well up into the glazed rim. A separate tube intersects
    # the original plate and bakes black along the contact line.
    center_x, center_y = .18, -.90
    section = [(.492, .248, .056, .9215), (.514, .265, .061, .925),
               (.523, .276, .064, .944), (.522, .275, .064, .958),
               (.518, .271, .062, .964), (.512, .265, .060, .965),
               (.507, .260, .059, .962), (.496, .249, .055, .9555),
               (.484, .237, .052, .9545)]
    rows = []
    for sx, sy, radius, z in section:
        row = []
        for corner, (dx, dy) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))):
            for j in range(9):
                angle = (corner + j/8)*pi/2
                row.append((center_x + dx*(sx-radius) + radius*cos(angle),
                            center_y + dy*(sy-radius) + radius*sin(angle), z))
        rows.append(row)
    n = len(rows[0])
    faces = strip_faces(n, len(rows))
    faces.extend((tuple(reversed(range(n))), tuple(range((len(rows)-1)*n, len(rows)*n))))
    model(room, 'Lunch · glazed serving platter', [v for row in rows for v in row], faces,
          [glaze], group='lunch')


def workstation_wall(room, plaster):
    # Share vertices across the plaster around the opening. Four boxed panels
    # leave internal end faces and a horizontal bevel running through the desks.
    ys, zs = (-3.80,.73,3.13,3.80), (0,1.28,3.32,3.60)
    vertices = [(x,y,z) for x in (-4.475,-4.325) for z in zs for y in ys]
    front, boundary = [], set()
    for j in range(3):
        for i in range(3):
            if (i,j) == (1,1):
                continue
            a = j*4+i
            face = (a,a+1,a+5,a+4)
            front.append(face)
            for a,b in zip(face,face[1:]+face[:1]):
                if (b,a) in boundary:
                    boundary.remove((b,a))
                else:
                    boundary.add((a,b))
    faces = [tuple(i+16 for i in face) for face in front] + [face[::-1] for face in front]
    faces.extend((a,b,b+16,a+16) for a,b in sorted(boundary))
    wall = model(room,'Office · continuous workstation wall',vertices,faces,[plaster],group='plaster')
    bevel = wall.modifiers.new('Finished plaster edges','BEVEL')
    bevel.width, bevel.segments = .005, 2


def bananas(room, peel, tip):
    for index in range(2):
        rows=[]
        for j in range(31):
            t=j/30
            # A broader middle tapers into the dry blossom end and narrow green-brown stem.
            x=1.45+.404*t
            y=-.705-.108*sin(pi*t)+index*.078
            z=1.148+.073*(2*t-1)**2+.018*t+index*.012
            width=.006+.037*sin(pi*t)**.66
            if t>.85:
                width*=.54+.46*(1-t)/.15
            row=[]
            for k in range(12):
                a=tau*k/12
                rib=1+.046*cos(5*a)
                row.append((x,y+width*cos(a)*rib,z+width*.84*sin(a)*rib))
            rows.append(row)
        faces=strip_faces(12,len(rows))+[tuple(reversed(range(12))),tuple(range(360,372))]
        colors=[int(i//12 in (0,28,29)) for i in range(360)]+[1,1]
        model(room,'Fruit · ridged banana and stem',[v for row in rows for v in row],faces,[peel,tip],
              indices=colors,group='lunch',smooth=True)


def napkins(room, paper):
    for layer in range(4):
        x=1.68+.0012*sin(layer)
        y=-1.27+.0015*cos(layer)
        z=.923+layer*.007
        # One folded sheet wraps round a softly rolled left edge. Keep the forks supported.
        section=[(.146,.0008),(-.145,0),(-.150,.0018),(-.151,.004),(-.1485,.0062),(-.144,.007),(.148,.006)]
        vertices=[]
        for j in range(9):
            t=j/8
            for xx,zz in section:
                lift=.0012*cos(3*pi*t+layer)+.0015*(1-t)**3
                vertices.append((x+xx,y-.12+.24*t,z+zz+lift))
        faces=[(j*7+k,j*7+k+1,(j+1)*7+k+1,(j+1)*7+k) for j in range(8) for k in range(6)]
        model(room,'Linen · folded lunch napkin',vertices,faces,[paper],group='lunch')


def pitcher_spout(obj):
    # Shape both sides of the existing wall at the rim opposite the handle.
    obj.data=obj.data.copy()
    for v in obj.data.vertices:
        dx,dy,z=v.co.x-.92,v.co.y+.74,v.co.z-.922
        length=(dx*dx+dy*dy)**.5
        if length<.001 or z<.24:
            continue
        mouth=max(0,-dx/length)**21
        lip=max(0,min(1,(z-.24)/.11))**1.6
        v.co.x-=.046*mouth*lip
        v.co.z+=.014*mouth*lip
    obj.data.update()


def punched_screen(room, backing, metal):
    # An octagonal hole within each square cell leaves a continuous metal web.
    vertices,faces=[],[]
    cols,rows=39,22
    for row in range(rows):
        for col in range(cols):
            x=(col+.5-cols/2)*.0117
            z=(row+.5-rows/2)*.0123
            start=len(vertices)
            for k in range(8):
                a=tau*k/8
                u,v=cos(a),sin(a)
                stretch=1/max(abs(u),abs(v))
                vertices.append((x+.00585*u*stretch,-.0052,z+.00615*v*stretch))
            for k in range(8):
                a=tau*k/8
                vertices.append((x+.0045*cos(a),-.0052,z+.0045*sin(a)))
            for k in range(8):
                nxt=(k+1)%8
                faces.append((start+k,start+nxt,start+8+nxt,start+8+k))
    model(room,'Microwave · perforated door liner',vertices,faces,[metal],placement=backing.matrix_world)


def sink_strainer(room, drain, rim):
    # Three rolled sections and twelve open radial slots over the existing dark drain.
    vertices,faces=[],[]
    for r,z in ((.010,.0033),(.016,.0035),(.029,.0042),(.033,.0047),(.036,.0036),(.037,.0018)):
        vertices.extend((r*cos(tau*i/72),r*sin(tau*i/72),z) for i in range(72))
    for band in range(5):
        for i in range(72):
            if band==1 and i%6 in (1,2,3):
                continue
            a=72*band+i
            b=72*band+(i+1)%72
            faces.append((a,a+72,b+72,b))
    faces.append(tuple(range(72)))
    model(room,'Sink · slotted basket strainer',vertices,faces,[rim],placement=drain.matrix_world)


def printed_surfaces(room, by_prefix):
    import bpy
    img=bpy.data.images.load(str(PRINT))
    img.pack()
    art=material('Lunchroom · editors and pinned notes',(.5,.5,.5))
    art['preserve_artwork']=True
    tree=art.node_tree
    shader=tree.nodes.get('Principled BSDF')
    tex=tree.nodes.new('ShaderNodeTexImage')
    tex.image=img
    uv_node=tree.nodes.new('ShaderNodeUVMap')
    uv_node.uv_map='LunchroomPrint'
    tree.links.new(uv_node.outputs['UV'],tex.inputs['Vector'])
    for input_name in ('Base Color','Emission Color'):
        tree.links.new(tex.outputs['Color'],shader.inputs[input_name])
    shader.inputs['Emission Strength'].default_value=.8

    from lunchroom_print import print_uv

    def panel(name, source, width, height, front, tile):
        corners=[(-width/2,front,-height/2),(width/2,front,-height/2),(width/2,front,height/2),(-width/2,front,height/2)]
        obj=model(room,name,corners,[(0,1,2,3)],[art],placement=source.matrix_world)
        coordinates=print_uv(tile)
        uv=obj.data.uv_layers.new(name='LunchroomPrint')
        for loop in obj.data.loops:
            uv.data[loop.index].uv=coordinates[loop.vertex_index]

    for i, source in enumerate(sorted(by_prefix('Code editor screen'),key=lambda o:o.location.y)):
        panel('Workstation · illuminated editor',source,.793,.429,-.0044,((i%2)*1024,(i//2)*560,1024,560))
    for i, source in enumerate(sorted(by_prefix('Fridge pinned lunch note'),key=lambda o:-o.location.z)):
        panel('Fridge · handwritten lunch note',source,.161,.143,-.0052,(1024+i*336,560,336,300))
    return art


def refine_lunchroom(room):
    import bpy
    from glass import label
    if room.get('lunchroom_revision')==lunchroom_revision():
        return
    original=list(room.objects)
    def by_prefix(prefix):
        return [o for o in original if label(o.name).startswith(prefix)]
    roots=sorted(by_prefix('Layered sandwich wedge'),key=lambda o:label(o.name))
    assert len(roots)==8
    palette={
        'bread':[baked_crumb(),material('Sandwich · baked crust',(.43,.20,.063)),material('Sandwich · crust shoulder',(.56,.31,.115))],
        'leaf':[material('Lettuce · folded leaf',(.097,.24,.042)),material('Lettuce · light ruffle',(.24,.44,.096))],
        'ham':[material('Ham · rose fold',(.59,.235,.204)),material('Ham · cut edge',(.74,.335,.29))],
        'tomato':material('Tomato · juicy slice',(.57,.075,.034),.47),
        'cheese':material('Cheddar · deli slice',(.81,.49,.124))
    }
    sandwiches(room,roots,palette)
    platter(room, by_prefix('Large sandwich platter')[0].active_material)
    walls = by_prefix('Left wall around window')
    assert len(walls) == 4
    workstation_wall(room, walls[0].active_material)
    by_prefix('Continuous rear office wall')[0]['bake_group'] = 'plaster'
    for post in by_prefix('Monitor stand support'):
        post.location.x -= .050
    bananas(room,material('Banana · golden peel',(.77,.58,.107)),material('Banana · dry tips',(.19,.114,.041)))
    napkins(room,material('Lunch napkin · warm white',(.81,.79,.69)))
    pitcher_spout(by_prefix('Lunch water pitcher')[0])
    grille=material('Microwave · graphite enamel',(.085,.103,.109),.53,.5)
    punched_screen(room,by_prefix('Microwave smoked window')[0],grille)
    sink_strainer(room,by_prefix('Sink drain')[0],material('Sink · brushed strainer',(.51,.54,.52),.39,.65))
    from lunchroom_fittings import caps, cooler, drip_tray, espresso, notebook
    art = printed_surfaces(room,by_prefix)
    caps(room,by_prefix('Keyboard lower case'),art)
    notebook(room,by_prefix('Planner open page'),art)
    espresso(room,by_prefix('Coffee machine body')[0],by_prefix('Coffee machine steel fascia')[0])
    cooler(room)
    drip_tray(room,by_prefix('Water cooler drip tray')[0])
    retired=by_prefix(('Sandwich bread crust','Sandwich soft crumb','Sandwich cheese slice','Sandwich ham filling',
                       'Sandwich folded lettuce','Sandwich tomato slice','Fruit bowl banana','Lunch napkin stack',
                       'Editor sidebar','Editor code line','Editor line number','Screen editor title',
                       'Left wall around window','Platter raised lip','Large sandwich platter',
                       'Coffee machine body','Pantry clean mug coffee','Inset keyboard key','Keyboard spacebar',
                       'Notebook ruled line','Notebook handwritten note','Inverted water cooler bottle',
                       'Cooler visible water','Cooler bottle strengthening ring','Water cooler drip tray'))
    for obj in retired:
        bpy.data.objects.remove(obj,do_unlink=True)
    room['lunchroom_object_delta']=len(room.objects)-len(original)
    room['lunchroom_revision']=lunchroom_revision()
