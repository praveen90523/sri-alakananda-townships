import { Inter, Playfair_Display } from "next/font/google";

/* ============================================================
   FONTS — the two faces the design system uses, and the same
   weights index.html requested from Google Fonts:

     Playfair Display 500 · 600 · 700   editorial headings
     Inter            400 · 500 · 600 · 700   body, UI and data

   next/font downloads them at build time and serves them from this
   site's own origin, so there is no request to fonts.googleapis.com
   at all and the files are preloaded from the document head.
   `display: "swap"` is kept: text renders in the fallback face first
   and is never invisible while Playfair loads.

   Each face is exposed as a CSS variable, which tailwind.config.ts
   puts at the front of `font-serif` / `font-sans`.
   ============================================================ */

export const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["500", "600", "700"],
    display: "swap",
    variable: "--font-playfair",
    preload: false,
});

export const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    display: "swap",
    variable: "--font-inter",
    preload: false,
});
