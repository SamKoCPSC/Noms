# Sam’s Project Room — original master

Original revision 10 Blender master, restored from the user attachment on
2026-11-15. Its SHA-256 exactly matches the original source hash recorded in
[`office-budget.json`](../../about/office-budget.json).

[Download the Blender master](models/sams-project-room.blend) ·
[Original model review](https://chatgpt.com/space/page_65be16eb77f08191a6d3faeb22138385) ·
[Source receipt](source-receipt.json)

The attached Blender file is preserved byte-for-byte.
Verified to open in Blender 4.3.2 with 2,861 objects and 69 materials.
Keep this master unchanged and produce future exports in a separate directory.

The legacy office export and its lighting receipt describe the reconstructed
model used for the earlier bake. The restored master remains the source for
the Explore variant below.

## Bites & Bytes in Explore mode

The village uses [the editable Explore variant](models/bites-and-bytes-explore.blend).
Its desk surface is 76 cm above the floor and the chair seat is 47 cm high.
The three screens, phone, cookery bookplates and component boxes keep their
artwork through the mobile export. The PC, chair, and keyboards retain their
individual editable parts and original assembly hierarchy.

To regenerate the variant from the archived master, run from the repository
root with Pillow, DejaVu Sans, and Blender 4.3 installed.

```sh
python assets/models/home-office/source/office_art.py /tmp/noms-office-art
blender -b --disable-autoexec --python-exit-code 1 --python assets/models/home-office/source/build_explore.py -- /tmp/noms-office-art
```
