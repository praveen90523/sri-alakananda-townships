# Narava pilot

Run npm ci in frontend using Node 24, then npm run dev. Open http://localhost:3000 and scroll, or choose Enter the Township. The direct link /#township opens the explorer. Use the Views selector for the illustrated plan, or 2D for the numbered grid. The graphics selector adjusts resolution, shadows, tree count and postprocessing. Escape closes the explorer. External images require server access to Cloudinary.

For production use npm run build and npm start. Configure API_URL for existing backend routes. The pilot enquiry form opens a WhatsApp or email draft. No booking is stored. To connect a booking service, replace the draft handoff in src/components/tour/Visit.tsx and validate project IDs and dates server-side. Never pass the demo number as a cadastral ID.

## Asset manifest and evidence

- Project details and logo come from existing company materials in src/data and public/images. Gallery images reuse project records and the Next image optimizer. Rights remain with their respective owners. No rights for redistribution outside this site were established.
- The live developer page https://www.srialakanandatownships.in/projects/visakhapatnam/sri-lakshmi-narasimha-nagar confirmed Narava in Visakhapatnam District, 5 acres, 69 plots and L.P. No. 2/2026. These are published figures. Individual inventory is unknown. Sampled 28 same-origin links from the original homepage. The public reference review was partial. Svanya exposed its entry and lighting UI in Chrome but a complete reservation walkthrough was not verified.
- All rendered geometry, vegetation, shading and the plan in src/components/tour are original procedural illustrations. model.ts controls demo positions. Neither scale, orientation, dimensions, landscaping nor road placement should be used for a purchase decision. No downloaded models or textures. Instancing and lazy loading reduce cost. Manrope and Cormorant Garamond are locally served variable fonts under the OFL from Fontsource.
- Before replacing the illustration, obtain approved CAD or surveyed coordinates with north and units, the signed plan, plot schedule and availability feed, approved house plans and GLBs, verified site markers, and licensed drone, entrance and material photography. Confirm reproduction permissions. No house walkthrough, surveyed interactive map, HDR environment, or detailed construction sequence is supplied. Lighting and the blueprint overlay are illustrative.

## Checks on 26 December 2026

- npm run lint, npm run typecheck, npm run build (42 static outputs) and npm run seo:check (32 existing checks) passed. Gallery has its own metadata outside the existing SEO registry.
- With Chrome installed, run npm run tour:check against the running server. Set PREVIEW_URL to test another port. Passed on the loopback production preview. Covers canvas creation, scroll and reverse, lighting controls, master plan, demo selection and stepping, empty enquiry validation, gallery presence and reduced-motion 2D fallback. Width assertions span 320 to 1280 CSS pixels. No enquiry sent. The sandboxed development server returned image optimizer errors when blocked from Cloudinary. The network-enabled production browser run reported none.
- Physical mobile devices, all navigation paths, screen readers, sustained GPU performance, Core Web Vitals, backend delivery and live availability were not verified. Headless Chrome may use software rendering.
