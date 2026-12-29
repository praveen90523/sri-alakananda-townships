# Browser renderer

The frontend uses the existing Fiber canvas and WebGL2. Scene.tsx loads the compressed base, Blender detail layer and two 1024 square procedural WebP maps. model.ts clones materials and generates dominant-axis UVs on selected rigid meshes. The linear variation map modulates colour and roughness. The normal map uses lower strength on walls than asphalt. This is a shared procedural treatment and can show seams. Bespoke scanned surfaces and full UV unwrapping remain future work.

lighting.ts interpolates four sun, exposure and hemisphere presets. Three light panels give glass reflection cues. The horizon follows fog colour. The night shader computes repeated radial falloff along each road edge. It approximates illumination without a point light at every pole. ACES and the standard output colour conversion run in the renderer. The expensive composer was removed after profiling. Mobile skips shadow maps. See PERFORMANCE-REPORT.md for tiers.

Changes are concentrated in frontend/src/components/three, data/aero.ts, data/media.ts, FloatingWhatsApp.tsx and app/globals.css. Shared heading, focus, spacing and control treatments carry across existing pages. No new dependencies were installed.
