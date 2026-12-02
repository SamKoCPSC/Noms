"""Picnic settings and the pollarded shade tree in the market square."""
import sys
sys.path.insert(0, str(market_reference('tools/about/village/daylight/lunchroom.py').parent))
from lunchroom import baked_crumb, bread, filling

for key,color in [('icing','#FFF0D1'),('cakeCrumb','#C4884E'),('cupPaper','#CC9F79'),
                  ('willow','#BE914F'),('willowLight','#D4AF72'),('linenEdge','#DADEC9'),('marketLinen','#F3EDDF'),
                  ('treeBark','#70503E'),('treeShade','#41563C'),('treeMid','#64804A'),
                  ('treeLight','#85A451'),('treeTip','#A5B95F')]:
    M[key]=material(key,color)

# A mobile atlas cannot resolve the gaps between the frosting coils, pleats and weave.
# The tour lights these matte finishes directly from their modeled normals.
for key in ('icing', 'cupPaper', 'cakeCrumb', 'willow', 'willowLight', 'linenEdge', 'marketLinen'):
    M[key]['village_live_material'] = True


def market_sandwich(x,y,z,seed,angle):
    # Use the lunchroom's cut crumb, wrapped crust and ruffled sandwich layers.
    if 'marketCrumb' not in M:M['marketCrumb']=baked_crumb()
    def make():
        place=Matrix.Scale(1.50,4)
        old=set(COL.objects)
        mats=[M['marketCrumb'],M['crust'],M['crustLight']]
        bread(COL,place,seed,0,mats)
        filling(COL,place,seed,'Picnic cheddar',M['cheddar'],.023,1.015,.018,.002,seed)
        filling(COL,place,seed,'Picnic sliced tomato',M['tomato'],.032,.97,.04,.003,seed+.35)
        for j in range(2):
            filling(COL,place,seed,'Picnic ruffled leaf',M['sageLight' if j else 'basil'],
                    .038+j*.009,1.06,.106,.006,seed+1.4*j)
        bread(COL,place@Matrix.Rotation(.048,4,'Z'),seed+.35,.050,mats)
        for part in set(COL.objects)-old:
            part.parent=ROOT
            del part['bake_group']
    local_group('Picnic sandwich wedge',(x,y,z),angle,make)


def cupcake(x,y,z,seed):
    n=48
    rows=[[(x+(r+.0035*(-1)**i)*cos(2*pi*i/n),y+(r+.0035*(-1)**i)*sin(2*pi*i/n),z+h)
           for i in range(n)] for r,h in ((.073,0),(.08,.015),(.098,.105))]
    ring_mesh('Pleated cupcake liner',rows,'cupPaper',False)
    uv('Golden cupcake crown',(x,y,z+.105),(.098,.098,.024),'cakeCrumb',24,12)
    path=[]
    for j in range(85):
        t=j/84;a=seed+2*pi*2.6*t;r=.069*(1-t)**.74
        path.append(Vector((x+r*cos(a)+.007*t**5,y+r*sin(a),z+.126+.068*t+.013*t**7)))
    rings=[]
    for j,c in enumerate(path):
        t=j/84
        tangent=(path[min(j+1,84)]-path[max(0,j-1)]).normalized()
        normal=tangent.cross(Vector((0,0,1))).normalized()
        up=tangent.cross(normal)
        rings.append([tuple(c+(.025*(1-.68*t**2)*(1-.85*t**10))*(1+.13*cos(6*a))*
                             (cos(a)*normal+sin(a)*up)) for a in [2*pi*k/18 for k in range(18)]])
    ring_mesh('Star-piped buttercream',rings,'icing')
    small_berry('Cupcake strawberry',x+.025,y-.013,z+.116,'red')


def folded_linen(n,x,y,z):
    for layer in range(3):
        section=[(.101,.001),(-.100,0),(-.108,.002),(-.109,.004),(-.103,.007),(.102,.007)]
        verts=[(x+u+.0018*layer,y-.077+.154*j/8,z+.0064*layer+h+.0013*sin(pi*j/8+.6*layer)) for j in range(9) for u,h in section]
        obj=mesh(n+' folded linen',verts,[(j*6+k,j*6+k+1,(j+1)*6+k+1,(j+1)*6+k) for j in range(8) for k in range(5)],'marketLinen')
        if layer==2:
            for dx in (.075,.083):
                curve(n+' woven stripe',[(x+dx,y-.076+j*.019,z+.022+.0013*sin(pi*j/8+1.2)) for j in range(9)],.0011,'linenEdge',poly=True)


def lemonade_pitcher(n,x,y,z):
    profile=[(.104,0),(.129,.010),(.140,.042),(.139,.235),(.119,.343),(.117,.385),
             (.123,.402),(.115,.403),(.110,.384),(.109,.346),(.128,.23),(.126,.049),(.109,.023)]
    rings=[]
    for r,h in profile:
        row=[]
        for i in range(64):
            a=2*pi*i/64
            lip=max(0,-cos(a))**17*min(1,max(0,(h-.305)/.097))**1.6
            row.append((x+r*cos(a)-.049*lip,y+r*sin(a),z+h+.012*lip))
        rings.append(row)
    ring_mesh(n+' pinched pitcher',rings,'ceramic')
    curve(n+' swept handle',[(x+.115,y,z+.319),(x+.202,y,z+.323),(x+.227,y,z+.265),
          (x+.223,y,z+.165),(x+.189,y,z+.105),(x+.136,y,z+.091)],.015,'ceramic')
    lathe(n+' lemonade',(x,y,z+.348),[(0,0),(.108,0),(.107,.002),(0,.001)],'lemon',48)


def woven_basket(x,y,z):
    # Thin strips pass alternately in front of and behind the uprights.
    ellipse=lambda a,r,h:(x+r*.447*cos(a),y+r*.263*sin(a),z+h)
    lathe('Basket base',(x,y,z),[(0,0),(.79,0),(.81,.012),(0,.013)],'bamboo',48,(.447,.263,1))
    verts=[];faces=[];indices=[]
    def ribbon(bottom,top,slot):
        start=len(verts);verts.extend(v for pair in zip(bottom,top) for v in pair)
        for i in range(len(bottom)-1):
            j=start+2*i;faces.append((j,j+2,j+3,j+1));indices.append(slot)
    for i in range(44):
        a=i*2*pi/44
        ribbon([ellipse(a-.018,.80+.19*k/8,.010+.180*k/8) for k in range(9)],
               [ellipse(a+.018,.80+.19*k/8,.010+.180*k/8) for k in range(9)],1)
    for row in range(8):
        low=.014+row*.0215;hi=low+.0185
        angles=[2*pi*i/176 for i in range(177)]
        r=.81+.185*row/7
        def edge(h):
            return [ellipse(a,r+.013*cos(22*a+pi*row),h) for a in angles]
        ribbon(edge(low),edge(hi),row%3==0)
    o=mesh('Over-under willow strips',verts,faces,'willow');o.data.materials.append(M['willowLight'])
    o.data.polygons.foreach_set('material_index',indices)
    for strand in (0,pi):
        curve('Twined willow rim',[ellipse(i*2*pi/176,.996+.009*cos(i*.95+strand),.191+.006*sin(i*.95+strand)) for i in range(176)],.0075,'willowLight' if strand else 'willow',True,True)
    for side in (-1,1):
        curve('Bent willow handle',[(x-.44*cos(pi*j/40),y+side*.008,z+.188+.293*sin(pi*j/40)) for j in range(41)],.009,'willow',poly=True)


def shade_tree(x,y):
    rng=Random(940)
    def limb(name,coords,radii):
        line=[Vector((x+u,y+v,h)) for u,v,h in coords];rows=[]
        for i,(p,r) in enumerate(zip(line,radii)):
            axis=(line[min(i+1,len(line)-1)]-line[max(0,i-1)]).normalized()
            e=axis.cross(Vector((0,1,0))).normalized();f=axis.cross(e)
            rows.append([tuple(p+r*(cos(k*pi/5)*e+sin(k*pi/5)*f)*(1+.07*sin(3*k+i*.2))) for k in range(10)])
        return ring_mesh(name,rows,'treeBark')
    limb('Market shade tree · flared trunk',[(0,0,.565),(-.025,.012,.70),(-.055,.048,1.22),(.053,.056,1.96),
         (.078,.015,2.47),(-.025,.067,3.07),(.085,.061,3.63)],[.20,.155,.134,.111,.093,.066,.025])
    palette=['treeShade','treeMid','treeLight','treeTip']
    foliage=[];faces=[];colors=[]
    def leaf(c,a,size,tilt,slot):
        side=Vector((-sin(a),cos(a),0))*size*.34
        along=Vector((cos(a),sin(a),tilt))*size
        start=len(foliage);foliage.extend([tuple(c),tuple(c+.5*along+side),tuple(c+.53*along+Vector((0,0,.04*size))),
                                          tuple(c+along),tuple(c+.5*along-side)])
        faces.extend(tuple(start+j for j in tri) for tri in ((0,2,1),(1,2,3),(2,4,3),(0,4,2)))
        colors.extend([slot,slot,slot,slot])
    for j in range(12):
        a=j*2.399+.10;low=j%3
        height=3.12+.30*low+.14*rng.random()
        extent=.70-.15*low+rng.uniform(-.08,.08)
        start=(.043,.042,2.16+.18*low+.075*(j%4))
        elbow=(extent*.47*cos(a),extent*.47*sin(a),height-.43)
        end=(extent*cos(a),extent*sin(a),height+.15)
        limb('Market shade tree · scaffold',[start,elbow,end],[.063-.006*low,.043,.018])
        for k in range(3):
            direction=a+(k-1)*.96
            tip=(end[0]+.20*cos(direction),end[1]+.20*sin(direction),height+.26+.10*(k==1))
            limb('Market shade tree · fork',[elbow,end,tip],[.026,.015,.005])
            # Asymmetric overlapping layers, a shaded inner crown and sunward sprays.
            center=Vector((x+tip[0],y+tip[1],tip[2]))
            rings=[]
            for r,h in ((.035,-.22),(.22,-.15),(.33,-.03),(.29,.13),(.15,.24),(.035,.265)):
                rings.append([(center.x+r*(1+.15*sin(3*t+j)) *cos(t),center.y+r*.88*sin(t),
                               center.z+h+.039*sin(3*t+j)*min(1,r/.22)) for t in [i*pi/6 for i in range(12)]])
            o=ring_mesh('Market shade tree · crown layer',rings,'treeShade')
            for m in palette[1:]:o.data.materials.append(M[m])
            for poly in o.data.polygons:poly.material_index=0 if poly.normal.z<-.12 else (2 if poly.normal.z>.62 else 1)
            for l in range(45):
                b=rng.uniform(0,2*pi);rad=rng.uniform(.12,.37);hh=rng.uniform(-.13,.21)
                c=center+Vector((rad*cos(b),rad*.84*sin(b),hh))
                leaf(c,b+rng.uniform(-.65,.65),rng.uniform(.060,.134),rng.uniform(-.50,.36),
                     rng.choice((2,2,3)) if hh>.08 else rng.choice((0,1,1,2)))
    o=mesh('Market shade tree · pointed leaf sprays',foliage,faces,palette[0])
    for m in palette[1:]:o.data.materials.append(M[m])
    o.data.polygons.foreach_set('material_index',colors)


for key,color in {
    'lettuceOuter':'#477239','lettuceSpring':'#82A94C',
    'lettuceHeart':'#ADC76A','lettuceRib':'#97B866',
}.items():
    M[key] = material(key,color,.76)
    M[key]['village_live_material'] = True


def salad_leaf(x, y, z, angle, length, width, lift, twist, mat):
    # A raised central rib fades into a blade with cupped, wavy edges.
    along = Vector((cos(angle),sin(angle),0))
    across = Vector((-sin(angle),cos(angle),0))
    origin = Vector((x,y,z))
    rows, columns = 21, 13
    verts, faces, rib = [], [], []
    for i in range(rows):
        progress = i/(rows-1)
        center = origin+length*progress*along+width*.16*sin(pi*progress)*twist*across
        center.z += lift*sin(pi*.85*progress)-.027*progress**4
        rib.append(tuple(center+Vector((0,0,.0009))))
        envelope = .031+.969*sin(pi*progress)**.83
        for j in range(columns):
            u = 2*j/(columns-1)-1
            flutter = sin(5.5*pi*progress+1.4*u+twist)*abs(u)**2
            span = width*envelope*(1+.18*flutter)
            p = center+u*span*across+.028*flutter*progress*along
            p.z += envelope*(.025*u*u+.021*flutter+.012*twist*u-.007*abs(u))
            verts.append(tuple(p))
            if i and j:
                a=len(verts)-1
                faces.append((a-columns-1,a-1,a,a-columns))
    leaf = smooth(mesh('Salad · curled lettuce leaf',verts,faces,mat))
    leaf.modifiers.new('Thin leaf blade','SOLIDIFY').thickness = .0011
    vein=curve('Salad · tapered lettuce rib',rib[:-3],.0017,'lettuceRib',poly=True)
    for i,point in enumerate(vein.data.splines[0].points):
        point.radius=1-.84*i/(len(rib)-4)


def market_salad(x, y, z):
    rng = Random(626)
    colors = ['lettuceOuter','lettuceSpring','lettuceHeart']
    bowl('Picnic table 2 shared salad',x,y,z,.34,'sageDark')
    for layer, count in enumerate((10,7,5)):
        for i in range(count):
            angle = 2*pi*i/count+.9*layer+rng.uniform(-.12,.12)
            distance = (.077,.043,.021)[layer]
            salad_leaf(x+distance*cos(angle),y+distance*sin(angle),z+.047+.026*layer,
                       angle,rng.uniform(.177,.217)-.037*layer,rng.uniform(.045,.072)-.007*layer,
                       rng.uniform(.058,.105),rng.uniform(-1,1),
                       colors[(i+layer)%2] if layer==0 else colors[1+(i%2)])
    for i, angle in enumerate((.40,1.7,2.9,4.18,5.21)):
        distance = .13+.025*sin(i*2.3)
        fruit = uv('Salad · cherry tomato',(x+distance*cos(angle),y+distance*sin(angle),z+.142+.009*cos(i)),
                   (.038,.032,.032), 'tomato' if i%2 else 'red',20,12)
        fruit.rotation_euler.z = angle
