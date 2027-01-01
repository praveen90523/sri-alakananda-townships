# Phase 13 and 18 model audit

Blender 5.3.1 opened model-source/aero-phases/Aero-Connect-Phase-11.blend in background mode with script auto-execution disabled. Its five scenes include multiple versions of the project. Exporting all scenes yielded 64 plot nodes. The active Aero WEB.001 scene matched the supplied report.

The export used GLB, active scene only, Y up, scene animation sampling every five frames. The 900-frame source produced clips of about 29.87 seconds. Sampling trades temporal precision for size. The Blender files remain unchanged.

| Measure | Result |
| --- | ---: |
| Nodes | 387 |
| Meshes | 383 |
| Triangles | 211,988 |
| Mesh primitives | 1,306 |
| Plot nodes | 16 |
| Animation clips and distinct target nodes | 260 each |
| Material records | 62 |
| Embedded 512 × 512 textures | 5 |
| Uncompressed GLB | 12,975,536 bytes |
| Meshopt GLB | 9,981,744 bytes |

The five images cover plots, asphalt, garden grass, grass and mountain vegetation. RGBA8 storage would be 5 MiB or about 6.67 MiB with mipmaps. This estimate excludes render targets and geometry.

The raw backup is model-source/aero-connect.glb at repository root. From frontend run `node scripts/aero-pack.mjs` to regenerate the public file from that backup. The script uses the installed meshoptimizer dependency and verifies decoded compressed views byte for byte. For a new revision archive the old backup first and explicitly supply the new raw export at that backup path. Recheck plot names, bounds and landmarks before use.

The 240 detailed palm leaf meshes have distinct local bounds and five primitives each. BatchedMesh groups geometry by material and updates each transform from the mixer. The individual plots remain independent. No animation tracks were removed. KTX2 and lossy geometry simplification were deferred.

