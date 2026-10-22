/* ============================================================
   BlogSeoStudio / analyzer.ts — pure content-analysis logic.

   No JSX, no side effects: takes the current form state and returns
   plain data (a checklist + five 0–100 scores) that both the AEO
   section's mini-checklist and the full "SEO Analysis" dashboard
   render. Keeping the logic in one place means the two views can
   never disagree about whether, say, the focus keyword is in the
   title.

   Deliberately conservative: this rewards clear structure and
   genuinely helpful content (a direct answer, FAQs, alt text,
   reasonable length) and does NOT reward keyword repetition beyond
   a light, natural presence — see item #25 of the brief ("do not
   punish content excessively for not meeting arbitrary keyword-
   density targets", "avoid keyword stuffing").
   ============================================================ */

import type { BlogCoreFields, BlogSeo } from "../../types/blog";
import type { CheckStatus } from "./ui";

export interface ContentHeading {
    level: number;
    text: string;
}

/** The structural facts parsed out of the editor's HTML. */
export interface ParsedContent {
    text: string;
    wordCount: number;
    headings: ContentHeading[];
    paragraphs: string[];
    sentences: string[];
    internalLinks: number;
    externalLinks: number;
    images: { src: string; alt: string }[];
    listCount: number;
    tableCount: number;
    firstParagraph: string;
}

export type CheckCategory = "seo" | "aeo" | "geo" | "content" | "technical";

export interface CheckItem {
    id: string;
    category: CheckCategory;
    status: CheckStatus;
    label: string;
}

export type Scores = Record<CheckCategory | "overall", number>;

interface AnalysisInput {
    core: BlogCoreFields;
    seo: BlogSeo;
    content: ParsedContent;
}

/** Parse the Tiptap HTML into the structural facts every check needs.
 *  Browser-only (DOMParser) — this module is only ever used from the
 *  admin form, which always runs client-side. */
export function parseContentHtml(html: string): ParsedContent {
    const empty: ParsedContent = {
        text: "", wordCount: 0, headings: [], paragraphs: [], sentences: [],
        internalLinks: 0, externalLinks: 0, images: [], listCount: 0, tableCount: 0,
        firstParagraph: "",
    };
    if (!html || typeof window === "undefined" || !window.DOMParser) return empty;

    const doc = new DOMParser().parseFromString(html, "text/html");
    const text = (doc.body.textContent || "").replace(/\s+/g, " ").trim();
    const words = text.split(" ").filter(Boolean);
    const headings = Array.from(doc.querySelectorAll("h1,h2,h3,h4")).map((h) => ({
        level: Number(h.tagName[1]),
        text: (h.textContent ?? "").trim(),
    }));
    const paragraphs = Array.from(doc.querySelectorAll("p"))
        .map((p) => (p.textContent ?? "").trim())
        .filter(Boolean);
    const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
    const links = Array.from(doc.querySelectorAll("a[href]"));
    const internalLinks = links.filter((a) => {
        const href = a.getAttribute("href") || "";
        return href.startsWith("/") || href.includes("srialakanandatownship.in");
    }).length;
    const externalLinks = links.length - internalLinks;
    const images = Array.from(doc.querySelectorAll("img")).map((img) => ({
        src: img.getAttribute("src") || "",
        alt: img.getAttribute("alt") || "",
    }));
    const listCount = doc.querySelectorAll("ul,ol").length;
    const tableCount = doc.querySelectorAll("table").length;

    return {
        text, wordCount: words.length, headings, paragraphs, sentences,
        internalLinks, externalLinks, images, listCount, tableCount,
        firstParagraph: paragraphs[0] || "",
    };
}

const includesLoose = (haystack: string | undefined, needle: string | undefined) =>
    !!needle && !!haystack && haystack.toLowerCase().includes(needle.toLowerCase());

/** Reading time in whole minutes, floor 1 once there's actually
 *  something to read — standard 200 wpm estimate. Zero words is
 *  zero minutes, not "1 min read", which used to show alongside
 *  "0 words" and looked like made-up data. */
export const readingTime = (wordCount: number): number => (wordCount > 0 ? Math.max(1, Math.round(wordCount / 200)) : 0);

/** Is there enough real content to analyze at all? Below this, every
 *  score would just be measuring empty defaults (a pre-filled entity
 *  name, a default robots value, etc.) rather than anything the admin
 *  actually did — which is what made a brand-new, empty post show a
 *  45/100 "score" that had nothing behind it. */
export const hasEnoughToAnalyze = ({ core, content }: Omit<AnalysisInput, "seo">): boolean =>
    !!core.title?.trim() || content.wordCount >= 20;

/**
 * Build the full checklist. Each item: { id, category, status, label }
 * category ∈ seo | aeo | geo | content | technical
 * status   ∈ good | warn | missing
 */
export function computeChecklist({ core, seo, content }: AnalysisInput): CheckItem[] {
    const items: CheckItem[] = [];
    const push = (id: string, category: CheckCategory, status: CheckStatus, label: string) =>
        items.push({ id, category, status, label });

    const fk = seo?.seo?.focusKeyword?.trim();
    const seoTitle = seo?.seo?.seoTitle || core.title || "";

    // ---------------- SEO ----------------
    if (!fk) {
        push("fk-set", "seo", "warn", "No focus keyword set yet — pick the one phrase this post should rank for.");
    } else {
        push("fk-title", "seo", includesLoose(core.title, fk) ? "good" : "warn",
            includesLoose(core.title, fk) ? "Focus keyword appears in the Blog Title." : "Focus keyword is not in the Blog Title.");
        push("fk-seotitle", "seo", includesLoose(seoTitle, fk) ? "good" : "warn",
            includesLoose(seoTitle, fk) ? "Focus keyword appears in the SEO Title." : "Focus keyword is not in the SEO Title.");
        push("fk-meta", "seo", includesLoose(core.metaDescription, fk) ? "good" : "warn",
            includesLoose(core.metaDescription, fk) ? "Focus keyword appears in the Meta Description." : "Focus keyword is not in the Meta Description.");
        push("fk-url", "seo", includesLoose((core.permalink || "").replace(/-/g, " "), fk) ? "good" : "warn",
            includesLoose((core.permalink || "").replace(/-/g, " "), fk) ? "Focus keyword appears in the URL slug." : "Focus keyword is not in the URL slug.");
        push("fk-first-para", "seo", includesLoose(content.firstParagraph, fk) ? "good" : "warn",
            includesLoose(content.firstParagraph, fk) ? "Focus keyword appears in the first paragraph." : "Focus keyword is not in the first paragraph.");
        const inHeadings = content.headings.some((h) => includesLoose(h.text, fk));
        push("fk-headings", "seo", inHeadings ? "good" : "warn",
            inHeadings ? "Focus keyword appears in at least one heading." : "Focus keyword does not appear in any heading.");

        const density = content.wordCount > 0
            ? (content.text.toLowerCase().split(fk.toLowerCase()).length - 1) / content.wordCount * 100
            : 0;
        if (density === 0) push("fk-density", "seo", "warn", "Focus keyword does not appear in the body content.");
        else if (density > 3) push("fk-density", "seo", "warn", "Focus keyword may be overused — write naturally rather than repeating it.");
        else push("fk-density", "seo", "good", "Focus keyword usage in the body reads naturally.");
    }

    push("meta-len", "seo",
        !core.metaDescription ? "missing" : core.metaDescription.length > 160 ? "warn" : core.metaDescription.length < 50 ? "warn" : "good",
        !core.metaDescription ? "Meta description is missing." : core.metaDescription.length > 160
            ? "Meta description is longer than 160 characters." : core.metaDescription.length < 50
            ? "Meta description is quite short." : "Meta description length is good.");

    push("seo-title-len", "seo",
        !seoTitle ? "missing" : seoTitle.length > 60 ? "warn" : "good",
        !seoTitle ? "SEO title is missing." : seoTitle.length > 60 ? "SEO title is longer than 60 characters." : "SEO title length is good.");

    // ---------------- Content ----------------
    push("word-count", "content",
        content.wordCount >= 600 ? "good" : content.wordCount >= 300 ? "warn" : "missing",
        `Body has ${content.wordCount} words (${readingTime(content.wordCount)} min read).` +
        (content.wordCount < 300 ? " Thin content is harder to rank — but only add real, useful detail, not filler." : ""));

    const h1Count = content.headings.filter((h) => h.level === 1).length;
    push("heading-h1", "content", h1Count <= 1 ? "good" : "warn",
        h1Count <= 1 ? "Exactly one H1 (the blog title)." : `${h1Count} H1 headings found — there should normally be only one.`);

    let skipped = false;
    let last = 1;
    for (const h of content.headings) {
        if (h.level > last + 1) skipped = true;
        last = h.level;
    }
    if (content.headings.length > 1) {
        push("heading-order", "content", skipped ? "warn" : "good",
            skipped ? "Heading levels skip — e.g. H1 straight to H3. Keep the order H1 → H2 → H3." : "Heading hierarchy looks correctly nested.");
    }
    push("headings-present", "content", content.headings.length >= 2 ? "good" : "warn",
        content.headings.length >= 2 ? `${content.headings.length} headings structure the article.` : "Add a few H2/H3 headings to break up the content.");

    const longParas = content.paragraphs.filter((p) => p.split(" ").length > 150).length;
    push("para-length", "content", longParas === 0 ? "good" : "warn",
        longParas === 0 ? "Paragraph lengths are reasonable." : `${longParas} paragraph(s) are quite long — consider splitting them up.`);

    const longSentences = content.sentences.filter((s) => s.split(" ").length > 35).length;
    push("sentence-length", "content", longSentences <= 2 ? "good" : "warn",
        longSentences <= 2 ? "Sentence lengths read easily." : `${longSentences} long sentences — shorter sentences are easier to read.`);

    push("lists", "content", content.listCount > 0 ? "good" : "warn",
        content.listCount > 0 ? "Uses at least one list — good for scannability." : "No bullet or numbered lists yet — consider one where it fits.");

    // ---------------- Images ----------------
    const noAlt = content.images.filter((i) => !i.alt.trim()).length;
    if (content.images.length > 0) {
        push("img-alt", "content", noAlt === 0 ? "good" : "missing",
            noAlt === 0 ? "All in-content images have alt text." : `${noAlt} in-content image(s) missing alt text.`);
    }
    push("featured-alt", "content", seo?.image?.alt?.trim() ? "good" : "missing",
        seo?.image?.alt?.trim() ? "Featured image has alt text." : "Featured image alt text is missing.");

    // ---------------- Links ----------------
    const internalLinkCount = content.internalLinks + (seo?.links?.internal?.length || 0);
    push("internal-links", "content", internalLinkCount >= 2 ? "good" : internalLinkCount >= 1 ? "warn" : "missing",
        internalLinkCount >= 2 ? `${internalLinkCount} internal link(s).` : internalLinkCount === 1
            ? "Only 1 internal link — add at least one more relevant one." : "No internal links yet — link to at least one related page or post.");

    const externalLinkCount = content.externalLinks + (seo?.links?.external?.length || 0);
    push("external-links", "content", externalLinkCount >= 1 ? "good" : "warn",
        externalLinkCount >= 1 ? `${externalLinkCount} external reference(s).` : "No external references yet — a link to an authoritative source builds trust.");

    // ---------------- AEO ----------------
    const aeo = seo.aeo;
    push("aeo-question", "aeo", aeo.primaryQuestion?.trim() ? "good" : "missing",
        aeo.primaryQuestion?.trim() ? "Primary question is set." : "No primary question set for this article.");

    const answerWords = aeo.shortAnswer?.trim().split(/\s+/).filter(Boolean).length || 0;
    push("aeo-answer", "aeo",
        answerWords >= 30 && answerWords <= 70 ? "good" : answerWords > 0 ? "warn" : "missing",
        answerWords === 0 ? "No short direct answer written yet." : answerWords >= 30 && answerWords <= 70
            ? `Direct answer is ${answerWords} words — a good snippet length.` : `Direct answer is ${answerWords} words — aim for roughly 40–60.`);

    const answerNearTop = aeo.shortAnswer?.trim() && content.firstParagraph
        ? content.firstParagraph.toLowerCase().includes(aeo.shortAnswer.trim().slice(0, 25).toLowerCase())
        : false;
    if (aeo.shortAnswer?.trim()) {
        push("aeo-answer-position", "aeo", answerNearTop ? "good" : "warn",
            answerNearTop ? "The direct answer also appears near the start of the article." : "Consider placing the direct answer near the beginning of the article too, not just in this field.");
    }

    const questionHeadings = content.headings.filter((h) => /\?$/.test(h.text.trim())).length;
    push("aeo-question-headings", "aeo", questionHeadings > 0 ? "good" : "warn",
        questionHeadings > 0 ? `${questionHeadings} question-style heading(s).` : "No question-style headings (e.g. \"What is…?\") yet.");

    const faqCount = aeo.faqs?.filter((f) => f.q?.trim() && f.a?.trim()).length || 0;
    push("aeo-faq", "aeo", faqCount >= 3 ? "good" : faqCount > 0 ? "warn" : "missing",
        faqCount === 0 ? "No FAQ entries yet." : faqCount < 3 ? `${faqCount} FAQ(s) — a few more give richer FAQ structured data.` : `${faqCount} FAQs — good for featured snippets and FAQ schema.`);

    // ---------------- GEO ----------------
    const geo = seo.geo;
    push("geo-entity", "geo", geo.entity?.trim() ? "good" : "warn", geo.entity?.trim() ? "Entity/organization is set." : "No entity/organization set.");
    push("geo-locations", "geo", geo.locations?.length ? "good" : "warn",
        geo.locations?.length ? `${geo.locations.length} location(s) tagged.` : "No locations tagged for this article.");
    push("geo-topics", "geo", geo.topics?.length ? "good" : "warn",
        geo.topics?.length ? `${geo.topics.length} topic/entity tag(s).` : "No topic tags set.");
    push("geo-facts", "geo", (geo.keyFacts?.length ?? 0) >= 2 ? "good" : "warn",
        geo.keyFacts?.length ? `${geo.keyFacts.length} key fact(s) captured.` : "No structured key facts added yet — these help AI search engines cite specifics.");

    const author = seo.author;
    push("geo-author", "geo", author.name?.trim() ? "good" : "warn",
        author.name?.trim() ? "Author is credited (supports E-E-A-T)." : "No author credited yet.");
    push("geo-reviewer", "geo", author.reviewerName?.trim() ? "good" : "warn",
        author.reviewerName?.trim() ? "A reviewer is credited." : "No reviewer credited — optional, but adds trust for factual topics.");

    // ---------------- Technical ----------------
    push("tech-canonical", "technical", "good",
        seo?.seo?.canonicalUrl ? "Custom canonical URL set." : "Canonical URL defaults to this post's own address — correct for almost every post.");
    push("tech-robots", "technical", seo?.seo?.robots === "index, follow" ? "good" : "warn",
        seo?.seo?.robots === "index, follow" ? "Robots meta is index, follow — this post is indexable." : `Robots meta is set to "${seo?.seo?.robots}" — this post will not be fully indexed.`);
    push("tech-schema", "technical", "good", faqCount >= 1
        ? "FAQ schema will be generated from the FAQs above." : "Article/BlogPosting schema will be generated automatically.");
    push("tech-og-image", "technical", (core.image || seo?.social?.ogImage) ? "good" : "warn",
        (core.image || seo?.social?.ogImage) ? "A social share image is set." : "No featured image or OG image — shares will use the site default.");

    return items;
}

/** Roll a checklist up into five 0–100 category scores + overall. */
export function computeScores(checklist: CheckItem[]): Scores {
    const weight: Record<CheckStatus, number> = { good: 1, warn: 0.5, missing: 0 };
    const categories: CheckCategory[] = ["seo", "aeo", "geo", "content", "technical"];
    const scores = {} as Record<CheckCategory, number>;
    for (const cat of categories) {
        const items = checklist.filter((i) => i.category === cat);
        if (!items.length) { scores[cat] = 100; continue; }
        const sum = items.reduce((acc, i) => acc + weight[i.status], 0);
        scores[cat] = Math.round((sum / items.length) * 100);
    }
    const overall = Math.round(categories.reduce((acc, c) => acc + scores[c], 0) / categories.length);
    return { ...scores, overall };
}
