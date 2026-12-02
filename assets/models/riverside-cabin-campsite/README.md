# Riverside Cabin Campsite

Campfire Crumbs is stop 11 of the About tour. Revision 5 refines the campsite at walking height. The two-storey cedar cabin has lapped siding on four walls, a closed rear gable, fitted glazed openings, and supported porch steps. Step through the clearing to the camp stove, picnic food, split firewood, and fire circle. Shaped evergreens frame the river and a shallow stone ford.

## Files

- [Download complete version 5 bundle](downloads/riverside-cabin-campsite-v5.zip) (use GitHub’s **Download raw file** button).
- [Editable Blender 4.3 master](models/riverside-cabin-campsite.blend).
- [Standard GLB export](models/riverside-cabin-campsite.glb).
- [Assembly roots and bounds](models/riverside-cabin-campsite-assemblies.json).
- [Validation report](models/validation.json).
- [Rebuild source](source/build_scene.py).

The ZIP contains the model, source, previews, documentation, and SHA-256 checksums. The modeling source is also embedded in the Blender master.

## Rebuild and verify

Run these commands from this directory.

```sh
blender -b --python-exit-code 1 --python source/build_scene.py -- --skip-render
blender -b --python-exit-code 1 --python source/render_review.py
blender -b --python-exit-code 1 --python source/validate_model.py
python source/package_model.py
```

The validation checks the rear gable, clear window openings, grounded props, both exports’ geometry, and the vertex colors on the river and flames. The About tour uses the daylight bake and its optimized GLB under `assets/about/village/`. The standalone model retains named assembly roots for editing.

## Actual Blender renders

![Full model](previews/riverside-cabin-campsite.png)

![Campsite detail](previews/campsite-details.png)
