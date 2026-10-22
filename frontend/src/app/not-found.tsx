import type { Metadata } from "next";

import NotFound from "../views/NotFound";

/* Every unmatched URL, and every notFound() a route calls for a slug
   it does not know. Next.js sends it with a real 404 status. */
export const metadata: Metadata = {
    title: { absolute: "Page Not Found | Sri Alakananda Townships" },
    description:
        "The page you are looking for is not available. Browse our VMRDA and VUDA approved plotted developments across Visakhapatnam, Vizianagaram and Anakapalli.",
    robots: "noindex, follow",
};

export default function NotFoundPage() {
    return <NotFound />;
}
