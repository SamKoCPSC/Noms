def croissant(n,loc,width=.3,angle=0):
 global PASTRY
 if 'PASTRY' not in globals():
  with bpy.data.libraries.load(str(R/'assets/croissant-library.blend'),link=False) as (a,b):b.objects=[n for n in a.objects if n.startswith('Croissant 1')]
  src=b.objects[0];d=src.data.copy();d.transform(src.matrix_world);pts=[v.co for v in d.vertices];lo=Vector([min(p[i]for p in pts)for i in range(3)]);hi=Vector([max(p[i]for p in pts)for i in range(3)]);center=Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z))
  d.transform(Matrix.Scale(1/max(hi.x-lo.x,hi.y-lo.y),4)@Matrix.Translation(-center));PASTRY=d;bpy.data.objects.remove(src,do_unlink=True)
  for m in d.materials:
   if m and m.use_nodes:
    p=m.node_tree.nodes.get('Principled BSDF')
    if p:p.inputs['Roughness'].default_value=.78
 o=bpy.data.objects.new(n,PASTRY);COL.objects.link(o);o.parent=ROOT;o.location=loc;o.scale=(width,)*3;o.rotation_euler.z=angle;return o


def braided_roll(x, y, z, baked, phase=0):
    # Three interlaced strands taper into tucked ends and sit flat on the tray.
    radius = .024 if baked else .021
    for strand in range(3):
        pts = []
        for j in range(37):
            t = j/36
            taper = .35+.65*sin(pi*t)**.6
            a = t*3.7*pi+2*pi*strand/3+phase
            pts.append((x+(t-.5)*.238, y+.037*taper*cos(a),
                        z+radius+.015+.015*taper*sin(a)))
        yarn = curve('Baked plait strand' if baked else 'Proofing plait strand',pts,radius,
                     'crustLight' if baked else 'dough',poly=True)
        for j,point in enumerate(yarn.data.splines[0].points):
            point.radius = .34+.66*sin(pi*j/36)**.45


def cinnamon_bun(x, y, shelf, variant):
    # Sweep a single strip from the tucked centre out to the exposed tail.
    # The broad foot touches the shelf; the rounded shoulders leave a real
    # valley for the cinnamon filling between successive turns.
    turns, pitch, height, phase = ((2.42, .047, .105, -.68),
                                   (2.26, .050, .094, -2.17))[variant]
    profile = [(-.82,0), (.82,0), (.98,.15), (1,.60), (.95,.76), (.77,.88),
               (.42,.97), (0,1), (-.45,.97), (-.81,.87), (-.98,.75), (-1,.40)]
    steps, stride = 144, len(profile)
    verts, faces, slots = [], [], []
    for j in range(steps+1):
        t = j/steps
        a = phase + 2*pi*turns*t
        r = .005 + pitch*turns*t
        # The strip narrows into the core and softens at its free end.
        half = min(r*.91, pitch*.498) * (1-.16*t**14)
        dome = height*(1-.22*t+.043*cos(3*a+variant)+.014*sin(8*a)-.12*t**15)
        for u,h in profile:
            radius = (r+half*u)*(1+.024*cos(3*a+.4)+.017*sin(5*a+variant))
            verts.append((x+radius*cos(a), y+radius*sin(a)*(.94+.055*variant), shelf+h*dome))
    for j in range(steps):
        for k in range(stride):
            i = j*stride+k
            n = j*stride+(k+1)%stride
            faces.append((i,i+stride,n+stride,n))
            # Filling follows the tucked edge. The exposed last turn has baked crust.
            filled = k in (3,4) and j/steps < 1-1/turns
            slots.append(1 if filled or k==9 else 2 if k in (5,6,7,8) else 0)
    faces.extend((tuple(range(stride)), tuple(reversed(range(steps*stride,(steps+1)*stride)))))
    slots.extend((0,0))
    bun = smooth(mesh('Hand-rolled cinnamon bun', verts, faces, 'bunCrust'))
    bun.data.materials.append(M['cinnamonSugar'])
    bun.data.materials.append(M['bunToast' if variant else 'bunHoney'])
    for face, slot in zip(bun.data.polygons,slots):
        face.material_index = slot
    for face in list(bun.data.polygons)[-2:]:
        face.use_smooth = False


def display_bread(name, location, angle, radii, height, pattern, batch):
    """A closed loaf whose scored crown opens into a raised ear and exposed crumb."""
    from mathutils.geometry import delaunay_2d_cdt
    baguette = pattern == 'baton'
    if baguette:
        count = 3 + batch % 3
        cuts = [(-.49, v-.16, .45, v+.16, .12)
                for v in (-.66+1.32*(i+.18)/(count-.63) for i in range(count))]
    elif pattern == 'leaf':
        cuts = [(-.30,-.70,-.23,.72,.066), (-.10,-.49,.47,-.16,.079),
                (-.11,-.09,.52,.25,.079), (-.12,.32,.29,.59,.071)]
    elif pattern == 'window':
        cuts = [(-.54,-.44,.36,-.44,.077), (.52,-.38,.51,.36,.075),
                (.38,.49,-.38,.49,.070), (-.53,.39,-.53,-.25,.073)]
    else:
        cuts = [(-.70,-.23,.22,-.66,.092), (-.60,.21,.56,-.30,.102),
                (-.25,.58,.68,.17,.086)]

    # Constrain the top triangulation to the actual outline of every cut.
    segments = 48
    points = [Vector((cos(i*2*pi/segments),sin(i*2*pi/segments))) for i in range(segments)]
    loops = [list(range(segments))]
    for ring in range(1,8):
        n = 6*ring
        points.extend(Vector((ring/8*cos((j+.32*ring)*2*pi/n),
                              ring/8*sin((j+.32*ring)*2*pi/n))) for j in range(n))
    scores = []
    for ax,ay,bx,by,width in cuts:
        start = Vector((ax,ay))
        direction = Vector((bx-ax,by-ay))
        normal = Vector((-direction.y,direction.x)).normalized()
        strips = []
        for j in range(13):
            t = j/12
            bulge = sin(pi*t)
            mid = start+t*direction+.026*bulge*normal
            across = (0,) if j in (0,12) else (-1,-.70,-.18,.55,1)
            strip = [(mid+normal*(w*width*bulge**.72), w, bulge) for w in across]
            strips.append(strip)
        boundary = [row[0] for row in strips]+[row[-1] for row in strips[-2:0:-1]]
        loops.append(list(range(len(points),len(points)+len(boundary))))
        points.extend(p for p,_,_ in boundary)
        scores.append(strips)
    plane,_,tri,orig,_,inside = delaunay_2d_cdt(points,[],loops,1,1e-7)
    lookup = {source:i for i,ids in enumerate(orig) for source in ids}

    def crown(p):
        u,v = p
        r2 = min(1,u*u+v*v)
        taper = 1-.38*v*v if baguette else 1
        x = radii[0]*(u*taper*(1+.026*sin(v*8+batch))+.038*(1-v*v)*cos(v*4+batch))
        y = radii[1]*v*(1+.018*sin(3*u+batch))
        z = height*(.24+.76*math.sqrt(1-r2))*(1+.025*sin(6*u+batch)*cos(7*v))
        return (x,y,z)

    verts = [crown(p) for p in plane]
    faces = [tuple(f) for f,owners in zip(tri,inside) if owners==[0]]
    slots = [0]*len(faces)
    for loop,strip in zip(loops[1:],scores):
        boundary = iter(lookup[i] for i in loop)
        left = [next(boundary) for row in strip]
        right = [left[0],*reversed(list(boundary)),left[-1]]
        rows = []
        for j,row in enumerate(strip):
            indices = [left[j]]
            for p,w,bulge in row[1:-1]:
                x,y,z = crown(p)
                relief = {.55:-.052,-.18:-.145,-.70:.056}[w]
                indices.append(len(verts))
                verts.append((x,y,z+height*relief*bulge))
            if len(row)>1:
                indices.append(right[j])
            rows.append(indices)
        for a,b in zip(rows,rows[1:]):
            for k,slot in enumerate((1,2,3,2)):
                if len(a)==1:
                    face = (a[0],b[k],b[k+1])
                elif len(b)==1:
                    face = (a[k],b[0],a[k+1])
                else:
                    face = (a[k],b[k],b[k+1],a[k+1])
                faces.append(face)
                slots.append(slot)

    rim = [lookup[i] for i in loops[0]]
    for scale,level in ((.985,.12),(.91,.037),(.79,0)):
        lower = []
        for i in loops[0]:
            x,y,_ = crown(points[i])
            lower.append(len(verts))
            verts.append((x*scale,y*scale,height*level))
        for i in range(segments):
            k = (i+1)%segments
            faces.append((rim[k],rim[i],lower[i],lower[k]))
            slots.append(0)
        rim = lower
    faces.append(tuple(reversed(rim)))
    slots.append(0)
    # Discard sample points inside the cutouts; their surface was replaced above.
    used = sorted({i for face in faces for i in face})
    remap = {i:j for j,i in enumerate(used)}
    bread = smooth(mesh(name,[verts[i] for i in used],[tuple(remap[i] for i in f) for f in faces],'loafCrust'))
    for key in ('loafEar','loafCrumb','loafHoney'):
        bread.data.materials.append(M[key])
    for poly,slot in zip(bread.data.polygons,slots):
        poly.material_index = slot
    bread.location = location
    bread.rotation_euler.z = angle
    bread['scoring'] = pattern
    bread['open_cuts'] = len(cuts)


def scored_loaf(x, y, z, pattern):
    rx,ry,rz = .15,.227,.096
    uv('Country batard • oven crust',(x,y,z+rz),(rx,ry,rz),'crustLight',32,16)
    # Draw each slash on the actual dome. A broad golden cut sits underneath
    # the narrow ridge of darker crust that lifts as the loaf opens in the oven.
    def slash(ax,ay,bx,by):
        pts = []
        for i in range(13):
            t = i/12
            xx,yy = ax+(bx-ax)*t,ay+(by-ay)*t
            zz = rz+rz*math.sqrt(max(0,1-(xx/rx)**2-(yy/ry)**2))
            pts.append((x+xx,y+yy,z+zz))
        cut = curve('Batard open score • '+pattern,pts,.009,'dough',poly=True)
        for j,point in enumerate(cut.data.splines[0].points):
            point.radius = .12+.88*sin(pi*j/12)**.65
    if pattern == 'wheat':
        slash(0,-.163,0,.157)
        for j in range(3):
            yy = -.115+.075*j
            for side in (-1,1):
                slash(.011*side,yy,.072*side,yy+.057)
    else:
        for yy in (-.10,0,.10):
            slash(-.087,yy-.031,.087,yy+.031)


def laminated_sheet(x, y, z):
    # Path down the length of a letter fold. Its two bends join the three runs
    # of pastry into one continuous sheet, with butter bands on the cut edges.
    bend, half_thickness = .011, .009
    path = [(.32,half_thickness),(-.31,half_thickness)]
    for j in range(1,13):
        a = pi*j/12
        path.append((-.31-bend*sin(a),half_thickness+bend*(1-cos(a))))
    path.append((.135,half_thickness+2*bend))
    for j in range(1,13):
        a = pi*j/12
        path.append((.135+bend*sin(a),half_thickness+bend*(3-cos(a))))
    path.append((-.105,half_thickness+4*bend))
    levels = (-1,-.56,-.30,.12,.38,1)
    verts,faces,slots = [],[],[]
    for j,(px,pz) in enumerate(path):
        before,after = path[max(0,j-1)],path[min(len(path)-1,j+1)]
        tangent = Vector((after[0]-before[0],after[1]-before[1])).normalized()
        for v in levels:
            for side in (-1,1):
                verts.append((x+px+tangent.y*v*half_thickness,
                              y+side*(.207+.003*sin(j*.7)), z+pz-tangent.x*v*half_thickness))
    stride = len(levels)*2
    def quad(indices,slot=0):
        faces.append(indices)
        slots.append(slot)
    for j in range(len(path)-1):
        a,b = j*stride,(j+1)*stride
        quad((a,b,b+1,a+1))
        quad((a+stride-2,a+stride-1,b+stride-1,b+stride-2))
        for k in range(len(levels)-1):
            i = a+2*k
            quad((i,i+2,i+2+stride,i+stride),int(k in (1,3)))
            quad((i+1,i+1+stride,i+3+stride,i+3),int(k in (1,3)))
    for k in range(len(levels)-1):
        i = k*2
        quad((i,i+1,i+3,i+2),int(k in (1,3)))
        i += (len(path)-1)*stride
        quad((i+2,i+3,i+1,i),int(k in (1,3)))
    dough = mesh('Letter-fold dough • exposed butter laminations',verts,faces,'dough')
    dough.data.materials.append(M['foldButter'])
    for p,slot in zip(dough.data.polygons,slots):
        p.material_index = slot


def shaping_triangle(x, y, z, angle):
    def cut():
        pts = [(-.080,.130),(-.005,.130),(0,.117),(.006,.130),(.085,.130),(.012,-.147)]
        count = len(pts)
        verts = [(xx,yy,h) for h in (0,.009) for xx,yy in pts]
        faces = [tuple(range(count)),tuple(reversed(range(count,2*count)))]
        faces.extend((i,i+count,(i+1)%count+count,(i+1)%count) for i in range(count))
        bevel(mesh('Cut croissant triangle',verts,faces,'dough'),.002,2)
    local_group('Notched pastry triangle',(x,y,z),angle,cut)


def half_rolled_croissant(x, y, z):
    # A single tapered triangle winds around the broad end and runs down onto
    # the board. Its narrow tip is still flat, ready for the final turn.
    r = .042
    path = []
    for j in range(49):
        t = j/48
        a = 3.3*pi*(1-t)
        radius = .008+(r-.008)*t
        path.append((radius*sin(a),r-radius*cos(a),.121-.042*t))
    path.extend([(-.039,0,.063),(-.102,0,.039),(-.17,0,.003)])
    verts = [(x+side*w,y+yy,z+h+.003) for yy,h,w in path for side in (-1,1)]
    dough = mesh('Half-rolled croissant • spiral and unrolled tip',verts,
                 [(i,i+2,i+3,i+1) for i in range(0,len(verts)-2,2)],'dough')
    dough.modifiers.new('Pastry sheet thickness','SOLIDIFY').thickness=.004
    for side in (-1,1):
        curve('Croissant butter spiral',[(x+side*(w+.0005),y+yy,z+h+.003) for yy,h,w in path[:-3]],
              .0016,'foldButter',poly=True)
