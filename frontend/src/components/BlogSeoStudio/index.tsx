"use client";

import { useMemo } from "react";
import {
    Search, HelpCircle, Globe2, MapPin, UserCheck, ImageIcon,
    Link2, Share2, Braces, Eye, BarChart3, Sparkles,
} from "lucide-react";

import { Section, ScoreBar } from "./ui";
import SeoCore from "./SeoCore";
import AeoSection from "./AeoSection";
import GeoSection from "./GeoSection";
import AuthorTrustSection from "./AuthorTrustSection";
import LocalSeoSection from "./LocalSeoSection";
import ImageSeoSection from "./ImageSeoSection";
import LinksSection from "./LinksSection";
import SocialSection from "./SocialSection";
import SchemaSection from "./SchemaSection";
import { SeoPreviews, SeoAnalysis } from "./PreviewsAndAnalyzer";
import { parseContentHtml, computeChecklist, computeScores, readingTime, hasEnoughToAnalyze } from "./analyzer";
import type { Blog, BlogCoreFields, BlogSeo, BlogSeoSection } from "../../types/blog";
import type { LinkSignals } from "./LinksSection";

/* ============================================================
   BlogSeoStudio — the orchestrator for sections 3–13 of the Create
   New Blog Post page (item #18 of the brief):

     3  SEO Optimization         → SeoCore
     4  AEO / Answer Optimization → AeoSection
     5  GEO / AI Search Optimization (+ Search Intent) → GeoSection
     6  Local SEO                → LocalSeoSection
     7  Author & Trust           → AuthorTrustSection
     8  Images                   → ImageSeoSection
     9  Internal & External Links → LinksSection
     10 Structured Data          → SchemaSection
     11 Social Sharing           → SocialSection
     12 Search Preview           → SeoPreviews
     13 SEO Analysis             → SeoAnalysis

   Sections 1, 2 and 14 (Basic Information, Blog Content, Publishing)
   already exist in AdminBlogs.tsx and are not touched — this
   component only renders what sits between them.

   `seo` is one plain object (see defaults.ts) and `onSeoChange`
   replaces it wholesale; `updateSlice` below is the only place that
   merges a section's patch into the right nested key, so every
   section component itself stays a plain, swappable form.
   ============================================================ */

interface BlogSeoStudioProps {
    core: BlogCoreFields;
    seo: BlogSeo;
    onSeoChange: (seo: BlogSeo) => void;
    existingBlogs: Blog[];
    currentBlogId: number | null;
    onFixSlug: (slug: string) => void;
}

export default function BlogSeoStudio({ core, seo, onSeoChange, existingBlogs, currentBlogId, onFixSlug }: BlogSeoStudioProps) {
    const updateSlice = <K extends BlogSeoSection>(key: K) => (patch: Partial<BlogSeo[K]>) =>
        onSeoChange({ ...seo, [key]: { ...seo[key], ...patch } });

    const contentInfo = useMemo(() => parseContentHtml(core.description), [core.description]);

    const signals = useMemo<LinkSignals>(() => ({
        title: core.title,
        category: core.category,
        focusKeyword: seo.seo.focusKeyword,
        keywords: (core.keywords || "").split(",").map((k) => k.trim()).filter(Boolean),
    }), [core.title, core.category, seo.seo.focusKeyword, core.keywords]);

    const started = hasEnoughToAnalyze({ core, content: contentInfo });

    // Scoring only means something once there's an actual title or body
    // text to measure — otherwise "good"/"warn" defaults (a pre-filled
    // entity name, a default robots setting) add up to a score that
    // looks real but has nothing behind it. See analyzer.ts.
    const checklist = useMemo(
        () => (started ? computeChecklist({ core, seo, content: contentInfo }) : []),
        [started, core, seo, contentInfo]
    );
    const scores = useMemo(() => computeScores(checklist), [checklist]);
    const faqCount = seo.aeo.faqs?.filter((f) => f.q?.trim() && f.a?.trim()).length || 0;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between px-1 gap-3">
                <p className="text-sm font-extrabold text-gray-800">Google &amp; AI Visibility Helper</p>
                {started
                    ? <div className="w-28 shrink-0"><ScoreBar label="Overall" score={scores.overall} /></div>
                    : <p className="text-[11px] text-gray-400 shrink-0">Score appears once you start writing</p>}
            </div>

            {/* Plain-language orientation for admins who have never done
                SEO before. Nothing below is required to publish — every
                section can be skipped, and a blank section never blocks
                Save/Publish. */}
            <div className="rounded-2xl border-2 border-[#0D1B4B]/10 bg-[#0D1B4B]/[0.03] px-4 sm:px-5 py-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[#0D1B4B] text-white">
                    <Sparkles size={16} />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-bold text-gray-900">What is all this, and do I have to fill it in?</p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                        This is everything below the blog editor that helps people find this post on Google, get quick answers to their questions, and helps AI tools like ChatGPT describe it correctly. Nothing here is required — you can Save or Publish with none of it filled in. But every section you do fill in genuinely helps more people find and trust this article. Tap any section below to open it; each one explains what it&apos;s for in plain words.
                    </p>
                </div>
            </div>

            <Section
                id="seo-core" icon={Search} title="Get Found on Google (SEO)"
                subtitle="A short title, a few keywords, and the page address"
                why="Google decides what to show searchers based on this. A clear title and the right keywords are the single biggest thing you can do here."
                defaultOpen
            >
                <SeoCore core={core} seo={seo.seo} onSeoChange={updateSlice("seo")} onFixSlug={onFixSlug} />
            </Section>

            <Section
                id="aeo" icon={HelpCircle} title="Answer Questions Directly (AEO)"
                subtitle="A short answer + FAQs, so Google can quote you directly"
                why="When someone asks Google or a voice assistant a question, it often shows one short answer at the top instead of a list of links. Writing that answer yourself, plus a few FAQs, gives you a real shot at being the one it quotes."
            >
                <AeoSection aeo={seo.aeo} onChange={updateSlice("aeo")} checklist={checklist.filter((i) => i.category === "aeo")} />
            </Section>

            <Section
                id="geo" icon={Globe2} title="Help AI Tools Understand This Post (GEO)"
                subtitle="What this post is about, and which areas it covers"
                why="Tools like ChatGPT and Google's AI Overviews try to figure out on their own what a page is about and where. Tagging the topic and locations here removes the guesswork, so they describe your post correctly instead of vaguely or wrongly."
            >
                <GeoSection
                    geo={seo.geo}
                    onChange={updateSlice("geo")}
                    intent={seo.intent}
                    onIntentChange={updateSlice("intent")}
                />
            </Section>

            <Section
                id="local" icon={MapPin} title="Tell People Which Areas This Covers"
                subtitle="Visakhapatnam, Vizianagaram, Anakapalli…"
                why={`Real estate is local — someone searching "plots in Vizianagaram" should find this post if it's actually about Vizianagaram. This tells Google exactly which places to match this article to.`}
            >
                <LocalSeoSection localSeo={seo.localSeo} onChange={updateSlice("localSeo")} />
            </Section>

            <Section
                id="author" icon={UserCheck} title="Who Wrote & Checked This"
                subtitle="Author, reviewer, and when it was last checked"
                why="Google and readers both trust an article more when a real person's name is behind it, especially for something as important as a property purchase. This also reminds you when older posts are due for a re-check."
            >
                <AuthorTrustSection author={seo.author} onChange={updateSlice("author")} />
            </Section>

            <Section
                id="image-seo" icon={ImageIcon} title="Describe Your Photo"
                subtitle="A plain description of the featured image"
                why={`Search engines can't "see" a photo — they read the text description you give it. This also lets screen readers describe the image to visitors who can't see it, and it's one of the easiest wins on this whole page.`}
            >
                <ImageSeoSection image={seo.image} onChange={updateSlice("image")} hasImage={!!core.image} />
            </Section>

            <Section
                id="links" icon={Link2} title="Link to Other Pages"
                subtitle="Link to your own pages, and to trustworthy outside sources"
                why="Linking to your own related posts and project pages keeps visitors on your site longer and helps Google understand how your pages relate. Linking out to a real authority (like a government site) builds trust — never link to something irrelevant or spammy."
            >
                <LinksSection links={seo.links} onChange={updateSlice("links")} existingBlogs={existingBlogs} currentBlogId={currentBlogId} signals={signals} />
            </Section>

            <Section
                id="schema" icon={Braces} title="Extra Info for Google (Automatic)"
                subtitle="Nothing to type — just two on/off switches"
                why="This is technical labelling Google reads but nobody sees. It's built automatically from what you've already filled in above (like your FAQs), so there's nothing to write here — just leave the switches on unless you have a reason to turn one off."
            >
                <SchemaSection schema={seo.schema} onChange={updateSlice("schema")} faqCount={faqCount} />
            </Section>

            <Section
                id="social" icon={Share2} title="How It Looks When Shared"
                subtitle="What people see on WhatsApp, Facebook & Twitter/X"
                why="When someone shares this link on WhatsApp or Facebook, those apps show a title, description and image card. Leave everything blank to reuse your SEO title and photo automatically — only fill this in if you want the share card to say something different."
            >
                <SocialSection social={seo.social} onChange={updateSlice("social")} core={core} seo={seo.seo} />
            </Section>

            <Section
                id="preview" icon={Eye} title="Preview Before You Publish"
                subtitle="See exactly how this will look on Google and when shared"
                why="This is a mirror, not a form — nothing to fill in. Use it as a final check that your title, description and image look right before you hit Publish."
            >
                <SeoPreviews core={core} seo={seo} />
            </Section>

            <Section
                id="analysis" icon={BarChart3} title="Your Score & Tips"
                subtitle="A simple report card for this post"
                why="This scans everything above and the article text itself, then tells you in plain terms what's already good and what's worth improving. Aim to fix the red and orange items — nobody needs a perfect 100 to publish."
                defaultOpen
            >
                {started ? (
                    <SeoAnalysis checklist={checklist} scores={scores} wordCount={contentInfo.wordCount} readingMinutes={readingTime(contentInfo.wordCount)} />
                ) : (
                    <p className="text-sm text-gray-400 italic px-1 py-2">
                        Nothing to score yet — write a Blog Title and some content above, then come back here to see real numbers.
                    </p>
                )}
            </Section>
        </div>
    );
}
