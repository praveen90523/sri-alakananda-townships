import type { NextConfig } from "next";

import { LEGACY_PROJECT_CITY_PATHS, LEGACY_PROJECT_PATHS } from "./src/data/projects";
import { INDEXABLE_ROUTES } from "./src/data/seo";

/* ============================================================
   REDIRECTS — every old URL that still has to land somewhere.

   In the Vite build these existed twice: as client-side
   <Navigate> routes in src/App.jsx (a 200 on a URL that no longer
   exists) and as real 301s in dist/_redirects, written by
   scripts/prerender-head.mjs for Netlify / Cloudflare Pages. They
   are now one list, answered by the server with a 301 on any host.

   Generated from the same legacy maps src/data/projects.ts
   exports, so a redirect cannot exist in one place and not the
   other.
   ============================================================ */

/* Old one-segment project URLs (/projects/aero-connect) and project
   URLs whose city changed, to their canonical /projects/:city/:slug.
   A path that is itself a real page must never be redirected away. */
const LEGACY_PAIRS: [string, string][] = [
    ...Object.entries(LEGACY_PROJECT_PATHS).map(([slug, to]): [string, string] => [`/projects/${slug}`, to]),
    ...Object.entries(LEGACY_PROJECT_CITY_PATHS),
].filter(([from, to]) => from !== to && !INDEXABLE_ROUTES.some((route) => route.path === from));

/* Old top-level aliases. Resale Plots was removed from the site on
   2026-09-08; its URLs were indexable and are in the wild, so they
   point at /projects rather than 404ing — and at /projects directly,
   never at each other, because a redirect whose target is itself
   redirected is a chain. */
const ALIAS_REDIRECTS: [string, string][] = [
    ["/project-videos", "/projects/videos"],
    ["/ind-houses", "/projects/independent-houses"],
    ["/resale-plots", "/projects"],
    ["/projects/resale-plots", "/projects"],
    ["/projects/resale-plots/:slug*", "/projects"],
    ["/resources", "/property-guide"],
    ["/terms-and-conditions", "/terms"],
];

const nextConfig: NextConfig = {
    turbopack: { root: process.cwd() },
    /* Every remote host a next/image can point at. The project photos,
       heroes and district cards are on Cloudinary; video stills come
       from YouTube. A new host pasted into src/data/media.ts must be
       added here too, or that image fails to render. Files in public/
       need no entry. */
    images: {
        formats: ["image/avif", "image/webp"],
        remotePatterns: [
            { protocol: "https", hostname: "res.cloudinary.com" },
            { protocol: "https", hostname: "images.unsplash.com" },
            { protocol: "https", hostname: "img.youtube.com" },
        ],
    },

    async rewrites() {
        const backendOrigin = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        return [
            {
                source: "/api/:path*",
                destination: `${backendOrigin}/api/:path*`,
            },
        ];
    },

    async redirects() {
        return [
            ...[...LEGACY_PAIRS, ...ALIAS_REDIRECTS].map(([source, destination]) => ({
                source,
                destination,
                statusCode: 301 as const,
            })),
            /* Not permanent: /admin/login is a convenience alias, not a
               moved page. */
            { source: "/admin/login", destination: "/admin", permanent: false },
        ];
    },
};

export default nextConfig;
