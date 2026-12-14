"""Export the linked village exteriors. See assets/models/village-exteriors/README.md."""
import argparse
import json
import math
import random
import subprocess
import sys
import tempfile
from pathlib import Path

import bpy
from math import cos, sin, pi
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[3]
LAYOUT = json.loads((ROOT / 'assets/about/village/layout.json').read_text())
SOURCES = ROOT / 'assets/models/village-exteriors'
MASTER = SOURCES / 'village-exteriors.blend'
# Paint, joinery, roof, ridge height and raised lettering.
STYLES = {
    'kitchen': ('fff0d9','517962','db5038',3,'TEST KITCHEN'),
    'library': ('b44c35','342e35','343849',0,'LIBRARY'),
    'bedroom': ('6687a6','efbb82','85395c',4.6,''),
    'supermarket': ('acbe85','385c47','f6b539',0,'PANTRY'),
    'office': ('294e91','edac64','364766',2.3,'BITES & BYTES'),
    'corporate-office': ('efe8cb','34766b','599387',0,'LUNCHROOM LAB'),
    'brick-kitchen': ('ab5035','302930','323441',3.4,'SECOND HELPINGS'),
    'bakery': ('ffbdaa','699bb4','e98474',0,'RISE & NOMS'),
    'social-kitchen': ('de724e','555f39','ae4933',0,'THE SLOW SIMMER'),
}
OAK, DARK, GOLD, MILK = 'bc7843','302832','ffc666','fff1d4'
rng = random.Random(73)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0


def save_scene(path, root=None):
    # Frame the facade when opening a single building, or the full site for the master.
    for area in bpy.context.screen.areas:
        if area.type == 'VIEW_3D':
            view = area.spaces.active
            view.shading.color_type = 'VERTEX'
            view.overlay.show_extras = False
            region = view.region_3d
            region.view_distance = 27 if root else 115
            if root:
                region.view_location = root.location + Vector((0,0,5))
                direction = root.rotation_euler.to_matrix() @ Vector((-6,24,-8))
                region.view_rotation = direction.to_track_quat('-Z','Y')
    bpy.ops.wm.save_as_mainfile(filepath=str(path), compress=True, relative_remap=False)


def paint_material():
    material = bpy.data.materials.new('Paint and timber')
    material.use_nodes = True
    nodes = material.node_tree.nodes
    paint = nodes.new('ShaderNodeVertexColor')
    paint.layer_name = 'Paint'
    material.node_tree.links.new(paint.outputs[0], nodes.get('Principled BSDF').inputs[0])
    return material


class Part:
    """Local drawing coordinates are right, up, outward. Blender uses Z up."""
    def __init__(self, name, parent, pivot=0):
        self.name, self.parent, self.pivot = name, parent, pivot
        self.points, self.faces, self.colors = [], [], []

    def mesh(self, color, points, faces):
        offset = len(self.points)
        rgb = [((int(color[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4)]
        for x,y,z in points:
            self.points.append((x,-z,y-self.pivot))
            self.colors.append((*rgb,1))
        self.faces.extend(tuple(offset+i for i in face) for face in faces)

    def prism(self, color, outline, z, depth):
        n = len(outline)
        self.mesh(color, [(x,y,z+d) for d in (-depth/2,depth/2) for x,y in outline],
                  [tuple(reversed(range(n))), tuple(range(n,2*n))] +
                  [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])

    def box(self, color, x,y,z, width,height,depth, angle=0):
        self.prism(color, [(x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle))
                           for u,v in [(-width/2,-height/2),(width/2,-height/2),
                                       (width/2,height/2),(-width/2,height/2)]], z,depth)

    def disc(self, color, x,y,z, radius, depth=.12, count=24):
        self.prism(color, [(x+radius*cos(2*pi*i/count),y+radius*sin(2*pi*i/count))
                           for i in range(count)], z,depth)

    def line(self, color, a,b,z, width=.1, depth=.12):
        x,y = a
        u,v = b
        self.box(color,(u+x)/2,(v+y)/2,z,math.hypot(u-x,v-y)+.025,width,depth,math.atan2(v-y,u-x))

    def label(self, text, x,y,z, width):
        font = bpy.data.curves.new(text,'FONT')
        font.body, font.align_x, font.align_y = text,'CENTER','CENTER'
        font.resolution_u, font.extrude = 3,.05
        obj = bpy.data.objects.new(text,font)
        collection.objects.link(obj)
        bpy.context.view_layer.update()
        scale = min(1.22,width/obj.dimensions.x)
        mesh = obj.to_mesh()
        self.mesh(MILK,[(x+v.co.x*scale,y+v.co.y*scale,z+v.co.z) for v in mesh.vertices],
                  [tuple(p.vertices) for p in mesh.polygons])
        obj.to_mesh_clear()
        bpy.data.objects.remove(obj,do_unlink=True)
        bpy.data.curves.remove(font)

    def finish(self):
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.points,[],self.faces)
        attr = mesh.color_attributes.new(name='Paint',type='BYTE_COLOR',domain='POINT')
        attr.data.foreach_set('color',[c for rgba in self.colors for c in rgba])
        mesh.materials.append(material)
        obj = bpy.data.objects.new(self.name,mesh)
        obj.parent = self.parent
        obj.location.z = self.pivot
        collection.objects.link(obj)


def badge(part, kind, x,y,z):
    part.disc(DARK,x,y,z,.94)
    part.disc(GOLD,x,y,z+.08,.86)
    part.disc('733c32',x,y,z+.15,.77)
    z += .27
    def stroke(*points):
        for a,b in zip(points,points[1:]):
            part.line(GOLD,(x+a[0],y+a[1]),(x+b[0],y+b[1]),z,.075)
    if kind == 'library':
        part.disc(MILK,x,y,z,.72)
        for i in range(12):
            t = i*pi/6
            part.box(DARK,x+.61*cos(t),y+.61*sin(t),z+.08,.11,.04,.04,t)
        part.line(DARK,(x-.32,y+.18),(x,y),z+.1,.06)
        part.line(DARK,(x,y),(x+.32,y+.37),z+.1,.06)
    elif kind == 'office':
        for i,w in enumerate([3,5,5,4,3]):
            part.box(GOLD,x+(.12 if i==3 else 0),y+(i-2)*.23,z,w*.23,.232,.1)
        for u,v in [(-1,0),(0,1),(1,-1)]:
            part.box(DARK,x+.23*u,y+.23*v,z+.07,.16,.16,.08)
    elif kind == 'kitchen':
        stroke((0,-.57),(0,.54))
        for s in [-1,1]:
            stroke((0,-.12),(.28*s,.21),(.22*s,.48),(0,.54))
    elif kind == 'supermarket':
        stroke((-.55,.1),(.55,.1),(.4,-.4),(-.4,-.4),(-.55,.1))
        for s in [-1,1]:
            stroke((.32*s,.1),(.12*s,.45))
            stroke((.16*s,0),(.13*s,-.27))
    elif kind == 'brick-kitchen':
        part.disc('df844c',x-.1,y-.1,z,.39)
        part.disc('613225',x-.1,y-.1,z+.08,.29)
        stroke((.14,.14),(.48,.48))
    elif kind == 'bakery':
        for i in range(-2,3):
            part.box(GOLD,x+i*.21,y+.14-.075*i*i,z,.19,.5-.09*abs(i),.17,-i*.42)
    else:
        stroke((-.39,.1),(-.32,-.33),(.32,-.33),(.39,.1),(-.39,.1))
        if kind == 'social-kitchen':
            stroke((-.48,.18),(0,.28),(.48,.18))
            stroke((-.08,.38),(.08,.38))
        else:
            stroke((.39,.05),(.56,.04),(.53,-.14),(.37,-.17))
            for i in [-.14,.12]:
                stroke((i,.23),(i-.06,.36),(i,.5))


def build(index, stop):
    global collection, material
    material = paint_material()
    kind = stop['id']
    wall, trim, roof, pitch, title = STYLES[kind]
    walk = LAYOUT['walk']['stops'][index]
    cx,base,cz = walk['position']
    a = walk['yaw']
    s,f = walk['halfSize']
    tx,threshold,tz = LAYOUT['walk']['entrances'][index]['threshold']
    floor = threshold-base
    door = (tx-cx)*cos(a)-(tz-cz)*sin(a)
    sign = 1 if door>0 else -1
    entry = min(1.65,s-abs(door)-.45)
    l,r = door-entry,door+entry
    h = max(7.1,stop['box']['max'][1]-base+.08)
    top = h-2.08
    collection = bpy.data.collections.new(stop['title'])
    bpy.context.scene.collection.children.link(collection)
    root = bpy.data.objects.new(kind,None)
    collection.objects.link(root)
    root.location = cx,-cz,base
    root.rotation_euler.z = a
    root['door'] = door
    root['entry'] = entry
    plinth = Part(kind+'-base',root)
    for color,y,height in [('93512e',floor-.47,.7),('e5ae75',floor-.06,.12)]:
        plinth.box(color,sign*(s+.28),y,0,.94,height,2*f)
        for u,v in [(-s,l),(r,s)]:
            plinth.box(color,(u+v)/2,y,f+.28,v-u,height,.96)
    plinth.finish()
    w = Part(kind+'-walls',root,floor)
    b = w.box
    brick = kind in ('brick-kitchen','library')
    home = kind=='bedroom'
    studio = kind=='office'
    start,end = (-s+.57,l-.64) if sign>0 else (r+(.64 if not studio else 1.78),s-.57)
    mid,span = (start+end)/2,end-start
    bottom = 2.2 if home else 1.55
    # Build solids around the openings so both sides are finished in Explore.
    def panel(u,v,low,high):
        b(wall,(u+v)/2,(low+high)/2,f,v-u,high-low,.29)
        if brick:
            for row in range(int((high-low)/.4)):
                x = u+.48*(row%2)
                while x<v-.16:
                    length = min(v-x,.95)
                    b(rng.choice([wall,'ba5940','a54532','cb6749']),x+length/2,low+row*.4+.2,f+.15,length-.035,.36,.07)
                    x += .95
    panel(-s,s,top,h)
    panel(start,end,floor,bottom)
    for u,v in [(-s,min(start,l)),(min(end,r),max(start,l)),(max(end,r),s)]:
        panel(u,v,floor,top)
    b(wall,sign*s,(floor+h)/2,0,.28,h-floor,2*f)
    # Recessed side bays, vertical battens and a continuous masonry skirt.
    b(trim,sign*(s+.14),floor+.23,0,.22,.46,2*f)
    for j in range(4):
        z = f*(j-1.5)/2
        b(trim,sign*(s+.16),h*.54,z,.12,h*.59,f*.39)
        b(wall,sign*(s+.23),h*.54,z,.08,h*.54,f*.36)
        for k in range(-2,3):
            b(OAK if studio else trim,sign*(s+.29),h*.54,z+k*f*.061,.1,h*.54,.075)
    for x in [l,r]:
        b(trim,x,(floor+top)/2,f+.05,.22,top-floor,.57)
        b(GOLD,x,top-.28,f+.06,.3,.12,.65)
        b(DARK,x,floor+.22,f,.32,.44,.6)
    b(trim,door,top,f+.08,2*entry+.35,.23,.64)
    if studio:
        for i in range(6):
            b(OAK,r+.32+i*.24,(floor+h)/2,f+.25,.13,h-floor,.37)
    bays = 2 if kind=='library' else 1
    for j in range(bays):
        width = span/bays
        x = start+width*(j+.5)
        radius = width*.49 if brick else 1.15 if kind=='bakery' else .18
        for side in (-1,1):
            edge = x+side*width/2
            b(trim,edge,(bottom+top-radius)/2,f,.16,top-radius-bottom,.48)
            center = edge-side*radius
            for k in range(12):
                def arc(i):
                    return center+side*radius*cos(i*pi/24),top-radius+radius*sin(i*pi/24)
                p,q = arc(k),arc(k+1)
                outline = [p,q,(q[0],top+.01),(p[0],top+.01)]
                w.prism(wall,outline if side>0 else outline[::-1],f,.3)
                w.line(trim,p,q,f,.18,.46)
        b(trim,x,top,f,width-2*radius,.18,.46)
        b(OAK,x,bottom,f+.12,width+.25,.22,.72)
        bars = 3 if brick or home else 4
        for k in range(1,bars):
            b(trim,x+width*(k/bars-.5),(bottom+top)/2,f,.105,top-bottom,.21)
        b(trim,x,top-min(radius+.38,1.55),f,width,.11,.21)
    if home:
        w.disc(trim,mid,h-1,f+.23,.9)
        w.disc(DARK,mid,h-1,f+.31,.76)
        w.disc('ffdb87',mid,h-1,f+.39,.63)
        for angle in [0,pi/2]:
            b(OAK,mid,h-1,f+.48,1.34,.07,.1,angle)
    else:
        b(trim,mid,h-1,f+.21,span,1.44,.25)
        for y in [h-1.65,h-.35]:
            b(GOLD,mid,y,f+.36,span-.12,.045,.045)
        w.label(title,mid,h-1,f+.4,span-.54)
        badge(w,kind,door,h-1,f+.26)
    for x in [l-.32,r+.32]:
        b(DARK,x,3.8,f+.25,.31,1.23,.37)
        b('ffe69b',x,3.8,f+.46,.22,.91,.14)
        for y in (3.3,4.3):
            b(GOLD,x,y,f+.42,.35,.08,.31)
    if kind in ('supermarket','bakery','social-kitchen'):
        for i in range(17):
            x = start+span*(i+.5)/17
            color = (trim if kind=='social-kitchen' else roof) if i%2==0 else MILK
            b(color,x,top-.14,f+.68,span/17+.01,.15,1.23)
            b(color,x,top-.31,f+1.25,span/17+.01,.33,.12)
            w.disc(color,x,top-.45,f+1.25,span/34)
    # Slatted planter, mixed foliage and clusters of flowers.
    for offset in (-.25,.25):
        x = mid+offset*span
        length = span*.42
        b(OAK,x,floor+.31,f+.5,length,.62,.79)
        for y in (.13,.55):
            b('784628',x,floor+y,f+.51,length+.08,.08,.84)
        for k in range(13):
            u = x+length*(k-6)/14
            y = floor+rng.uniform(.68,.93)
            w.disc(rng.choice(['43663c','719249','98b455']),u,y,f+.56,.24,.49,7)
            if k%3==1:
                w.disc(rng.choice([MILK,GOLD,'ff8778']),u,y+.12,f+.84,.12,.12,7)
    w.finish()
    cap = Part(kind+'-roof',root,h)
    b = cap.box
    b(trim,0,h-.04,0,2*s+.43,.19,2*f+.44)
    if pitch:
        peak = -s if studio else 0
        for z in (-f,f):
            cap.prism(wall,[(-s,h),(s,h),(peak,h+pitch)],z,.29)
            for i in range(3):
                b(trim,peak/2,h+.6+i*.32,z+math.copysign(.19,z),2.3-i*.38,.14,.15)
        if studio:
            b(wall,-s,h+pitch/2,0,.26,pitch,2*f)
        for side in ([1] if studio else [-1,1]):
            run = s*2 if studio else s
            x = (side*s+peak)/2
            angle = -side*math.atan2(pitch,run)
            length = math.hypot(run,pitch)+.76
            b(roof,x,h+pitch/2,0,length,.36,2*f+1,angle)
            for i in range(17):
                b(roof,x,h+pitch/2+.21,(f+.44)*(i/8-1),length,.14,.085,angle)
            b(trim,x,h+pitch/2,f+.53,length,.27,.14,angle)
        b(roof,peak,h+pitch+.16,0,.52,.35,2*f+1.11)
        if not studio:
            for y,width,height,color in [(1.95,1.15,3.9,DARK),(3.9,1.49,.22,OAK),(4.18,1.27,.35,DARK)]:
                b(color,s*.68,h+y,-2,width,height,width)
    else:
        b(roof,0,h+.11,0,2*s+.74,.32,2*f+.77)
        for side in [-1,1]:
            b(trim,side*(s+.18),h+.39,0,.26,.34,2*f+.59)
            b(trim,0,h+.39,side*(f+.18),2*s+.62,.34,.26)
        if kind=='corporate-office':
            for i in range(4):
                x = (i-1.5)*3.95
                b(trim,x+1.71,h+1.11,0,.18,1.74,1.7*f)
                b('acdcdc',x,h+1.19,0,3.91,.16,1.7*f,.44)
                for j in range(-3,4):
                    b(trim,x,h+1.31,j*.28*f,4,.14,.14,.44)
        else:
            for i in [-1,1]:
                x = i*s*.44
                b(DARK,x,h+.33,-.5,4.3,.2,3.55)
                for j in range(-2,3):
                    b('658399',x+j*.81,h+.45,-.5,.75,.11,3.24)
                b(trim,x,h+.54,-.5,4.24,.09,.12)
    cap.finish()
    return root


def generate(target):
    # Keep the original sequence of brick and flower colors, even for one stop.
    # Only write the requested sources, preserving edits to all other files.
    for index, stop in enumerate(LAYOUT['stops']):
        kind = stop['id']
        if kind not in STYLES:
            continue
        reset_scene()
        root = build(index, stop)
        if target in ('all', kind):
            save_scene(SOURCES / f'{kind}.blend', root)
        if kind == target:
            break


def link_master():
    reset_scene()
    for stop in LAYOUT['stops']:
        if stop['id'] not in STYLES:
            continue
        path = SOURCES / (stop['id'] + '.blend')
        with bpy.data.libraries.load(str(path), link=True) as (source, linked):
            if stop['title'] not in source.collections:
                raise ValueError(f"Missing collection {stop['title']} in {path}")
            linked.collections = [stop['title']]
        building = linked.collections[0]
        bpy.context.scene.collection.children.link(building)
    for library in bpy.data.libraries:
        library.filepath = '//' + Path(library.filepath).name
    save_scene(MASTER)


def export():
    bpy.ops.wm.open_mainfile(filepath=str(MASTER))
    # Blender can silently load placeholders for missing libraries. Reject a
    # partial scene before replacing the working runtime asset.
    for kind in STYLES:
        root = bpy.context.scene.objects.get(kind)
        if not root or not root.library or root.library.filepath != f'//{kind}.blend':
            raise ValueError(f'Expected linked building from {kind}.blend')
        if not {'door','entry'} <= set(root.keys()):
            raise ValueError(f'Missing entrance metadata on {kind}')
        for suffix in ('base', 'walls', 'roof'):
            name = f'{kind}-{suffix}'
            part = bpy.context.scene.objects.get(name)
            if not part or part.parent != root or part.type != 'MESH' or not part.data.vertices:
                raise ValueError(f'Missing or invalid mesh {name}')
    with tempfile.TemporaryDirectory() as tmp:
        raw = str(Path(tmp)/'models.glb')
        bpy.ops.export_scene.gltf(filepath=raw, export_extras=True, export_texcoords=False)
        subprocess.run(['node', str(Path(__file__).with_name('pack-exteriors.mjs')), raw],
                       cwd=ROOT, check=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group()
    action.add_argument('--generate', choices=[*STYLES, 'all'], help='Replace selected Blender sources')
    action.add_argument('--relink', action='store_true', help='Rebuild the linked master scene')
    action.add_argument('--export-existing', action='store_true', help='Export saved edits (default)')
    args = parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    if args.generate:
        generate(args.generate)
    if args.relink or args.generate == 'all':
        link_master()
    export()
