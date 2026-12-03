"""Working campsite props, enamel cookware and individually shaped food."""

from random import Random

for key,color in {
    'stoveEnamel':'#526753', 'stovePlate':'#67786B', 'grateMetal':'#403D3A',
    'kettleRed':'#AC6854', 'kettleDark':'#6E473E', 'campSteel':'#868F8E',
    'ironCookware':'#6A7F79', 'mugLip':'#454957', 'campCoffee':'#633F30',
    'dogCrust':'#CE9458','dogCrumb':'#F2C78E','dogGrill':'#703928',
    'cornGold':'#E7B557','cornMaize':'#F0C66D','cornToast':'#BE8540',
    'richBean':'#985339','copperBean':'#B26140','beanSauce':'#82513A',
    'pickleRelish':'#789353','coolerBlue':'#518C8D','coolerSeal':'#393E42',
    'warmLantern':'#F7D29B','lanternGreen':'#4D655A',
}.items():
    M[key]=material(key,color,.74)
for key in ('stovePlate','grateMetal','kettleRed','kettleDark','mugLip','campCoffee','dogCrust',
            'dogCrumb','dogGrill','cornGold','cornMaize','cornToast','richBean','copperBean','pickleRelish'):
    M[key]['village_live_material']=True
M['warmLantern'].node_tree.nodes.get('Principled BSDF').inputs['Emission Color'].default_value = rgb('#F7CC8E')
M['warmLantern'].node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value = .36


def ring_mesh(name,rings,mat,rounded=True,caps=True):
    n=len(rings[0])
    verts=[p for row in rings for p in row]
    faces=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i)
           for j in range(len(rings)-1) for i in range(n)]
    if caps:
        faces.extend((tuple(reversed(range(n))),tuple(range(len(verts)-n,len(verts)))))
    obj=mesh(name,verts,faces,mat)
    if rounded:
        smooth(obj)
        if caps:
            obj.data.polygons[-1].use_smooth=False
            obj.data.polygons[-2].use_smooth=False
    return obj


def camp_mug(name,x,y,z,radius,color):
    h=radius*1.74
    r=radius
    lathe(name+' pressed enamel body',(x,y,z),
          [(0,0),(.88*r,0),(.96*r,.005),(r,.018),(r,h-.005),(.98*r,h),
           (.87*r,h),(.86*r,h-.007),(.82*r,.012),(0,.012)],color,32)
    torus(name+' dark rolled rim',(x,y,z+h-.001),.927*r,.0036,'mugLip',steps=32)
    torus(name+' bottom rolled heel',(x,y,z+.009),.919*r,.0025,'mugLip',steps=32)
    lathe(name+' coffee meniscus',(x,y,z+h*.72),
          [(0,0),(.865*r,0),(.862*r,.0017),(.845*r,.001),(0,.001)],'campCoffee',32)
    for t in (.27,.77):
        box(name+' raised handle mount',(x+.966*r,y,z+h*t),(.014,.023,.014),color,.004)
    curve(name+' squared enamel handle',[(x+.96*r,y,z+h*.77),(x+1.48*r,y,z+h*.77),
          (x+1.63*r,y,z+h*.58),(x+1.55*r,y,z+h*.36),(x+.96*r,y,z+h*.27)],.0068,color)


def detailed_lantern(name,x,y,z,scale_value):
    def fittings():
        lathe(name+' stamped foot',(0,0,0),
              [(0,0),(.109,0),(.117,.008),(.115,.030),(.09,.046),(0,.046)],'lanternGreen',32)
        lathe(name+' clear glass globe',(0,0,.046),
              [(.073,0),(.083,.015),(.089,.062),(.077,.143),(.067,.163),
               (.063,.163),(.073,.140),(.084,.057),(.078,.017),(.071,0)],'glass',40)
        lathe(name+' fluted shade',(0,0,.204),
              [(0,0),(.078,0),(.107,.017),(.110,.029),(.070,.048),(.048,.079),(0,.079)],'lanternGreen',32)
        lathe(name+' amber mantle',(0,0,.055),[(0,0),(.029,0),(.040,.035),(.028,.079),(0,.083)],'warmLantern',20)
        for i in range(3):
            a=i*2*pi/3
            points=[(r*cos(a),r*sin(a),h) for r,h in ((.101,.027),(.101,.072),(.091,.164),(.087,.213))]
            curve(name+' iron globe guard',points,.0058,'campSteel',poly=True)
        curve(name+' fold-away carrying bail',[(-.077,0,.236),(-.103,0,.319),(-.055,0,.365),
              (.055,0,.365),(.103,0,.319),(.077,0,.236)],.0055,'campSteel')
        cyl(name+' regulator dial',(.096,-.052,.039),.021,.021,'grateMetal',20).rotation_euler.y=pi/2
    obj=local_group(name,(x,y,z),0,fittings)
    obj.scale=(scale_value,)*3
    light_point(name+' mantle light',(x,y,z+.115*scale_value),7*scale_value,(1,.68,.37),.15)


def picnic_furniture():
    x,y=.89,.15
    top=.915
    for i in range(5):
        yy=y-.368+.184*i
        rounded_slab('Picnic plank tabletop',(x,yy,top-.038),2.14,.181,.076,.032,
                     ('oak2','oak3','cedarHoney','oak3','oak2')[i])
        for xx in (.02,1.76):
            cyl('Tabletop recessed deck screw',(xx,yy,top-.0005),.007,.002,'grateMetal',10)
    for xx in (.048,1.732):
        box('Picnic tabletop bearer',(xx,y,.810),(.133,.836,.094),'walnut2',.007)
        for side in (-1,1):
            rod('Picnic splayed table leg',(xx,y+side*.412,GROUND+.019),(xx,y+side*.252,.815),.047,'walnut2',12)
        box('Picnic frame cross brace',(xx,y,.336),(.118,.914,.088),'cedarEnd',.006)
    rod('Picnic long lower stretcher',(.081,y,.356),(1.699,y,.356),.041,'walnut2',12)
    for yy in (-.62,.92):
        for dy in (-.069,.069):
            rounded_slab('Picnic individual bench seat slat',(x,yy+dy,.49),2.12,.135,.074,.020,'oak2')
        for xx in (.12,1.66):
            box('Picnic bench seat cleat',(xx,yy,.432),(.10,.238,.057),'cedarEnd',.005)
            for dy in (-.065,.065):
                rod('Grounded picnic bench leg',(xx,yy+dy*1.55,GROUND+.019),
                    (xx,yy+dy,.430),.026,'walnut2',12)
        box('Picnic bench long brace',(x,yy,.214),(1.59,.066,.053),'cedarEnd',.006)
    return top


def camp_stove(z):
    # Feet support the pressed housing. The pot feet sit on the tops of both grates.
    for x in (.063,.637):
        for y in (.012,.348):
            rounded_slab('Camp stove rubber foot',(x,y,z+.011),.080,.064,.022,.010,'grateMetal')
    rounded_slab('Camp stove stamped housing',(.35,.18,z+.055),.724,.424,.082,.047,'stoveEnamel')
    rounded_slab('Camp stove recessed steel cooktop',(.35,.18,z+.099),.676,.37,.018,.035,'stovePlate')
    for x in (.145,.555):
        lathe('Recessed burner bowl',(x,.187,z+.107),
              [(0,0),(.096,0),(.101,.004),(.102,.010),(.085,.009),(0,.005)],'grateMetal',32)
        torus('Cast burner ring',(x,.187,z+.116),.076,.009,'campSteel',steps=32)
        for i in range(4):
            a=pi*.25+i*pi*.5
            inside=(x+.057*cos(a),.187+.057*sin(a))
            outside=(x+.124*cos(a),.187+.124*sin(a))
            rod('Burner grate finger',(*inside,z+.128),(*outside,z+.128),.014,'grateMetal',8)
        knob=cyl('Stove knurled control knob',(x,-.044,z+.055),.027,.037,'grateMetal',16)
        knob.rotation_euler.x=pi/2
        box('Stove control index',(x,-.065,z+.068),(.006,.002,.017),'paper',.001)
    for i in range(10):
        box('Stove recessed vent louver',(.216+i*.031,-.033,z+.039),(.016,.006,.011),'grateMetal',.002)
    box('Stove carrying case front catch',(.35,-.043,z+.079),(.061,.016,.020),'campSteel',.003)
    return z+.139


def scattered_ellipsoids(name,specs,materials,sides=9,rings=6):
    verts,faces,slots=[],[],[]
    for x,y,z,rx,ry,rz,turn,slot in specs:
        base=len(verts)
        for j in range(rings):
            elevation=pi*(j/(rings-1)-.5)
            ring=max(.015,cos(elevation))
            for i in range(sides):
                a=2*pi*i/sides
                u=rx*cos(a)*ring
                v=ry*sin(a)*ring
                verts.append((x+u*cos(turn)-v*sin(turn),y+u*sin(turn)+v*cos(turn),z+rz*sin(elevation)))
        faces.append(tuple(base+i for i in reversed(range(sides))));slots.append(slot)
        for j in range(rings-1):
            for i in range(sides):
                a,b=base+j*sides+i,base+j*sides+(i+1)%sides
                faces.append((a,b,b+sides,a+sides));slots.append(slot)
        faces.append(tuple(base+(rings-1)*sides+i for i in range(sides)));slots.append(slot)
    obj=smooth(mesh(name,verts,faces,materials[0]))
    for mat in materials[1:]:
        obj.data.materials.append(M[mat])
    obj.data.polygons.foreach_set('material_index',slots)


def bean_pot(x,y,z):
    lathe('Camp soup pot with thick rim',(x,y,z),
          [(0,0),(.119,0),(.132,.008),(.137,.028),(.145,.147),(.151,.156),(.151,.164),
           (.138,.164),(.132,.158),(.121,.023),(0,.023)],'ironCookware',40)
    torus('Rolled steel lip on bean pot',(x,y,z+.161),.144,.0044,'campSteel',steps=40)
    for sign in (-1,1):
        xx=x+sign*.132
        for yy in (y-.036,y+.036):
            box('Pot handle lug',(xx,yy,z+.106),(.033,.026,.036),'campSteel',.004)
        curve('Camp pot loop handle',[(xx,y-.038,z+.107),(x+sign*.191,y-.038,z+.116),
             (x+sign*.199,y+.013,z+.116),(x+sign*.181,y+.039,z+.113),(xx,y+.038,z+.106)],
             .008,'grateMetal')
    lathe('Glossy sauce inside the bean pot',(x,y,z+.142),
          [(0,0),(.135,0),(.134,.003),(.131,.002),(0,.001)],'beanSauce',40)
    rng=Random(138)
    specs=[]
    for i in range(33):
        a=i*2.399
        r=.114*math.sqrt((i+.45)/33)
        specs.append((x+r*cos(a),y+r*sin(a),z+.146+rng.uniform(-.001,.004),
                      rng.uniform(.014,.020),rng.uniform(.007,.013),rng.uniform(.0058,.009),a,i%3==0))
    scattered_ellipsoids('Individual baked beans',specs,['richBean','copperBean'])


def camping_kettle(x,y,z):
    lathe('Camping kettle enamel body',(x,y,z),[(0,0),(.101,0),(.125,.008),
          (.137,.033),(.136,.066),(.125,.133),(.101,.183),(.076,.212),(.071,.226),(.064,.227),
          (.059,.213),(.087,.184),(.117,.105),(.119,.020),(0,.014)],'kettleRed',48)
    lathe('Kettle removable domed lid',(x,y,z+.219),[(0,0),(.057,0),(.077,.006),
          (.077,.013),(.062,.020),(.029,.027),(0,.028)],'kettleRed',40)
    torus('Kettle lid seating ring',(x,y,z+.226),.073,.004,'kettleDark',steps=36)
    rounded_slab('Kettle lid black knob',(x,y,z+.257),.048,.041,.023,.015,'grateMetal')
    for sign in (-1,1):
        xx=x+sign*.099
        rounded_slab('Kettle riveted bail mount',(xx,y,z+.164),.049,.038,.054,.013,'campSteel')
        knob=cyl('Kettle bail pivot rivet',(x+sign*.126,y,z+.169),.012,.014,'grateMetal',12)
        knob.rotation_euler.y=pi/2
    curve('Kettle wire bail',[(x-.122,y,z+.164),(x-.143,y,z+.236),(x-.110,y,z+.331),
             (x-.058,y,z+.369),(x+.058,y,z+.369),(x+.111,y,z+.331),
             (x+.143,y,z+.236),(x+.122,y,z+.164)],.0075,'campSteel')
    curve('Kettle heatproof hand grip',[(x-.064,y,z+.365),(x-.036,y,z+.375),(x+.036,y,z+.375),
          (x+.064,y,z+.365)],.014,'grateMetal')
    # Continuous outer wall, rolled lip and inner bore are two sides of one mesh.
    pathway=[(.101,.118,.042),(.146,.126,.033),(.184,.146,.027),(.207,.177,.021),
          (.216,.222,.017),(.232,.246,.022),(.236,.249,.016),(.230,.238,.013),
          (.207,.204,.012),(.195,.166,.014),(.159,.135,.019),(.106,.122,.031)]
    rings=[]
    for i,(dx,dz,r) in enumerate(pathway):
        tilt=min(1,max(0,(dz-.116)/.130))
        across=Vector((-tilt,0,1-tilt)).normalized()
        center=Vector((x+dx,y,z+dz))
        rings.append([tuple(center+r*(Vector((0,cos(a),0))+across*sin(a)))
                      for a in (2*pi*j/26 for j in range(26))])
    spout=ring_mesh('Kettle hollow rolled pouring spout',rings,'kettleRed',caps=False)
    spout.data.materials.append(M['kettleDark'])
    for poly in list(spout.data.polygons)[6*26:]:
        poly.material_index=1


def hot_dog(x,y,z,index):
    def stack():
        rng=Random(437+index)
        length=(.304,.332,.316)[index]
        crust=[(-.090,.022),(-.081,.048),(-.064,.065),(-.046,.072),(-.029,.066),
               (-.023,.051),(-.028,.024),(-.014,.006),(.004,0)]
        outline=crust+[(-u,v+(.004 if j%3 else 0)) for j,(u,v) in enumerate(reversed(crust[:-1]))]
        bun=[]
        shift=(.012,-.015,.007)[index]
        for j,(f,r) in enumerate(((-.50,.20),(-.47,.64),(-.37,.91),(-.18,1),
                                  (.08,1),(.32,.94),(.46,.68),(.50,.17))):
            bun.append([(u*r+shift*f+ .003*sin(j+index),length*f,z_offset*r)
                        for u,z_offset in outline])
        roll=ring_mesh('Brioche dog bun with split crumb',bun,'dogCrust')
        roll.data.materials.append(M['dogCrumb'])
        for face in roll.data.polygons:
            if face.index%len(outline) in (4,5,6,7,8,9,10,11,12):
                face.material_index=1
        center=[Vector((.009*sin(pi*(t+.16))+shift*t*.2,t*length*1.03,.061+.020*sin(pi*(.5+t))))
                for t in [(j-12)/24 for j in range(25)]]
        sausage=[]
        for j,p in enumerate(center):
            t=j/(len(center)-1)
            r=.031*(.09+.91*sin(pi*t)**.44)
            sausage.append([tuple(p+Vector((r*cos(a),0,.89*r*sin(a))))
                            for a in (-2*pi*i/18 for i in range(18))])
        ring_mesh('Roasted curved sausage',sausage,'sausage')
        for j in (6+index,10,14,18-index):
            p=center[j]
            curve('Sausage sear line',[(p.x-.018,p.y-.010,p.z+.021),(p.x,p.y+.003,p.z+.027),
                  (p.x+.017,p.y+.013,p.z+.020)],.0021,'dogGrill',poly=True)
        sauce=[(p.x+.014*sin(j*1.27+index),p.y,p.z+.0284) for j,p in enumerate(center[4:-4])]
        curve('Hand-drizzled topping',sauce,.0034,'ketchup' if index==2 else 'mustard',poly=True)
        if index!=1:
            relish=[(rng.uniform(-.020,.024),rng.uniform(-.122,.122),rng.uniform(.087,.100),
                     .006,.006,.006,0,0) for _ in range(9)]
            scattered_ellipsoids('Diced pickle topping',relish,['pickleRelish'],7,4)
    local_group('Individually dressed hot dog',(x,y,z),(.09,-.08,.07)[index],stack)


def camp_corn(x,y,z,index):
    def make():
        c=Vector((0,0,.039))
        rod('Corn cob core',(0,-.119,.039),(0,.119,.039),.033,'cornMaize',16)
        rng=Random(780+index)
        kernels=[]
        for row in range(14):
            t=-.102+row*.0157
            radius=.031*(.87+.13*sin(pi*row/13))
            for i in range(9):
                a=2*pi*i/9+.20*(row%2)
                rx,rz=radius*cos(a),radius*sin(a)
                kernels.append((rx,t+.0025*sin(i+row),c.z+rz,.010,.0092,.009,
                                a,2 if rng.random()<.085 else (i+row)%2))
        scattered_ellipsoids('Offset corn kernels with char',kernels,['cornGold','cornMaize','cornToast'],8,5)
        for yy in (-.119,.119):
            uv('Corn cob cut end',(0,yy,.039),(.027,.009,.027),'cornMaize',16,8)
    local_group('Grilled corn cob',(x,y,z),(.12,-.22)[index],make)


def camping_cooler(x,y):
    z=GROUND
    rounded_slab('Cooler tapered insulated shell',(x,y,z+.241),.724,.484,.482,.052,'coolerBlue')
    rounded_slab('Cooler molded bottom frame',(x,y,z+.034),.712,.478,.065,.040,'teal')
    rounded_slab('Cooler rubber lid seal',(x,y,z+.493),.751,.505,.026,.041,'coolerSeal')
    rounded_slab('Cooler reinforced lid',(x,y,z+.534),.760,.511,.066,.044,'ivory')
    rounded_slab('Cooler pressed lid insert',(x,y,z+.564),.676,.428,.012,.028,'paper')
    for dx in (-.246,.246):
        box('Cooler steel latch backing',(x+dx,y-.243,z+.466),(.071,.019,.092),'campSteel',.008)
        curve('Cooler molded latch lever',[(x+dx,y-.259,z+.511),(x+dx,y-.279,z+.493),
              (x+dx,y-.275,z+.440),(x+dx,y-.256,z+.423)],.017,'coolerSeal')
        box('Cooler rear hinge shoe',(x+dx,y+.248,z+.486),(.073,.029,.076),'coolerBlue',.008)
        rod('Cooler hinge pin',(x+dx-.044,y+.260,z+.509),(x+dx+.044,y+.260,z+.509),.009,'campSteel',10)
    for side in (-1,1):
        xx=x+side*.356
        curve('Cooler recessed carrying handle',[(xx,y-.086,z+.424),(xx+side*.029,y-.075,z+.345),
              (xx+side*.032,y+.075,z+.345),(xx,y+.086,z+.424)],.011,'coolerSeal')
    cyl('Cooler drain plug',(x+.363,y-.13,z+.108),.023,.022,'campSteel',16).rotation_euler.y=pi/2


def cooking_table(top):
    grate=camp_stove(top)
    bean_pot(.145,.187,grate)
    camping_kettle(.555,.187,grate)
    board_z=top+.025
    rounded_slab('Hot dog sharing board',(1.215,.026,board_z),.765,.488,.050,.045,'walnut2')
    for i in range(3):
        hot_dog(.985+i*.227,.022,top+.050,i)
    plate('Corn sharing plate',1.185,.416,top,.186,sx=1.19,sy=.85)
    for i in range(2):
        camp_corn(1.123+i*.123,.421,top+.023,i)
    for i,(x,y,tone) in enumerate(((.09,-.167,'ivory'),(1.70,.307,'sageLight'),(1.66,-.156,'ivory'))):
        camp_mug('Picnic enamel mug '+str(i+1),x,y,top,.055,tone)
    camping_cooler(1.45,-1.32)
