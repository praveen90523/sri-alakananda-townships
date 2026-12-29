# Aero Connect graphics audit

Inspected both GLBs, the active Phase 11 Blender scene, the React Three Fiber renderer and Chrome captures at 1280 by 800. The scene contains 387 nodes, 211,988 indexed triangles, 260 animation clips and 16 plot meshes. Only 96 of 1,306 primitives expose TEXCOORD_0. Five embedded images serve 62 materials. No material references a normal texture. Compression had preserved geometry while leaving an uneven level of detail.

| Evidence | Action |
| --- | --- |
| [Opening](beforeaerial.jpg) shows repeated faceted crowns, uniform plots and a steep overview | Add leaf clusters and variation maps. Lower the camera and shift the focus away from the headline. |
| [Gate](before1.jpg) has a hard asphalt edge in grass | Continue paving, stripe and sidewalks. Add a slatted surround. |
| [Villa chapter](before3.jpg) faces vacant ground | Use the measured villa location at X 17, Z 30. Check palm clearance in [the new frame](after3.jpg). |
| [Night](before7.jpg) lacks pools beneath lamps | Add a single shaded plane, warm signage and separate tail light colour. |
| Plot controls disappeared when entering from a deep scroll position | Pin the interactive stage to the viewport. Verify [mobile selection](mobile-plot.jpg). |

The four houses share one design. The cars, hedge balls, palm fronds, open terrain and distant hills still reveal the simplified model. Upgrade those meshes and supply approved architectural drawings and survey boundaries before presenting the imagery as representative of construction. No verified plot inventory is linked.
