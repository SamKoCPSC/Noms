"""Food, cookware, drink vessels, and printed details for the garden master."""
import math
import random

import bpy
from mathutils import Matrix, Vector

from garden_barbecue import brisket, grilled_chicken, open_smoker, pork_ribs, split_firewood
from garden_geometry import (about, box, ellipsoid, lathe, material, noise,
                             move, object_mesh, text, tube, world_bounds)


def middle(obj):
    return sum(world_bounds(obj), Vector())/2


def assign(obj, mat):
    obj.data = obj.data.copy()
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    for face in obj.data.polygons:
        face.material_index = 0


def grilled_patties(root, objects):
    """Hand-formed patties with grate marks in the browned surface."""
    patties = sorted((o for o in objects if o.name.startswith('Cooking burger patty')),
                     key=lambda o: middle(o).x)
    positions = [middle(o) for o in patties]
    grate_top = max(world_bounds(o)[1].z for o in objects if o.name.startswith('Grill cooking grate'))
    for o in objects:
        if o.name.startswith(('Cooking burger patty','Patty grill mark')):
            bpy.data.objects.remove(o,do_unlink=True)

    profiles = [(.110,.096,.049,.16),(.099,.106,.058,-.28),
                (.111,.098,.041,.45),(.103,.095,.053,-.05)]
    crust = noise(material('Grill · browned patty edges',(.20,.073,.027),.85),
                  (.086,.027,.011),(.295,.115,.043),8,.001)
    for i,(center,(rx,ry,h,turn)) in enumerate(zip(positions,profiles,strict=True)):
        x,y = center.x,center.y
        # A little toasted fat and an interrupted stripe catch the light. Map
        # the sear in each patty's own coordinates before the daylight bake.
        top = noise(material('Grill · seared beef '+str(i+1),(.26,.105,.041),.79),
                    (.141,.048,.019),(.34-i*.018,.151-i*.011,.064-i*.006),6,.0014)
        nodes,links = top.node_tree.nodes,top.node_tree.links
        coordinates = nodes.new('ShaderNodeTexCoord')
        rotate = nodes.new('ShaderNodeVectorRotate')
        rotate.rotation_type = 'Z_AXIS'
        rotate.inputs['Angle'].default_value = turn
        links.new(coordinates.outputs['Generated'],rotate.inputs['Vector'])
        grate = nodes.new('ShaderNodeTexWave')
        grate.bands_direction = 'X'
        grate.inputs['Scale'].default_value = 1.05+i*.08
        grate.inputs['Distortion'].default_value = 1.3+i*.45
        grate.inputs['Detail Scale'].default_value = 2.
        links.new(rotate.outputs['Vector'],grate.inputs['Vector'])
        scorch = nodes.new('ShaderNodeValToRGB')
        dark,clear = scorch.color_ramp.elements
        dark.position,clear.position = .035,.22+i*.02
        dark.color,clear.color = (.96,.96,.96,1),(0,0,0,1)
        links.new(grate.outputs['Fac'],scorch.inputs[0])
        mix = nodes.new('ShaderNodeMixRGB')
        base = nodes.get('Principled BSDF').inputs['Base Color']
        links.new(base.links[0].from_socket,mix.inputs[1])
        mix.inputs[2].default_value = (.066+.009*i,.023,.009,1)
        links.new(scorch.outputs[0],mix.inputs[0])
        links.new(mix.outputs[0],base)

        sides = 36
        verts,faces,indices = [],[],[]
        rings = ((.85,0.),(.985,.17),(1.,.51),(.91,.82),(.64,.95),(.31,1.0))
        for radius,level in rings:
            for k in range(sides):
                a = math.tau*k/sides
                contour = 1+.052*math.sin(3*a+i)+.035*math.cos(5*a+i*1.7)+.019*math.sin(8*a-i*.4)
                crown = level*(1+radius*.075*math.cos(4*a+i))
                verts.append((x+rx*radius*contour*math.cos(a),y+ry*radius*contour*math.sin(a),
                              grate_top-.001+h*crown))
        faces.append(tuple(reversed(range(sides))))
        indices.append(0)
        for ring in range(len(rings)-1):
            for k in range(sides):
                a = ring*sides+k
                b = ring*sides+(k+1)%sides
                faces.append((a,b,b+sides,a+sides))
                indices.append(int(ring>=2))
        apex = len(verts)
        verts.append((x+.006*math.sin(i),y,grate_top-.001+h*1.02))
        for k in range(sides):
            faces.append((apex-sides+k,apex-sides+(k+1)%sides,apex))
            indices.append(1)
        object_mesh(root,'Grill · hand-formed beef patty '+str(i+1),verts,faces,[crust,top],indices,smooth=True)


def grill_and_prep(groups):
    root,_=groups['05']
    enamel=material('Smoker · charcoal enamel markings',(.045,.031,.02),.77)
    amber=material('Smoker · warm gauge indicator',(.62,.145,.039),.68)
    cx,cy,cz=-6,-0.09+2.410,1.41
    for i in range(11):
        theta=math.radians(-32+i*24)
        u,v=math.cos(theta),math.sin(theta)
        length=.009 if i%2 else .015
        tube(root,'Smoker · dial tick',[(cx+.043*u,cy,cz+.043*v),
                                       (cx+(.043-length)*u,cy,cz+(.043-length)*v)],.00125,enamel,5)
    text(root,'Smoker · dial temperature units','°C',(cx,cy-.001,cz-.016),.016,enamel,(math.pi/2,0,0))
    ellipsoid(root,'Smoker · gauge needle pin',(cx,cy-.003,cz),(.004,.0018,.004),amber)
    for x in (-6.68,-5.32):
        for y in (2.37,2.95):
            step=.027 if y<2.5 else -.027
            tube(root,'Smoker · wheel axle',[(x,y+step*.1,.270),(x,y+step*1.6,.270)],.021,enamel,12)
    split_firewood(root)
    rack_top = open_smoker(root)
    brisket(root,rack_top)
    pork_ribs(root,rack_top)

    root,objects=groups['06']
    # Pivot the existing hood and both end cheeks together onto the rear
    # hinge line to expose the back row from a standing approach.
    hinge = Matrix.Translation((0,3.176,1.277)) @ Matrix.Rotation(math.radians(-64),4,'X') @ Matrix.Translation((0,-3.506,-1.26))
    satin = material('Grill · satin brushed stainless hood',(.39,.40,.405),.65,.46)
    for obj in objects:
        if obj.name.startswith('Open curved stainless grill hood'):
            assign(obj,satin)
        if obj.name.startswith(('Open curved stainless grill hood','Open hood end cheek','Hood main handle')):
            obj.matrix_world = hinge @ obj.matrix_world
    for x in (-4.29,-3.12):
        tube(root,'Grill · rear hood knuckle',[(x-.039,3.176,1.277),(x+.039,3.176,1.277)],.019,enamel,10)
    chicken = [o for o in objects if o.name.startswith('Grilling chicken')]
    grate_top = max(world_bounds(o)[1].z for o in objects if o.name.startswith('Grill cooking grate'))
    knobs = [o for o in objects if o.name.startswith('Grill control knob')]
    grilled_patties(root,objects)
    grilled_chicken(root,chicken,grate_top)
    knob_dark = material('Grill · warm rubber and tool handles',(.037,.025,.016),.7)
    knob_light = material('Grill · engraved brass temperature',(.73,.65,.50),.76)
    for o in knobs:
        lo,hi=world_bounds(o)
        x,y,z=middle(o)
        for degrees in (34,68,102,136,170):
            a=math.radians(degrees)
            p=(x+.060*math.cos(a),lo.y-.002,z+.060*math.sin(a))
            ellipsoid(root,'Grill · printed control tick',p,(.003,.0015,.003),knob_light,4,8)
    root,objects=groups['07']
    cutting=[o for o in objects if o.name.startswith('Trolley chopping board')][0]
    low,high=world_bounds(cutting)
    for x in (low.x+.035,high.x-.035):
        tube(root,'Prep · recessed board juice groove',[(x,low.y+.027,high.z+.001),
                                  (x,high.y-.027,high.z+.001)],.0022,knob_dark,6)
    for o in objects:
        if o.name.startswith('Knife handle'):
            lo,hi=world_bounds(o)
            for step in (.18,.61):
                ellipsoid(root,'Prep · flush cutler rivet',(lo.x+step*(hi.x-lo.x),(lo.y+hi.y)/2,hi.z-.001),
                          (.006,.006,.0025),knob_light,4,8)
    for o in [o for o in objects if o.name.startswith('Hanging barbecue tongs')]:
        # Shorten and orient the jaw tip in the direction of the hinged arms.
        lo,hi=world_bounds(o)
        x,y=(lo.x+hi.x)/2,lo.y-.008
        for i in range(2):
            tube(root,'Prep · scalloped tongs jaw',[(x+i*.016-.008,y,lo.z+.066),
                 (x+i*.016-.008,y-.014,lo.z+.045),(x+i*.016-.008,y-.014,lo.z+.018)],.007,knob_dark)


def roast(root, objects):
    crust = noise(material('Roast · peppered brown crust',(.174,.066,.026),.84),
                  (.095,.029,.012),(.265,.112,.041),32,.004)
    pink = noise(material('Roast · medium rare cross section',(.58,.155,.134),.80),
                 (.44,.088,.072),(.70,.244,.207),14,.002,(1,2,.65))
    seared = noise(material('Roast · browned cut edge',(.35,.114,.060),.78),
                   (.213,.056,.026),(.434,.159,.088),27,.002)
    fat = material('Roast · warm marbling seam',(.78,.50,.32),.78)
    herb = material('Roast · rosemary green',(.121,.249,.066),.84)
    for obj in objects:
        if obj.name.startswith(('18 Roast slice','18 Roast subtle fat','18 Rosy roast')):
            bpy.data.objects.remove(obj,do_unlink=True)
    for i in range(5):
        x,y=-2.957+i*.123,-.45 + (.009 if i%2 else 0)
        z=1.001+.002*i
        turn=(-.19+.087*i)
        points = []
        for k in range(28):
            a=k*math.tau/28
            w=1+.052*math.sin(3*a+i*.9)+.044*math.sin(7*a+i)
            u=.072*math.cos(a)*w
            v=max(-.112,.124*math.sin(a)*w)
            points.append((x+u*math.cos(turn)-v*math.sin(turn),y+u*math.sin(turn)+v*math.cos(turn)))
        n=len(points)
        verts=[(u,v,z) for u,v in points]
        verts += [(u,v,z+.027+(u-x)*.04) for u,v in points]
        verts += [(x+(u-x)*.87,y+(v-y)*.92,z+.031+(u-x)*.04) for u,v in points]
        faces=[tuple(reversed(range(n)))]
        indices=[0]
        for j in range(n):
            k=(j+1)%n
            faces.extend([(j,k,k+n,j+n),(j+n,k+n,k+2*n,j+2*n)])
            indices.extend([0,2])
        faces.append(tuple(range(2*n,3*n)))
        indices.append(1)
        object_mesh(root,'Roast · solid carved slice '+str(i+1),verts,faces,[crust,pink,seared],indices)
        seam=[(x-.028+math.sin(k*.84+i)*.012,y-.072+k*.021,
               z+.032+(-.028+math.sin(k*.84+i)*.012)*.04) for k in range(7)]
        tube(root,'Roast · thin marbled seam',seam,.0023,fat,5)
    spine=[(-2.93,-.65,1.013),(-2.80,-.623,1.02),(-2.70,-.62,1.018)]
    tube(root,'Roast · rosemary sprig',spine,.0036,herb,6)
    for i in range(10):
        x=-2.925+i*.022
        for edge in (-1,1):
            tube(root,'Roast · rosemary leaf',[(x,-.647+i*.003,1.016+i*.0007),
                      (x-.02,-.647+i*.003+edge*.026,1.025+i*.0007)],.0023,herb,5)


def picnic_food(groups):
    root,objects=groups['11']
    roast(root,objects)
    rng=random.Random(23)
    sesame=material('Buns · toasted sesame',(.84,.668,.37),.82)
    pickle=material('Burgers · dill pickle interior',(.25,.407,.086),.79)
    crust=material('Corn · deep golden toast',(.57,.247,.045),.84)
    dill=material('Salad · fresh dill',(.217,.403,.079),.8)
    root,objects=groups['16']
    for i,bun in enumerate([o for o in objects if o.name.startswith('Burger domed bun')]):
        p=middle(bun)
        bases=[o for o in objects if o.name.startswith(('Burger cheese','Burger lower bun','Burger patty',
            'Sesame seed')) and math.hypot(middle(o).x-p.x,middle(o).y-p.y)<.13]
        for component in [bun,*bases]:
            about(component,p,(.94+i*.095,1.03-i*.055,1+i*.04),(-.12+i*.22))
        for k in range(3):
            a=k*.36-1.4+i*.32
            ellipsoid(root,'Burger · tucked pickle chip',(p.x+.091*math.cos(a),p.y+.091*math.sin(a),
                    p.z-.044),(.024,.018,.006),pickle,5,10)
        top=world_bounds(bun)[1].z
        for k in range(8):
            angle=rng.uniform(0,math.tau)
            r=rng.uniform(.026,.068)
            ellipsoid(root,'Burger · golden sesame',(p.x+math.cos(angle)*r,
                      p.y+math.sin(angle)*r,top-.004-.027*(r/.09)**2),
                      (.006,.0025,.0017),sesame,4,8)
    for i,cob in enumerate([o for o in objects if o.name.startswith('Corn cob')]):
        p=middle(cob)
        parts=[o for o in objects if o.name.startswith('Individual corn kernel')
               and abs(middle(o).x-p.x)<.060]
        for o in [cob,*parts]:
            about(o,p,(1-.045*i,1+.05*i,1),-.07+.064*i)
        for k in range(5):
            y=p.y+(k-2)*.041
            tube(root,'Corn · broken roast stripe',[(p.x-.024,y,p.z+.034),
                 (p.x+.001,y+.008,p.z+.042),(p.x+.018,y+.009,p.z+.038)],.0028,crust,5)
    bowl=next(o for o in objects if o.name.startswith('Garden salad bowl'))
    p=middle(bowl)
    for i in range(8):
        a=rng.uniform(0,math.tau)
        r=rng.uniform(.06,.198)
        x,y=p.x+math.cos(a)*r,p.y+math.sin(a)*r*.72
        ellipsoid(root,'Salad · folded dill leaf',(x,y,p.z+.117),(.025,.007,.006),dill,4,8,ruffle=.14)

    root,objects=groups['12']
    dough= noise(material('Bao · steamed wheat dough',(.827,.745,.633),.86),
                (.74,.645,.532),(.91,.833,.724),9,.003)
    flute=material('Bao · pale rim of steamed folds',(.87,.775,.637),.89)
    for i,o in enumerate(o for o in objects if 'pleated dough' in o.name):
        assign(o,dough)
        lo,hi=world_bounds(o)
        x,y=(lo.x+hi.x)/2,(lo.y+hi.y)/2
        for k in range(10):
            a=k*math.tau/10+i*.21
            tube(root,'Bao · pinched shoulder pleat',
                 [(x+math.cos(a+.22)*r,y+math.sin(a+.22)*r,z) for r,z in
                  ((.047,hi.z-.022),(.030,hi.z-.009),(.017,hi.z-.005),(.012,hi.z-.006))],
                 .0027,flute,5)
    root,objects=groups['14']
    salmon=noise(material('Sushi · salmon orange cut',(.62,.237,.108),.68),
                 (.49,.172,.074),(.77,.314,.165),8,.0015)
    rice=material('Sushi · soft white rice',(.87,.80,.67),.86)
    nori=noise(material('Sushi · deep matte nori',(.073,.097,.043),.9),
               (.039,.054,.021),(.095,.134,.053),25,.002)
    for o in objects:
        if 'salmon' in o.name.lower() and 'stripe' not in o.name.lower():
            assign(o,salmon)
        if 'nori wrap' in o.name:
            assign(o,nori)
        if 'rice' in o.name:
            assign(o,rice)
    root,objects=groups['15']
    gold=[noise(material('Fries · irregular toasted edges '+str(i),c,.84),
                tuple(v*.80 for v in c),tuple(v*1.13 for v in c),13,.002)
          for i,c in enumerate(((.64,.327,.063),(.82,.487,.106),(.90,.603,.204)))]
    for i,obj in enumerate(o for o in objects if 'Separate golden' in o.name):
        p=middle(obj)
        about(obj,p,(rng.uniform(.87,1.06),rng.uniform(.93,1.06),1),rng.uniform(-.115,.115))
        assign(obj,gold[i%3])
    for i in range(7):
        x,y,z=-.95+rng.uniform(-.11,.11),-4.12+rng.uniform(-.09,.09),1.066+i*.005
        fries=box(root,'Fries · angled second layer',(x,y,z),(.027,rng.uniform(.12,.24),.022),
                  gold[i%3],.005)
        about(fries,Vector((x,y,z)),(1,1,1),rng.uniform(-.68,.59))


def picnic_settings(groups):
    root,objects = groups['10']
    table_centers = [middle(o) for o in groups['08'][1] if o.name.startswith('Table longitudinal brace')]
    ends = [middle(o) for o in objects if o.name.startswith('End guest plate')]
    sides = [o for o in objects if o.name.startswith('Guest dinner plate')]
    places = {o: [] for o in sides}
    steel = material('Place setting · satin brushed cutlery',(.52,.50,.44),.38,.53)
    clear = material('Clear picnic tumbler glass',(1,1,1),0,transmission=1)
    water = material('Place setting · pale neutral water surface',(.61,.74,.76),.24)

    def closest(point, centers):
        return min(centers, key=lambda c: (c.xy-point.xy).length_squared)

    for piece in objects:
        if piece.name.startswith(('Dinner fork handle','Fork tine','Dinner knife','Folded linen napkin')):
            p = middle(piece)
            plate = min(sides,key=lambda o: (middle(o).xy-p.xy).length_squared)
            places[plate].append(piece)
            if not piece.name.startswith('Folded linen napkin'):
                about(piece,p,(1.18,1,1.07))
                assign(piece,steel)

    south_row = []
    for plate,pieces in places.items():
        center = middle(plate)
        table = closest(center,table_centers)
        # Rest the fork on its folded linen and the knife directly on the plank.
        surface = world_bounds(plate)[0].z
        napkin, = [o for o in pieces if o.name.startswith('Folded linen napkin')]
        handle, = [o for o in pieces if o.name.startswith('Dinner fork handle')]
        knife, = [o for o in pieces if o.name.startswith('Dinner knife')]
        low,high = world_bounds(napkin)
        fork_drop = surface+high.z-low.z-world_bounds(handle)[0].z
        move(napkin,(0,0,surface-low.z))
        move(knife,(0,0,surface-world_bounds(knife)[0].z))
        for o in pieces:
            if o.name.startswith(('Dinner fork handle','Fork tine')):
                move(o,(0,0,fork_drop))
        if center.y > table.y:
            for o in pieces:
                about(o,center,(1,1,1),math.pi)
        else:
            south_row.append(plate)

    # Copy one complete, inward-facing bench setting to each end. A rigid
    # quarter turn preserves the fork tines, napkin, and their contact heights.
    for end in ends:
        table = closest(end,table_centers)
        source = min(south_row,key=lambda o: (middle(o).xy-end.xy).length_squared)
        angle = -math.pi/2 if end.x < table.x else math.pi/2
        pivot = middle(source)
        transform = Matrix.Translation(end.xy.to_3d()) @ Matrix.Rotation(angle,4,'Z') @ Matrix.Translation(-pivot.xy.to_3d())
        for o in places[source]:
            copy = o.copy()
            o.users_collection[0].objects.link(copy)
            copy.matrix_world = transform @ o.matrix_world

    # Keep glasses and their water together, above the knife on the diner's right.
    side_centers = [middle(o) for o in sides]
    for o in objects:
        if not o.name.startswith(('Guest drink glass','End guest water')):
            continue
        p = middle(o)
        if o.name.startswith('End guest water'):
            plate = closest(p,ends)
            inward = 1 if plate.x < closest(plate,table_centers).x else -1
            move(o,(plate.x+.145*inward-p.x,plate.y-.255*inward-p.y,0))
        else:
            plate = closest(p,side_centers)
            if plate.y > closest(plate,table_centers).y:
                move(o,(2*(plate.x-p.x),0,0))
        if 'liquid' in o.name:
            lo,hi = world_bounds(o)
            center = ((lo.x+hi.x)/2,(lo.y+hi.y)/2,hi.z-.0015)
            lathe(root,'Place setting · shallow meniscus',center,
                  [(0,0),((hi.x-lo.x)*.43,0),((hi.x-lo.x)*.46,.0015)],water,24)
            bpy.data.objects.remove(o,do_unlink=True)
        else:
            assign(o,clear)


def crescent(root, center, yaw, spread, crust):
    """Sweep a single laminated crescent, with curled tips and diagonal fold seams."""
    vertices, faces, colors = [], [], []
    sections, sides = 90, 22
    for row in range(sections+1):
        t = row/sections
        a = math.radians(-114+228*t)
        fullness = math.sin(math.pi*t)**.85
        radial = .003+.038*fullness
        vertical = .003+.043*fullness
        for side in range(sides):
            q = math.tau*side/sides
            # The sheet winds diagonally across the shoulders with a broad center fold.
            phase = (6*t + .28*math.cos(q) + .24*abs(2*t-1)) % 1
            fold = 1 - .13*math.exp(-((phase-.17)/.09)**2)
            u = -.070*math.cos(a) - radial*math.cos(a)*math.cos(q)*fold
            v = spread*math.sin(a) + radial*math.sin(a)*math.cos(q)*fold
            height = vertical*(.85+math.sin(q)*fold)
            vertices.append((center[0]+u*math.cos(yaw)-v*math.sin(yaw),
                             center[1]+v*math.cos(yaw)+u*math.sin(yaw),
                             center[2]+max(.0002,height)))
            # Toast gathers along the crown and at the rolled seam. The pale belly
            # and buttery lip stay legible at the size of a pastry in Explore.
            crown = max(0., math.sin(q))
            toast = .52*crown*fullness + .40*math.exp(-((phase-.17)/.085)**2)
            toast += .055*math.sin(29*t+1.4*math.cos(q))*math.cos(3*q)
            toast = min(1., max(0., toast))
            colors.append((.54-.385*toast,.215-.164*toast,.043-.035*toast,1))
            if row < sections:
                k = row*sides+side
                n = row*sides+(side+1)%sides
                faces.append((k,n,n+sides,k+sides))
    faces.extend([tuple(reversed(range(sides))), tuple(range(sections*sides,(sections+1)*sides))])
    pastry = object_mesh(root,'Croissant · hand-rolled butter crescent',vertices,faces,[crust],smooth=True)
    color = pastry.data.color_attributes.new(name='Baked crust color', type='BYTE_COLOR', domain='POINT')
    for value,rgb in zip(color.data,colors,strict=True):
        value.color = rgb
    return pastry


def desserts(groups):
    root,objects=groups['18']
    # Per-vertex browning keeps the fine folds out of the uneven shared lightmap texels.
    crust = material('Pastry · egg-washed butter crust',(.63,.32,.08),.58)
    crust['village_live_material']=True
    tint=crust.node_tree.nodes.new('ShaderNodeVertexColor')
    tint.layer_name='Baked crust color'
    crust.node_tree.links.new(tint.outputs['Color'],crust.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
    for obj in objects:
        if 'approved rolled pastry' in obj.name:
            bpy.data.objects.remove(obj,do_unlink=True)
    for i,(yaw,spread) in enumerate(((-.10,.080),(.14,.077),(-.18,.082))):
        crescent(root,(-6.655,-3.70+i*.247,1.038),yaw,spread,crust)
    root,objects=groups['19']
    crumb = noise(material('Cake · cocoa crumb',(.165,.067,.044),.88),
                  (.085,.031,.019),(.218,.105,.066),43,.004)
    ganache = noise(material('Cake · satin chocolate ganache',(.117,.038,.022),.62),
                    (.086,.027,.014),(.152,.056,.031),10,.0015)
    for obj in objects:
        if 'exposed layer' in obj.name and int(obj.name.split('layer ')[1][0])%2:
            assign(obj,crumb)
        if 'ganache' in obj.name.lower():
            assign(obj,ganache)
    _,objects=groups['20']
    for prefix,bits in [('21 Fruit sharing bowl',('Grape','Orange')),('21 Potato chips',('crisp',))]:
        p=middle(next(o for o in objects if o.name.startswith(prefix)))
        for o in objects:
            if o.name.startswith(prefix) or any(name in o.name for name in bits):
                about(o,Vector((p.x,p.y,1.01)),(1.44,1.40,1.16))


def arrange_beer_table(objects):
    """Move complete vessels before fitting their labels and packing the ice."""
    bucket = next(o for o in objects if o.name == 'Beer ice bucket')
    previous = middle(bucket)
    bucket_xy = Vector((4.09,3.86))
    bucket_move = (bucket_xy-previous.xy).to_3d()
    offsets = {}
    bottle_targets = [(4.18,3.60),(3.90,3.67),(4.36,3.85),
                      (5.79,3.22),(6.14,3.91),(5.97,4.04)]
    can_targets = [(4.34,3.68),(3.84,3.84),(5.62,3.30),(6.15,4.08)]
    # Each archived vessel has separate editable caps, labels or pull tabs
    # centered on its body. Capture all original axes before moving any part.
    def axis(obj):
        p = middle(obj)
        return (round(p.x,3),round(p.y,3))
    for o in objects:
        if o.name.startswith('Beer bottle ') and o.name.split()[2].isdigit():
            idx = int(o.name.split()[2])
            delta = bucket_move if idx >= 10 else (Vector(bottle_targets[idx])-middle(o).xy).to_3d()
            offsets[axis(o)] = delta
    cans = sorted((o for o in objects if o.name.startswith('Beer can body')),key=lambda o:o.name)
    for can,target in zip(cans,can_targets,strict=True):
        offsets[axis(can)] = (Vector(target)-middle(can).xy).to_3d()
    for o in objects:
        if o == bucket:
            move(o,bucket_move)
        elif o.name.startswith(('Beer bottle ','Beer can ','Can ring pull')):
            move(o,offsets[axis(o)])
    bpy.context.view_layer.update()
    return middle(bucket)


def drinks(groups):
    root,objects=groups['21']
    glass=material('Clear handblown dispenser glass',(1,1,1),0,transmission=1)
    glass.use_backface_culling=True
    lemon=material('Drinks · pressed lemonade',(.92,.68,.26),.085,transmission=.79)
    tea=material('Drinks · brewed amber tea',(.58,.239,.066),.065,transmission=.84)
    for liquid in (lemon,tea):
        liquid.node_tree.nodes.get('Principled BSDF').inputs['IOR'].default_value=1.333
        liquid.use_backface_culling=True
    ceramic=material('Drinks · warm ivory stoneware',(.83,.79,.70),.53)
    pith=material('Drinks · pale citrus pith',(.87,.755,.421),.65)
    rind=material('Drinks · lemon zest',(.862,.539,.083),.58)
    pulp=material('Drinks · lemon segments',(.80,.657,.235),.50)
    ice=[material('Ice · softened white facet '+str(i),c,.38) for i,c in enumerate(
        ((.83,.91,.93),(.65,.78,.81),(.49,.66,.70)))]
    ink=material('Labels · warm ivory screen print',(.96,.849,.625),.76)
    dark=material('Labels · deep spruce screen print',(.047,.093,.071),.81)
    ink['village_live_material']=True
    dark['village_live_material']=True
    for obj in objects:
        if obj.name.startswith(('Dispenser beverage','Visible lemon slice','Soda can label',
                                'Glass beverage dispenser','Stacked spare cup')):
            bpy.data.objects.remove(obj,do_unlink=True)
    # Two usable tumblers rest side by side on a porcelain tray.
    box(root,'Drinks · stoneware cup tray',(-6.071,-.253,1.051),(.29,.194,.012),ceramic,.006)
    for x,y in ((-6.135,-.232),(-6.007,-.275)):
        lathe(root,'Drinks · tapered serving tumbler',(x,y,1.057),
              [(.001,0),(.038,0),(.040,.004),(.050,.123),(.048,.125),
               (.046,.123),(.037,.008),(.001,.008)],glass,40)
    for i,(x,fill,mat,label) in enumerate(((-7.10,.32,lemon,'LEMONADE'),(-6.55,.254,tea,'ICED TEA'))):
        y,z=-.25,1.208
        # Model the wet and dry reaches separately: the wall below the fill line
        # has one tinted optical boundary, so the tour can refract the fruit behind it.
        level=z+fill
        lathe(root,'Drinks · jar shoulder and rolled rim',(x,y,level),
              [(.199,0),(.200,.003),(.200,1.690-level),(.17,1.751-level),
               (.17,1.780-level),(.166,1.780-level),(.166,1.751-level),
               (.196,1.689-level),(.196,.003)],glass,48)
        lathe(root,'Drinks · polished jar foot',(x,y,1.182),
              [(.001,0),(.175,0),(.196,.013),(.198,.028),(.192,.029),
               (.173,.008),(.001,.008)],glass,48)
        lathe(root,'Drinks · '+label.lower()+' with meniscus',(x,y,z),
              [(.001,0),(.191,0),(.198,.003),(.199,fill),
               (.1975,fill+.0015),(.194,fill-.001),(.181,fill-.004),(.001,fill-.004)],mat,64)
        lathe(root,'Drinks · porcelain riser coaster',(x,y,1.174),
              [(.001,0),(.192,0),(.196,.004),(.192,.008),(.001,.008)],ceramic,48)
        # A partly immersed slice marks the water line and another shows through the juice.
        for dx,dy,dz,tilt in ((.045,-.075,.001,.42),(.11,.034,-.10,1.00)):
            xj,yj,zj=x+dx,y+dy,level+dz
            fruit=[]
            for color,radius,offset in ((rind,.048,0),(pith,.043,-.003),(pulp,.038,-.006)):
                fruit.append(ellipsoid(root,'Drinks · fresh sliced citrus',(xj,yj+offset,zj),
                                       (radius,.006,radius),color,6,18))
            for k in range(7):
                a=k*math.tau/7
                fruit.append(tube(root,'Drinks · citrus segment membrane',[(xj,yj-.011,zj),
                                  (xj+.037*math.cos(a),yj-.010,zj+.037*math.sin(a))],.0011,pith,5))
            bpy.context.view_layer.update()
            pivot=Vector((xj,yj,zj))
            for piece in fruit:
                about(piece,pivot,(1,1,1),tilt+i*.15)
        box(root,'Drinks · serving label plaque',(x,y-.199,1.117),(.278,.013,.067),dark,.008)
        text(root,'Drinks · serving label '+label,label,(x,y-.207,1.118),.041,ink,(math.pi/2,0,0))
    rng=random.Random(77)

    def scattered_ice(target, sample, blocked, lit):
        for _ in range(sample):
            x,y,z=lit()
            if blocked(x,y):
                continue
            size=rng.uniform(.021,.037)
            o=box(target,'Ice · rounded chipped cube',(x,y,z),
                  (size*2,size*1.72,size*1.39),rng.choice(ice),size*.38)
            about(o,Vector((x,y,z)),(1,1,1),rng.uniform(0,math.tau))

    # Can bodies are retained; scattered ice nests around their actual footprints.
    soda_cans=[o for o in groups['21'][0].children_recursive
               if o.name.startswith('Chilled soda can')]
    soda_centers=[middle(o) for o in soda_cans]
    scattered_ice(root,115,
                  lambda x,y: any(math.hypot(x-p.x,y-p.y)<.054 for p in soda_centers),
                  lambda:(rng.uniform(-7.33,-5.96),rng.uniform(.495,.905),rng.uniform(.776,.854)))
    for i,o in enumerate(soda_cans):
        lo,hi=world_bounds(o)
        x,y,z=middle(o)
        text(root,'Cooler · hand-lettered can',('FIZZ','NOMS','POP')[i%3],
             (x,lo.y-.001,z+.008),.029,ink,(math.pi/2,0,0))
        text(root,'Cooler · end cap can label',('FIZZ','NOMS','POP')[i%3],
             (hi.x+.001,y,z+.008),.029,ink,(math.pi/2,0,math.pi/2))
    root,objects=groups['23']
    for obj in objects:
        if obj.name.startswith(('Ice surface inside bucket','BEER label')):
            bpy.data.objects.remove(obj,do_unlink=True)
    bucket = arrange_beer_table(list(root.children_recursive))
    bottles=[o for o in root.children_recursive
             if o.name.startswith('Beer bottle ') and o.name.split()[2].isdigit()]
    labels = [('NOMS','LAGER'),('PICNIC','PALE'),('CRUMB','AMBER')]
    names = [material('Beer · cream paper wrap',(.82,.651,.35),.76),
             material('Beer · moss paper wrap',(.247,.389,.215),.78),
             material('Beer · marigold paper wrap',(.88,.51,.116),.76)]
    for i, bottle in enumerate(bottles):
        lo,hi=world_bounds(bottle)
        p=(hi+lo)/2
        r=(hi.x-lo.x)/2
        z=lo.z+.070
        wrap=lathe(root,'Beer · fitted brand label', (p.x,p.y,z),
                   [(r+.001,-.035),(r+.001,.035)],names[i%3],20)
        wrap['bake_group']='garden-finishes'
        words=labels[i%3]
        print_color=ink if i%3==1 else dark
        for a in (-math.pi/2,0,math.pi/2):
            for h,word,size in ((.011,words[0],.017),(-.011,words[1],.013)):
                text(root,'Beer · legible paper-label print',word,
                     (p.x+math.cos(a)*(r+.002),p.y+math.sin(a)*(r+.002),z+h),
                     size,print_color,(math.pi/2,0,a+math.pi/2))
    bucket_bottles=[middle(o) for o in bottles if (middle(o)-bucket).xy.length < .17]
    scattered_ice(root,55,
                  lambda x,y: math.hypot(x-bucket.x,y-bucket.y)>.148 or any(
                      math.hypot(x-b.x,y-b.y)<.047 for b in bucket_bottles),
                  lambda:(bucket.x+rng.uniform(-.147,.147),bucket.y+rng.uniform(-.147,.147),
                          rng.uniform(1.081,1.125)))
    for o in root.children_recursive:
        if o.name.startswith('Beer can body'):
            lo,hi=world_bounds(o)
            p=middle(o)
            text(root,'Beer · printed can badge','NOMS',(p.x,lo.y-.002,p.z),
                 .020,ink,(math.pi/2,0,0))
