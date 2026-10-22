"use client";

import { useEffect } from 'react';
import { usePathname } from "next/navigation";

/* ============================================================
   SCROLL RESTORATION

   A route change scrolls to the top — the original behaviour,
   unchanged.

   A route change WITH a hash scrolls to that element instead.
   This is what makes the header's cross-page anchors work:
   "Why Alakananda" is /#why and "Investment Guide" is /#invest,
   so clicking either from a project page has to navigate home
   AND land on the section. Without this the browser resolves the
   hash before React has rendered the target and the visitor
   arrives at the top of the page with no idea why.

   The lookup is deferred one frame because the new route's DOM
   does not exist during this effect on the first paint after a
   navigation. `scroll-mt-*` on each target keeps the section
   heading clear of the sticky header.

   Next.js has no hook for the hash — it never reaches the server —
   so it is read from window.location once the pathname changes.
   That is the same moment React Router's useLocation() reported it.
   ============================================================ */
const ScrollToTop = () => {
    const pathname = usePathname();

    useEffect(() => {
        const { hash } = window.location;
        if (!hash) {
            window.scrollTo(0, 0);
            return undefined;
        }

        const frame = requestAnimationFrame(() => {
            const target = document.getElementById(hash.slice(1));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.scrollTo(0, 0);
            }
        });

        return () => cancelAnimationFrame(frame);
    }, [pathname]);

    return null;
};

export default ScrollToTop;
