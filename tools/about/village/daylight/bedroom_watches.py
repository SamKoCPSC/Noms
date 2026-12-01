"""Build the six Crumb & Cozy watches in millimeters in their own dial planes."""
from math import atan2, ceil, cos, hypot, pi, radians, sin, tau
from pathlib import Path

ARTWORK = Path(__file__).resolve().parents[4] / 'assets/models/terraced-village/daylight/source/watch-dials.png'
# Case radius, printed dial boundary, and bracelet construction in box order.
DESIGNS = (
    ('Blue bezel diver', 28.2, 188/246, 'three-link'),
    ('Blue integrated chronograph', 26.8, 231/246, 'integrated'),
    ('Glacier chronograph', 27.8, 204/246, 'stepped'),
    ('Green compass field watch', 26.4, 210/246, 'leather'),
    ('White wave diver', 28.5, 189/246, 'five-link'),
    ('Ivory panda chronograph', 27.5, 202/246, 'three-link'),
)


def circle(radius, count=64):
    return [(radius*cos(i*tau/count), radius*sin(i*tau/count)) for i in range(count)]


def rectangle(cx, cy, width, height, corner):
    x, y = width/2, height/2
    return [(cx+u, cy+v) for u,v in ((-x+corner,-y),(x-corner,-y),(x,-y+corner),
             (x,y-corner),(x-corner,y),(-x+corner,y),(-x,y-corner),(-x,-y+corner))]


class WatchMesh:
    """Accumulate bevel profiles, bracelet links and hands in a single editable mesh."""
    def __init__(self):
        self.vertices = []
        self.faces = []
        self.finishes = []

    def ring(self, points):
        start=len(self.vertices)
        self.vertices.extend(points)
        return list(range(start, len(self.vertices)))

    def face(self, indices, finish):
        self.faces.append(indices)
        self.finishes.append(finish)

    def connect(self, bottom, top, finish):
        for i in range(len(bottom)):
            j=(i+1)%len(bottom)
            self.face((bottom[i],bottom[j],top[j],top[i]),finish)

    def solid(self, rings, sides, cap=None):
        bottom = self.ring(rings[0])
        self.face(bottom[::-1],sides[0])
        for coords, finish in zip(rings[1:],sides):
            top=self.ring(coords)
            self.connect(bottom,top,finish)
            bottom=top
        self.face(bottom,sides[-1] if cap is None else cap)

    def plate(self, outline, z, thickness, finish):
        self.solid([[(x,y,level) for x,y in outline] for level in (z,z+thickness)],[finish])

    def build(self, name, materials):
        import bpy
        mesh=bpy.data.meshes.new(name)
        mesh.from_pydata(self.vertices,[],self.faces)
        for material in materials:
            mesh.materials.append(material)
        for face,finish in zip(mesh.polygons,self.finishes):
            face.material_index=finish
        mesh.update()
        return mesh


STEEL, POLISH, DARK, LUME, GOLD, BLUE, RED, LEATHER, THREAD = range(9)


def case_and_lugs(body, i, r, style):
    if style in ('integrated','stepped'):
        # Broad shoulders, sloping flanks and flat, integrated end links.
        outline = [(-16,-34),(16,-34),(24,-23),(r+1,-5),(r+1,5),(24,23),(16,34),
                   (-16,34),(-24,23),(-r-1,5),(-r-1,-5),(-24,-23)]
    else:
        outline=circle(r+.35)
        for sx in (-1,1):
            for sy in (-1,1):
                lug=[(sx*x,sy*y) for x,y in ((9,19),(21,15),(19,28),(17,35),(13,35),(12,27))]
                if sx*sy<0: lug.reverse()
                body.solid([[(x,y,-12) for x,y in lug],[(x,y,-5-max(0,abs(y)-23)*.30) for x,y in lug]],
                           [POLISH],STEEL)
    body.solid([[(x*scale,y*scale,z) for x,y in outline] for scale,z in
                ((.89,-14),(.99,-10),(1,-4),(.96,-2))],[POLISH,STEEL,POLISH],STEEL)
    # The metal lip and coin-edge / scalloped side are visible below the insert.
    rings=[]
    for z,scale in ((-3,1),(-2,1.018),(.7,1.018),(1.35,.99)):
        row=[]
        for n in range(120):
            a=tau*n/120
            tooth=0.
            if i==0:
                tooth=.23*(n%2)
            elif i==4:
                tooth=.55*(1+cos(12*a))/2
            rr=(r*scale-tooth)
            row.append((rr*cos(a),rr*sin(a),z))
        rings.append(row)
    body.solid(rings,[POLISH,STEEL,POLISH])
    # Only the rim surrounds the printed insert. Recess the center of the cap.
    top=body.faces.pop()
    body.finishes.pop()
    inset=body.ring([(r*.965*cos(n*tau/120),r*.965*sin(n*tau/120),1.15) for n in range(120)])
    body.connect(top,inset,POLISH)
    bed=body.ring([(r*.964*cos(n*tau/120),r*.964*sin(n*tau/120),-.9) for n in range(120)])
    body.connect(inset,bed,STEEL)
    body.face(bed,STEEL)


def controls(body, i, r):
    def knob(angle, length, radius, fluted):
        a=radians(angle)
        rings=[]
        for distance,scale in ((-.8,.7),(.9,.77),(1.2,1),(length-.6,1),(length,.88)):
            ring=[]
            for j in range(48):
                t=tau*j/48
                cross=radius*scale*(.91 if fluted and j%2 else 1)
                axial=r+distance
                tangent=cross*cos(t)
                ring.append((axial*cos(a)-tangent*sin(a),axial*sin(a)+tangent*cos(a),-5.5+cross*sin(t)))
            rings.append(ring)
        body.solid(rings,[STEEL,POLISH,STEEL,POLISH],POLISH)
    knob(0,5.8,3.65,True)
    if i in (1,2,5):
        knob(33,4.7,2.6,False)
        knob(-33,4.7,2.6,False)
    elif i==3:
        knob(-40,5.1,2.85,True)
    elif i==4:
        knob(148,4.1,2.95,True)


def bracelet(body, style):
    # Cross section of the suede roll. Distance along this line sets an even link pitch at the bend.
    route=[(26,-10),(35,-12.9),(51,-14.1),(66,-14.7),(77,-16.2),(85,-18.3),(89,-20.6),
           (91.4,-25.5),(91.7,-39),(91.6,-52),(90.6,-61),(87,-67),(80,-70.5)]
    lengths=[0.]
    for (y,z),(yy,zz) in zip(route,route[1:]):
        lengths.append(lengths[-1]+hypot(yy-y,zz-z))

    def point(x,s,offset,side):
        seg=next((i for i in range(len(route)-1) if s<=lengths[i+1]),len(route)-2)
        y,z=route[seg]
        dy,dz=route[seg+1][0]-y,route[seg+1][1]-z
        f=(s-lengths[seg])/(lengths[seg+1]-lengths[seg])
        a=atan2(dz,dy)
        return (x,side*(y+dy*f-offset*sin(a)),z+dz*f+offset*cos(a))

    for side in (-1,1):
        def tile(cx, s, w, h, depth, level, finish, chamfer):
            rings=[]
            for scale,offset in ((.95,level-depth),(1,level-.42),(.93,level)):
                xy=rectangle(cx,s,w*scale,h*scale,min(chamfer,.22*w,.22*h))
                coords=[point(x,y,offset,side) for x,y in xy]
                if side<0: coords.reverse()
                rings.append(coords)
            body.solid(rings,[finish,POLISH if finish in (STEEL,POLISH) else finish],finish)

        if style=='leather':
            # Continuous curved strap with raised scale ridges and two rows of saddle stitches.
            strips=[]
            for k in range(39):
                s=lengths[-1]*k/38
                w=15.5-3.2*min(1,s/55)
                cross=[(-w,-1.9),(w,-1.9),(w,.25),(w-1.4,1.2),(0,1.65),(-w+1.4,1.2),(-w,.25)]
                ring=body.ring([point(x,s,h,side) for x,h in cross])
                if strips:
                    a,b=(strips[-1],ring) if side<0 else (ring,strips[-1])
                    body.connect(a,b,LEATHER)
                strips.append(ring)
            body.face(strips[0][::-1] if side<0 else strips[0],LEATHER)
            body.face(strips[-1] if side<0 else strips[-1][::-1],LEATHER)
            for n in range(ceil(lengths[-1]/5)-1):
                s=3+n*5
                w=15.5-3.2*min(1,s/55)
                for x in (-w+2,w-2):
                    tile(x,s,.54,2.9,.35,1.45,THREAD,.16)
            for n in range(1,int(lengths[-1]/9)):
                s=n*9
                w=15.5-3.2*min(1,s/55)
                # Unequal scales on either side of an offset spine.
                split=sin(n*1.8)*2
                for left,right in ((-w+3,split-.3),(split+.3,w-3)):
                    tile((left+right)/2,s,right-left,8,.65,1.97,LEATHER,1.4)
            continue
        pitch=9.0 if style in ('integrated','stepped') else 8.1
        count=ceil(lengths[-1]/pitch)
        pitch=lengths[-1]/count
        for n in range(count):
            s=(n+.5)*pitch
            w=33-5.4*min(1,s/54)
            if style=='integrated':
                tile(0,s,w,pitch-.28,2.7,1.5,STEEL,.9)
                tile(0,s+1.2,w*.52,pitch*.68,1,2.15,STEEL,.6)
            elif style=='stepped':
                tile(0,s,w,pitch-.35,2.7,1.5,STEEL,1.1)
                tile(0,s+.9,w*.46,pitch*.82,1,2.30,STEEL,.9)
            else:
                spans=(.29,.42,.29) if style=='three-link' else (.24,.085,.35,.085,.24)
                left=-w/2
                for j,frac in enumerate(spans):
                    inner=j==len(spans)//2
                    slim=style=='five-link' and j in (1,3)
                    width=frac*w
                    tile(left+width/2,s+(1.35 if inner else 0),width-.25,pitch-.38,
                         2.6,2 if inner else 1.5,POLISH if slim else STEEL,.7)
                    left+=width


def hands(body, i, r):
    def rotated(points, angle):
        a=radians(angle)
        return [(x*cos(a)+y*sin(a),y*cos(a)-x*sin(a)) for x,y in points]
    edge=GOLD if i==3 else DARK if i in (0,4,5) else POLISH
    for length,width,a,z in ((r*.55,2.2,-56,1.45),(r*.77,1.5,53,2.05)):
        if i==4:
            # Open sword hands. The minute track and dial waves show through the slot.
            outer=[(-width,-2.1),(width,-2.1),(width*1.42,length*.76),(0,length),(-width*1.42,length*.76)]
            inner=[(-width*.48,1.6),(width*.48,1.6),(width*.76,length*.73),(0,length*.86),(-width*.76,length*.73)]
            for j,p in enumerate(outer):
                k=(j+1)%len(outer)
                body.plate(rotated([p,outer[k],inner[k],inner[j]],a),z,.43,edge)
            body.plate(rotated([(-width,length*.75),(width,length*.75),(0,length*.93)],a),z+.45,.12,LUME)
        elif i==0:
            # Broad, square-ended luminous batons inside blued outlines.
            tip=length*.88
            p=[(-width*.5,-2.1),(width*.5,-2.1),(width,length*.26),(width,tip),
               (0,length),(-width,tip),(-width,length*.26)]
            body.plate(rotated(p,a),z,.45,edge)
            inset=rectangle(0,length*.59,width*1.25,length*.51,.22)
            body.plate(rotated(inset,a),z+.46,.1,LUME)
        elif i==3 and z<2:
            # Cathedral hour hand with a divided luminous lozenge.
            p=[(-.65,-2),(.65,-2),(.75,length*.32),(2.45,length*.55),
               (1.45,length*.78),(0,length),(-1.45,length*.78),(-2.45,length*.55),(-.75,length*.32)]
            body.plate(rotated(p,a),z,.45,GOLD)
            for k in (-1,1):
                pane=[(.16*k,length*.39),(1.8*k,length*.56),(.16*k,length*.79)]
                if k<0: pane.reverse()
                body.plate(rotated(pane,a),z+.46,.10,LUME)
        else:
            points=[(-width*.52,-2.5),(width*.52,-2.5),(width,length*.36),(width*.73,length*.79),
                    (0,length),(-width*.73,length*.79),(-width,length*.36)]
            body.plate(rotated(points,a),z,.43,edge)
            inset=[(-width*.53,length*.31),(width*.53,length*.31),(width*.43,length*.76),
                   (0,length*.90),(-width*.43,length*.76)]
            body.plate(rotated(inset,a),z+.44,.10,LUME)
    second_angle=(249,213,2,245,206,0)[i]
    body.plate(rotated([(-.27,-r*.23),(.27,-r*.23),(.21,r*.88),(-.21,r*.88)],second_angle),
               2.70,.18,BLUE if i==0 else GOLD if i==3 else DARK)
    if i==0:
        body.plate(rotated(rectangle(0,r*.72,1.72,2.4,.32),second_angle),2.88,.15,BLUE)
        body.plate(rotated(rectangle(0,r*.72,1.02,1.68,.20),second_angle),3.04,.06,LUME)
    elif i==4:
        body.plate(rotated([(-.38,r*.72),(.38,r*.72),(.22,r*.88),(-.22,r*.88)],second_angle),2.9,.08,RED)
    body.plate(circle(1.0,24),2.82,.32,edge)


def printed_face(index, radius, boundary, ink):
    m=WatchMesh()
    outer=radius*.971
    rings=[]
    for scale,z in ((boundary,0),(boundary+.014,1.07),(1,1.2)):
        rings.append(m.ring([(x,y,z) for x,y in circle(outer*scale,120)]))
    m.face(rings[0],0)
    for low,high in zip(rings,rings[1:]):
        m.connect(high,low,0)
    mesh=m.build(DESIGNS[index][0]+' · printed face and bezel',[ink])
    uv=mesh.uv_layers.new(name='UVMap')
    for loop in mesh.loops:
        x,y,_=mesh.vertices[loop.vertex_index].co
        uv.data[loop.index].uv=((index%3+.5+x/outer*246/512)/3,
                                (1-index//3+.5+y/outer*246/512)/2)
    return mesh


def install_watches(room, parts, placement, finish):
    import bpy
    from mathutils import Matrix

    materials = [finish('Watch · '+name,color,metal,rough) for name,color,metal,rough in (
        ('satin steel',(.65,.70,.74),.65,.37),('polished steel',(.80,.85,.89),.8,.21),
        ('charcoal',(.032,.043,.054),.38,.35),('luminous ivory',(.86,.89,.78),.10,.48),
        ('champagne',(.70,.51,.20),.67,.32),('blued steel',(.034,.18,.33),.54,.29),
        ('vermilion',(.64,.049,.032),.1,.43),('espresso leather',(.075,.036,.027),.01,.52),
        ('saddle thread',(.24,.135,.080),.01,.67))]
    for mat in materials: mat['village_live_material']=True
    ink=finish('Watch · six printed dials',(.9,.9,.9),.025,.57)
    ink.node_tree.nodes.get('Principled BSDF').inputs['Specular IOR Level'].default_value=.19
    ink['village_live_material']=True
    tex=ink.node_tree.nodes.new('ShaderNodeTexImage')
    tex.image=bpy.data.images.load(str(ARTWORK))
    tex.image.pack()
    ink.node_tree.links.new(tex.outputs['Color'],ink.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
    originals=dict((name,obj) for name,obj in parts if name.endswith(' dial'))
    for i,(name,r,boundary,style) in enumerate(DESIGNS):
        dial=originals[f'Watch box collector watch {i+1} dial']
        pose=placement @ Matrix.Translation(dial.matrix_world.translation) @ Matrix.Scale(.001,4)
        dial.data=printed_face(i,r,boundary,ink)
        for modifier in list(dial.modifiers):
            dial.modifiers.remove(modifier)
        dial.matrix_world=pose
        body=WatchMesh()
        case_and_lugs(body,i,r,style)
        controls(body,i,r)
        bracelet(body,style)
        hands(body,i,r*.971*boundary)
        item=bpy.data.objects.new('Watch · '+name,body.build(name,materials))
        room.objects.link(item)
        item.matrix_world=pose
        item['bake_group']='collection'
        dial['bake_group']='collection'
