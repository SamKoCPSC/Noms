"""Model the Subaxia GT around the archived court shoes' lasts, collars and lacing."""
from math import cos, exp, pi, sin, tau

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

from bedroom_props import bands, bead, detail, replace_mesh, retire_print


def smoothstep(lo, hi, value):
    t = min(1., max(0., (value-lo)/(hi-lo)))
    return t*t*(3-2*t)


def rocker(y):
    return .009*(1-smoothstep(-.148,-.111,y)) + .004*exp(-((y-.035)/.038)**2)


def sole(room, source, tree, rubber, lime, pink):
    # Take the outline from the upper, so the heel and toe meet the foam all the way around.
    count = 144
    outline = []
    for i in range(count):
        angle = i*tau/count
        radial = Vector((.056*cos(angle), .15*sin(angle), 0)).normalized()
        hit = tree.ray_cast(radial*.28 + Vector((0,0,.030)), -radial, .3)[0]
        outline.append((hit + .0028*radial, radial))
    rows = [[] for _ in range(9)]
    for p, radial in outline:
        y = p.y
        sweep = smoothstep(-.054,-.020,y) * (1-smoothstep(.103,.131,y))
        heel = smoothstep(.012,.145,y)
        base = .0245 - .015*smoothstep(-.053,-.016,y) + .004*heel + .008*(1-smoothstep(-.147,-.117,y))
        crest = .027 + .024*smoothstep(-.020,.124,y) + .021*smoothstep(.108,.147,y)
        divide = crest - sweep*(crest-base-.001)*(.86-.55*smoothstep(.035,.115,y))
        # Pink undercuts the yellow bridge. A slightly crowned top rolls into the heel counter.
        profile = ((-.0028,rocker(y)+.0008),(-.0006,rocker(y)+.0025),(.0007,base-.002),
                   (.0008,base),(.0015,divide),(.0008,crest-.0017),
                   (-.0002,crest),(-.0034,crest+.001),(-.009,crest-.003))
        for row,(delta,z) in zip(rows,profile):
            row.append((p.x+radial.x*delta,p.y+radial.y*delta,z))
    mesh = bands(source, rows, [rubber,lime,pink])
    for face in mesh.polygons:
        layer, i = divmod(face.index,count)
        y = (outline[i][0].y+outline[(i+1)%count][0].y)*.5
        if layer>=3 and y>-.052:
            face.material_index = 2 if y>.121 or (layer==3 and y>.018) else 1
    # The dark outsole closes the underside. Short teeth wrap up its outside edge.
    tread = detail(room,'Subaxia · rubber outsole and tread',source)
    vertices = list(reversed(rows[0]))
    faces = [tuple(range(count))]
    for i,(p,r) in enumerate(outline):
        if i%2: continue
        tangent = Vector((-r.y,r.x,0))
        z = rocker(p.y)
        start = len(vertices)
        for offset,height in ((-.0011,.002),(.0007,.002),(.0011,.0058),(-.0007,.0065)):
            for width in (-.00125,.00125):
                q = p+r*offset+tangent*(width+.55*height)
                vertices.append((q.x,q.y,z+height))
        faces.extend(tuple(start+k for k in f) for f in
                     ((0,1,3,2),(2,3,5,4),(4,5,7,6),(0,2,4,6),(1,7,5,3)))
    for row in range(18):
        y = -.133+row*.0155
        hit = tree.ray_cast((.14,y,.030),(-1,0,0),.24)[0]
        if hit is None: continue
        for side in (-1,1):
            start = len(vertices)
            for x,dy in ((.002,.004),(hit.x*.48,-.001),(hit.x*.88,.004)):
                for breadth in (-.0016,.0016):
                    vertices.append((side*x, y+dy+breadth, rocker(y)))
            faces.extend([(start,start+1,start+3,start+2),(start+2,start+3,start+5,start+4)])
    replace_mesh(tread,vertices,faces,[rubber])


def upper_panels(room, upper, tree, graphite, toe_skin, logo, pink):
    """Lay actual welded panels and badges on the curved sides of the last."""
    for side in (-1,1):
        def surface(y,z,relief):
            hit, normal, _, _ = tree.ray_cast((side*.16,y,z),(-side,0,0),.28)
            if hit is None:
                raise ValueError(f'Subaxia panel off last at {y}, {z}')
            return hit+normal*relief

        # Three diagonal support ribs fan out from the eyestay towards the sole.
        vertices, faces = [], []
        for lower,upper_y,top,width in ((-.017,-.050,.064,.009),(.019,-.023,.076,.010),
                                         (.066,.015,.085,.011),(.103,.060,.084,.009)):
            start = len(vertices)
            for j in range(17):
                t = j/16
                cy = lower*(1-t)+upper_y*t+.004*sin(pi*t)
                z = .029*(1-t)+top*t
                half = width*(.65+.35*sin(pi*t))
                for u in (-1.,-.80,0,.80,1.):
                    vertices.append(surface(cy+u*half,z,.00045+.0011*(1-abs(u))+.00035*sin(pi*t)))
            for j in range(16):
                for k in range(4):
                    a = start+j*5+k
                    faces.append((a,a+1,a+6,a+5))
        ribs = detail(room,'Subaxia · fused quarter ribs',upper)
        replace_mesh(ribs,vertices,[f if side>0 else f[::-1] for f in faces],[graphite],smooth=True)

        # Bridge the curved mesh vamp to the raised tongue at the lace holes.
        vertices, faces = [], []
        for j in range(30):
            t = j/29
            y = -.083+.105*t
            inner = .020 + .0008*sin(pi*t)
            outer = .024 + (.009+.0018*cos(t*9*pi))*sin(pi*t)**.65
            edge_height = .0595 + .0335*t + .0014*sin(pi*t)
            for k in range(6):
                u = k/5
                x = side*(inner*(1-u)+outer*u)
                skin,normal,_,_ = tree.ray_cast((x,y,.16),(0,0,-1),.18)
                height = (edge_height+.0009)*(1-u) + (skin.z+.0014)*u + .002*sin(pi*u)
                vertices.append((x,y,height))
        for j in range(29):
            for k in range(5):
                a = j*6+k
                faces.append((a,a+1,a+7,a+6))
        eyestay = detail(room,'Subaxia · molded eyestay',upper)
        replace_mesh(eyestay,vertices,[f if side>0 else f[::-1] for f in faces],[toe_skin],smooth=True)

        # The small pink model name follows the slant of the foremost reinforcement.
        letters = bpy.data.curves.new('Subaxia transfer','FONT')
        letters.body = 'SUBAXIA'
        letters.size = .004
        letters.align_x = 'CENTER'
        transfer = bpy.data.objects.new('Subaxia · pink side lettering',letters)
        # Fonts need an evaluated object even if the source room is only a collection instance.
        bpy.context.scene.collection.objects.link(transfer)
        mesh = bpy.data.meshes.new_from_object(transfer.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        print_obj = detail(room,'Subaxia · quarter transfer',upper)
        print_obj.data = mesh
        print_obj['bake_group'] = 'smallprops'
        mesh.materials.append(pink)
        orientation = 1 if side>0 else -1
        for vert in mesh.vertices:
            u,v,_ = vert.co
            vert.co = surface(-.047-.46*u*orientation+v*.88,.056+.88*u*orientation+.46*v,.0026)
        mesh.update()
        for face in mesh.polygons:
            if face.normal.x*side<0: face.flip()
        mesh.update()
        bpy.data.objects.remove(transfer,do_unlink=True)
        bpy.data.curves.remove(letters)

        # Both arrowheads and their separate circular marks follow the quarter's curvature.
        vertices, faces = [], []
        for center in (.032,.045):
            for pts in ([(center-.0093,.065),(center+.0083,.065),(center-.0026,.0539)],
                        [(center+.0026+.0042*cos(k*tau/24),.053+.0042*sin(k*tau/24)) for k in range(24)]):
                mid = tuple(sum(p[a] for p in pts)/len(pts) for a in range(2))
                start = len(vertices)
                vertices.append(surface(*mid,.0025))
                vertices.extend(surface(y,z,.00245) for y,z in pts)
                for j in range(len(pts)):
                    faces.append((start,start+1+j,start+1+(j+1)%len(pts)))
        badge = detail(room,'Subaxia · yellow double-arrow badge',upper)
        # Outward normals on both sides, including the triangle and circular fans.
        mesh = replace_mesh(badge,vertices,faces,[logo],smooth=True)
        mesh.update()
        for face in mesh.polygons:
            if face.normal.x*side<0: face.flip()
        mesh.update()

    # A folded graphite tab rises behind the padded collar, above the pink heel cup.
    pull = detail(room,'Subaxia · heel pull',upper)
    profile = ((.133,.066),(.141,.073),(.149,.092),(.149,.102),(.146,.106),
               (.142,.105),(.139,.099),(.142,.093),(.137,.081),(.131,.077))
    rows = [[(x,y-.0027*(x/.010)**2,z) for x in (-.010,-.008,0,.008,.010)] for y,z in profile]
    vertices = [v for row in rows for v in row]
    faces = [(j*5+k,j*5+k+1,(j+1)*5+k+1,(j+1)*5+k) for j in range(len(rows)-1) for k in range(4)]
    for k in (0,4):
        faces.append(tuple(j*5+k for j in range(len(rows))))
    replace_mesh(pull,vertices,faces,[graphite],smooth=True)

    # Flexible toe guard with a scalloped edge that wraps over the front of the vamp.
    vertices, faces = [], []
    for j in range(53):
        a = pi + pi*j/52
        direction = Vector((.055*cos(a),.149*sin(a),0)).normalized()
        edge = tree.ray_cast(direction*.28+Vector((0,0,.030)),-direction,.3)[0]
        for k in range(8):
            t = k/7
            scale = 1 - t*(.13+.11*abs(sin(a))+.026*cos(10*a))
            x,y = edge.x*scale,edge.y*scale
            hit,normal,_,_ = tree.ray_cast((x,y,.16),(0,0,-1),.18)
            vertices.append(hit + normal*(.0007+.0005*sin(pi*t)))
    for j in range(52):
        for k in range(7):
            a = j*8+k
            faces.append((a,a+8,a+9,a+1))
    guard = detail(room,'Subaxia · scalloped toe guard',upper)
    replace_mesh(guard,vertices,faces,[toe_skin],smooth=True)


def mesh_tongue(obj,cloth,lining):
    source=obj.data
    vertices=[v.co.copy() for v in source.vertices]
    faces=[]
    indices=[]
    for poly in source.polygons:
        rim=list(poly.vertices)
        if len(rim)!=4 or poly.index%2 or abs(poly.center.x)>.020:
            faces.append(rim)
            indices.append(0)
            continue
        center=poly.center.copy()
        # Recess the dark knit backing beneath each open diamond.
        hole=[]
        for i in range(4):
            v=(vertices[rim[i]]+vertices[rim[(i+1)%4]])*.5
            hole.append(len(vertices))
            vertices.append(center.lerp(v,.57))
        for i in range(4):
            faces.append((rim[i],rim[(i+1)%4],hole[i]))
            faces.append((rim[i],hole[i],hole[i-1]))
            indices.extend((0,0))
        floor=[]
        for i in hole:
            floor.append(len(vertices))
            vertices.append(vertices[i]-poly.normal*.0007)
        for i in range(4):
            faces.append((hole[i],hole[(i+1)%4],floor[(i+1)%4],floor[i]))
            indices.append(1)
        faces.append(floor)
        indices.append(1)
    mesh=replace_mesh(obj,vertices,faces,[cloth,lining],smooth=True)
    for p,index in zip(mesh.polygons,indices):
        p.material_index=index


def lace_up(room, tongue, crossings, knit, rubber, lace, edge, pink):
    # Round the broad end of the padded mesh tongue and tuck its toe under the vamp.
    tongue.data = tongue.data.copy()
    for v in tongue.data.vertices:
        x,y,z = v.co
        u = abs(x)/.023
        crown = smoothstep(-.001,.024,y)
        toe = 1-smoothstep(-.085,-.064,y)
        v.co.x = x*(1-.08*crown-.19*toe)
        v.co.y = y + crown*(.007-.010*u*u) + toe*.004*u*u
        v.co.z = z + crown*(.024-.012*u*u) - .0028*u*u - .004*toe
    tongue.data.update()
    surface = BVHTree.FromPolygons([v.co for v in tongue.data.vertices],[p.vertices[:] for p in tongue.data.polygons])
    crown = sorted((v.co.copy() for v in tongue.data.vertices if v.co.y>.020),key=lambda p:p.x)
    # Take the highest row along each column for the narrow contrast binding at the rim.
    crest = {}
    for point in crown:
        key = round(point.x/.005)
        if key not in crest or point.z>crest[key].z: crest[key] = point
    trim = detail(room,'Subaxia · tongue binding',tongue)
    bead(trim,[crest[k]+Vector((0,0,.0001)) for k in sorted(crest)],.00055,pink)
    mesh_tongue(tongue,knit,rubber)
    padding = tongue.modifiers.new('Padded tongue lining','SOLIDIFY')
    padding.thickness = .0025
    padding.offset = -1
    # Follow the pairs of holes from the archived shoe. Every return crosses under
    # the neighboring diagonal on the way to the next row of eyelets.
    holes = []
    for obj in crossings:
        sp = obj.data.splines[0].bezier_points
        holes.append((sp[0].co.copy(),sp[-1].co.copy()))
        retire_print(obj)
    holes.sort(key=lambda pair:pair[0].y)
    diagonals = [(l,r,True) for l,r in holes]
    diagonals.extend((holes[i][1],holes[i+1][0],False) for i in range(len(holes)-1))
    for left,right,over in diagonals:
        rows = []
        centerline = []
        for i in range(25):
            t = i/24
            p = left.lerp(right,t)
            skin = surface.ray_cast((p.x,p.y,.17),(0,0,-1),.18)[0]
            if skin is not None:
                arch = sin(pi*t)
                p.z = (1-arch)*p.z + arch*(skin.z+(.0021 if over else .0007))
            centerline.append(p)
        for i,p in enumerate(centerline):
            tangent = (centerline[min(24,i+1)]-centerline[max(0,i-1)]).normalized()
            width = tangent.cross(Vector((0,0,1))).normalized()
            up = width.cross(tangent)
            rows.append([p+width*x+up*z for x,z in
                         ((-.00165,0),(-.0014,.0005),(-.0010,.00065),(.001,.00065),
                          (.0014,.0005),(.00165,0),(.0014,-.00045),(-.0014,-.00045))])
        strap = detail(room,'Subaxia · crossed black lace',tongue)
        mesh=bands(strap,rows,[lace,edge],caps=True)
        for face in mesh.polygons:
            if face.index%8 in (1,3): face.material_index=1


def fit_subaxia(room, parts, finish):
    def material(label, color, roughness):
        mat = finish('Subaxia · '+label,color,roughness=roughness)
        mat['village_live_material'] = True
        return mat

    black = material('black microfibre',(.020,.019,.022),.72)
    graphite = material('graphite welded skin',(.045,.043,.049),.42)
    toe = material('black toe skin',(.024,.023,.025),.52)
    rubber = material('carbon grip rubber',(.013,.013,.014),.83)
    lime = material('fluorescent yellow',(.75,.89,.009),.49)
    pink = material('hot pink heel foam',(.99,.032,.27),.56)
    knit = material('charcoal knit',(.031,.029,.036),.89)
    lace = material('black flat laces',(.016,.015,.019),.78)
    edge = material('braided lace edge',(.045,.042,.048),.74)
    for foot in ('Left shoe','Right shoe'):
        pieces = [(name[len(foot)+1:],obj) for name,obj in parts if name.startswith(foot+' ')]
        upper = next(o for n,o in pieces if n.startswith('seamless microfibre'))
        tree = BVHTree.FromPolygons([v.co for v in upper.data.vertices],
                                    [p.vertices[:] for p in upper.data.polygons])
        upper_panels(room,upper,tree,graphite,toe,lime,pink)
        tongue = next(o for n,o in pieces if n.startswith('breathable mesh tong'))
        crossings = [o for n,o in pieces if n.startswith('crossed white lace')]
        lace_up(room,tongue,crossings,knit,rubber,lace,edge,pink)
        for name,obj in pieces:
            if name.startswith('sculpted white cush'):
                sole(room,obj,tree,rubber,lime,pink)
            elif name.startswith(('breathable mesh tong','crossed white lace')):
                continue
            elif name.startswith(('65 heel','YONEX lateral','Yonex logo','yellow nonmarking','outsole grip',
                                  'yellow lateral','dark arch support','rear dark heel','toe assist seam',
                                  'lace bow loop','hanging lace tip','tongue 65 Z','tongue branding')):
                retire_print(obj)
            else:
                obj.data = obj.data.copy()
                if name.startswith('seamless microfibre'):
                    mat = black
                elif name.startswith('lace eyelet'):
                    mat = graphite
                else:
                    mat = rubber
                obj.data.materials.clear()
                obj.data.materials.append(mat)
                obj['bake_group'] = 'smallprops'
