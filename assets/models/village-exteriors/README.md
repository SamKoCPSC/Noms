# About tour exteriors

Open `village-exteriors.blend` in Blender 4.3 or later to preview all nine buildings. The master scene links each file in this directory using a relative path. Keep the files together when copying the scene. The world and corner interiors are separate assets.

## Edit one building

Open the individual file, edit its meshes in Edit Mode, and save. Reopen the master to see the change. In Solid view, choose Vertex as the color source to see the paint.

| Tour stop | Editable file |
| --- | --- |
| Noms Test Kitchen | `kitchen.blend` |
| The Noms Nook | `library.blend` |
| Crumb & Cozy | `bedroom.blend` |
| The Noms Pantry | `supermarket.blend` |
| Bites & Bytes | `office.blend` |
| The Lunchroom Lab | `corporate-office.blend` |
| Second Helpings | `brick-kitchen.blend` |
| Rise & Noms | `bakery.blend` |
| The Slow Simmer | `social-kitchen.blend` |

Keep the collection and object names, parent transforms, entrance properties and pivots intact. The base stays fixed, walls shrink toward the threshold and the roof shrinks toward the eaves. The app controls timing in `tools/about/three/village-exteriors.js`.

## Export saved edits

From the repository root with npm dependencies installed, run the following commands. The export reads the linked files and writes a single `assets/about/village/exteriors.glb`. It leaves all Blender files untouched.

```sh
blender -b --python-exit-code 1 -P tools/about/village/build_exteriors.py
node --test tools/about/three/village-exteriors.test.mjs
```

## Rebuild from the design definitions

Only use these options when you intend to replace source files. Append one option to the Blender command above.

- `-- --generate library` replaces `library.blend` from the Python design and exports the combined GLB. Use the filename without its extension for other buildings.
- `-- --relink` rebuilds the master scene from the saved building files and exports the GLB.
- `-- --generate all` replaces all nine sources and the master, discarding manual edits, then exports the GLB.
