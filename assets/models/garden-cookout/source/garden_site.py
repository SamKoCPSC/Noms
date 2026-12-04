"""Ground, cottage shell, entrance, and furniture fitting for The Noms Table."""
import math
import random

import bpy
from mathutils import Vector

from garden_geometry import box, lathe, material, move, noise, object_mesh, solid_profile, tube, world_bounds


def landing_recess(x):
    """Keep the turf behind the 2.85–5.28 m span of the village landing."""
    return max(0., min(1., (x-2.685)/.14, (5.445-x)/.14))


def side_fringe(y):
    return .77+.21*math.sin(2*y)+.095*math.cos(3.1*y)


def front_fringe(x):
    return .76+.18*math.sin(2*x)+.12*math.cos(3.7*x)


def back_fringe(x):
    return .74+.20*math.sin(1.8*x)


def verge_drop(fraction):
    # Flatten the last centimeter above the baked village ground (-.441).
    # Submerged light-map texels would sample black and bleed into the rim.
    t = max(0., min(1., fraction))
    return .085*t*t*(3-2*t)


def ground_height(x, y):
    """Grade the lawn to both the foundation and the higher arrival landing."""
    recess = landing_recess(x)
    front_edge = -6.389+.494*recess
    front_height = -.345+.389*recess
    edge = max((abs(x)-7.78)/.86, (y-5.75)/.83, 0.)
    outside = max((abs(x)-8.64)/side_fringe(y), (y-6.578)/back_fringe(x))
    side_height = .11-.455*min(edge, 1.)-verge_drop(outside)
    if y < -5.675:
        t = max(0., min(1., (y-front_edge)/(-5.675-front_edge)))
        drop = verge_drop((front_edge-y)/front_fringe(x))*(1-recess)
        return min(side_height,front_height+(.11-front_height)*t-drop)
    return side_height


def turf_mesh():
    """Build monotone strips across the front recess and rounded verges."""
    width = 8.64
    columns = sorted({*(round(-width+2*width*i/80, 6) for i in range(81)),
                      -9.36, -8.94, -8.32, -7.78, 2.685, 2.825, 5.305, 5.445,
                      7.78, 8.32, 8.94, 9.36})
    vertices, faces = [], []
    for u in columns:
        recess = landing_recess(u)
        front = -6.389+.494*recess
        # Keep the stone landing open. Away from it the hill runs out into
        # the meadow in shallow, uneven lobes along the front and sides.
        fringe = front_fringe(u)*(1-recess)
        rows = (front-fringe-.008, front-fringe*.48-.004, front, (front-5.675)/2, -5.675, -5.35,
                -4.8, -4, -3, -2, -1, 0, 1, 2, 3, 4, 4.9, 5.75, 6.16, 6.578,
                6.578+.50*back_fringe(u), 6.578+back_fringe(u))
        for y in rows:
            over = max(0., abs(u)-width)
            x = u+math.copysign(over,u)*(side_fringe(y)/.72-1)
            vertices.append((x,y,ground_height(x,y)))
    n = len(rows)
    for col in range(len(columns)-1):
        for row in range(n-1):
            k = col*n+row
            faces.append((k,k+n,k+n+1,k+1))
    return vertices,faces


def landscape(root, archive):
    paved = [world_bounds(o) for o in archive if o.name.startswith(('Patio sandstone','Lawn stepping stone'))]
    for obj in archive:
        if obj.name.startswith(('Continuous lawn surface', 'Continuous rounded soil', 'Perimeter grass')):
            bpy.data.objects.remove(obj, do_unlink=True)
    grass = noise(material('Yard · meadow turf', (.21,.37,.08), .95),
                  (.12,.24,.049), (.246,.424,.087), 5, .008)
    vertices,faces = turf_mesh()
    ground = object_mesh(root, 'Yard · walkable turf and tapered village verges', vertices, faces, [grass], smooth=True)
    ground['bake_group'] = 'architecture'
    # Blend the mown center into the deeper village meadow across a variable
    # strip. The vertex mask survives preparing and joining the daylight atlas.
    margin = ground.data.color_attributes.new(name='MeadowMargin', type='FLOAT_COLOR', domain='POINT')
    for item,(x,y,z) in zip(margin.data,vertices):
        inset = min(8.64-abs(x), 6.578-y, y+6.389)
        width = 1.38+.23*math.sin(2.7*x+.9*y)+.18*math.cos(1.8*y-.6*x)
        t = max(0.,min(1.,(inset+.04)/width))
        edge = 1-t*t*(3-2*t)
        item.color = (edge,edge,edge,1)
    nodes,links = grass.node_tree.nodes,grass.node_tree.links
    mask = nodes.new('ShaderNodeVertexColor')
    mask.layer_name = margin.name
    blend = nodes.new('ShaderNodeMixRGB')
    turf_color = nodes.get('Principled BSDF').inputs['Base Color']
    links.new(turf_color.links[0].from_socket,blend.inputs[1])
    # Linear albedo of the adjoining daylight landscape.
    blend.inputs[2].default_value = (.09306,.23074,.02732,1)
    links.new(mask.outputs['Color'],blend.inputs[0])
    links.new(blend.outputs[0],turf_color)

    rng = random.Random(128)
    flagstone = [noise(material('Walk · warm limestone '+str(i), color, .9),
                      tuple(v*.84 for v in color), tuple(v*1.08 for v in color), 8, .006)
                 for i,color in enumerate(((.65,.61,.50),(.57,.55,.47),(.70,.66,.55)))]
    # Dress the existing village landing (native top z=.048) with honed stone.
    # The shallow cap follows its footprint and meets the recessed turf at the back.
    cap_stone = noise(material('Arrival · honed buff limestone', (.60,.55,.43), .87),
                      (.52,.47,.37), (.67,.62,.49), 17, .0006)
    box(root, 'Arrival walk · limestone landing cap', (4.0635,-6.157,.053),
        (2.444,.561,.042), cap_stone, .012)
    for i,(x,y,angle,width) in enumerate(((4.04,-5.585,0,.99),(3.28,-5.575,-.11,.67),
                                         (2.66,-5.569,-.22,.69),(2.10,-5.404,-.37,.62),
                                         (1.55,-5.153,-.58,.65))):
        points = []
        for k in range(8):
            theta = k*math.tau/8+.19
            u = width/2*math.cos(theta)*rng.uniform(.92,1.06)
            v = .25*math.sin(theta)*rng.uniform(.9,1.1)
            points.append((x+u*math.cos(angle)-v*math.sin(angle),
                           y+u*math.sin(angle)+v*math.cos(angle)))
        # Slab bases follow the verge. The stone path starts behind the landing.
        top = ground_height(x,y)+.035
        solid_profile(root,'Arrival walk · irregular limestone '+str(i+1),
                      points, min(ground_height(a,b) for a,b in points)-.023, top, flagstone[i%3], .022)

    leaves = [material('Yard · blade '+str(i), c, .89) for i,c in enumerate((
        (.099,.23,.033),(.155,.31,.052),(.187,.367,.063),(.275,.429,.092),(.31,.462,.115)))]
    verts, faces, indices = [], [], []
    patches = [(-7.76, y, .22, .62) for y in range(-5,5)]
    patches += [(x, -5.94, .5, .28) for x in (-7.2,-6.35,-4.4,-3.4,-2.2,-1,0,5.9,6.9,7.5)]
    patches += [(7.66,y,.25,.58) for y in (-4.9,-3.9,-2.7,-.28,1.7,2.6,4.6,5.35)]
    patches += [(x,5.52,.68,.22) for x in (1.67,2.4,3.4,4.3,5.5,6.5,7.16)]
    patches += [(-5.75,-4.05,.3,.5),(-5.55,-2.30,.32,.52),(1.44,-.39,.29,.65),(7.4,-5.35,.36,.44),
                (2.32,.82,.29,.48),(2.63,2.02,.32,.47),(-6.85,.90,.63,.08)]
    flowers = [(-6.9,-5.86),(-4.7,-5.94),(-2.24,-5.94),(6.12,-5.96),(7.54,-3.85),
               (7.66,2.17),(-7.73,-1.53),(7.12,5.42),(1.63,5.51)]
    # Loose islands straddle the old plinth line. Leave the arrival fan and
    # the flat playing surface clear; all roots follow the same graded turf.
    verge_rng = random.Random(93)
    for sign in (-1,1):
        for i in range(20):
            patches.append((sign*verge_rng.uniform(8.08,8.92), -5.7+i*.62,
                            verge_rng.uniform(.16,.29),verge_rng.uniform(.24,.52)))
    for i in range(29):
        x = -8.2+i*.58
        if x < 1.90 or x > 5.95:
            patches.append((x,verge_rng.uniform(-6.60,-6.10),.32,.18))
        patches.append((x,verge_rng.uniform(6.27,6.72),.37,.20))
    # Keep even the longest leaning blade off the paving and stepping stones.
    for px,py,rx,ry in patches:
        for _ in range(41):
            angle = rng.uniform(0, math.tau)
            distance = math.sqrt(rng.random())
            x, y = px+rx*distance*math.cos(angle), py+ry*distance*math.sin(angle)
            if any(lo.x-.092 < x < hi.x+.092 and lo.y-.092 < y < hi.y+.092 for lo,hi in paved):
                continue
            z = ground_height(x,y)-.012
            for _ in range(rng.randint(2,4)):
                heading = rng.uniform(0,math.tau)
                dx,dy = math.cos(heading),math.sin(heading)
                h = rng.uniform(.038,.148)
                w = rng.uniform(.014,.035)
                lean = rng.uniform(.009,.09)
                start = len(verts)
                verts += [(x-dy*w/2,y+dx*w/2,z),(x+dy*w/2,y-dx*w/2,z),
                          (x+dx*lean*.42+dy*w*.32,y+dy*lean*.42-dx*w*.32,z+h*.52),
                          (x+dx*lean*.38-dy*w*.32,y+dy*lean*.38+dx*w*.32,z+h*.52),
                          (x+dx*lean,y+dy*lean,z+h)]
                faces += [(start,start+1,start+2,start+3),(start+3,start+2,start+4)]
                shade = rng.randrange(0,4)
                indices += [shade,len(leaves)-1 if shade==3 else shade+1]
    foliage = object_mesh(root,'Yard · clustered grass blades',verts,faces,leaves,indices)
    foliage['bake_group'] = 'garden-planting'
    petals = [material('Yard · daisy ivory',(.91,.81,.63)), material('Yard · clover lilac',(.51,.23,.48))]
    heart = material('Yard · flower gold',(.92,.505,.05))
    vertices, faces, colors = [], [], []
    for i,(px,py) in enumerate(flowers):
        for _ in range(rng.randint(12,22)):
            angle = rng.uniform(0,math.tau)
            distance = math.sqrt(rng.random())
            x,y = px+distance*.34*math.cos(angle),py+distance*.24*math.sin(angle)
            z = ground_height(x,y)
            height = rng.uniform(.035,.118)
            radius = rng.uniform(.023,.046)
            for face in range(2):
                t = angle+face*math.pi/2
                w = .003
                base = len(vertices)
                vertices.extend([(x-w*math.sin(t),y+w*math.cos(t),z),
                                 (x+w*math.sin(t),y-w*math.cos(t),z),(x,y,z+height)])
                faces.append((base,base+1,base+2))
                colors.append(0)
            for k in range(6):
                t=angle+k*math.tau/6
                u,v = math.cos(t),math.sin(t)
                base = len(vertices)
                vertices.extend([(x,y,z+height),
                                 (x+radius*(u-.27*v)*.58,y+radius*(v+.27*u)*.58,z+height+.006),
                                 (x+radius*u,y+radius*v,z+height+.005),
                                 (x+radius*(u+.27*v)*.62,y+radius*(v-.27*u)*.62,z+height+.003)])
                faces.append((base,base+3,base+2,base+1))
                colors.append(1+(i%4==2))
            base=len(vertices)
            vertices.extend((x+radius*.25*math.cos(k*math.tau/8),
                             y+radius*.25*math.sin(k*math.tau/8),z+height+.008) for k in range(8))
            faces.append(tuple(range(base,base+8)))
            colors.append(3)
    blooms = object_mesh(root,'Yard · daisy and clover drifts',vertices,faces,[leaves[2],*petals,heart],colors)
    blooms['bake_group'] = 'garden-planting'


def window_herbs(root, wood, ceramic, clay):
    """A kitchen herb shelf visible behind the right-hand patio window."""
    prefix = 'Cottage · herb '
    parts = [box(root,prefix+'shelf',(-4.46,5.69,1.58),(1.45,.42,.061),wood,.012)]
    for x in (-5.01,-3.92):
        parts.append(box(root,prefix+'cleat',(x,5.86,1.47),(.053,.081,.19),wood,.006))
        parts.append(tube(root,prefix+'shelf brace',[(x,5.845,1.40),(x,5.53,1.55)],.019,wood,8))

    soil = material('Herb shelf · potting soil',(.074,.043,.019),.99)
    leaves = [material('Herb shelf · '+name,color,.87) for name,color in (
        ('basil',(.114,.298,.052)),('young basil',(.235,.410,.093)),
        ('rosemary',(.132,.26,.128)),('rosemary tips',(.236,.37,.167)))]
    for i,(x,y,r,h,pot) in enumerate(((-4.78,5.60,.14,.22,clay),(-4.20,5.67,.102,.174,ceramic))):
        z = 1.6105
        parts.append(lathe(root,prefix+'pot',(x,y,z),[(0,0),(.72*r,0),(.95*r,.84*h),
              (r,.86*h),(r,h),(.86*r,h),(.86*r,.90*h)],pot,24))
        parts.append(lathe(root,prefix+'soil',(x,y,z+.91*h),[(.865*r,0),(0,.005)],soil,24))
        verts,faces,colors = [],[],[]
        for j in range(7 if i else 5):
            angle = j*2.4+i*.73
            direction = Vector((math.cos(angle),math.sin(angle),0))
            base = Vector((x,y,z+.91*h))+direction*.023
            height = (.29 if i else .32)-.041*(j%3)
            top = base+direction*(.05+.018*j)+Vector((0,0,height))
            parts.append(tube(root,prefix+'stem',[base,top],.0035,leaves[2*i],6))
            layers = 10 if i else 4
            for layer in range(layers):
                t = .19+.77*layer/(layers-1)
                origin = base.lerp(top,t)
                for side in (-1,1):
                    theta = angle+layer*1.37
                    axis = side*Vector((math.cos(theta),math.sin(theta),0))
                    width = (.006 if i else .038)*(1-.5*t)
                    length = (.07 if i else .112)*(1-.42*t)
                    across = Vector((-axis.y,axis.x,0))*width
                    mid = origin+axis*length*.52+Vector((0,0,length*.37))
                    tip = origin+axis*length+Vector((0,0,length*(.52 if i else .12)))
                    k = len(verts)
                    verts.extend((origin,mid+across,mid+Vector((0,0,width*.31)),mid-across,tip))
                    faces.extend(((k,k+3,k+2),(k,k+2,k+1),(k+2,k+3,k+4),(k+2,k+4,k+1)))
                    colors.extend([2*i+(layer%3==0)]*4)
        parts.append(object_mesh(root,prefix+('rosemary sprigs' if i else 'basil leaves'),verts,faces,leaves,colors))
    for obj in parts:
        obj['bake_group'] = 'garden-finishes'


def cottage(root, archive):
    panes = [o for o in archive if o.name.startswith(('Back door glazing','Window softly reflective glazing'))]
    assert len(panes) == 4
    clear = material('Clear cottage glass', (1,1,1), 0, transmission=1)
    for pane in panes:
        pane.data = pane.data.copy()
        pane.data.materials.clear()
        pane.data.materials.append(clear)
    for obj in archive:
        if obj.name.startswith(('House solid facade','Horizontal clapboard lower lip',
                                'Window shadow recess','Back door walnut leaf','House base skirt')):
            bpy.data.objects.remove(obj, do_unlink=True)

    plaster = noise(material('Cottage · warm chalk siding',(.76,.66,.52), .89),
                    (.65,.55,.43),(.87,.79,.65),11,.001)
    casing = material('Cottage · ivory joinery',(.86,.8,.68), .73)
    interior = material('Cottage · limewashed sage plaster', (.53,.57,.43), .93)
    # Soft bounced light in the shallow enclosed room, including the shaded returns.
    wall_shader = interior.node_tree.nodes.get('Principled BSDF')
    wall_shader.inputs['Emission Color'].default_value = (.57,.52,.38,1)
    wall_shader.inputs['Emission Strength'].default_value = .24
    stone = material('Cottage · foundation stone',(.43,.40,.34), .94)
    walnut = noise(material('Cottage · walnut door joinery',(.23,.117,.052), .66),
                   (.19,.088,.033),(.31,.154,.069),10,.002,(3,2,.21))
    cedar = noise(material('Cottage · smoked oak flooring',(.35,.203,.097), .76),
                  (.29,.152,.066),(.41,.257,.133),8,.002,(.32,9,3))
    steel = material('Cottage · aged bronze hardware',(.30,.173,.069),.44,.42)
    clay = material('Cottage · terracotta and crockery',(.50,.20,.098),.82)

    # Preserve warm bounce under the eaves while keeping contact shadows in the bake.
    interior_oak = noise(material('Cottage · oiled console oak',(.42,.25,.13),.78),
                         (.39,.222,.103),(.47,.288,.147),4,.0004,(.6,3,2))
    paper = material('Cottage · warm rag paper',(.80,.74,.59),.92)
    ink = material('Cottage · olive botanical ink',(.097,.16,.063),.92)
    for mat,strength in ((interior_oak,.38),(paper,.45),(ink,.29)):
        shader=mat.node_tree.nodes.get('Principled BSDF')
        base=shader.inputs['Base Color']
        if base.is_linked:
            mat.node_tree.links.new(base.links[0].from_socket, shader.inputs['Emission Color'])
        else:
            shader.inputs['Emission Color'].default_value=base.default_value
        shader.inputs['Emission Strength'].default_value=strength

    def member(name, x, y, z, dims, mat, radius=.012):
        obj = box(root,'Cottage · '+name,(x,y,z),dims,mat,radius)
        if name.startswith(('entry ', 'console ', 'oak entry floorboard', 'rear wall and interior')):
            obj['bake_group']='garden-finishes'
        return obj

    # Front pieces are cut to the four openings, with recessed painted returns.
    windows = [(-7.23,-5.77,1.28,2.56),(-5.13,-3.67,1.28,2.56)]
    doors = [(-2.04,-1.16,.49,2.55),(-.98,-.10,.49,2.55)]
    openings = windows + doors
    limits = [-7.85,.95]
    xs = sorted({*limits, *(x for a,b,_,_ in openings for x in (a,b))})
    for x1,x2 in zip(xs,xs[1:]):
        segments = sorted([(a,b) for x,y,a,b in openings if x1 >= x-.001 and x2 <= y+.001])
        bottom = .33
        for low,high in [*segments,(3.22,3.22)]:
            if low-bottom>.012:
                member('front wall with real openings',(x1+x2)/2,5.097,(bottom+low)/2,
                       (x2-x1+.004,.188,low-bottom),plaster,.002)
            bottom = high

    for index in range(17):
        low=.31+index*.169
        high=low+.16
        segments = sorted((x,y) for x,y,a,b in openings if low<b+.006 and high>a-.006)
        start=limits[0]
        for x,y in [*segments,(limits[1],limits[1])]:
            if x-start>.012:
                member('front lap siding',(x+start)/2,4.995,(low+high)/2,
                       (x-start,.053,high-low),plaster,.007)
            start=y
        member('rear lap siding',-3.45,6.075,(low+high)/2,(8.82,.061,high-low),plaster,.006)
        for x in (-7.85,.95):
            member('side lap siding',x,5.556,(low+high)/2,(.07,1.02,high-low),plaster,.006)
    for x in (-7.74,.84):
        member('return wall',x,5.586,1.82,(.166,1.02,2.815),interior)
        member('rear corner board',x,6.11,1.81,(.18,.065,2.99),casing)
        member('side stone plinth',x,5.57,.225,(.22,1.14,.25),stone)
    member('rear wall and interior backdrop',-3.45,5.974,1.83,(8.59,.15,2.82),interior)
    member('rear stone plinth',-3.45,6.04,.225,(8.77,.22,.25),stone)
    member('front stone plinth',-3.45,5.099,.219,(8.8,.31,.215),stone)
    member('ceiling behind the eaves',-3.45,5.56,3.18,(8.64,1.08,.07),casing)
    member('rear fascia and soffit',-3.45,6.10,3.48,(9.03,.14,.135),casing)
    for i in range(5):
        member('oak entry floorboard',-3.45,5.025+i*.192,.41,(8.59,.19,.09),interior_oak,.004)
    for low,hi,a,b in windows:
        for x in [low-.003,hi+.003]:
            member('inset painted window jamb',x,5.082,(a+b)/2,(.028,.22,b-a),casing,.003)
        for z in (a-.007,b+.007):
            member('inset painted window reveal',(lo_mid:=(low+hi)/2),5.082,z,(hi-low,.22,.029),casing,.003)
        member('bench below window',lo_mid,5.706,.85,(1.40,.32,.06),cedar,.016)
        for x in (lo_mid-.52,lo_mid+.52):
            member('bench support',x,5.706,.63,(.064,.27,.38),walnut,.009)
        for n,color in enumerate((clay,casing)):
            member('pantry crock',lo_mid+.36-n*.21,5.759,.99,(.12,.13,.22),color,.04)
    window_herbs(root,interior_oak,casing,clay)
    for x in (-1.60,-.54):
        for offset in (-.448,.448):
            member('windowed door stile',x+offset,4.981,1.52,(.101,.12,2.16),walnut,.008)
        for z in (.535,2.576):
            member('windowed door rail',x,4.98,z,(.93,.13,.094),walnut,.008)
        member('solid lower door lining',x,4.989,.382,(.93,.10,.250),walnut,.01)
        member('bronze threshold strip',x,4.871,.455,(1.0,.12,.033),steel,.007)
        pull_x=x+.30
        for z in (1.166,1.366):
            member('bronze pull standoff',pull_x,4.872,z,(.027,.085,.026),steel,.007)
            member('pull backplate',pull_x,4.931,z,(.064,.016,.052),steel,.012)
    member('entry console',-1.04,5.67,.97,(1.36,.39,.085),interior_oak,.025)
    member('console aproned cabinet',-1.04,5.715,.709,(1.28,.29,.46),interior_oak,.018)
    member('entry framed print',-1.40,5.896,1.75,(.47,.048,.52),interior_oak,.016)
    member('entry print panel',-1.40,5.865,1.75,(.39,.023,.44),paper,.005)
    # A single inked herb sprig makes the print readable through the double doors.
    y=5.851
    start=Vector((-1.47,y,1.60))
    tip=Vector((-1.34,y,1.90))
    stem=tube(root,'Cottage · botanical print stem',[start,tip],.0027,ink,6)
    stem['bake_group']='garden-finishes'
    verts,faces=[],[]
    for pair in range(5):
        for sign in (-1,1):
            t=.15+pair*.165+.045*(sign>0)
            base=start.lerp(tip,t)
            reach=.069-.024*t
            apex=base+Vector((sign*reach,0,.051))
            mid=base.lerp(apex,.54)
            index=len(verts)
            verts.extend([base,mid+Vector((-.008,0,.008*sign)),apex,mid+Vector((.014,0,-.012*sign))])
            faces.append(tuple(range(index,index+4))[::sign])
    sprig=object_mesh(root,'Cottage · botanical print sage leaves',verts,faces,[ink])
    sprig['bake_group']='garden-finishes'
    for i,x in enumerate((-.74,-.53,-.34)):
        member('entry recipe book',x,5.79,1.118,(.12,.13,.23),[casing,clay,interior][i],.006)
    # Warm paper lantern on the console and a broad concealed cove above the glazing.
    lamp = material('Cottage · lit linen shade', (.91,.74,.47), .85)
    lamp_shader = lamp.node_tree.nodes.get('Principled BSDF')
    lamp_shader.inputs['Emission Color'].default_value = (1,.78,.52,1)
    lamp_shader.inputs['Emission Strength'].default_value = .68
    cove = material('Cottage · warm cove diffuser', (.9,.84,.70))
    cove_shader = cove.node_tree.nodes.get('Principled BSDF')
    cove_shader.inputs['Emission Color'].default_value = (1,.86,.69,1)
    cove_shader.inputs['Emission Strength'].default_value = 2.0
    member('concealed entrance cove',-3.45,5.22,3.095,(8.28,.25,.026),cove,.006)
    lamp_base = (-1.55,5.60,1.013)
    lathe(root,'Cottage · brass console lamp',lamp_base,
          [(.063,0),(.064,.013),(.038,.024),(.013,.033),(.013,.217),(.035,.231)],steel)
    lathe(root,'Cottage · linen lampshade',lamp_base,
          [(.108,.185),(.111,.193),(.076,.349),(.072,.351),(.106,.191)],lamp)
    # A finished rear gutter and downspout are visible when walking around.
    tube(root,'Cottage · rear half-round gutter',[(-7.95,6.184,3.484),(1.04,6.184,3.484)],.036,steel,12)
    tube(root,'Cottage · rear downspout',[(.88,6.18,3.46),(.88,6.22,3.22),(.88,6.234,.51),
                                           (.88,6.27,.37),(.88,6.35,.30)],.029,steel,10)
    member('rear foundation vent',-6.91,6.17,.25,(.34,.044,.14),steel,.010)
    for z in (.213,.25,.287):
        member('vent slot',-6.91,6.194,z,(.27,.01,.015),walnut,.002)


def picnic_spacing(groups, companions):
    for key in ('08','09','10','11','12','13','14','15','16'):
        _, objects = groups[key]
        for obj in objects:
            low,high = world_bounds(obj)
            shift = .58 if (low.y+high.y)/2 > -2.525 else -.22
            move(obj,(0,shift,0))
    for companion in companions:
        if companion.matrix_world.translation.y < 0:
            move(companion,(0,-.22,0))


def fit_patio(groups):
    # Move the smoker and trolley as assemblies; the props stay on their shelves.
    for key, offset in [('05',(0,-.09,-.05)),('06',(0,.10,.02)),('07',(0,0,.06))]:
        for obj in groups[key][1]:
            move(obj,offset)
    root,_=groups['01']
    grout=material('Patio · recessed warm grey grout',(.347,.316,.256),.96)
    box(root,'Patio · mortar bed below paver joints',(-3.016,2.852,.123),(9.20,3.52,.069),grout,.025)
    trim=material('Porch · bronze tread fasteners',(.26,.15,.065),.58,.25)
    cedar=material('Porch · honey cedar step nosing',(.46,.246,.099),.68)
    root,_=groups['03']
    for y,z in [(3.66,.263),(3.98,.348),(4.30,.433)]:
        box(root,'Porch · eased cedar nosing',(-1.08,y,z),(2.74,.048,.039),cedar,.014)
        for x in (-2.34,.19):
            box(root,'Porch · flush tread screw',(x,y+.04,z+.022),(.020,.020,.005),trim,.002)
    for x in (-2.45,.28):
        box(root,'Porch · foot-to-post saddle',(x,4.53,.460),(.185,.174,.049),trim,.007)

    endgrain = noise(material('Fence · waxed endgrain',(.38,.204,.086),.82),
                     (.295,.145,.052),(.438,.242,.118),12,.002)
    iron = material('Fence · blackened structural bolt',(.094,.058,.035),.56,.18)
    root,objects=groups['04']
    posts = [obj for obj in objects if 'post' in obj.name.lower() and 'cap' not in obj.name.lower()]
    for obj in posts:
        p = (sum(world_bounds(obj),Vector()))/2
        direction = -1 if p.x>4 else 1
        rear = p.y>5.2
        for z in (.44,1.48):
            center=(p.x,p.y-.142,z) if rear else (p.x+direction*.14,p.y,z)
            box(root,'Fence · rail carriage bolt',center,(.031,.035,.033),iron,.008)
    for x,y in [(-7.67,-5.12),(7.62,2.78),(1.48,5.69)]:
        box(root,'Fence · eased rail end cap',(x,y,1.475),(.13,.16,.13),endgrain,.012)
