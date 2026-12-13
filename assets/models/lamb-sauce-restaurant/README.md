# The Sauce

Find **The Sauce** in Explore across from Stop 7. Follow the sign on Supper Lane south along the limestone walk to the red carpet.

In Explore, click or tap near Table 07’s empty sauce boat, its order ticket or a lamb sauce bottle from within 3.5 m. When the mouse is locked, aim with the centre of the screen. Each click or tap plays both lines. Further clicks and taps are ignored until the clip ends.

The [stereo clip](../../about/lamb-sauce.mp3) uses audio from [Myinstants](https://www.myinstants.com/). The mix pairs both of Gordon Ramsay’s calls for lamb sauce with a continuous backing track from the same recording, with other voices reduced. Redistribution rights have not been verified.

[View from Supper Lane](previews/explore-lane.png) · [Dining room](previews/explore-dining.png) · [Blue kitchen](previews/explore-blue.png)

The [village master](../terraced-village/daylight/models/terraced-village-daylight.blend) contains the editable **Village painted scenery → The Sauce** collection. Its 30 meshes include the restaurant, foundation, path and sign. Edit that collection for changes to Explore, then follow the [world export instructions](../terraced-village/daylight/README.md). The opening world includes the exterior, walls, floors and collision for the entire restaurant. After the first frame the tour loads the furnishings, pass, cookware and bottles from `sauce.glb` in the background. The audio interaction uses the bottle labels in that file and checks for obstructions in both models.

The front door faces north at tour X = 20, Z = 66.4 m. The interior floor is 0.365 m below the world origin. The building and furnishings use fine collision cells. Small props, labels and painted shadows are decorative. Keep the ramp, landing and indoor floor bounds in `tools/about/village/explore-buildings.js` aligned with the foundation if moving the building.

## Standalone design study

The following files retain the original component models and studio lighting. To map a study point (x, y, z) into the tour use (20 − x, z − 0.365, 75 + y).

[Editable Blender scene](models/lamb-sauce.blend) · [Full GLB](models/lamb-sauce.glb) · [Overhead plan](previews/plan.png) · [Cutaway](previews/layout.png) · [Dining room](previews/dining.png) · [Pass](previews/pass.png) · [Blue kitchen](previews/kitchen.png)

## Exterior

[Street corner at dusk](previews/corner.png) · [Red carpet](previews/approach.png) · [Daylight overview](previews/exterior.png) · [Menu at the door](previews/arrival.png) · [Delivery bay](previews/rear.png)

The Sauce has six limestone fins with red and blue uplights, a curved timber sign tower and a brass-trimmed marquee. The entrance menu gives the first clue about Table 07. The amber panels along the sides are decorative lights over solid walls. Two chimney stacks sit over the kitchen hoods. The rear shutter is closed and decorative. The front entrance is the only way in.

Allow about 16.2 × 29.6 m for the building, planters, delivery bay and red carpet, plus space to walk around. The street surface is at Z = −0.33 m. The carpet starts at Y = −14.866 m and rises to the landing over 3.6 m. The open pocket doors leave a 1.83 m gap.

## Walkthrough

Enter from the south between the open pocket doors. On the left, the [cocktail bar](previews/bar.png) serves a house aperitif alongside four bottles of lamb sauce. Check the ledger on the [reception desk](previews/reception.png) and the [missing bottle notice](previews/notice.png) for a reference to Table 07.

The [dining tables](previews/table.png) and booths have 24 place settings. Red and blue votives mark the team colours. From the pass, [look back toward the entrance](previews/salon.png) to see the tiered chandelier, glass panels and mirrors. The blue horizon outside is a Blender lighting effect for these previews.

Look for the [empty sauce boat and Table 07 ticket](previews/ticket.png) at the centre of the pass. Both [service stations](previews/service.png) have plated lamb, scallops and risotto under copper heat lamps.

Walk around the right end of the pass. The [range](previews/range.png) runs parallel to the [Wellington prep bench](previews/prep.png). At the far end, the [sauce fridge](previews/fridge.png) holds 30 bottles beside the [walk-in](previews/walk-in.png), which holds another 160. There are 266 bottles in all, including one in each [drying rack](previews/wash.png). The door in the red kitchen leads to the dry store.

The interior spans 14 × 20.8 m, with the floor at Blender Z = 0 and the entrance at Y = −8.6 m. The interior cameras are at 1.65 m. The angled pass is 1.09 m high. Each side leaves 1.52 m between the end of the pass and the nearest jamb. Both 4.08 m ranges run toward the rear, with a 0.93 m work surface, a parallel cutting bench and a cold station on the opposite wall. The storage doors align with the outer aisles.

## Rebuilding the standalone study

The file opens facing the entrance. Collections 13 and 14 hold the façades, approach and roof. Hide those and collection 15 to isolate the interior. Hide 02, 03, 09 and 11 as well for the cutaway. The preview script switches these collections for each camera. The interior shots keep their original blue-hour backdrop.

The GLB contains the complete restaurant with the mosaics and bottle label embedded. The camera rig, studio ground and exterior lighting in collections 12 and 15 are for Blender previews only. Material emission is included in the GLB, so the result will vary with the viewer’s lighting.

To regenerate the model and previews with Blender 4.3 and OpenImageDenoise, run from the repository root.

```sh
blender -b --factory-startup --python-exit-code 1 -P assets/models/lamb-sauce-restaurant/source/build.py -- approach corner exterior arrival rear layout plan dining salon bar table reception pass kitchen notice ticket service prep range fridge wash walk-in export
```

Use a subset of the view names to render individual shots. Add `draft` for half-size checks or `no-denoise` if the local Cycles build lacks OpenImageDenoise. Use `export` alone for the Blender and GLB files without rendering. Add `cutaway-export` to also write `models/lamb-sauce-cutaway.glb` for open-top inspection.

The bottle uses one shared [label texture](source/label.png). After editing the [vector artwork](source/label.svg), refresh the texture with Inkscape from the repository root before rebuilding.

```sh
inkscape assets/models/lamb-sauce-restaurant/source/label.svg -o assets/models/lamb-sauce-restaurant/source/label.png
```

## References

The [season 2 episode summary](https://en.wikipedia.org/wiki/Hell%27s_Kitchen_(American_TV_series)_season_2#Episodes) associates the delayed sauce with the blue kitchen in “7 Chefs Compete.” The [opening lineup](https://watch.plex.tv/show/hells-kitchen-us/season/2/episode/1) and [blue team still](https://watch.plex.tv/show/hells-kitchen-us/season/2/episode/8) show the steel pier, glass tile, wood and open shelves. [John Janavs’s Season 3 production photos](https://www.johnjanavs.com/Reality_Shows/Pages/Hells_Kitchen_3.html) informed the red carpet, pale fins, curved wood, angled pass, mirrors, deep cooking lines, extraction hoods, dining room lighting and place settings. The dimensions, branding, compact dining area and sauce hunt are original design choices.
