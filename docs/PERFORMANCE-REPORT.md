# Phase 18 performance observations

Production Chrome automation at 1100 × 800 sampled renderer frame counts over intervals of at least three seconds. The browser was launched headless with SwiftShader allowed. GPU identity was not verified.

| View | Sample FPS | Renderer calls |
| --- | ---: | ---: |
| Opening view on automatic settings | 116.2 | 291 |
| Selected plot at night on Low | 135.1 | 95 |

The initial unbatched development preview reported 1,306 calls. Different shadows, camera positions, visibility and render passes affect these figures. Postprocessing can report only the last pass. An earlier development sample with high settings was 15.9 FPS. These short samples provide no sustained performance guarantee.

Low, Balanced and High use pixel ratios 0.8, 1.2 and 1.65. Low disables shadows and postprocessing. Balanced and High use 1024 and 2048 shadow maps. Auto starts at Low on narrow or low-core devices and Balanced otherwise. A sample under 27 FPS lowers Auto quality. The canvas pauses offscreen.

The GLB is 9.98 MB before HTTP compression. The preview is a capture of the real model. Total homepage transfer, GPU memory, repeated navigation memory growth, physical phone FPS, RTX 2050 FPS and sustained thermal performance were not measured. Profile both tours on actual devices before launch.


## Current showroom measurements

These figures supersede the original three-tier configuration above. Chrome on the local development server was allowed to use SwiftShader. The browser GPU was not verified. Samples are rolling windows, include startup and shader compilation, and may straddle changes of view. Other developer and rendering jobs ran during portions of testing.

| 1280 x 800 chapter | Original FPS / calls | Updated FPS / calls |
| --- | --- | --- |
| Opening | 87.3 / 291 | 44.1 / 304 |
| Entrance | 135.6 / 291 | 88.8 / 304 |
| Villa | 132.9 / 262 | 90.1 / 291 |
| Night | 118.7 / 291 | 78.1 / 304 |

The added detail costs throughput. The updated scene transfers about 14.4 MB of GLBs and maps before HTTP compression, up from 9.98 MB. The on-demand MP4 is about 2.05 MB. Mobile, Balanced, High and Ultra use 1, 1.25, 1.55 and 1.75 pixel ratios with disabled, 1024, 2048 and 3072 shadow maps respectively. Auto can drop a tier below 27 FPS. An early Ultra sample showed 11.5 FPS with postprocessing. After removing it and reducing resolution, a rolling sample during the final switch to Ultra was 54.9 FPS. This is not a sustained benchmark. Retest on physical devices before release.
