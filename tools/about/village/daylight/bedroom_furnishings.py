"""Close-up upholstery, cloth toys, bookbinding and window hardware for Crumb & Cozy."""
from math import atan2, cos, exp, pi, sin, tanh, tau

from mathutils import Matrix, Vector
from mathutils.geometry import interpolate_bezier

from bedroom_props import bands, bead, detail, replace_mesh, retire_print, turned
from bedroom_shelf import wire_bundle
from bedroom_watches import circle, rectangle


def rounded_outline(width, depth, radius):
    points = []
    for corner, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        for step in range(6):
            a = (corner + step / 5) * pi / 2
            points.append((sx*(width/2-radius) + radius*cos(a), sy*(depth/2-radius) + radius*sin(a)))
    return points


def book_board(obj, z, cloth):
    rows = [[(x,y,z+h) for x,y in rounded_outline(.190-inset, .120-inset, .0045)]
            for inset,h in ((.0012,0), (0,.00065), (0,.00225), (.0012,.0029))]
    bands(obj, rows, [cloth], caps=True)


def notebook(room, parts, finish, weave):
    cover = parts['Recipe notebook linen cover']
    # The left edge of the tabletop clears the lamp foot, cup and charging phone.
    cover.matrix_world = Matrix.Translation((-.422,2.492,cover.location.z)) @ Matrix.Rotation(pi/2,4,'Z')
    cloth = weave('Notebook · sage bookcloth', (.216,.325,.225), .0025)
    paper = finish('Notebook · cream signatures', (.84,.775,.66), roughness=.87)
    # Preserve the fine grooves between gatherings at the tour's small-props atlas scale.
    paper['village_live_material'] = True
    ribbon = finish('Notebook · mulberry grosgrain', (.31,.065,.107), roughness=.70)
    ribbon['village_live_material'] = True
    book_board(cover, .0081, cloth)
    lower = detail(room, 'Notebook · lower cover board', cover)
    book_board(lower, -.011, cloth)
    pages = detail(room, 'Notebook · gathered pages', cover)
    rows = []
    for i in range(8):
        z = -.0081 + i*.002025
        reach = .00025*sin(i*2.1)
        for inset,h in ((.0008,0), (.0001,.00032), (0,.00145), (.0008,.0020)):
            rows.append([(.0015+x+reach, y, z+h)
                         for x,y in rounded_outline(.181-inset, .113-inset, .0028)])
    bands(pages, rows, [paper], caps=True)
    spine = detail(room, 'Notebook · rounded cloth spine', cover)
    # Sweep a crescent of cloth along the bound edge, covering the backs of the gatherings.
    shape = [(-.092+.0055*cos(a), .0109*sin(a)) for a in
             [pi/2+i*pi/20 for i in range(21)]]
    shape += [(-.090,z) for z in (-.0109,.0109)]
    bands(spine, [[(x,y,z) for x,z in shape] for y in (.0595,-.0595)], [cloth], caps=True)
    groove = detail(room, 'Notebook · case hinge', cover)
    bead(groove, [(-.0845,-.056,.01091),(-.0845,0,.01091),(-.0845,.056,.01091)],
         .00047, finish('Notebook · hinge cord', (.138,.207,.148), roughness=.78))
    mark = detail(room, 'Notebook · woven ribbon bookmark', cover)
    rows = []
    for i,(x,y,z) in enumerate(((.039,-.053,.0002),(.039,-.057,.0002),(.0395,-.059,.0000),
                                (.040,-.061,-.0012),(.041,-.0628,-.0060),(.042,-.065,-.0098),
                                (.044,-.071,-.01005),(.048,-.079,-.01005))):
        # The tail bends over the lower board, then rests on the nightstand. Cut a V in its end.
        rows.append([(x+dx,y+(.0035 if i==7 and dx==0 else 0),z+(.0003 if dx==0 else 0))
                     for dx in (-.0034,0,.0034)])
    vertices = sum(rows, [])
    faces = [(3*k+j,3*(k+1)+j,3*(k+1)+j+1,3*k+j+1) for k in range(len(rows)-1) for j in range(2)]
    replace_mesh(mark, vertices, faces, [ribbon], smooth=True)
    hem=mark.modifiers.new('Woven tape thickness','SOLIDIFY')
    hem.thickness=.00045
    title = parts['Notebook quiet title']
    title.matrix_world = cover.matrix_world @ Matrix.Translation((.007,-.004,.01116)) @ Matrix.Scale(1.30,4)
    foil = finish('Notebook · antique gold foil',(.55,.36,.115),.50,.39)
    title.data = title.data.copy()
    title.data.materials[0] = foil
    title['bake_group'] = 'smallprops'
    rule = detail(room,'Notebook · foil cover rules',cover)
    wires=[([(-.019,y,.01112),(.007,y,.01112),(.033,y,.01112)],.00038,0)
           for y in (-.010,.009)]
    wire_bundle(rule,wires,[foil])


def deform_with_seam(obj, warp):
    """Apply the identical local deformation to a cushion or its separate piping."""
    obj.data = obj.data.copy()
    if obj.type == 'MESH':
        for vertex in obj.data.vertices:
            vertex.co = warp(vertex.co)
        obj.data.update()
    else:
        for spline in obj.data.splines:
            for p in spline.points:
                p.co = (*warp(p.co.to_3d()), p.co.w)
            for p in spline.bezier_points:
                left, center, right = [warp(v.copy()) for v in (p.handle_left, p.co, p.handle_right)]
                p.handle_left_type = p.handle_right_type = 'FREE'
                p.co, p.handle_left, p.handle_right = center, left, right


def dress_bed(room, parts, weave):
    linen = weave('Pillow · ivory percale', (.80,.735,.623), .005)
    for name,obj in parts:
        if name.startswith(('Front cream cushion','Large sleeping pillow')):
            front = name.startswith('Front')
            side = 1 if obj.location.x < -1.55 else -1
            def warp(p):
                x,y,z = p
                u,v,w = (side*x/.295,y/.100,z/.175) if front else (side*x/.385,y/.245,z/.095)
                # Compress the touching faces of the two layers. Fan shallow tucks out of the hems.
                fold = (exp(-((abs(u)-.73-.12*w)/.10)**2)
                        + .65*exp(-((abs(u)-.90+.095*w)/.065)**2))
                if front:
                    front_face = max(0,-v)
                    y += .017*front_face*fold - .014*max(0,v)*exp(-((w+.33)/.68)**2)
                    z += .015*max(0,-w)*exp(-((u-.14)/.71)**2)
                    z -= .014*max(0,w)*exp(-((u+.23)/.40)**2)
                else:
                    z -= max(0,w)*(.038*exp(-((v+.48)/.47)**2-((u-.09)/.73)**2)
                                    + .014*fold)
                    y += .012*max(0,-v)*fold
                return Vector((x,y,z))
            deform_with_seam(obj, warp)
            obj['bake_group'] = 'textiles'
            if obj.type=='MESH':
                obj.data.materials[0]=linen
        elif name.startswith('Fine headboard vertical slat'):
            wood = obj.active_material
            # A convex face, softened shoulders and a flat rear that seats against the headboard.
            front_arc = [(.0105*cos(a), -.0080+.0060*sin(a)) for a in
                         [pi+i*pi/12 for i in range(13)]]
            outline = front_arc + [(.0105,.014),(.008,.017),(-.008,.017),(-.0105,.014)]
            rows = [[(s*x,y,z) for x,y in outline] for s,z in
                    ((.76,-.485),(.98,-.482),(1,-.478),(1,.477),(.96,.482),(.74,.485))]
            bands(obj, rows, [wood], caps=True)
            obj['bake_group']='architecture'
        elif name=='Straight walnut headboard':
            cap=detail(room,'Headboard · eased walnut crown',obj)
            outline=rounded_outline(2.087,.099,.010)
            rows=[[(s*x,1.149+y*k,z) for x,y in outline] for s,k,z in
                  ((.998,.89,1.300),(1,1,1.304),(1,1,1.317),(.998,.94,1.324),(.996,.85,1.326))]
            bands(cap,rows,[obj.active_material],caps=True)
            cap['bake_group']='architecture'


def socket_head(obj, radius, depth, metal, shadow):
    # The top changes from a round perimeter to a hex socket with vertical walls and a floor.
    count=36
    rows=[]
    for r,z,hexagon in ((radius*.75,-depth,False),(radius,-depth*.35,False),
                        (radius,depth*.10,False),(radius*.87,depth*.32,False),
                        (radius*.49,depth*.32,True),(radius*.43,depth*.19,True),
                        (radius*.43,-depth*.48,True)):
        row=[]
        for i in range(count):
            a=tau*i/count
            distance=r*cos(pi/6)/cos((a % (pi/3))-pi/6) if hexagon else r
            row.append((distance*cos(a),distance*sin(a),z))
        rows.append(row)
    mesh=bands(obj,rows,[metal,shadow],caps=True)
    for face in mesh.polygons:
        if 4*count<=face.index<6*count or face.index==len(mesh.polygons)-1:
            face.material_index=1
            face.use_smooth=False


def desk_chair(room, parts, finish, weave, dark):
    twill=weave('Desk chair · graphite twill',(.068,.064,.082),.0045)
    thread=finish('Desk chair · heather topstitch',(.27,.234,.268),roughness=.83)
    thread['village_live_material']=True
    def cushion(p):
        x,y,z=p
        u,v=(x-.52)/.352,(y-.66)/.317
        top=max(0,min(1,(z-.58)/.086))
        z-=top*(.031*exp(-((v+.03)/.68)**2-(u/.72)**2)
                + .020*max(0,v)**3 + .006*exp(-((abs(u)-.85-.06*v)/.07)**2))
        return Vector((x,y,z))
    for name,obj in parts:
        if not name.startswith('Keyboard bench mesh chair') or not obj.active_material:
            continue
        material=obj.active_material.name
        if 'Chair upholstered seat' in material:
            deform_with_seam(obj,cushion)
            obj.data.materials[0]=twill
            obj['bake_group']='workbench'
        elif 'Chair upholstery piping' in material:
            deform_with_seam(obj,cushion)
            points=list(obj.data.splines[0].bezier_points)
            stitches=[]
            for p,q in zip(points,points[1:]+points[:1]):
                arc=interpolate_bezier(p.co,p.handle_right,q.handle_left,q.co,9)
                for i in (0,4):
                    # Let each stitch follow the curve and dip into the corner welt at its ends.
                    a,b,c=[arc[i+j]+Vector((0,0,h)) for j,h in ((0,.0011),(1,.0024),(2,.0011))]
                    stitches.append(([a,b,c],.00087,0))
            wire_bundle(detail(room,'Desk chair · saddle-stitched welt',obj),stitches,[thread])
        elif abs(obj.location.z-.72849)<.001:
            # Both backrest pivots sit at this height; the originals use a raised faux slot.
            if 'Dark steel fasteners' in material:
                metal=obj.active_material
                socket_head(obj,.014,.0055,metal,dark)
                collar=detail(room,'Desk chair · pivot bearing',obj)
                turned(collar,[(.011,-.0048),(.019,-.0048),(.0195,-.0032),
                               (.0185,.0001),(.014,.0010),(.012,.0002),(.011,-.0048)],metal,caps=False)
            elif 'Satin gunmetal' in material:
                retire_print(obj)


def stuffed_flipper(room, obj, centers, widths, depths, fabric, yarn, width_axis, facing):
    """Fit a stuffed mitten around a prop with a continuous frame and a sewn outer edge."""
    inverse=obj.matrix_world.inverted()
    path=[]
    for k in range(len(centers)-1):
        a,b=centers[k:k+2]
        c1=a+(b-centers[max(0,k-1)])/6
        c2=b-(centers[min(k+2,len(centers)-1)]-a)/6
        for j,p in enumerate(interpolate_bezier(a,c1,c2,b,9)):
            if k and not j:continue
            t=j/8
            path.append((p,widths[k]*(1-t)+widths[k+1]*t,depths[k]*(1-t)+depths[k+1]*t))
    rows,seam=[],[]
    for i,(p,w,d) in enumerate(path):
        before=path[max(0,i-1)][0]
        after=path[min(i+1,len(path)-1)][0]
        tangent=(after-before).normalized()
        width=(width_axis-width_axis.dot(tangent)*tangent).normalized()
        normal=tangent.cross(width)
        bend=(after-p).normalized()-(p-before).normalized() if 0<i<len(path)-1 else Vector()
        # On the inside of a tight bend, compress the filling before the sections overlap.
        limit=.43*(after-before).length/max(.00001,bend.length)
        inward=bend.normalized()
        def offset(a):
            v=w*cos(a)*width+d*sin(a)*normal
            extent=max(0,v.dot(inward))
            return v-(extent-limit*tanh(extent/limit))*inward
        rows.append([inverse @ (p+offset(j*tau/32)) for j in range(32)])
        a=atan2(facing.dot(normal),facing.dot(width))
        stitch=offset(a)
        seam.append(inverse @ (p+stitch+.00032*stitch.normalized()))
    bands(obj,rows,[fabric],caps=True)
    obj['bake_group']='textiles'
    hand_sewn=detail(room,'Flipper · running stitch',obj)
    wire_bundle(hand_sewn,[(seam[i:i+3],.00047,0) for i in range(4,len(seam)-5,5)],[yarn])


def penguins(room, parts, finish, weave):
    desk_felt=weave('Desk penguin · midnight felt',(.056,.064,.094),.0028)
    cocoa=weave('Baker penguin · cocoa fleece',(.22,.139,.100),.0031)
    mustard=weave('Raincoat · mustard twill',(.63,.358,.054),.0031)
    lining=finish('Raincoat · amber cuff lining',(.35,.181,.045),roughness=.80)
    key=parts['Desk penguin tiny purple keycap'].matrix_world.translation
    desk_yarn=finish('Plush · blue-grey seam thread',(.16,.18,.235),roughness=.91)
    baker_yarn=finish('Plush · cocoa seam thread',(.35,.236,.170),roughness=.91)
    for yarn in (desk_yarn,baker_yarn):yarn['village_live_material']=True
    handles=[o for o in room.objects if '::Baker miniature rolling pin hand' in o.name]
    for obj in list(room.objects):
        name=obj.name.split('::')[1] if '::' in obj.name else obj.name
        if name.startswith('Desk penguin keycap holding flip'):
            side=1 if obj.location.y>key.y else -1
            path=[key+Vector((x,side*y,z)) for x,y,z in
                  ((-.060,.039,.024),(-.045,.053,.009),(-.027,.048,-.005),
                   (-.013,.031,-.004),(-.006,.018,-.002),(-.003,.015,.002))]
            stuffed_flipper(room,obj,path,(.010,.020,.018,.014,.008,.002),
                            (.006,.012,.014,.012,.007,.002),desk_felt,desk_yarn,
                            Vector((0,0,1)),Vector((1,side*.55,.65)))
        elif name.startswith('Baker plush rolling-pin-holding'):
            grip=min(handles,key=lambda h:abs(h.location.x-obj.location.x)).location
            side=1 if obj.location.x>grip.x else -1
            path=[grip+Vector((side*x,y,z)) for x,y,z in
                  ((-.005,.049,.034),(.009,.032,.027),(.012,.011,.015),
                   (.006,-.006,.009),(.005,-.008,-.001),(.003,-.002,-.007))]
            stuffed_flipper(room,obj,path,(.009,.016,.015,.012,.008,.002),
                            (.008,.016,.012,.009,.005,.002),cocoa,baker_yarn,
                            Vector((1,0,0)),Vector((side*.6,-1,.25)))
        elif name.startswith('Baker miniature rolling pin'):
            profile=([(.007,-.042),(.0092,-.041),(.0105,-.037),(.0109,-.027),
                      (.0109,.027),(.0105,.037),(.0092,.041),(.007,.042)]
                     if 'barr' in name else
                     [(.0033,-.017),(.005,-.015),(.0055,-.011),(.0037,-.003),
                      (.0035,.007),(.0047,.012),(.0046,.016),(.0033,.017)])
            turned(obj,profile,obj.active_material,40)
        elif name.startswith('Raincoat penguin soft sleeve'):
            rows=[]
            # The turned-back hem exposes the darker lining beside the existing navy flipper.
            profile=((.815,-.040),(.845,-.045),(.91,-.047),(1.02,-.046),(1.06,-.042),
                     (1.035,-.037),(.96,-.035),(1.01,-.029),(1,-.014),(1.06,.001),(.97,.015),
                     (.85,.034),(.66,.048),(.27,.061),(.055,.064))
            sign=1 if obj.location.x>1.85 else -1
            for r,z in profile:
                row=[]
                for i in range(48):
                    a=tau*i/48
                    gather=exp(-((z+.012)/.025)**2)
                    fold=.0043*sin(3*a+sign*63*z)*gather
                    cuff=max(0,min(1,-z/.037))
                    row.append((sign*.002*cuff+(.030*r+fold)*cos(a),-.009*cuff+(.040*r+fold)*sin(a),
                                z+.009*cuff+.0030*cos(a)*exp(-((z+.036)/.025)**2)))
                rows.append(row)
            # Close only the shoulder. The lower cuff stays open around the flipper.
            vertices=[v for row in rows for v in row]
            faces=[(k*48+i,k*48+(i+1)%48,(k+1)*48+(i+1)%48,(k+1)*48+i)
                   for k in range(len(rows)-1) for i in range(48)]
            faces.append(tuple(range(len(vertices)-48,len(vertices))))
            mesh=replace_mesh(obj,vertices,faces,[mustard,lining],smooth=True)
            for poly in list(mesh.polygons)[:144]:poly.material_index=1
            obj['bake_group']='textiles'


def latch_plate(obj, metal):
    # Model two countersinks through one escutcheon. Each screw gets one half
    # of the outline; the halves share a flat edge across the middle of the plate.
    from math import ceil, hypot
    outline=rounded_outline(.028,.068,.006)
    upper=[(.014,0), *outline[:12], (-.014,0)]
    vertices,faces=[],[]
    # Weld the matching vertices at the plate's centre line as the faces are built.
    lookup={}
    def index(x,y,z):
        key=tuple(round(v,8) for v in (x,y,z))
        if key not in lookup:
            lookup[key]=len(vertices)
            vertices.append(key)
        return lookup[key]
    for sign in (1,-1):
        boundary=[]
        for a,b in zip(upper,upper[1:]+upper[:1]):
            steps=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/.0025))
            for i in range(steps):
                boundary.append(tuple(sign*(p+(q-p)*i/steps) for p,q in zip(a,b)))
        hole_y=sign*.023
        layers=[[] for _ in range(6)]
        for x,y in boundary:
            a=atan2(y-hole_y,x)
            def hole(r,z):return index(r*cos(a),hole_y+r*sin(a),z)
            for layer,v in zip(layers,(hole(.0019,0),index(x,y,0),index(x,y,.0045),
                                       index(.96*x,.985*y,.0052),hole(.0035,.0052),hole(.0019,.0033))):
                layer.append(v)
        for j,(low,high) in enumerate(zip(layers,layers[1:]+layers[:1])):
            for i in range(len(low)):
                k=(i+1)%len(low)
                if j in (1,2) and boundary[i][1]==boundary[k][1]==0:continue
                faces.append((low[i],low[k],high[k],high[i]))
    replace_mesh(obj,vertices,faces,[metal])


def window_fittings(room, parts, finish, dark):
    by_name=dict(parts)
    metal=finish('Window · satin nickel',(.61,.59,.53),.66,.32)
    plate=by_name['Window latch mounting plate']
    # Local X and Y run across and up the sash; local Z faces the room.
    frame=Matrix(((0,0,1,-3.0351),(1,0,0,1.5),(0,1,0,1.885),(0,0,0,1)))
    plate.matrix_world=frame
    latch_plate(plate,metal)
    for offset in (-.023,.023):
        screw=detail(room,'Window · countersunk fixing',plate)
        screw.matrix_world=frame @ Matrix.Translation((0,offset,.0046))
        socket_head(screw,.00325,.00135,metal,dark)
    pivot=detail(room,'Window · latch spindle',plate)
    turned(pivot,[(.0063,.0051),(.0090,.0053),(.0094,.0063),(.0085,.0080),
                  (.0060,.0083),(.0055,.0128),(.0050,.0134)],metal,48)
    lever=by_name['Window small latch lever']
    lever.matrix_world=frame
    # A flattened thumb pad sweeps away from the glass and then levels out.
    rows=[]
    for x,y,z,w,h in ((-.005,0,.0119,.006,.0023),(0,0,.012,.007,.0028),
                       (.008,.0006,.013,.0058,.0026),(.021,.002,.017,.004,.0024),
                       (.036,.003,.020,.0048,.0023),(.046,.004,.021,.006,.0028),
                       (.053,.004,.021,.0056,.0028),(.058,.004,.0208,.0036,.0024),
                       (.060,.004,.0206,.0008,.0009)):
        rows.append([(x,y+w*cos(a*tau/24),z+h*sin(a*tau/24)) for a in range(24)])
    bands(lever,rows,[metal],caps=True)

    rod_z=by_name['Curtain warm brass rod'].location.z
    for name,obj in parts:
        if name.startswith('Curtain brass hanging ring'):
            mat=obj.active_material
            x,y,_=obj.matrix_world.translation
            obj.matrix_world=Matrix.Translation((x,y,rod_z-.0055))
            rows=[]
            for i in range(65):
                a=tau*i/64
                rows.append([((.0204+.0029*cos(t))*cos(a), .0026*sin(t),
                              (.0204+.0029*cos(t))*sin(a)) for t in [j*tau/12 for j in range(12)]])
            bands(obj,rows,[mat])
        elif name.startswith('Curtain ring fabric tab'):
            cloth=obj.active_material
            x,y,_=obj.matrix_world.translation
            obj.matrix_world=Matrix.Translation((x-.001,y,rod_z-.0055-.0204))
            path=[(-.0018,-.043),(-.0021,-.026),(-.0033,-.004)]
            path += [(-.0034*cos(i*pi/12),.0034*sin(i*pi/12)) for i in range(13)]
            path += [(.0033,-.004),(.0017,-.023),(.0016,-.033)]
            rows=[]
            for i,(x,z) in enumerate(path):
                ax,az=path[max(i-1,0)]
                bx,bz=path[min(i+1,len(path)-1)]
                normal=Vector((az-bz,0,bx-ax)).normalized()
                rows.append([Vector((x,w,z))+h*normal for w,h in rectangle(0,0,.0095,.0011,.0003)])
            bands(obj,rows,[cloth],caps=True)


def finish_furnishings(room, parts, finish, weave):
    by_name=dict(parts)
    dark=finish('Hardware · recessed drive',(.054,.050,.047),.43,.47)
    notebook(room,by_name,finish,weave)
    dress_bed(room,parts,weave)
    desk_chair(room,parts,finish,weave,dark)
    penguins(room,by_name,finish,weave)
    window_fittings(room,parts,finish,dark)
