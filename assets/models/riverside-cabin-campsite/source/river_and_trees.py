"""Woodland floor, shallow river ford, bank details and irregular pine crowns."""

from random import Random

GROUND = .065
FORD_Y = -2.02

for key,color in {
    'bankGrass':'#869761','bankEdge':'#716C4C','bankDry':'#96966A',
    'waterDeep':'#4C8691','waterBlue':'#649DA6','waterEdge':'#83B2AB',
    'fordWater':'#9CB8A1','waterWake':'#A8CFCA','waterShade':'#5B9096',
    'wetStone':'#838B81','dryStone':'#ADA990','darkStone':'#797C6C',
    'sedge':'#73854E','sedgeLight':'#9DA761','fern':'#638249',
    'forestDark':'#476341','forestGreen':'#5A7646','forestSun':'#6E8B4E',
    'forestTip':'#839D5A','pineBark':'#785841',
}.items():
    M[key]=material(key,color,.75)
for key in ('waterWake','waterShade','sedge','sedgeLight','fern','forestTip'):
    M[key]['village_live_material'] = True


def channel(y):
    return 2.93+.33*sin(y*.82)+.045*sin(3.3*y+.80)


def channel_edge(y,side):
    width=.58+.057*sin(y*1.8+side*.68)+.030*cos(4.4*y-.60*side)
    return channel(y)+side*width


def ford_mask(y):
    return max(0,1-abs(y-FORD_Y)/.75)**1.5


def water_level(x,y):
    return .030+.004*sin(5.3*y+2*x)+.012*ford_mask(y)


def meadow_bank(y,side):
    # Keep the traversable part of the clearing at its existing height.
    return GROUND+.015*sin(3.9*y+side)*sin(1.9*y)*(1-ford_mask(y))


def stone(name,x,y,base,rx,ry,height,seed,mat='dryStone',turn=None):
    rng = Random(seed)
    n = 10
    direction = rng.uniform(-pi,pi) if turn is None else turn
    shape=[rng.uniform(.85,1.18) for _ in range(n)]
    rings=[]
    for level,radius in ((0,.76),(.21,1),(.62,.91),(.92,.65),(1,.29)):
        row=[]
        for i in range(n):
            a=2*pi*i/n
            u=rx*cos(a)*radius*shape[i]
            v=ry*sin(a)*radius*shape[i]
            z=base+height*(level+level*.079*sin(2*a+seed))
            row.append((x+u*cos(direction)-v*sin(direction),y+u*sin(direction)+v*cos(direction),z))
        rings.append(row)
    return ring_mesh(name,rings,mat,False)


def meadow():
    rounded_slab('Earth diorama base',(0,0,-.13),8.6,7.4,.30,.16,'earth')
    for side in (-1,1):
        yvals=[-3.58+i*7.16/88 for i in range(89)]
        verts=[]
        for y in yvals:
            edge=channel_edge(y,side)
            rise=meadow_bank(y,side)
            limit=4.17*side
            for x,z in [(edge,water_level(edge,y)-.006),(edge+.085*side,rise-.016),
                        (edge+.185*side,rise),(edge*.42+limit*.58,GROUND),(limit,GROUND)]:
                verts.append((x,y,z))
        faces=[]
        for j in range(len(yvals)-1):
            for i in range(4):
                a=j*5+i
                face=(a,a+1,a+6,a+5)
                faces.append(face if side==1 else tuple(reversed(face)))
        obj=mesh('Gently graded meadow bank' if side==-1 else 'Gently graded opposite bank',verts,faces,'bankGrass')
        obj.data.materials.append(M['bankEdge'])
        obj.data.materials.append(M['bankDry'])
        for j,poly in enumerate(obj.data.polygons):
            band=j%4
            poly.material_index=1 if band==0 else (2 if band==1 else 0)


def water_strip():
    along,across=100,12
    verts=[]
    for i in range(along+1):
        y=-3.58+7.16*i/along
        left,right=channel_edge(y,-1)-.023,channel_edge(y,1)+.023
        for j in range(across+1):
            x=left+(right-left)*j/across
            verts.append((x,y,water_level(x,y)))
    faces=[]
    for i in range(along):
        for j in range(across):
            a=i*(across+1)+j
            faces.append((a,a+1,a+across+2,a+across+1))
    water=mesh('Continuous blue river',verts,faces,'waterBlue')
    # Vertex colors keep the pool, edges and shallows continuous in all GLB exports.
    color=water.data.color_attributes.new(name='WaterTint',type='FLOAT_COLOR',domain='POINT')
    deep,base,edge,ford=[Vector(M[key].diffuse_color) for key in ('waterDeep','waterBlue','waterEdge','fordWater')]
    mids=[deep.lerp(base,i/46) for i in range(47)]
    for i,point in enumerate(color.data):
        u=i%(across+1)/across
        x,y,_=verts[i]
        shallow=abs(2*u-1)**3.1
        middle=mids[round(23+22*sin(1.8*y+.8*x))]
        point.color=tuple(middle.lerp(edge,shallow*.76).lerp(ford,ford_mask(y)*.78))
    water.data.materials.clear()
    mat=material('Water with blue-green shallows', '#FFFFFF', .48)
    mat['village_live_material']=True
    tree=mat.node_tree
    tint=tree.nodes.new('ShaderNodeVertexColor')
    tint.layer_name=color.name
    tree.links.new(tint.outputs['Color'],tree.nodes.get('Principled BSDF').inputs['Base Color'])
    water.data.materials.append(mat)
    smooth(water)


def stream_wakes():
    rng=Random(192)
    verts, faces, slots=[],[],[]
    def surface_mark(points,width,slot):
        start=len(verts)
        for i,(x,y) in enumerate(points):
            xx,yy=points[min(i+1,len(points)-1)]
            a,b=points[max(i-1,0)]
            tangent=Vector((xx-a,yy-b)).normalized()
            r=width*(.08+.92*sin(pi*i/(len(points)-1)))
            for sign in (-1,1):
                u,v=x+sign*tangent.y*r,y-sign*tangent.x*r
                verts.append((u,v,water_level(u,v)+.0011))
        for j in range(len(points)-1):
            i=start+2*j
            faces.append((i,i+1,i+3,i+2))
            slots.append(slot)
    for i in range(43):
        y=rng.uniform(-3.46,3.42)
        x=channel(y)+rng.uniform(-.42,.42)
        leng=rng.uniform(.085,.31)
        arc=rng.uniform(.013,.031)
        points=[(x+arc*sin(pi*j/14)+.055*leng*j/14,y+leng*(j/14-.5)) for j in range(15)]
        surface_mark(points,rng.uniform(.0028,.009),int(i%4==0))
    for n in range(29):
        y=rng.uniform(-3.45,3.45)
        if abs(y-FORD_Y)<.44:
            continue
        side=-1 if n%2 else 1
        x=channel_edge(y,side)+rng.uniform(-.024,.09)*side
        rx,ry=rng.uniform(.047,.14),rng.uniform(.073,.183)
        stone('Embedded stream cobble',x,y,.019,rx,ry,rng.uniform(.046,.109),n,
              ('wetStone','dryStone','darkStone')[n%3])
        radius=max(rx,ry)*1.13
        points=[(x+side*radius*cos(a),y+radius*sin(a)) for a in (.10+pi*.89*j/18 for j in range(19))]
        # Keep only the wet arc. Ground-side stones do not get floating ripples.
        arc=[(u,v) for u,v in points if channel_edge(v,-1)<u<channel_edge(v,1)]
        if len(arc)>4:
            surface_mark(arc,.004,0)
    for i,u in enumerate((.07,.30,.55,.79,.96)):
        y=FORD_Y+.043*sin(i*2.9)
        left,right=channel_edge(y,-1),channel_edge(y,1)
        x=left+(right-left)*u
        stone('Shallow ford stepping stone',x,y,.017,.128+i%2*.030,.215-i%2*.031,
              .069+i%2*.013,266+i,'dryStone',.18+sin(i)*.20)
        arc=[(x+.13*cos(a),y-.13+.190*sin(a)) for a in (pi+pi*j/20 for j in range(21))]
        surface_mark(arc,.006,0)
    ripples=mesh('Flow lines and curved wakes',verts,faces,'waterWake')
    ripples.data.materials.append(M['waterShade'])
    ripples.data.polygons.foreach_set('material_index',slots)


def woodland_pine(name,x,y,height,seed,spread=1):
    rng=Random(seed)
    root=Vector((x,y,GROUND))
    lean=Vector((rng.uniform(-.15,.15),rng.uniform(-.16,.16),0))
    trunk=[]
    for t,r in [(0,.155),(.045,.100),(.38,.070),(.70,.044),(1,.012)]:
        c=root+t*lean+Vector((0,0,t*height))
        trunk.append([tuple(c+Vector((r*cos(a),r*sin(a),0))) for a in (2*pi*i/12 for i in range(12))])
    ring_mesh(name+' flared pine trunk',trunk,'pineBark')
    for tier in range(6):
        t=tier/6
        z=height*(.26+.12*tier)
        radius=height*(.239-.032*tier)*spread
        n=40
        phase=rng.uniform(0,2*pi)
        layers=[]
        for r,dz,waves in ((.17,-.050,0),(.70,-.084,1),(1,0,1),(.57,.20,.4),(.06,.37,0)):
            row=[]
            for i in range(n):
                a=2*pi*i/n
                lobes=.20*cos(5*a+phase)+.13*sin(9*a+1.4*phase)+.058*cos(17*a+phase)
                rr=radius*r*(1+waves*lobes)
                droop=waves*(.04*cos(5*a+phase)+.034*sin(11*a))
                row.append(tuple(root+lean*(t+.28)+Vector((rr*cos(a),rr*sin(a),z+height*dz*.72+droop))))
            layers.append(row)
        bough=ring_mesh(name+' alternating evergreen bough',layers,'forestDark',False)
        for ma in ('forestGreen','forestSun','forestTip'):
            bough.data.materials.append(M[ma])
        for poly in bough.data.polygons:
            poly.material_index=0 if poly.normal.z<-.32 else (1 if poly.normal.z<.18 else 2 if poly.normal.z<.75 else 3)
            poly.use_smooth=poly.normal.z>=.03


def groundcover():
    rng=Random(376)
    verts,faces,slots=[],[],[]
    def leaf(center,angle,length,width,lift,slot):
        axis=Vector((cos(angle),sin(angle),0))
        side=Vector((-sin(angle),cos(angle),0))
        mid=center+axis*(length*.48)+Vector((0,0,lift*.83))
        end=center+axis*length+Vector((0,0,lift))
        start=len(verts)
        verts.extend(map(tuple,(center,mid+side*width,mid+Vector((0,0,.011)),mid-side*width,end)))
        faces.extend((start+i,start+j,start+k) for i,j,k in ((0,2,1),(0,3,2),(2,4,1),(3,4,2)))
        slots.extend([slot]*4)
    for i in range(76):
        side=(-1,1)[i%2]
        y=rng.uniform(-3.45,3.46)
        x=channel_edge(y,side)+rng.uniform(.101,.32)*side
        if x>4.08 or abs(y-FORD_Y)<.52:
            continue
        for _ in range(rng.randint(3,5)):
            leaf(Vector((x,y,meadow_bank(y,side)-.037)),rng.uniform(0,2*pi),
                 rng.uniform(.06,.16),rng.uniform(.006,.015),rng.uniform(.071,.158),i%2)
    for x,y in ((-3.79,1.94),(-3.81,2.76),(-3.55,3.32),(-.21,3.13),
                (.69,3.19),(1.48,3.29),(-3.32,-3.42),(3.98,2.91)):
        for i in range(11):
            angle=2*pi*i/11
            origin=Vector((x,y,GROUND-.007))
            leaf(origin,angle,.16+i%3*.040,.017,.11+i%3*.032,2)
            for j in range(2):
                place=origin+Vector((.07*cos(angle),.07*sin(angle),.05+.031*j))
                leaf(place,angle+(-.8 if j%2 else .8),.083,.019,.067,2)
    obj=mesh('Sedges and fern fronds in small bank clusters',verts,faces,'sedge')
    for name in ('sedgeLight','fern'):
        obj.data.materials.append(M[name])
    obj.data.polygons.foreach_set('material_index',slots)
