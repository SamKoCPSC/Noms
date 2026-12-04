"""Fabric construction, recreational gear, and their ground fit."""
import math

import bpy
from mathutils import Vector

from garden_geometry import material, move, noise, object_mesh, tube, world_bounds
from garden_serving import assign


def soft_seat(root, lo, hi, name, cloth, welt):
    cx,cy=(lo.x+hi.x)/2,(lo.y+hi.y)/2
    wx,wy=(hi.x-lo.x)/2,(hi.y-lo.y)/2
    vertices=[]
    ring_count,sides=12,48
    for row in range(ring_count):
        u=math.pi*(row+.15)/(ring_count-.70)
        z=(lo.z+hi.z)/2-(hi.z-lo.z)*.5*math.cos(u)
        pad=max(0.,math.sin(u))**.45
        for n in range(sides):
            a=n*math.tau/sides
            x=wx*math.copysign(abs(math.cos(a))**.6,math.cos(a))
            y=wy*math.copysign(abs(math.sin(a))**.6,math.sin(a))
            extra=.003*math.sin(a*9)*math.sin(u)**2
            vertices.append((cx+x*pad,cy+y*pad,z+extra))
    faces=[tuple(reversed(range(sides))),tuple(range(len(vertices)-sides,len(vertices)))]
    for row in range(ring_count-1):
        for i in range(sides):
            j=(i+1)%sides
            faces.append((row*sides+i,row*sides+j,(row+1)*sides+j,(row+1)*sides+i))
    cushion=object_mesh(root,'Seat · softly wrapped '+name,vertices,faces,[cloth],smooth=True)
    cushion['bake_group']='garden-finishes'
    row=(ring_count-1)//2
    points=vertices[row*sides:(row+1)*sides]
    tube(root,'Seat · continuous side welt',points+points[:1],.0035,welt,8)['bake_group']='garden-finishes'


def upholstery(groups):
    cloth=noise(material('Seat · warm woven canvas',(.80,.76,.66),.95),
                (.727,.685,.604),(.868,.824,.728),30,.0018,(.8,1.7,1))
    welt=material('Seat · warm topstitched cotton',(.623,.56,.452),.89)
    coral=noise(material('Seat · sun-faded terracotta linen',(.63,.253,.152),.92),
                (.529,.177,.103),(.705,.327,.216),24,.002,(1.8,1,.9))
    darker=material('Seat · terracotta piping',(.485,.183,.098),.91)
    for key in ('09','22'):
        root,objects=groups[key]
        for obj in objects:
            if obj.name.startswith('Chair soft seat'):
                lo,hi=world_bounds(obj)
                # Raise the top 2 mm above the old cushion's shadow geometry.
                hi.z+=.002
                soft_seat(root,lo,hi,obj.name,cloth,welt)
                bpy.data.objects.remove(obj,do_unlink=True)
            elif obj.name.startswith('Chair rounded back cushion'):
                assign(obj,coral)
                obj['bake_group']='garden-finishes'
                lo,hi=world_bounds(obj)
                # Pick the wide horizontal axis of these four inward-facing chairs.
                axis = 0 if hi.x-lo.x > hi.y-lo.y else 1
                normal = 1-axis
                for h in (lo.z+.053, hi.z-.047):
                    p=(lo+hi)/2
                    for side in (-1,1):
                        p[normal] += side*(hi[normal]-lo[normal])*.44
                        a,b=p.copy(),p.copy()
                        a[axis]=lo[axis]+.051
                        b[axis]=hi[axis]-.051
                        a.z=b.z=h
                        tube(root,'Seat · sewn back cushion seam',[a,b],.0028,darker,7)['bake_group']='garden-finishes'
                        p=(lo+hi)/2
            elif obj.name.startswith('Lounge outdoor woven rug'):
                fabric=noise(material('Lounge · oatmeal outdoor weave',(.66,.592,.471),.97),
                             (.585,.532,.431),(.725,.665,.545),48,.0018)
                assign(obj,fabric)
                obj['bake_group']='garden-finishes'
                lo,hi=world_bounds(obj)
                for i in range(3):
                    a,b=lo.x+.065+i*.030,hi.x-.065-i*.030
                    c,d=lo.y+.065+i*.03,hi.y-.065-i*.03
                    z=hi.z+.0007
                    tube(root,'Lounge · flat woven edge',[(a,c,z),(b,c,z),(b,d,z),(a,d,z),(a,c,z)],
                         .0027,welt,6)['bake_group']='garden-finishes'
    hems=material('Deck chairs · sage cotton edge thread',(.39,.49,.449),.94)
    for key in ('28','29'):
        root,objects=groups[key]
        for o in objects:
            if not o.name.startswith('Lawn chair striped canvas sling'):
                continue
            o.data=o.data.copy()
            matrix=o.matrix_world
            inverse=matrix.inverted()
            lo,hi=world_bounds(o)
            for vertex in o.data.vertices:
                p=matrix@vertex.co
                u=(p.x-lo.x)/(hi.x-lo.x)
                t=(p.y-lo.y)/(hi.y-lo.y)
                p.z+=.013*math.sin(math.pi*u)**2*math.sin(4*math.pi*t)*math.sin(math.pi*t)
                vertex.co=inverse@p
            o['bake_group']='garden-finishes'
        for o in objects:
            if o.name.startswith('Lawn chair stitched edge'):
                assign(o,hems)
                o['bake_group']='garden-finishes'


def play_equipment(groups):
    root,objects=groups['24']
    thread=material('Sports bag · linen saddle stitching',(.76,.617,.353),.93)
    rubber=material('Racket · ridged teal overgrip',(.033,.105,.103),.87)
    brass=material('Sports bag · brushed zip head',(.46,.320,.126),.46,.38)
    for i in range(30):
        x=6.553+i*.024
        z=.381+.15*max(0,1-((x-6.901)/.374)**2)
        tube(root,'Sports bag · saddle stitch',[(x,1.289,z),(x+.012,1.289,z+.003)],.0019,thread,5)
    tube(root,'Sports bag · zipper binding',[(6.529,1.286,.394),(6.627,1.285,.477),(6.773,1.285,.519),
                   (6.912,1.285,.536),(7.074,1.285,.514),(7.212,1.285,.469),(7.28,1.285,.397)],.006,thread)
    tube(root,'Sports bag · zipper loop pull',[(7.116,1.284,.508),(7.149,1.268,.488),
                   (7.163,1.261,.487),(7.155,1.271,.500),(7.128,1.284,.516)],.004,brass)
    for obj in objects:
        if obj.name.startswith('Badminton racket grip'):
            # Cross-section continuation from the actual grip vertex spans,
            # so the wrap follows the racket's leaning axis at both ends.
            mat = obj.matrix_world
            points=[mat@v.co for v in obj.data.vertices]
            low,high=min(p.z for p in points),max(p.z for p in points)
            ends = [sum([p for p in points if abs(p.z-z)<.026],Vector())/
                    len([p for p in points if abs(p.z-z)<.026]) for z in (low,high)]
            d=(ends[1]-ends[0]).normalized()
            a=d.cross(Vector((0,1,0))).normalized()
            b=d.cross(a)
            length=(ends[1]-ends[0]).length
            for row in range(7):
                points=[ends[0]+(row/8+k/92+.04)*length*d+
                        .044*(a*math.cos(k*math.tau/13)+b*math.sin(k*math.tau/13))
                        for k in range(14)]
                tube(root,'Racket · raised grip spiral',points,.0017,rubber,5)

    root,objects=groups['25']
    cord=material('Roundnet · woven charcoal cord',(.061,.059,.043),.93)
    tie=material('Roundnet · dark ochre rim loops',(.361,.248,.057),.88)
    seam=material('Ball · molded golden seam',(.515,.354,.096),.82)
    cx,cy,radius=4.65,-1.50,.752
    for obj in objects:
        if obj.name.startswith('Roundnet woven mesh'):
            bpy.data.objects.remove(obj,do_unlink=True)
        elif obj.name.startswith('Ball recessed seam'):
            assign(obj,seam)
        elif obj.name.startswith('Roundnet yellow ball resting'):
            move(obj,(0,0,.004))
    for axis in range(2):
        for i in range(-16,17):
            side=i*.043
            length=math.sqrt(radius**2-side**2)
            coords=[]
            for k in range(11):
                u=(k/5-1)*length
                z=.392-.047*(1-(u*u+side*side)/radius**2)
                x,y=(u,side) if axis else (side,u)
                coords.append((cx+x,cy+y,z))
            tube(root,'Roundnet · thin catenary net cord',coords,.00245,cord,6)
            for p in (coords[0],coords[-1]):
                a=math.atan2(p[1]-cy,p[0]-cx)
                loop=[(cx+(radius+w)*math.cos(a),cy+(radius+w)*math.sin(a),z) for w,z in
                      ((-.014,.390),(.010,.403),(.035,.390),(.015,.368),(-.004,.384))]
                tube(root,'Roundnet · net-to-rim tie loop',loop,.003,tie,5)
    _,objects=groups['26']
    for obj in objects:
        move(obj,(0,0,-.005))
