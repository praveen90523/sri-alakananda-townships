# Deployment checklist

Use frontend as the Next.js project root. This build used Node 24, Next 16.3.8, React 19.2.8, Three 0.187.0, Fiber 9.8.2, Drei 10.7.9, GSAP 3.15.1, Lenis 1.3.32, React Three Postprocessing 3.2.2 and postprocessing 6.39.6. The separate repository root manifest uses another Three version. Use the frontend lockfile for deployment.

1. On a clean build host run `npm ci` in frontend. Preserve existing server-side API_URL and image hosting configuration. Keep secrets out of public variables.
2. Include public/models/aero-connect.glb and public/images/aero-preview.webp. Exclude the existing public/model/*.blend source files from the deployment artifact. Next serves public files directly. Keep model-source outside the web root.
3. Run `npm run lint`, `npm run typecheck`, `npm run build`, then `npm run seo:check`. Start with `npm start` or use the existing Next hosting configuration.
4. Set PREVIEW_URL to the preview origin and run both browser checks from TESTING-REPORT.md with Chrome installed. Verify the GLB returns binary data and that caching refreshes on model revisions.
5. Confirm the conceptual disclosure, property mapping, navigation, enquiry delivery in staging and mobile performance with the client before release. Revert the page changes and matching public assets together if needed.

No production deployment, database changes or external messages were made.


## Showroom release additions

Ship all of frontend/public/models, images/aero-film.webp, images/aero-preview.webp and images/project-media together. Serve MP4 with byte ranges. Keep the working renders, backups, Blender files and OptiX cache outside the deployment. The existing public/model directory contains editable source and must be excluded in the deployment packaging. Do not confuse it with public/models.

Run node scripts/showroom.mjs, node scripts/aero-check.mjs, node scripts/aero-responsive.mjs and node scripts/visual.mjs review from frontend with PREVIEW_URL set to the local origin. They write captures to docs. Use a test environment to verify enquiry delivery. Obtain client review of the proposed design and rights before release. No deployment or database changes were performed.
