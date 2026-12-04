"""Open pit, smoked meats and grilled chicken for the cookout master."""
import math

import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

from garden_geometry import ellipsoid, material, noise, object_mesh, soften, tube, world_bounds


def split_firewood(root):
    """Stack split oak billets on the smoker shelf, with the sawn ends facing out."""
    shelf = next(o for o in root.children if o.name.startswith('Firewood lower rack'))
    shelf_z = world_bounds(shelf)[1].z
    for old in list(root.children):
        if old.name.startswith('Split firewood log'):
            bpy.data.objects.remove(old, do_unlink=True)

    bark = noise(material('Pit · ridged oak bark', (.105,.065,.035), .95),
                 (.053,.031,.018), (.15,.095,.052), 5, .002, (4,.85,4))
    split = noise(material('Pit · split oak fibers', (.45,.28,.137), .89),
                  (.32,.18,.084), (.51,.335,.173), 7, .001, (3,.6,3))
    end = material('Pit · sawn oak heartwood', (.52,.35,.196), .93)
    latewood = material('Pit · oak growth rings', (.38,.232,.119), .93)
    # x, y, length, radius, height, yaw, flip cross-section horizontally
    bottom = [(-6.55,2.64,.51,.203,.134,-.040,False),
              (-6.33,2.67,.48,.210,.142, .023,True),
              (-6.11,2.65,.55,.199,.137,-.012,False),
              (-5.89,2.67,.49,.217,.144, .031,True),
              (-5.66,2.64,.52,.202,.125,-.018,False),
              (-5.44,2.66,.48,.211,.136, .041,True)]
    top = [(-6.44,2.61,.405,.194,.118,.042,True),
           (-6.00,2.67,.47,.205,.117,-.047,False),
           (-5.78,2.64,.392,.197,.122,.065,True),
           (-5.55,2.66,.434,.202,.132,-.040,False)]
    supports = []
    for i,(x,y,length,radius,height,yaw,mirror) in enumerate(bottom + top):
        upper = i >= len(bottom)
        arc = []
        for k in range(11):
            a = (1.46+.09*math.sin(i))*k/10
            ridge = 1+.025*math.sin(2.8*k+i)
            arc.append((radius*math.cos(a)*ridge, height*math.sin(a)*ridge))
        verts, faces, slots = [], [], []
        def face(points, slot):
            faces.append(tuple(reversed(points)) if mirror != upper else tuple(points))
            slots.append(slot)
        def vertex(r, k, along, taper):
            u,h = arc[k]
            u = (u*r*taper-radius*.50)*(-1 if mirror else 1)
            h = height-h*r*taper if upper else h*r*taper
            verts.append((x+u*math.cos(yaw)-along*math.sin(yaw),
                          y+along*math.cos(yaw)+u*math.sin(yaw),h))
            return len(verts)-1

        # Radial bands in the end grain share their perimeter with the split
        # faces and bark, so the thin growth rings cannot flicker on approach.
        rings = (.36,.39,.71,.74,1.)
        sections = []
        for station,(along,taper) in enumerate(((-length/2,1.),(.018,.98),(length/2,.92))):
            center = vertex(0,0,along,taper)
            rows = [[vertex(r,k,along,taper) if station != 1 or r == 1. or k in (0,len(arc)-1)
                     else None for k in range(len(arc))] for r in rings]
            sections.append((center, rows))
        for reverse,(center,rows) in ((False,sections[0]),(True,sections[-1])):
            for k in range(len(arc)-1):
                panels = [([center,rows[0][k],rows[0][k+1]],2)]
                for j in range(1,len(rows)):
                    panels.append(([rows[j-1][k],rows[j][k],rows[j][k+1],rows[j-1][k+1]],3 if j in (1,3) else 2))
                for panel,slot in panels:
                    face(panel[::-1] if reverse else panel,slot)
        for (a,rows),(b,next_rows) in zip(sections,sections[1:]):
            outer, nxt = rows[-1], next_rows[-1]
            for k in range(len(arc)-1):
                face((outer[k],nxt[k],nxt[k+1],outer[k+1]),0)
            for k in (0,-1):
                left = [a]+[row[k] for row in rows]
                right = [b]+[row[k] for row in next_rows]
                for j in range(len(rings)):
                    side = (left[j],right[j],right[j+1],left[j+1])
                    face(side if k == 0 else side[::-1],1)

        # Lower the inverted upper billets into the actual gaps in the stack.
        # The saw cut stays horizontal on the shelf for the bottom layer.
        lift = shelf_z
        if upper:
            billet = BVHTree.FromPolygons(verts,faces)
            contacts = []
            for ix in range(31):
                for iy in range(21):
                    point = (x+radius*(ix/30-.5)*1.2,y+length*(iy/20-.5))
                    underside = billet.ray_cast((*point,-1),(0,0,1))[0]
                    if underside is not None:
                        for support in supports:
                            hit = support.ray_cast((*point,1),(0,0,-1))[0]
                            if hit is not None:
                                contacts.append(hit.z-underside.z)
            lift = max(contacts)
        placed = [(vx,vy,vz+lift) for vx,vy,vz in verts]
        object_mesh(root,'Pit · split oak billet '+str(i+1),placed,faces,[bark,split,end,latewood],slots)
        if not upper:
            supports.append(BVHTree.FromPolygons(placed,faces))


def barrel_section(root, name, x1, x2, start, sweep, outside, inside):
    """Hollow sheet steel, including the visible return at the hatch opening."""
    count = math.ceil(sweep/6)
    closed = sweep == 360
    columns = count if closed else count+1
    vertices, faces, indices = [], [], []
    for j in range(columns):
        a = math.radians(start+sweep*j/count)
        for x,r in ((x1,.38),(x2,.38),(x2,.366),(x1,.366)):
            vertices.append((x,2.66-r*math.cos(a),1.17+r*math.sin(a)))
    for j in range(count):
        left,right = 4*j,4*((j+1)%columns)
        for k in range(4):
            nxt = (k+1)%4
            faces.append((left+k,left+nxt,right+nxt,right+k))
            indices.append(1 if k==2 else 0)
    if not closed:
        faces.extend(((3,2,1,0),tuple(range(4*count,4*count+4))))
        indices.extend((0,0))
    return soften(object_mesh(root,name,vertices,faces,[outside,inside],indices,smooth=True),.002,2)


def open_smoker(root):
    old = next(o for o in root.children if o.name.startswith('Smoker rounded cooking barrel'))
    finish = old.active_material
    inner = material('Pit · seasoned steel lining',(.086,.069,.058),.83)
    iron = material('Pit · oiled grate iron',(.12,.102,.085),.68,.19)
    for obj in list(root.children):
        if obj==old or obj.name.startswith('Smoker hinged lid edge'):
            bpy.data.objects.remove(obj,do_unlink=True)

    left,right = -6.72,-5.40
    barrel_section(root,'Pit · left collar',-6.80,left,0,360,finish,inner)
    barrel_section(root,'Pit · chimney collar',right,-5.20,0,360,finish,inner)
    barrel_section(root,'Pit · lower cooking chamber',left,right,132,236,finish,inner)
    lid = barrel_section(root,'Pit · open barrel lid',left+.003,right-.003,8,124,finish,inner)
    angle = math.radians(132)
    hinge_y,hinge_z = 2.66-.38*math.cos(angle),1.17+.38*math.sin(angle)
    hinge = Matrix.Translation((0,hinge_y,hinge_z))
    raised = hinge @ Matrix.Rotation(math.radians(-85),4,'X') @ hinge.inverted()
    hardware = ('Smoker oak handle','Lid handle bracket','Gauge ivory','Gauge needle',
                'Smoker temperature gauge','Smoker · dial','Smoker · gauge')
    bpy.context.view_layer.update()
    for obj in root.children:
        if obj==lid or obj.name.startswith(hardware):
            obj.matrix_world = raised @ obj.matrix_world
        elif obj.name.startswith('Chimney'):
            # Keep the stack in the fixed right collar, clear of the hinged lid.
            obj.matrix_world = Matrix.Translation((.13,0,0)) @ obj.matrix_world

    for x in (-6.61,-5.52):
        tube(root,'Pit · hinge knuckle',[(x-.051,hinge_y,hinge_z),(x+.051,hinge_y,hinge_z)],.021,iron,12)
    z = 1.194
    for y in (2.326,2.994):
        tube(root,'Pit · grate rail',[(left,y,z-.014),(right,y,z-.014)],.011,iron,10)
    for k in range(31):
        x = left+.028+k*(right-left-.056)/30
        tube(root,'Pit · cooking grate',[(x,2.325,z),(x,2.995,z)],.007,iron,8)
    return z+.007


def brisket(root, z):
    """A whole packer brisket with the rounded point overlapping the flat."""
    bark = noise(material('Pit · black pepper bark',(.095,.038,.017),.80),
                 (.025,.010,.006),(.175,.071,.028),24,.0024)
    # Shape across the grain, from the broad point to the thin flat.
    # Each station specifies lengthwise position, half-width, height and lift.
    sections = (
        (-.310,0,0,.052),(-.304,.048,.060,.024),(-.281,.095,.113,.007),
        (-.249,.132,.146,.001),(-.200,.157,.165,0),(-.143,.172,.174,0),
        (-.076,.175,.164,0),(-.010,.169,.142,0),(.054,.155,.114,0),
        (.116,.140,.092,0),(.174,.123,.075,0),(.228,.100,.060,.001),
        (.270,.071,.049,.004),(.299,.040,.029,.011),(.307,0,0,.022),
    )
    sides = 36
    turn = math.radians(16)
    vertices, faces = [], []
    for x,width,height,lift in sections:
        t = (x+.310)/.617
        center_y = .019*math.sin(math.pi*t)-.015*t
        for j in range(sides if width else 1):
            angle = math.tau*j/sides
            side,up = math.cos(angle),math.sin(angle)
            ripple = .023*math.sin(5*angle+8*t)+.016*math.cos(3*angle-11*t)
            y = center_y+width*side*(1+ripple-.085*side*(1-t))
            # The point sits off-center. Its lobe fades into a shallow crease
            # on the upper near shoulder while the underside rests on the grate.
            shoulder = math.exp(-((t-.33)/.25)**2)
            crease = math.exp(-((side+.30+.36*t)/.19)**2)
            arch = max(0.,(up+.81)/1.81)
            h = lift+height*arch*(1+shoulder*(.18*side-.077*crease)+ripple)
            vertices.append((-6.375+x*math.cos(turn)-y*math.sin(turn),
                             2.645+x*math.sin(turn)+y*math.cos(turn),z+h))

    # One continuous skin including both ends.
    last = len(vertices)-1
    for j in range(sides):
        k = (j+1)%sides
        faces.append((0,1+k,1+j))
        for row in range(len(sections)-3):
            a = 1+row*sides
            faces.append((a+j,a+k,a+k+sides,a+j+sides))
        faces.append((last-sides+j,last-sides+k,last))
    object_mesh(root,'Pit · pepper-crusted brisket',vertices,faces,[bark],smooth=True)


def pork_ribs(root, z):
    glaze = noise(material('Pit · mahogany rib glaze',(.35,.097,.034),.55),
                  (.14,.032,.014),(.46,.126,.041),11,.0015)
    bone = noise(material('Pit · roasted rib bones',(.69,.49,.29),.81),
                 (.46,.276,.142),(.78,.601,.398),4,.0006)
    cx,cy = -5.78,2.67
    count=8
    verts,faces=[],[]
    # Sample valleys between the individual ribs across a continuous rack.
    for i in range(count*6+1):
        u=i/(count*6)
        crown=.5-.5*math.cos(math.tau*count*u)
        span=.305-.063*u+.018*math.sin(math.pi*u)
        near=cy-span/2+.028*u+.008*(1-crown)
        for v,h in ((0,.015),(.05,.052),(.22,.082),(.49,.102),(.78,.085),(.98,.043),(1,.015),(.85,0),(.15,0)):
            x=cx+(u-.5)*.540+.024*math.sin(math.pi*v)
            y=near+span*v
            height=h*(.84+.16*math.sin(math.pi*u))+.017*crown*math.sin(math.pi*v)
            verts.append((x,y,z+height))
    n=9
    for i in range(count*6):
        for j in range(n):
            a=i*n+j
            b=i*n+(j+1)%n
            faces.append((a,a+n,b+n,b))
    faces.extend((tuple(range(n)),tuple(reversed(range(len(verts)-n,len(verts))))))
    object_mesh(root,'Pit · glazed pork rib rack',verts,faces,[glaze],smooth=True)
    # Model the exposed bone tips as part of each rib, emerging at the
    # scalloped edge, with the rest of the bone embedded in the meat.
    for i in range(count):
        u=(i+.5)/count
        x=cx+(u-.5)*.54
        near=cy-(.305-.063*u+.018*math.sin(math.pi*u))/2+.028*u
        length=.026+.008*math.sin(2.5*i)
        tip=(x-.002,near-length,z+.032)
        tube(root,'Pit · rib bone',[(x+.008,near+.057,z+.039),(x,near+.001,z+.025),tip],.010,bone,10)
        ellipsoid(root,'Pit · rib bone tip',tip,(.013,.009,.010),bone,5,10)


def grilled_chicken(root, pieces, grate_top):
    skin = [noise(material('Grill · '+name+' chicken skin',light,.66),dark,light,6,.0015)
            for name,dark,light in (
                ('honey',(.29,.108,.037),(.74,.375,.118)),
                ('paprika',(.33,.084,.027),(.67,.242,.083)),
                ('lemon',(.34,.157,.051),(.84,.466,.174)))]
    bone = material('Grill · toasted chicken bone',(.70,.516,.33),.82)
    char = material('Grill · caramelized sear',(.22,.076,.023),.79)
    # Section profiles run from the thick end toward the tapered end.
    drum = ((-.130,.022,.032,.012),(-.112,.057,.069,.002),(-.068,.068,.080,0),
            (-.022,.064,.076,0),(.029,.043,.057,.001),(.073,.025,.038,.007),
            (.102,.017,.028,.010))
    fillet = ((-.135,.022,.035,.004),(-.110,.060,.065,.001),(-.064,.075,.085,0),
              (-.010,.071,.081,0),(.053,.052,.059,0),(.100,.032,.038,0),
              (.136,.011,.020,.002))
    for i,obj in enumerate(sorted(pieces,key=lambda o:world_bounds(o)[0].x)):
        lo,hi = world_bounds(obj)
        cx,cy,_=(lo+hi)/2
        bpy.data.objects.remove(obj,do_unlink=True)
        turn = (-.39,.44,2.88)[i]
        scale = (.99,.97,1.04)[i]
        def vertex(u,v,h):
            offset=.012*math.cos(u*14+i)
            return (cx+scale*(u*math.cos(turn)-(v+offset)*math.sin(turn)),
                    cy-.018+scale*(u*math.sin(turn)+(v+offset)*math.cos(turn)),
                    grate_top-.001+scale*h)
        rows=fillet if i==1 else drum
        verts,faces=[],[]
        sides=24
        for u,w,top,bottom in rows:
            for k in range(sides):
                a=math.tau*k/sides
                v=w*math.cos(a)*(1+.053*math.sin(3*a+i))
                h=bottom+(top-bottom)*(.5+.5*math.sin(a))
                verts.append(vertex(u,v,h))
        for row in range(len(rows)-1):
            for k in range(sides):
                a=row*sides+k
                b=row*sides+(k+1)%sides
                faces.append((a,b,b+sides,a+sides))
        faces.extend((tuple(reversed(range(sides))),tuple(range(len(verts)-sides,len(verts)))))
        cut = 'breast fillet' if i==1 else 'drumstick'
        object_mesh(root,'Grill · grilled chicken '+cut,verts,faces,[skin[i]],smooth=True)
        if i!=1:
            tip=vertex(.128,0,.029)
            tube(root,'Grill · drumstick bone',[vertex(.092,0,.019),tip],.010,bone,10)
            for side in (-1,1):
                ellipsoid(root,'Grill · drumstick knuckle',vertex(.13,side*.006,.030),
                          (.011,.009,.009),bone,5,10)
        # A few short sears follow the domed skin; leave golden skin exposed.
        for row in (2,3,4):
            u,w,top,bottom=rows[row]
            marks=[]
            for t in (-.69,-.35,0,.33,.61):
                co=math.sqrt(1-t*t)
                marks.append(vertex(u,t*w*(1+.053*math.sin(3*math.acos(t)+i)),
                                    bottom+(top-bottom)*(.5+.5*co)+.0008))
            tube(root,'Grill · chicken sear',marks,.0024 if row%2 else .0033,char,6)
