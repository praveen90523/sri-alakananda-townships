import type { Config } from "tailwindcss";

/* ============================================================
   SRI ALAKANANDA TOWNSHIP — GLOBAL DESIGN TOKENS
   One palette, one type scale, one radius scale, one shadow
   scale. Nothing outside this file (and src/index.css) is
   allowed to introduce a colour, font or shadow of its own.

   navy  #0D1B4B  primary brand — headers, footer, headings,
                  primary CTA, dark feature sections.
   gold  #D4A72C  accent ONLY — eyebrows, active underlines,
                  hairline rules, small icon highlights.
   green #25D366  WhatsApp, never restyled to brand colours.
   ============================================================ */
const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* WhatsApp keeps its native identity everywhere. */
        whatsapp: {
          green: "#25D366",
          teal:  "#128C7E",
          dark:  "#075E54",
        },
        /* Social platform brand colours — used ONLY for the social
           icons in the footer and on the Contact page, never for site
           chrome. Each is the platform's own published brand value, so
           the icon stays recognisable instead of reading as decoration.
           Instagram has no single flat colour; its gradient is defined
           as a utility in src/index.css and `instagram` below is the
           magenta mid-stop, kept for focus rings and text. */
        social: {
          instagram: "#D62976",
          facebook:  "#1877F2",
          youtube:   "#FF0000",
          linkedin:  "#0A66C2",
        },
        brand: {
          navy:         "#0D1B4B", // primary brand navy
          "navy-hover": "#1B2E70", // slightly lighter navy — primary CTA hover
          "navy-deep":  "#081235", // deepest navy — footer ground
          gold:         "#D4A72C", // accent gold
          "gold-soft":  "#E3C05C", // gold hover / dot
          "gold-tint":  "#F7F1DF", // faintest gold wash
          tint:         "#F1F4FA", // very subtle light blue — secondary CTA hover
          canvas:       "#F8F7F2", // off-white page background
          white:        "#FFFFFF",
          border:       "#E4E8EF", // card & surface border
          muted:        "#5F7187", // secondary body text
          danger:       "#C0392B", // form validation only — never decorative
          "danger-tint":"#FDF3F2", // faint wash behind an invalid field
          "on-dark":    "#C7D2E4", // secondary text on navy
        },
      },
      fontFamily: {
        /* The faces are self-hosted by next/font (src/app/fonts.ts), which
           exposes each as a CSS variable. The family names stay listed
           after it so the stack reads the same as it always has. */
        serif: ["var(--font-playfair)", '"Playfair Display"', "Georgia", "serif"],
        sans:  ["var(--font-inter)", "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      borderRadius: {
        // control = buttons/inputs · card = project cards · panel = large surfaces
        control: "6px",
        card:    "10px",
        panel:   "14px",
      },
      boxShadow: {
        soft:         "0 1px 2px rgba(13, 27, 75, 0.05)",
        card:         "0 1px 2px rgba(13, 27, 75, 0.04), 0 8px 24px -16px rgba(13, 27, 75, 0.20)",
        "card-hover": "0 2px 4px rgba(13, 27, 75, 0.05), 0 16px 32px -18px rgba(13, 27, 75, 0.26)",
        menu:         "0 18px 48px -24px rgba(13, 27, 75, 0.32)",
      },
      transitionTimingFunction: {
        // Calm, slightly-decelerating curve used across the Projects motion.
        premium: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
