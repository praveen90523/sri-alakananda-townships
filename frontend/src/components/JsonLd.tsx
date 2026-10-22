import type { JsonLdNode } from "../types/seo";

/* ============================================================
   JSON-LD — one <script type="application/ld+json"> per page.

   Pages pass the @graph document built by fullGraphForPath() in
   src/data/seo.ts (or a page-specific graph, as a blog post does),
   so the structured data comes from the same table the metadata
   and the sitemap are built from. Rendered on the server, so a
   crawler that never runs JavaScript still reads it.
   ============================================================ */

interface JsonLdProps {
    data: JsonLdNode | null | undefined;
}

const JsonLd = ({ data }: JsonLdProps) => {
    if (!data) return null;

    return (
        <script
            type="application/ld+json"
            // JSON.stringify output is escaped so a stray "</script>" inside
            // any text field cannot break out of the tag.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
        />
    );
};

export default JsonLd;
