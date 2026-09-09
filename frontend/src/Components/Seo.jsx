import {
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_ALT,
    LEGAL_NAME,
    absoluteImage,
    absoluteUrl,
} from "../data/site.js";

/* ============================================================
   SEO — the one component that writes a page's <head>.

   React 19 hoists <title>, <meta>, <link> and <script> rendered
   anywhere in the tree into <head>, so a page declares its own
   metadata inline and React does the rest. No helmet dependency.

   Callers almost never pass these props by hand — they spread a
   route entry out of src/data/seo.js:

       <Seo {...getRouteSeo("/projects")} jsonLd={…} />

   which is what keeps titles unique and canonicals consistent.

   IMPORTANT — this is a client-rendered SPA, so these tags only
   exist after JavaScript runs. Googlebot renders JS and sees them;
   the social crawlers (WhatsApp, Facebook, LinkedIn, X, Slack) do
   NOT. scripts/prerender-head.mjs writes the same tags into static
   HTML at build time so those crawlers get them too. If you add a
   prop here, add it there as well or the two will disagree.
   ============================================================ */

const Seo = ({
    title,
    description,
    path = "/",
    image,
    imageAlt,
    /** "website" for listings and static pages, "article" for posts. */
    type = "website",
    /** Pass "noindex, follow" for pages that must stay out of the index. */
    robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    /** One JSON-LD object, or an array of them. */
    jsonLd,
}) => {
    const canonical = absoluteUrl(path);
    /* absoluteImage(), not the raw value: a crawler resolving og:image
       has no page context, so a relative path yields no preview card. */
    const ogImage = absoluteImage(image) ?? DEFAULT_OG_IMAGE;
    const ogImageAlt = imageAlt ?? (image ? title : DEFAULT_OG_IMAGE_ALT);

    /* One <script> per document. An array is emitted as a JSON array,
       which is valid JSON-LD and easier for crawlers than several
       competing blocks. */
    const structuredData = Array.isArray(jsonLd)
        ? jsonLd.filter(Boolean)
        : jsonLd
          ? [jsonLd]
          : [];

    return (
        <>
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={canonical} />
            <meta name="robots" content={robots} />

            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={LEGAL_NAME} />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonical} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:alt" content={ogImageAlt} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
            <meta name="twitter:image:alt" content={ogImageAlt} />

            {structuredData.length > 0 && (
                <script
                    type="application/ld+json"
                    // JSON.stringify output is escaped below so a stray "</script>"
                    // inside any text field cannot break out of the tag.
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(
                            structuredData.length === 1 ? structuredData[0] : structuredData
                        ).replace(/</g, "\\u003c"),
                    }}
                />
            )}
        </>
    );
};

export default Seo;
