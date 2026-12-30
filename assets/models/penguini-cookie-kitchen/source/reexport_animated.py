"""Fast static-reuse GLB exporter for animation/rig-only updates to Penguini Cookie Kitchen.

When static kitchen surfaces and lighting are unchanged, this script:
  1. Verifies the static object set in the master blend matches lighting.json verbatim.
  2. Imports the three pre-baked 128-sample Cycles static kitchen meshes and their
     two 2048px baked lighting atlases from an uncompressed reference GLB.
  3. Applies the same browser LOD decimation as build_preview_lod.py to animated meshes.
  4. Exports a single-clip GLB and marks the two baked atlases KHR_materials_unlit
     via finalize_baked_glb.finalize(), updating lighting.json's source_sha256.

Usage:
  blender -b <master.blend> --python-exit-code 1 --python reexport_animated.py -- \
    <orig_decompressed.glb> <orig_lighting.json> <out_preview_lite.glb> <out_lighting.json>
"""

import hashlib
import json
import sys
from pathlib import Path

import bpy

R = Path(__file__).parent
sys.path.insert(0, str(R))
from finalize_baked_glb import finalize


def main():
    args = sys.argv[sys.argv.index('--') + 1:]
    orig_glb, orig_lighting_path, out_glb, out_lighting_path = [Path(a) for a in args[:4]]
    master_path = Path(bpy.data.filepath)
    sha = hashlib.sha256(master_path.read_bytes()).hexdigest()

    scene = bpy.context.scene
    scene.frame_set(0)

    studio = bpy.data.collections['STUDIO | Cameras and soft lighting']
    character = set(bpy.data.collections['PENGUINI • editable model'].all_objects)

    def moving(o):
        if o in character or any(m.type == 'ARMATURE' for m in o.modifiers):
            return True
        p = o
        while p:
            if p.animation_data and (p.animation_data.action or p.animation_data.drivers):
                return True
            p = p.parent
        return False

    static = sorted(
        [o for o in scene.objects if o.type in {'MESH', 'CURVE', 'FONT'} and studio not in o.users_collection and not moving(o)],
        key=lambda o: o.name,
    )
    animated = {o for o in scene.objects if studio not in o.users_collection and moving(o)}
    static_names = [o.name for o in static]
    animated_names = sorted(o.name for o in animated)

    meta = json.loads(orig_lighting_path.read_text())
    if static_names != meta['static_source_objects']:
        missing = sorted(set(meta['static_source_objects']) - set(static_names))
        added = sorted(set(static_names) - set(meta['static_source_objects']))
        raise RuntimeError(
            f'Static kitchen object list changed (missing={missing}, added={added}); run full bake_static.py instead.'
        )

    # Extract baked 2048px PNGs saved alongside orig_decompressed.glb
    arch_png = orig_glb.parent / 'architecture-baked.png'
    det_png = orig_glb.parent / 'details-baked.png'
    assert arch_png.exists() and det_png.exists(), 'Expected extracted baked atlas PNGs alongside orig_decompressed.glb'

    # Apply the same browser-friendly LOD decimation as build_preview_lod.py to dense animated meshes.
    before_tris = 0
    after_tris = 0
    for o in list(animated):
        if o.type != 'MESH':
            continue
        count = sum(len(p.vertices) - 2 for p in o.data.polygons)
        before_tris += count
        if (
            count > 1500
            and not (
                o.name.startswith(('Static kitchen |', 'Reading book |'))
                or 'Eye' in o.name
                or 'spoon' in o.name.lower()
                or 'dough' in o.name.lower()
            )
        ):
            mod = o.modifiers.new('Lightweight preview only', 'DECIMATE')
            mod.ratio = max(0.045, min(0.16, 4000 / count))
            mod.use_collapse_triangulate = True
            # Place DECIMATE before ARMATURE / SOLIDIFY / BEVEL so skin weights survive cleanly.
            while o.modifiers.find(mod.name) > 0:
                o.modifiers.move(o.modifiers.find(mod.name), o.modifiers.find(mod.name) - 1)
            bpy.context.view_layer.objects.active = o
            bpy.ops.object.modifier_apply(modifier=mod.name)
        e = o.evaluated_get(bpy.context.evaluated_depsgraph_get())
        m = e.to_mesh()
        m.calc_loop_triangles()
        after_tris += len(m.loop_triangles)
        e.to_mesh_clear()

    # Import only the three pre-baked static kitchen meshes from the decompressed reference GLB.
    existing_objs = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(orig_glb))
    imported = [o for o in bpy.data.objects if o not in existing_objs]

    static_keep = []
    for o in imported:
        if o.type == 'MESH' and o.name.startswith('Static kitchen | '):
            static_keep.append(o)
        else:
            bpy.data.objects.remove(o, do_unlink=True)

    assert len(static_keep) == 3, f'Expected 3 static kitchen meshes, got {[o.name for o in static_keep]}'

    # Ensure each pre-baked static mesh has clean world transform and exact Emission atlas material
    # so finalize_baked_glb.finalize() converts them to KHR_materials_unlit identically to bake_static.py!
    for o in static_keep:
        mw = o.matrix_world.copy()
        o.parent = None
        o.matrix_world = mw
        o.animation_data_clear()
        if o.name.endswith('Baked architecture') or o.name.endswith('Baked details'):
            label = 'architecture' if o.name.endswith('architecture') else 'details'
            png_path = arch_png if label == 'architecture' else det_png
            tex = bpy.data.images.load(str(png_path))
            tex.name = f'{label}-baked'
            tex.colorspace_settings.name = 'sRGB'
            tex.pack()
            mat = bpy.data.materials.new(f'Baked master lighting {label}')
            mat.use_nodes = True
            nodes = mat.node_tree.nodes
            nodes.clear()
            img_node = nodes.new('ShaderNodeTexImage')
            img_node.image = tex
            uv_node = nodes.new('ShaderNodeUVMap')
            uv_node.uv_map = o.data.uv_layers.active.name
            mat.node_tree.links.new(uv_node.outputs[0], img_node.inputs['Vector'])
            em_node = nodes.new('ShaderNodeEmission')
            mat.node_tree.links.new(img_node.outputs['Color'], em_node.inputs['Color'])
            out_node = nodes.new('ShaderNodeOutputMaterial')
            mat.node_tree.links.new(em_node.outputs[0], out_node.inputs['Surface'])
            o.data.materials.clear()
            o.data.materials.append(mat)
            for p in o.data.polygons:
                p.material_index = 0

    # Export animated objects + 3 static pre-baked objects as a single scene animation clip.
    bpy.ops.object.select_all(action='DESELECT')
    export_objects = list(animated) + static_keep
    for o in export_objects:
        o.select_set(True)
    scene.frame_set(0)
    scene.name = 'Penguini bakes cookies'

    bpy.ops.export_scene.gltf(
        filepath=str(out_glb),
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_animations=True,
        export_force_sampling=True,
        export_frame_range=True,
        export_frame_step=1,
        export_cameras=False,
        export_lights=False,
        export_animation_mode='SCENE',
        export_anim_scene_split_object=False,
    )
    finalize(out_glb)

    meta['source_sha256'] = sha
    meta['excluded_animated_objects'] = animated_names
    meta['duration_seconds'] = (scene.frame_end - scene.frame_start) * scene.render.fps_base / scene.render.fps
    out_lighting_path.write_text(json.dumps(meta, indent=2) + '\n')
    print(f'REEXPORT_COMPLETE: anim_tris {before_tris} -> {after_tris} | out={out_glb}', flush=True)


if __name__ == '__main__':
    main()
