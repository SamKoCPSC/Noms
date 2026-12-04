"""Small mesh and material helpers for the editable garden revision."""
import math

import bpy
from mathutils import Matrix, Vector


def world_bounds(obj):
    points = [obj.matrix_world @ Vector(point) for point in obj.bound_box]
    return tuple(Vector(fn(p[axis] for p in points) for axis in range(3))
                 for fn in (min, max))


def move(obj, offset):
    transform = obj.matrix_world.copy()
    transform.translation += Vector(offset)
    obj.matrix_world = transform


def about(obj, point, scale, twist=0):
    origin = Matrix.Translation(point)
    transform = Matrix.Rotation(twist, 4, 'Z') @ Matrix.Diagonal((*scale, 1))
    obj.matrix_world = origin @ transform @ origin.inverted() @ obj.matrix_world


def object_mesh(root, name, vertices, faces, materials, indices=None, smooth=False):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.validate()
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.parent = root
    obj.matrix_parent_inverse = root.matrix_world.inverted()
    for mat in materials:
        mesh.materials.append(mat)
    for face in mesh.polygons:
        face.use_smooth = smooth
        if indices:
            face.material_index = indices[face.index]
    return obj


def material(name, color, roughness=.72, metallic=0, transmission=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = mat.diffuse_color
    shader.inputs['Roughness'].default_value = roughness
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Specular IOR Level'].default_value = .25
    shader.inputs['Transmission Weight'].default_value = transmission
    if transmission:
        shader.inputs['IOR'].default_value = 1.45
    return mat


def noise(mat, darker, lighter, scale, bump=0, axis=None):
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    shader = nodes.get('Principled BSDF')
    grain = nodes.new('ShaderNodeTexNoise')
    grain.inputs['Scale'].default_value = scale
    grain.inputs['Detail'].default_value = 2.0
    if axis:
        basis = nodes.new('ShaderNodeTexCoord')
        stretch = nodes.new('ShaderNodeVectorMath')
        stretch.operation = 'MULTIPLY'
        stretch.inputs[1].default_value = axis
        links.new(basis.outputs['Generated'], stretch.inputs[0])
        links.new(stretch.outputs['Vector'], grain.inputs['Vector'])
    ramp = nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = .20
    ramp.color_ramp.elements[0].color = (*darker, 1)
    ramp.color_ramp.elements[1].position = .80
    ramp.color_ramp.elements[1].color = (*lighter, 1)
    links.new(grain.outputs['Fac'], ramp.inputs[0])
    links.new(ramp.outputs[0], shader.inputs['Base Color'])
    if bump:
        node = nodes.new('ShaderNodeBump')
        node.inputs['Strength'].default_value = .21
        node.inputs['Distance'].default_value = bump
        links.new(grain.outputs['Fac'], node.inputs['Height'])
        links.new(node.outputs[0], shader.inputs['Normal'])
    return mat


def soften(obj, radius, segments=3):
    if radius:
        edge = obj.modifiers.new('Rounded edges', 'BEVEL')
        edge.width = radius
        edge.segments = segments
        edge.harden_normals = True
    return obj


def box(root, name, center, size, mat, radius=.01):
    x, y, z = center
    u, v, w = [d / 2 for d in size]
    vertices = [(x+a*u, y+b*v, z+c*w) for a in (-1, 1)
                for b in (-1, 1) for c in (-1, 1)]
    faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1),
             (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    return soften(object_mesh(root, name, vertices, faces, [mat]), radius)


def solid_profile(root, name, points, low, high, mat, radius=.01):
    count = len(points)
    vertices = [(x, y, z) for z in (low, high) for x, y in points]
    faces = [tuple(reversed(range(count))), tuple(range(count, count*2))]
    faces += [(i, (i+1) % count, (i+1) % count+count, i+count)
              for i in range(count)]
    return soften(object_mesh(root, name, vertices, faces, [mat]), radius)


def lathe(root, name, center, profile, mat, sides=32):
    vertices = [(center[0]+r*math.cos(t*math.tau/sides),
                 center[1]+r*math.sin(t*math.tau/sides), center[2]+z)
                for r, z in profile for t in range(sides)]
    faces = []
    for row in range(len(profile) - 1):
        for i in range(sides):
            j = (i + 1) % sides
            faces.append((row*sides+i, row*sides+j,
                          (row+1)*sides+j, (row+1)*sides+i))
    return object_mesh(root, name, vertices, faces, [mat], smooth=True)


def tube(root, name, points, radius, mat, sides=8):
    """Build a closed curved tube without leaving a runtime curve dependency."""
    points = list(map(Vector, points))
    vertices, faces = [], []
    for i, point in enumerate(points):
        tangent = (points[min(i+1, len(points)-1)] - points[max(i-1, 0)]).normalized()
        axis = Vector((0, 0, 1)) if abs(tangent.z) < .91 else Vector((0, 1, 0))
        u = tangent.cross(axis).normalized()
        v = tangent.cross(u)
        vertices.extend(point+radius*(u*math.cos(k*math.tau/sides)+v*math.sin(k*math.tau/sides))
                        for k in range(sides))
    for row in range(len(points)-1):
        faces.extend((row*sides+i, row*sides+(i+1) % sides,
                      (row+1)*sides+(i+1) % sides, (row+1)*sides+i)
                     for i in range(sides))
    faces.extend([tuple(reversed(range(sides))),
                  tuple(range(len(vertices)-sides, len(vertices)))])
    return object_mesh(root, name, vertices, faces, [mat], smooth=True)


def ellipsoid(root, name, center, radii, mat, rings=6, segments=10, ruffle=0):
    x, y, z = center
    a, b, c = radii
    vertices = [(x, y, z-c)]
    for row in range(1, rings):
        h = math.pi * row/rings
        for i in range(segments):
            angle = math.tau*i/segments
            ripple = 1+ruffle*math.cos(5*angle+h)*math.sin(h)**2
            vertices.append((x+a*math.sin(h)*math.cos(angle)*ripple,
                             y+b*math.sin(h)*math.sin(angle)*ripple, z-c*math.cos(h)))
    vertices.append((x, y, z+c))
    faces = []
    for i in range(segments):
        j = (i+1) % segments
        faces += [(0, j+1, i+1), (len(vertices)-1, len(vertices)-1-segments+i,
                                  len(vertices)-1-segments+j)]
    for row in range(rings-2):
        faces += [(row*segments+i+1, row*segments+(i+1) % segments+1,
                   (row+1)*segments+(i+1) % segments+1, (row+1)*segments+i+1)
                  for i in range(segments)]
    return object_mesh(root, name, vertices, faces, [mat], smooth=True)


def text(root, name, wording, position, size, mat, rotation=(0, 0, 0)):
    curve = bpy.data.curves.new(name, 'FONT')
    curve.body = wording
    curve.align_x = 'CENTER'
    curve.align_y = 'CENTER'
    curve.size = size
    curve.extrude = .00015
    obj = bpy.data.objects.new(name, curve)
    bpy.context.scene.collection.objects.link(obj)
    obj.parent = root
    obj.matrix_parent_inverse = root.matrix_world.inverted()
    obj.location = position
    obj.rotation_euler = rotation
    obj.data.materials.append(mat)
    return obj
