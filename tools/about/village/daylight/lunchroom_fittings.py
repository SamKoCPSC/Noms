"""Close-up fittings for the Lunchroom Lab, in the archived room's metre coordinates."""
from math import cos, sin, tau

from lunchroom import material, model, strip_faces
from lunchroom_print import NOTEBOOK, PALETTES, keys, print_uv


def notebook(room, pages, art):
    for page, tile in zip(sorted(pages, key=lambda o: o.location.y), NOTEBOOK, strict=True):
        corners = [(x, y, .0049) for x, y in ((-.065,-.147), (.065,-.147), (.065,.147), (-.065,.147))]
        obj = model(room, 'Planner · recipe test notes', corners, [(0,1,2,3)], [art], placement=page.matrix_world)
        uv = obj.data.uv_layers.new(name='LunchroomPrint')
        for loop, coord in zip(uv.data, print_uv(tile), strict=True):
            loop.uv = coord


def caps(room, desks, art):
    for desk, base in enumerate(sorted(desks, key=lambda obj: obj.location.y)):
        sides = []
        for color in PALETTES[desk]:
            # Pillow uses sRGB; Blender's shader sockets take linear RGB.
            rgb = tuple(((int(color[i:i+2], 16)/255+.055)/1.055)**2.4 for i in (1,3,5))
            sides.append(material('Keyboard · molded '+color, rgb, .6))
        verts, faces, colors, top_verts, top_faces, top_uvs = [], [], [], [], [], []
        for row, column, width, _, tone, tile in keys(desk):
            x, y = (column + width/2 - 7.5)*.0346, (2-row)*.0335
            # The shoulder rolls up into a smaller flat key top. The back rows rise slightly.
            for h, inset in ((.0215,.0011), (.030,.0015), (.037+(4-row)*.00065,.0042)):
                hx, hy = width*.0346/2-inset, .0335/2-inset
                r = .002
                points = [(-hx+r,-hy), (hx-r,-hy), (hx,-hy+r), (hx,hy-r),
                          (hx-r,hy), (-hx+r,hy), (-hx,hy-r), (-hx,-hy+r)]
                ring = [(x+xx,y+yy,h) for xx,yy in points]
                verts.extend(ring)
            offset = len(verts)-24
            faces.extend(tuple(offset+i for i in face) for face in strip_faces(8,3))
            colors.extend([tone]*16)
            # The artwork forms the cap itself, so lettering cannot flicker over it.
            top_faces.append(tuple(len(top_verts)+i for i in range(8)))
            top_verts.extend(ring)
            (left,bottom), (right,_), (_,top), _ = print_uv(tile)
            for xx,yy in points:
                top_uvs.append((left+(xx/hx+1)/2*(right-left), bottom+(yy/hy+1)/2*(top-bottom)))
        model(room,'Keyboard · sculpted cap skirts',verts,faces,sides,indices=colors,placement=base.matrix_world)
        tops = model(room,'Keyboard · printed keycaps',top_verts,top_faces,[art],placement=base.matrix_world)
        uv = tops.data.uv_layers.new(name='LunchroomPrint')
        for loop in tops.data.loops:
            uv.data[loop.index].uv = top_uvs[loop.vertex_index]


def bevel(obj, amount):
    mod = obj.modifiers.new('Soft manufactured edge', 'BEVEL')
    mod.width, mod.segments = amount, 3
    obj.modifiers.new('Flat face normals', 'WEIGHTED_NORMAL')


def espresso(room, body, fascia):
    # Extrude a C section across the machine. The back of the dispensing bay
    # steps behind both the group head and the full diameter of the demitasse.
    yz = [(3.02,.95), (3.46,.95), (3.46,1.57), (2.999,1.57), (2.999,1.370),
          (2.948,1.357), (2.934,1.348), (2.934,1.330), (3.145,1.330),
          (3.175,1.30), (3.175,.978), (3.02,.970)]
    n = len(yz)
    verts = [(x,y,z) for x in (-1.505,-.995) for y,z in yz]
    faces = [tuple(reversed(range(n))), tuple(range(n,2*n)), *strip_faces(n,2)]
    shell = model(room,'Espresso · recessed chassis',verts,faces,[body.active_material,fascia.active_material],
                  indices=[0,0,0,0,0,1,1,1,1,1,1,1,0,0])
    bevel(shell,.007)
    # Set the display and selectors just proud of a brushed metal control panel.
    fascia.location.y = 3.001
    fascia.location.z = 1.452
    fascia.scale.y *= .48
    fascia.scale.z *= .39


def bottle_surface(room, name, profile, mat):
    count = 64
    vertices = [(-2.30+r*cos(tau*i/count),3.18+r*sin(tau*i/count),z) for r,z in profile for i in range(count)]
    faces = strip_faces(count,len(profile))
    faces += [tuple(reversed(range(count))),tuple(range(len(vertices)-count,len(vertices)))]
    obj = model(room,name,vertices,faces,[mat],smooth=True)
    for poly in list(obj.data.polygons)[-2:]:
        poly.use_smooth = False
    return obj


def cooler(room):
    plastic = material('Cooler · pale blue molded PET',(.29,.56,.73),.19)
    plastic['village_live_material'] = True
    shader = plastic.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Alpha'].default_value = .36
    shader.inputs['Coat Weight'].default_value = .46
    plastic.surface_render_method = 'BLENDED'
    # Single outer skin with rolled ribs. A second alpha shell would double tint the water.
    body = [(.065,1.175),(.071,1.19),(.071,1.245),(.107,1.267),(.176,1.313),(.202,1.355),(.207,1.38)]
    for z in (1.421,1.628,1.749):
        body.extend([(.206,z-.010),(.210,z-.006),(.214,z),(.212,z+.005),(.206,z+.010)])
    body.extend([(.205,1.785),(.199,1.802),(.180,1.819),(.151,1.830),(.124,1.831)])
    bottle_surface(room,'Cooler · ribbed refill bottle',body,plastic)
    water = material('Cooler · drinking water',(.80,.93,.97),.11)
    shader = water.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Transmission Weight'].default_value = 1.0
    shader.inputs['IOR'].default_value = 1.333
    # A shallow concave meniscus catches the light just below the middle rib.
    fill = [(.060,1.182),(.065,1.241),(.100,1.263),(.170,1.311),(.197,1.355),(.201,1.38),
            (.201,1.546),(.200,1.549),(.196,1.547),(.188,1.543),(.179,1.542)]
    bottle_surface(room,'Cooler · water and meniscus',fill,water)


def drip_tray(room, original):
    def outline(w,h,r,z):
        result = []
        for j,(sx,sy) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))):
            for i in range(6):
                a = tau/4*(j+i/5)
                result.append((-2.30+sx*(w-r)+r*cos(a),2.863+sy*(h-r)+r*sin(a),z))
        return result

    rows = [outline(*params) for params in ((.190,.099,.019,.660),(.196,.103,.021,.669),
            (.196,.103,.021,.696),(.192,.099,.019,.701),(.180,.087,.014,.701),
            (.176,.083,.012,.695),(.170,.077,.012,.672))]
    n = len(rows[0])
    faces = strip_faces(n,len(rows)) + [tuple(reversed(range(n))),tuple(range(6*n,7*n))]
    model(room,'Cooler · catch basin and lip',[v for row in rows for v in row],faces,[original.active_material])
    metal = material('Cooler · stainless drip grate',(.49,.54,.55),.37,.67)
    verts, faces = [], []
    # Individual crowned bars seat into the lip, leaving long open slots to the catch basin.
    for i in range(-8,9):
        x, start = -2.30+i*.0205, len(verts)
        profile = [(-.004,.692),(.004,.692),(.005,.697),(.003,.699),(-.003,.699),(-.005,.697)]
        verts.extend((x+xx,y,z) for y in (2.774,2.952) for xx,z in profile)
        faces.extend(tuple(start+k for k in reversed(face)) for face in strip_faces(6,2))
        faces.extend((tuple(start+k for k in range(6)),tuple(start+k for k in reversed(range(6,12)))))
    grate = model(room,'Cooler · slotted drip grate',verts,faces,[metal])
    bevel(grate,.00065)
