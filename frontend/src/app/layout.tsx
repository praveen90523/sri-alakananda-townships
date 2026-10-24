import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preconnect } from "react-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import MobileActionBar from "../components/MobileActionBar";
import { SITE_URL } from "../data/site";
import { inter, playfair } from "./fonts";
import "./globals.css";

/* ============================================================
   ROOT LAYOUT — the shell every page renders inside.

   This is what src/App.jsx, src/main.jsx and index.html were in
   the Vite app: the header, footer, quick-contact bars and
   skip link around every route, plus the document defaults.
   The routes themselves now live in the src/app/ folder tree,
   and the old URL aliases are 301s in next.config.ts.

   The title and description below are the fallback only — every
   page exports its own metadata from src/data/seo.ts. Keep them in
   step with the home route entry, plural company name included.
   ============================================================ */

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: "Sri Alakananda Townships | Residential Plots in Andhra Pradesh",
    description:
        "Sri Alakananda Townships Pvt. Ltd. develops residential plotted layouts across Visakhapatnam, Vizianagaram and Anakapalli in Andhra Pradesh.",
    /* No `robots` default here: every page sets its own (see
       src/lib/metadata.ts), and a default would be emitted alongside the
       404 page's noindex. */
    icons: {
        /* The official crest, cropped to its edges and downscaled (see
           src/components/Logo.tsx). It replaces favicon.svg, a compass
           mark carried over from the Vite build that was never the
           company's logo — and is what browser tabs and Google's
           result favicon showed. 48px and 192px because Google wants
           a multiple of 48px; browsers pick the nearest size. */
        icon: [
            { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
            { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
        ],
        /* Home-screen icon on iOS/iPadOS — a 180×180 downscale of the
           official logo. */
        apple: "/apple-touch-icon.png",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#0D1B4B",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    /* The hand-built Unsplash srcSets (src/data/media.ts) are fetched
       straight from the CDN, so open that connection early. Project
       photography goes through next/image on this origin instead. */
    preconnect("https://images.unsplash.com", { crossOrigin: "anonymous" });

    return (
        <html lang="en-IN" className={`${playfair.variable} ${inter.variable}`}>
            <body>
                {/* .reveal hides content until an IntersectionObserver shows
                    it. Without JavaScript nothing would ever show it, so
                    the hidden state is switched off there. */}
                <noscript>
                    <style>{`.reveal{opacity:1;transform:none}`}</style>
                </noscript>
                <div className="app-root">
                    {/* pb-action-bar reserves the height of the fixed mobile
                        action bar so the last row of the footer is never
                        sitting underneath it. The utility is a no-op from
                        `sm` up, where the bar is not rendered. */}
                    <div className="pb-action-bar flex min-h-screen w-full max-w-full overflow-x-hidden flex-col bg-brand-canvas">
                        <ScrollToTop />
                        {/* Each page renders its own <main>, so this wrapper stays a div. */}
                        <a
                            href="#main-content"
                            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
                        >
                            Skip to main content
                        </a>
                        <Header />
                        <div id="main-content" className="flex-grow">
                            {children}
                        </div>
                        <Footer />
                        {/* Two presentations of the same quick contact, never
                            both at once: phones get the three-up action bar
                            pinned to the bottom of the screen, tablet and
                            desktop keep the floating WhatsApp button.
                            <FloatingWhatsApp> hides itself below `sm`. */}
                        <MobileActionBar />
                        <FloatingWhatsApp />
                    </div>
                </div>
            </body>
        </html>
    );
}
