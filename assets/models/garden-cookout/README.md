# The Noms Table

The About tour uses [the editable Explore revision](models/the-noms-table.blend).
The planted verge blends the mown lawn into the village meadow. Potted herbs are visible
through the cottage window above the patio. The grill holds chicken and
hand-formed patties, and the open barrel smoker holds a whole pepper-crusted brisket
and a glazed rack of ribs above stacked split oak. The grill has a satin stainless
hood. Bottles and cans gather around the ice bucket and the benches, with the
center of the beer table free for serving. The stone entry leads to a wider picnic aisle with
twenty place settings and two Penguini plushes. Forks rest on folded linen to each diner’s left,
with a knife and water glass on the right at both the benches and the armchairs.
The drink stations, cookout food, furniture, and lawn games remain in their
original assembly groups.

Run these commands from the repository root to rebuild the master and tour.

```sh
garden=assets/models/garden-cookout
blender -b -t 4 --disable-autoexec --python-exit-code 1 \
  --python "$garden/source/refine_garden.py" -- "$garden/models/the-noms-table.blend"
blender -b "$garden/models/the-noms-table.blend" -t 2 --disable-autoexec \
  --python-exit-code 1 --python "$garden/source/check_garden.py"
python tools/about/village/daylight/run.py /tmp/noms-table-daylight --only garden --threads 5
node tools/about/village/build-app-assets.mjs
```

## Original master

Original revision 6 Blender master, restored from the user attachment on
2026-11-15. Its SHA-256 exactly matches the original source hash recorded in
[`garden-budget.json`](../../about/garden-budget.json).

[Download the Blender master](models/garden-v6.blend) ·
[Original model review](https://chatgpt.com/space/page_7c6bf3f7c53081919c1588f851054446) ·
[Source receipt](source-receipt.json)

The garden attachment was extracted from its XZ archive without modifying the Blender file.
Verified to open in Blender 4.3.2 with 2,733 objects and 96 materials.
Keep this master unchanged and produce future exports in a separate directory.

The Explore revision is stored separately. The older stand-alone About garden
scene uses the original revision 6 assets.
