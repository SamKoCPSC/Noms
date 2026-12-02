"""Grounded folding chair, split firewood, firebed, and roasting treats."""

from random import Random

for key,color in {
    'splitBark':'#684635','splitWood':'#C69869','cutWood':'#B58258','charredWood':'#43312A',
    'fireAsh':'#64574C','charCoal':'#433A33','warmCoal':'#A4592C','emberOrange':'#B9562B',
    'campCanvas':'#5B766C','campCanvasEdge':'#789186',
    'graham':'#CB9860','grahamSide':'#BD8551','crackerCrumb':'#E1B47D',
    'toastLight':'#F2DFB7','toastBrown':'#D19460','toastDark':'#B77549','softChocolate':'#604036',
}.items():
    M[key]=material(key,color,.83)
for key in ('fireAsh','charredWood','emberOrange','campCanvas','campCanvasEdge',
            'graham','grahamSide','crackerCrumb','toastLight','toastBrown','toastDark','softChocolate'):
    M[key]['village_live_material']=True
ember= M['emberOrange'].node_tree.nodes.get('Principled BSDF')
ember.inputs['Emission Color'].default_value=rgb('#F46A39')
ember.inputs['Emission Strength'].default_value=.42


def split_log(name,x,y,z,length,angle,radius,seed,burned=False):
    rng=Random(seed)
    outline=[(-.81,.13),(-.91,.39),(-.61,.72),(-.14,.96),(.44,.83),(.78,.59),(.64,.35),(.23,.04),(-.27,0)]
    mats=('charredWood','splitWood','cutWood') if burned else ('splitBark','splitWood','cutWood')
    def member():
        rings=[]
        for t,scale in ((-.5,.89),(-.45,1),(-.06,.96),(.24,1.04),(.47,.93),(.5,.89)):
            rings.append([(u*radius*scale,t*length+.011*sin(i*2.4)+rng.uniform(-.003,.003),
                          max(0,h*radius*1.24*scale+.002*sin(i+t)))
                          for i,(u,h) in enumerate(reversed(outline))])
        piece=ring_mesh(name,rings,mats[0],False)
        for mat in mats[1:]:
            piece.data.materials.append(M[mat])
        ring=len(outline)
        for face in piece.data.polygons:
            if len(face.vertices)>4:
                face.material_index=2
            elif face.index%ring in (0,1,2,8) and not burned:
                face.material_index=1
        for i,dx in enumerate((-.035,.012,.047)):
            up=radius*1.15*(1-.13*i)
            points=[(dx+.005*sin(j+i*2),length*(-.35+j*.14),up+.006*sin(j*1.7+i)) for j in range(6)]
            curve(name+' raised bark edge',points,.003,'charredWood' if burned else 'splitBark',poly=True)
        # End grain interrupted into angled strokes across the split face.
        for i in range(2):
            h=radius*(.30+.22*i)
            curve(name+' end grain arc',[(radius*u,-length*.5-.009,h+radius*.13*(1-u*u))
                  for u in [-.54,-.32,0,.32,.50]],.0026,'charredWood' if burned else 'splitBark',poly=True)
    local_group(name+' assembly',(x,y,z),angle,member)


def open_flames(x,y,z):
    shader=material('Layered fire amber orange', '#FFFFFF', .79)
    shader['village_live_material']=True
    tree=shader.node_tree
    tint=tree.nodes.new('ShaderNodeVertexColor')
    tint.layer_name='FlamePigment'
    surface=tree.nodes.get('Principled BSDF')
    tree.links.new(tint.outputs['Color'],surface.inputs['Base Color'])
    tree.links.new(tint.outputs['Color'],surface.inputs['Emission Color'])
    surface.inputs['Emission Strength'].default_value=.58
    low=Vector(rgb('#F27732'))
    core=Vector(rgb('#FFC26F'))
    hot=Vector(rgb('#FFE7A0'))
    tail=Vector(rgb('#EC743A'))
    rng=Random(111)
    for i,(dx,dy,height,breadth) in enumerate(((-.12,.035,.34,.082),(-.039,-.045,.48,.117),
            (.075,.038,.39,.095),(.147,-.018,.27,.068),(.018,.075,.28,.057))):
        rings=[]
        samples=16
        phase=rng.uniform(0,2*pi)
        for j in range(18):
            t=j/17
            curl=sin(pi*t*.87)*(1-t)**.52
            width=breadth*(.025+.975*curl)
            xx=x+dx+.075*t*t*sin(phase+t*2)
            yy=y+dy+.061*t*t*cos(phase+t)
            rings.append([(xx+width*cos(a)*(1+.12*sin(3*a+phase)),
                           yy+width*.68*sin(a),
                           z+height*t+.020*cos(2*a+phase)*sin(pi*t))
                          for a in (2*pi*n/samples for n in range(samples))])
        obj=ring_mesh('Shaped campfire flame tongue', rings, shader)
        attr=obj.data.color_attributes.new(name='FlamePigment',type='FLOAT_COLOR',domain='POINT')
        for end,point in enumerate(attr.data):
            t=(end//samples)/17
            a=2*pi*(end%samples)/samples
            if t<.27:
                color=low.lerp(core,t/.27)
            elif t<.57:
                color=core.lerp(hot,(t-.27)/.30)
            else:
                color=hot.lerp(tail,(t-.57)/.43)
            point.color=tuple(color.lerp(core,.12*sin(a+phase)**2))


def camp_chair(x,y):
    # Reuse the lightweight scissor frame, with stitched fabric and grounded pads.
    z=GROUND-.067
    angle=pi/2
    fold_chair('Fireside canvas chair',(x,y,z),angle,'campCanvas')
    def finish_chair():
        for fore in (-.299,.32):
            for side in (-.319,.319):
                rounded_slab('Reinforced folding chair foot',(side,fore,.079),.077,.065,.025,.015,'grateMetal')
        for yy in (-.266,.235):
            curve('Canvas reinforced seat hem',[(-.313+i*.626/18,yy,.592-.073*sin(pi*i/18))
                  for i in range(19)],.006,'campCanvasEdge',poly=True)
        for t in (0,1):
            curve('Canvas stitched back hem',[(-.313+i*.626/18,.220+.17*t+.035*sin(pi*i/18),.651+.40*t)
                  for i in range(19)],.0065,'campCanvasEdge',poly=True)
        for i in range(6):
            yy=-.235+i*.087
            for side in (-1,1):
                rod('Canvas visible edge stitch',(side*.306,yy,.589),(side*.306,yy+.025,.589),.0017,'linen',8)
    local_group('Grounded chair feet and canvas binding',(x,y,z),angle,finish_chair)


def roasting_fork():
    # A fork lies across a low firing stand. The two contact points keep it off the ground.
    contacts=[(-1.085,-2.319,.427),(-.800,-2.354,.406)]
    for n,(x,y,z) in enumerate(contacts):
        for side in (-1,1):
            rod('Roasting stand splayed tripod support',(x+side*.075,y-.063,GROUND),(x,y,z-.010),.013,'charredWood',10)
        rod('Roasting stand back support',(x,y+.091,GROUND),(x,y,z-.012),.014,'charredWood',10)
        curve('Roasting stand V cradle',[(x,y-.040,z+.016),(x,y,z-.010),(x,y+.040,z+.016)],.008,'campSteel',poly=True)
    rod('Roasting fork steel shaft',(-1.357,-2.286,.447),(-.496,-2.392,.382),.007,'campSteel',12)
    rod('Roasting fork wooden grip',(-1.362,-2.283,.447),(-1.170,-2.309,.432),.016,'oak3',16)
    for i,(x,y,z) in enumerate(((-.622,-2.377,.391),(-.541,-2.387,.385))):
        toast_marshmallow('Roasting marshmallow',(x,y,z),.040,.029,i,tipped=True)


def toast_marshmallow(name,loc,radius,height,index,tipped=False):
    rings=[]
    for level,r in ((0,.76),(.10,.91),(.31,1),(.69,.99),(.92,.90),(1,.72)):
        rings.append([(radius*r*cos(a),radius*.94*r*sin(a),height*(level-.5)+.002*sin(3*a+index))
                      for a in (2*pi*i/24 for i in range(24))])
    o=ring_mesh(name,rings,'toastLight')
    o.data.materials.append(M['toastBrown'])
    o.data.materials.append(M['toastDark'])
    for face in o.data.polygons:
        j,i=divmod(face.index,24)
        if j<5 and (i+index*3)%24 in (1,2,3,4,5,6,7,8,9,10) and (j+i)%9:
            face.material_index=1 if (i+j+index)%4 else 2
        if face.index==len(o.data.polygons)-1 and index%2:
            face.material_index=1
    o.location=loc
    if tipped:
        o.rotation_euler.y=1.65
        o.rotation_euler.z=-.118


def smores_board():
    x,y=.85,-2.49
    rounded_slab('Smores board',(x,y,GROUND+.020),.55,.36,.040,.042,'oak3')
    for i,(dx,rotation) in enumerate(((-.155,.16),(0,-.16),(.156,.09))):
        def treat():
            for dz in (.014,.079):
                graham=box('Perforated graham cracker',(0,0,dz),(.128,.120,.023),'graham',.008)
                graham.data.materials.append(M['grahamSide'])
                for face in graham.data.polygons:
                    face.material_index=int(abs(face.normal.z)<.5)
                for xx in (-.045,-.023,0,.023,.045):
                    for yy in (-.035,0,.035):
                        # Tiny dimples in the cracker face catch the baking color.
                        uv('Cracker perforation',(xx,yy,dz+.0114),(.0030,.0026,.0008),'grahamSide',8,4)
            choco=rounded_slab('Softened chocolate square',(.004,-.006,.033),.117,.108,.024,.011,'softChocolate')
            choco.rotation_euler.z=.029
            toast_marshmallow('Soft toasted s’mores marshmallow',(.006,.002,.054),.059,.045,i)
        local_group('Individually assembled s’more',(x+dx,y+.024*sin(i*1.6),GROUND+.04),rotation,treat)


def fire_circle():
    x,y=-.18,-2.47
    rounded_slab('Packed ash firebed',(x,y,.076),1.13,1.05,.033,.17,'fireAsh')
    rng=Random(825)
    for i in range(15):
        a=i*2*pi/15+rng.uniform(-.08,.08)
        stone('Uneven fire ring stone',x+rng.uniform(.48,.56)*cos(a),y+rng.uniform(.45,.54)*sin(a),GROUND-.005,
              rng.uniform(.101,.167),rng.uniform(.074,.123),rng.uniform(.084,.164),i+80,
              ('dryStone','darkStone','wetStone')[i%3],a+1.4)
    for i,(dx,dy,h,angle,length,r) in enumerate(((-.14,0,.084,-.84,.66,.14),
        (.14,.053,.088,1.19,.67,.14),(-.013,-.054,.172,-.26,.54,.12))):
        split_log('Charred split firewood',x+dx,y+dy,h,length,angle,r,81+i,burned=True)
    for i in range(28):
        a=rng.uniform(0,2*pi)
        r=rng.uniform(.055,.37)
        stone('Ember lodged in ash',x+r*cos(a),y+.85*r*sin(a),.089,
              rng.uniform(.011,.041),rng.uniform(.009,.029),rng.uniform(.012,.031),i+300,
              ('charCoal','warmCoal','emberOrange')[i%3])
    open_flames(x,y,.21)
    light_point('Warm campfire glow',(x,y,.48),22,(1,.45,.19),.38)
    camp_chair(-1.55,-2.40)
    roasting_fork()
    smores_board()


def path_and_woodpile():
    for i in range(7):
        x=-2.66+.20*sin(i*.72)
        y=-3.29+i*.405
        stone('Worn cabin approach paver',x,y,GROUND-.009,.151+.029*(i%2),.186,
              .049+i%3*.015,108+i,'dryStone',i*.40)
    for i in range(5):
        split_log('Landed split log in the woodpile',-3.43+i*.158,-1.21+.023*sin(i*1.8),
                  GROUND,.45+.042*cos(i),-.05+.055*i,.12+.008*(i%2),30+i)
    for i in range(3):
        split_log('Stacked split log in the woodpile',-3.30+i*.158,-1.19+.061*sin(i),
                  GROUND+.107,.41+.072*cos(i),.76+i*.17,.121,40+i)
    detailed_lantern('Picnic lantern',1.935,-.933,GROUND,.82)
    detailed_lantern('Path lantern',-3.52,-2.70,GROUND,.78)
