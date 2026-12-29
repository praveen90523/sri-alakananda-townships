# Aero Connect implementation

All source paths below are relative to frontend. The existing App Router layout owns the header, footer, contact shortcuts and metadata. The original home page already included a separate procedural Narava tour. The client authorized an export of Phase 11 after the GLB was found missing.

| Phase | Work and files |
| --- | --- |
| 13 | Created src/app/aero-experience/page.tsx, src/components/three/Aero.tsx, Scene.tsx and model.ts. The client-only canvas loads public/models/aero-connect.glb through Drei. One mixer plays the clips. Plot and asphalt bounds determine aerial framing without including distant mountains. |
| 14 | Added camera.ts and src/data/aero.ts. Nine shots follow the entrance at positive Z, central avenue, villas, palms and site plan. GSAP drives Lenis and ScrollTrigger updates a progress ref. Manual mode suspends scroll control. Escape restores it. |
| 15 | Added Horizon.tsx and lighting.ts. ACES, a shader sky, fog, procedural environment and shadow maps support the model materials. High mode adds SSAO, threshold bloom and vignette. No depth of field or additional wind was applied. |
| 16 | Scene.tsx derives hit areas from the 16 original plot meshes. Aero.tsx supplies keyboard selection, reset and enquiry links. Model references have no approved inventory mapping. |
| 17 | Four lighting presets interpolate sunlight, hemisphere, sky, fog, exposure, reflections, lit windows and two local lights on supported settings. |
| 18 | Added scripts/aero-pack.mjs, aero.css and public/images/aero-preview.webp. See the optimization and performance reports. |
| 19 | Modified src/views/Home.tsx to open with a short Aero camera move. The dedicated route carries the full tour. Changed the Narava heading to h2 in src/components/tour/Tour.tsx and tour.css. Existing navigation, forms, gallery, location pages and backend remain in place. The homepage retains its original sections rather than duplicating the gallery and map. |
| 20 | Added scripts/aero-check.mjs and scripts/aero-responsive.mjs. See TESTING-REPORT.md and DEPLOYMENT-GUIDE.md. |

The visualization is conceptual. Obtain a signed plot mapping and current property data before publishing availability, dimensions, price or facing. Confirm client approval of the visual treatment and the two tours on the homepage.

