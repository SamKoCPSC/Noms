# Where’s the lamb sauce?

A standalone restaurant layout for a possible Explore destination. The village master, shipped models and guided route are unchanged.

[Editable Blender scene](models/lamb-sauce.blend) · [Cutaway GLB](models/lamb-sauce.glb) · [Overhead plan](previews/plan.png) · [Cutaway](previews/layout.png) · [Dining room](previews/dining.png)

## Walkthrough

Enter from the south, with the bar to the left and the [missing bottle notice](previews/notice.png) on the right. Every dining table has sauce. The hot pass has an [order ticket and an empty ring](previews/ticket.png). Take the right-hand opening around the pass, walk along the blue range and look through the doorway at the back. The [walk-in](previews/walk-in.png) has 160 bottles across five shelves. The opposite door in the red kitchen leads to a dry store.

The interior spans 14 × 17.2 m, with the floor at Blender Z = 0. The front door is at Y = −8.6 m. The camera height for the interior views is 1.65 m. Cooking surfaces measure about 0.93 m high, and the pass measures 1.09 m high. The sides of the pass leave roughly 1.59 m between the counter ends and the side walls. The narrowest turns are beside the booth ends and between the pass and the ranges. Check these turns again when adding village collision.

## Blender

The file opens as a cutaway. Show collections 02, 03, 09 and 11 in the viewport and render to include the full dining walls, ceiling, extractors and heat lamps. Collection 12 holds the review cameras, studio floor and lighting. The GLB includes the open model with its materials and excludes the review rig. Use the Blender scene for the complete interior and the lighting shown in the previews.

To regenerate the model and previews with Blender 4.3 and OpenImageDenoise, run from the repository root.

```sh
blender -b --factory-startup --python-exit-code 1 -P assets/models/lamb-sauce-restaurant/source/build.py -- layout plan dining notice ticket walk-in export
```

Use a subset of the view names to render individual shots. An extra `pass` camera is available for an oblique view. Add `draft` for half-size checks or `no-denoise` if the local Cycles build lacks OpenImageDenoise. Use `export` alone for the Blender and GLB files without rendering.

## References

The [season 2 episode summary](https://en.wikipedia.org/wiki/Hell%27s_Kitchen_(American_TV_series)_season_2#Episodes) associates the delayed sauce with the blue kitchen in “7 Chefs Compete.” The [art team’s restaurant study](https://www.hellskitchendesign.com/project-1) and [later dining room photo](https://static.wixstatic.com/media/d19623_936a042b744146ccb1d5a6e9b19802e3~mv2_d_3264_2448_s_4_2.jpg) informed the mirrored cooking lines and the entrance sightline. The dimensions, branding, compact dining area and sauce hunt are original design choices.
