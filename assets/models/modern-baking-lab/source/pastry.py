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
