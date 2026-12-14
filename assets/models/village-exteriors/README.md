# About tour exteriors

Open `village-exteriors.blend` in Blender 4.3 or later. Each collection contains an empty at the stop origin with three painted meshes. The existing rooms provide the other two walls. Use vertex colors in Solid view to see the paint.

Keep the object names, parent transforms, door properties and pivots intact. Edit the meshes in Edit Mode. The base stays fixed, walls shrink toward the threshold and the roof shrinks toward the eaves. The app controls timing in `tools/about/three/village-exteriors.js`.

After saving manual edits, export from the repository root with npm dependencies installed.

```sh
blender -b --python-exit-code 1 -P tools/about/village/build_exteriors.py -- --export-existing
node --test tools/about/three/village-exteriors.test.mjs
```

Omitting `--export-existing` rebuilds the Blender source from the village layout and the Python design definitions. This overwrites manual edits. The runtime asset is `assets/about/village/exteriors.glb`.
