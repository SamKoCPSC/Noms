# UBC-inspired reading hall — revision 5

Remodeled from the two user-supplied photographs of the UBC reading hall. This replaces the first reconstruction's dominant bookcase wall with the reference's double-height architecture, portrait gallery and window-facing seats. It is a stylized interpretation, not a measured architectural replica.

Features:

- Honey-coloured timber wall panels and a grey academic portrait wall.
- Tall divided windows with eighteen clear panes, stepped glazing beads and a projecting oak sill.
- Eleven suspended coloured-glass ribbons, with faceted colour and etched patterns.
- Eleven original stylized academic portraits in varied frames. These do not claim to depict the actual people in the reference photos.
- A 24-tread spiral staircase with a measured 360-degree turn, continuous stringers and connected handrails. It leads to an open L-shaped second-floor section; there is no doorway.
- Two long reading tables, twelve wooden spindle chairs and six domed brass lamps.
- Four upholstered chairs facing the windows, each with a small reading table.
- Four small laptops with different homework screens, five open computer-science textbooks with curved pages, printed lines and bookmarks, closed books, notes and a return trolley. The CS collection now occupies low shelving beneath the portraits.

The matte material style and live shadows match the other Noms dioramas. The master has live studio lights and shadows. Its artwork, parquet texture and quotation typeface are packed inside the file.


## Editing the reading hall

Open `models/university-library.blend` in Blender. All thirteen assemblies are editable. Each homework display is parented to its laptop hinge, each carved chair to its chair frame, and the seven parts of the student backpack to a single empty beside the pulled-back chair. The portrait mounts, returns cart, shelf exhibits, lamps, stair fittings and window seats belong to their respective assemblies. Edit **Upper gallery quotation** in Text Edit Mode to change the inscription.

The screens, key legends, book pages, portrait illustrations and textiles use the packed **The Noms Nook • coursework, textiles and exhibits** atlas. The parquet has its own packed texture. Both images are available in Blender’s Image Editor. For type or illustration changes, edit the labeled groups in `source/nook-artwork.svg`, export it at 2048 × 2048, replace the atlas in Blender and pack the image before saving.

## Export and verify

From this directory, using Blender 4.3:

```sh
blender -b --python-exit-code 1 --python source/build_library.py
blender -b --python-exit-code 1 --python source/validate_export.py
blender -b --python-exit-code 1 --python source/render_review.py
```

The first command reads the saved master and writes the review GLB and assembly manifest. The next two reopen the export and master, check the room features, and produce the native review renders in `previews/`. The historical procedural builder in `source/build_revision4.py` reconstructs the earlier room in a temporary directory.

For the guided village and first-person Explore mode, run these commands from the repository root after saving the master:

```sh
python tools/about/village/daylight/run.py /tmp/noms-daylight --only library
node tools/about/village/build-app-assets.mjs
```

The daylight bake refreshes the library collection from the saved Blender file, adds the village Penguini, and keeps the small printed details at their authored UV resolution. The app streams a simplified copy of that bake. Walking collision uses the full-detail geometry, including the spiral stair rails.
