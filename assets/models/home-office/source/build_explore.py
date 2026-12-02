"""Build Stop 5's editable Explore variant from the preserved project room."""
import math
import re
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

HOME_OFFICE = Path(__file__).resolve().parents[1]
REPO = HOME_OFFICE.parents[2]
ARCHIVE = HOME_OFFICE / 'models/sams-project-room.blend'
OUTPUT = HOME_OFFICE / 'models/bites-and-bytes-explore.blend'
ART = Path(sys.argv[sys.argv.index('--') + 1])
FLOOR = .028
DESK_SCALE = .67
DESK_PIVOT = Vector((.82, 2.30, FLOOR))


def extent(obj):
    corners = [obj.matrix_world @ Vector(p) for p in obj.bound_box]
    return tuple(Vector([fn(p[i] for p in corners) for i in range(3)]) for fn in (min, max))


def anchored(obj, parent):
    parent.users_collection[0].objects.link(obj)
    obj.parent = parent
    obj.matrix_parent_inverse = parent.matrix_world.inverted()
    return obj


def surface(name, points, faces, material, parent, uvs=None):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points, [], faces)
    mesh.materials.append(material)
    mesh.update()
    if uvs:
        layer = mesh.uv_layers.new(name='OfficeArt')
        for loop in mesh.loops:
            layer.data[loop.index].uv = uvs[loop.vertex_index]
    return anchored(bpy.data.objects.new(name, mesh), parent)


def piping(name, pts, radius, material, parent, closed=False):
    data = bpy.data.curves.new(name, 'CURVE')
    data.dimensions = '3D'
    data.bevel_depth = radius
    data.bevel_resolution = 2
    data.use_fill_caps = True
    spline = data.splines.new('POLY')
    spline.points.add(len(pts) - 1)
    for p, xyz in zip(spline.points, pts):
        p.co = (*xyz, 1)
    spline.use_cyclic_u = closed
    data.materials.append(material)
    return anchored(bpy.data.objects.new(name, data), parent)


def pigment(name, color, roughness=.75, metallic=0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    p = mat.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = (*color, 1)
    p.inputs['Roughness'].default_value = roughness
    p.inputs['Metallic'].default_value = metallic
    return mat


def artwork(name, image, strength=1):
    mat = pigment(name, (.5, .5, .5))
    tree = mat.node_tree
    p = tree.nodes.get('Principled BSDF')
    texture = tree.nodes.new('ShaderNodeTexImage')
    texture.image = image
    texture.extension = 'EXTEND'
    uv = tree.nodes.new('ShaderNodeUVMap')
    uv.uv_map = 'OfficeArt'
    tree.links.new(uv.outputs[0], texture.inputs['Vector'])
    tree.links.new(texture.outputs['Color'], p.inputs['Emission Color'])
    tree.links.new(texture.outputs['Color'], p.inputs['Base Color'])
    p.inputs['Emission Strength'].default_value = strength
    mat['preserve_artwork'] = True
    return mat


def load_art(filename):
    image = bpy.data.images.load(str(ART / filename))
    image.pack()
    return image


def screen_and_prints():
    for i, position in enumerate(('Left', 'Center', 'Right')):
        obj = bpy.data.objects[position + ' monitor readable Rust editor']
        obj.data.uv_layers.active.name = 'OfficeArt'
        obj.data.materials[0] = artwork('Editor ' + position, load_art(f'editor-{i}.png'))
    for title in ('RTX 4090 legible packaging', 'Intel Core legible packaging'):
        obj = bpy.data.objects[title]
        image = next(n.image for n in obj.active_material.node_tree.nodes if n.type == 'TEX_IMAGE')
        obj.data.uv_layers.active.name = 'OfficeArt'
        obj.data.materials[0] = artwork('Print ' + title.split()[0], image, .24)
    phone = bpy.data.objects['Smartphone dark glass face']
    x0, x1, y0, y1, z = -.785, -.655, 1.351, 1.59, 1.1874
    surface('Phone · pantry list', [(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)],
            [(0,1,2,3)], artwork('Phone pantry list', load_art('phone.png')), phone,
            [(0,0),(1,0),(1,1),(0,1)])


def bookplates():
    label_mat = artwork('Printed cookery spines', load_art('spines.png'), .20)
    labels = sorted((o for o in bpy.context.scene.objects if re.fullmatch(
        r'(Lower recipe book|Recipe book top|Window book|Lower left shelf book|Long shelf upright) [\d-]+ spine', o.name)), key=lambda o:o.name)
    for i, book in enumerate(labels):
        lo, hi = extent(book)
        window = book.name.startswith('Window')
        center = (lo+hi)/2
        # The long edge of the little gilt transfer runs up the spine, between the head and tail rules.
        length = min((hi.z-lo.z)*.57, .235)
        half_width = min(length*.125, ((hi.y-lo.y) if window else (hi.x-lo.x))*.39)
        along = Vector((0,0,length/2))
        across = Vector((0,half_width,0) if window else (-half_width,0,0))
        holder = bpy.data.objects.get(book.name.removesuffix(' spine') + ' label')
        if window and holder:
            # Print on the inset card in the existing holder. Transferring the
            # longer design onto the spine here would put its title behind it.
            low, high = extent(holder)
            center = (low + high) / 2
            center.x = low.x - .0008
            width = (high.y - low.y) * .92
            along = Vector((0, -width/2, 0))
            across = Vector((0, 0, width/8))
        elif window:
            center.x = lo.x - .0012
        else:
            center.y = lo.y - .0012
        pts = [center-along-across,center+along-across,center+along+across,center-along+across]
        tile = (i*7 + 3) % 16
        x, y = (tile%2)*.5, 1-(tile//2+1)/8
        uv = [(x+.002,y+.002),(x+.498,y+.002),(x+.498,y+.123),(x+.002,y+.123)]
        surface('Cookery bookplate · '+book.name, pts, [(0,1,2,3)], label_mat, book, uv)
    # Slip a title card into the existing brass archive holder.
    holder = bpy.data.objects['Archive box brass label']
    lo, hi = extent(holder)
    x, y, z = (lo.x+hi.x)/2, lo.y-.0008, (lo.z+hi.z)/2
    surface('Archive · recipe index card',
            [(x-.057,y,z-.018),(x+.057,y,z-.018),(x+.057,y,z+.018),(x-.057,y,z+.018)],
            [(0,1,2,3)],label_mat,holder,[(.502,.50),(.998,.50),(.998,.624),(.502,.624)])
    for name in ('Ivory key legends', 'V2 CPU LCD white characters'):
        # These are actual modeled glyphs. Keep their edges through the export.
        bpy.data.materials[name]['village_live_material'] = True


def verify_bookplates():
    scene = bpy.context.scene
    plates = [obj for obj in scene.objects if obj.name.startswith('Cookery bookplate')]
    assert len(plates) == 62
    depsgraph = bpy.context.evaluated_depsgraph_get()
    for plate in plates:
        a, b, c, d = [plate.matrix_world @ v.co for v in plate.data.vertices]
        normal = (b - a).cross(c - a).normalized()
        # A blank label holder can cover part of a title even when its center is visible.
        for position in (.25, .5, .75):
            point = a.lerp(b, position).lerp(d.lerp(c, position), .5)
            hit, _, _, _, front, _ = scene.ray_cast(
                depsgraph, point + normal * .011, -normal, distance=.013)
            assert hit and front.original == plate, (plate.name, position)


def material_grain(material, light, dark, stretch, strength):
    # Object coordinates give the cloth and paper physical-size grain through the room bake.
    mat = bpy.data.materials[material]
    tree = mat.node_tree
    p = tree.nodes.get('Principled BSDF')
    coord = tree.nodes.new('ShaderNodeTexCoord')
    scale = tree.nodes.new('ShaderNodeVectorMath')
    scale.operation = 'MULTIPLY'
    scale.inputs[1].default_value = stretch
    noise = tree.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 1
    noise.inputs['Detail'].default_value = 2
    ramp = tree.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = (*dark,1)
    ramp.color_ramp.elements[1].color = (*light,1)
    bump = tree.nodes.new('ShaderNodeBump')
    bump.inputs['Distance'].default_value = .0008
    bump.inputs['Strength'].default_value = strength
    for output, target in [(coord.outputs['Object'],scale.inputs[0]),(scale.outputs[0],noise.inputs['Vector']),
                           (noise.outputs['Fac'],ramp.inputs[0]),(ramp.outputs[0],p.inputs['Base Color']),
                           (noise.outputs['Fac'],bump.inputs['Height']),(bump.outputs[0],p.inputs['Normal'])]:
        tree.links.new(output, target)


def room_finishes():
    # Keep the modeled floor joints. Break the identical color range from plank to plank.
    oak = bpy.data.materials['Golden oak flooring']
    boards = []
    for i, factor in enumerate((.86,.94,1.0,1.07,1.11)):
        mat = oak.copy()
        mat.name = 'Floor oak · board ' + str(i+1)
        ramp = next(n for n in mat.node_tree.nodes if n.type == 'VALTORGB')
        for e in ramp.color_ramp.elements:
            e.color = (*[min(1,v*factor) for v in e.color[:3]],1)
        boards.append(mat)
    for o in bpy.context.scene.objects:
        m = re.match(r'Floor oak plank (\d+)-(\d+)', o.name)
        if m:
            o.data = o.data.copy()
            o.data.materials[0] = boards[(int(m[1])*3+int(m[2])*2)%5]
    material_grain('Peach terracotta plaster',(.52,.218,.128),(.44,.172,.095),(14,14,14),.14)
    material_grain('Ivory linen curtains',(.94,.87,.74),(.72,.65,.53),(220,160,38),.23)
    material_grain('Linen book pages',(.89,.82,.65),(.67,.58,.42),(15,15,420),.13)
    material_grain('V2 Chair upholstered seat',(.067,.079,.075),(.021,.031,.032),(210,200,90),.18)
    material_grain('Cork coffee coaster',(.51,.30,.14),(.25,.13,.063),(110,110,110),.2)
    mat = pigment('Mat edge · bound sage felt',(.18,.26,.18))
    desk = bpy.data.objects['Sage wool desk mat']
    wool = desk.active_material.copy()
    wool.name = 'Desktop · felted wool'
    desk.data.materials[0] = wool
    material_grain(wool.name,(.31,.42,.28),(.21,.29,.20),(180,200,110),.20)
    lo,hi = extent(desk)
    radius=.035
    pts=[]
    for cx,cy,start in [(hi.x-radius,hi.y-radius,0),(lo.x+radius,hi.y-radius,90),
                        (lo.x+radius,lo.y+radius,180),(hi.x-radius,lo.y+radius,270)]:
        for j in range(7):
            t=math.radians(start+15*j)
            pts.append((cx+(radius-.004)*math.cos(t),cy+(radius-.004)*math.sin(t),hi.z+.0007))
    piping('Desk mat · bound rim',pts,.0016,mat,desk,True)


def window_and_joinery():
    brass = bpy.data.materials['Soft brushed brass']
    window = bpy.data.objects['Window vertical mullion']
    for z in (1.38,1.49):
        piping('Casement · oval backplate stud',[(2.855,-.619,z),(2.837,-.619,z)],.017,brass,window)
    piping('Casement · latch lever',[(2.847,-.619,1.38),(2.807,-.619,1.38),(2.786,-.615,1.405),
                                     (2.786,-.593,1.479)],.012,brass,window)
    thread=pigment('Linen hem · warm thread',(.54,.46,.34))
    for curtain in [o for o in bpy.context.scene.objects if o.name.startswith('Pleated linen curtain')]:
        verts=[curtain.matrix_world@v.co for v in curtain.data.vertices]
        base=min(v.z for v in verts)
        # Follow each pleat at the hem. Stitching spans the fabric itself.
        edge=sorted((v for v in verts if v.z < base+.014),key=lambda v:v.y)
        clean=[]
        for v in edge:
            if not clean or v.y-clean[-1].y>.003:
                clean.append(v)
        if len(clean)>3:
            for rise in (.024,.032):
                piping('Curtain · folded hem seam',[(v.x-.001,v.y,v.z+rise) for v in clean],.0013,thread,curtain)
    shelf=bpy.data.objects['Bookcase rounded upright']
    metal=pigment('Shelf pins · aged brass',(.31,.21,.10),.44,.65)
    for x,side in [(-2.781,1),(-1.319,-1)]:
        for y in (2.17,2.50):
            for z in (.4405,.8405):
                piping('Bookcase · shelf support pin',[(x,y,z),(x+side*.021,y,z)],.007,metal,shelf)
    for i in range(3):
        o=bpy.data.objects['Bookcase open shelf'+('' if i==0 else f'.{i:03d}')]
        lo,hi=extent(o)
        piping('Shelf · rounded oak nosing',[(lo.x+.006,lo.y,(lo.z+hi.z)/2),(hi.x-.006,lo.y,(lo.z+hi.z)/2)],
               .009,bpy.data.materials['Oak rounded edges'],o)


def coffee_service():
    porcelain=bpy.data.materials['Warm ivory enamel']
    mug=bpy.data.objects['Desk mug hollow porcelain']
    ring=[(-.39+.078*math.cos(a*math.tau/64),1.49+.078*math.sin(a*math.tau/64),1.353) for a in range(64)]
    piping('Desk mug · rolled rim',ring,.0032,porcelain,mug,True)
    caramel=pigment('Coffee · crema at cup wall',(.235,.103,.036),.37)
    liquid=bpy.data.objects['Desk mug ONLY actual coffee liquid']
    for start,span,r in [(.30,1.32,.067),(2.20,1.64,.066),(4.18,.45,.066)]:
        points=[]
        for j in range(23):
            a=start+span*j/22
            rr=r+.0012*math.sin(4*a)
            points.append((-.39+rr*math.cos(a),1.49+rr*math.sin(a),1.331))
        piping('Coffee · broken crema line',points,.0012,caramel,liquid)
    ink=pigment('Coffee glass · scale enamel',(.69,.70,.60))
    press=bpy.data.objects['French press empty borosilicate']
    for i in range(5):
        z=1.457+i*.038
        pts=[]
        for j in range(8):
            a=-math.pi/2 + (j/7-.5)*(.50 if i%2==0 else .29)
            pts.append((-2.61+.0875*math.cos(a),2.27+.0875*math.sin(a),z))
        piping('French press · fill graduation',pts,.0017,ink,press)
    lid=bpy.data.objects['Empty storage jar oak lid']
    gasket=pigment('Storage jar · cork seal',(.35,.19,.077))
    pts=[(-1.51+.079*math.cos(a*math.tau/48),2.27+.079*math.sin(a*math.tau/48),1.628) for a in range(48)]
    piping('Coffee jar · cork sealing ring',pts,.0028,gasket,lid,True)


def fit_assembly(root, transform):
    # Insert a correction below the assembly root; nested drawers, articulated
    # mounts and the objects' authored transforms remain editable.
    children = list(root.children)
    pivot = bpy.data.objects.new(root.name.split(' ROOT')[0] + ' · room fit', None)
    root.users_collection[0].objects.link(pivot)
    pivot.parent = root
    for obj in children:
        obj.parent = pivot
    pivot.matrix_basis = root.matrix_world.inverted() @ transform @ root.matrix_world


def fit_room():
    roots = {int(o.name[:2]): o for o in bpy.context.scene.objects
             if o.type == 'EMPTY' and 'assembly' in o and o.name[:2].isdigit()}
    assert set(roots) >= {1,2,4,5,6,7,8,9,10,11,12,13,14,15,16,17}
    sys.path.insert(0, str(REPO / 'assets/models/about-penguin-plushes/source'))
    from companions import room_companions
    chef, = room_companions(bpy.context.scene, 'office')
    chef.parent = roots[11]
    chef.matrix_parent_inverse = roots[11].matrix_world.inverted()
    bpy.context.scene['penguin_plushes_added'] = True

    desk_fit = Matrix.Translation(DESK_PIVOT) @ Matrix.Scale(DESK_SCALE, 4) @ Matrix.Translation(-DESK_PIVOT)
    for assembly in (4, 10, 11, 15, 16):
        fit_assembly(roots[assembly], desk_fit)
    chair_base = Vector((.52, .66, FLOOR))
    chair_fit = Matrix.Translation(desk_fit @ chair_base) @ Matrix.Scale(.74, 4) @ Matrix.Translation(-chair_base)
    fit_assembly(roots[17], chair_fit)

    # Seat the shelf displays on the boards and the coffee tray on the bookcase.
    for assembly, drop in ((8, .28), (9, .287), (12, .288), (13, .292), (14, .004)):
        fit_assembly(roots[assembly], Matrix.Translation((0, 0, -drop)))

    for group, assemblies in {'furniture': (4, 5, 7, 8, 10, 17), 'electronics': (11, 12, 16)}.items():
        for assembly in assemblies:
            for obj in roots[assembly].children_recursive:
                if obj.type in ('MESH', 'FONT', 'CURVE'):
                    obj['bake_group'] = group


bpy.ops.wm.open_mainfile(filepath=str(ARCHIVE), load_ui=False, use_scripts=False)
bpy.context.scene.frame_set(160)
bpy.context.view_layer.update()
screen_and_prints()
bookplates()
room_finishes()
window_and_joinery()
coffee_service()
fit_room()
bpy.context.view_layer.update()
verify_bookplates()
assert .78 < extent(bpy.data.objects['Ivory desk softly rounded worktop'])[1].z < .8
assert .48 < extent(bpy.data.objects['Chair padded contoured waterfall seat'])[1].z < .52
bpy.context.preferences.filepaths.save_version=0
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT),compress=True)
