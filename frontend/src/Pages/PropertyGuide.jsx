import {
    ClipboardCheck,
    FileSearch,
    MapPin,
    ScrollText,
    ShieldCheck,
} from "lucide-react";

import Seo from "../Components/Seo";
import Breadcrumbs from "../Components/Breadcrumbs";
import PageHero from "../Components/PageHero";
import Faq from "../Components/Faq";
import Reveal from "../Components/Reveal";
import SiteVisitCta from "../Components/SiteVisitCta";
import { fullGraphForPath, getRouteSeo } from "../data/seo.js";

/* ============================================================
   PROPERTY GUIDE — The Educational Route
   ============================================================ */

const PROPERTY_GUIDE_SEO = getRouteSeo("/property-guide");

const GUIDES = [
    {
        id: "choosing",
        icon: MapPin,
        step: "01",
        title: "How to choose a residential plot",
        intro:
            "Most of what decides whether a plot works for you is fixed before you ever see it — where it sits, what it is next to, and how you will reach it on an ordinary weekday.",
        points: [
            "Start from how you will actually use it. A plot you intend to build on soon is judged on approach roads, power and water; one you intend to hold is judged on what is being built around it.",
            "Look at the layout as a whole, not just the plot. Road widths, the position of open space and where the entrance sits affect every plot in it.",
            "Position within the layout matters. Corner, road-facing and park-facing plots differ in size, price and privacy, and the difference is permanent.",
            "Check the approach in bad weather, not only on a dry day. An approach road that floods is a problem no amount of layout quality fixes.",
            "Consider orientation if it matters to you. Facing is often a deciding factor locally, and availability of a particular facing changes as a layout sells.",
        ],
    },
    {
        id: "approvals",
        icon: ShieldCheck,
        step: "02",
        title: "Understanding layout approvals",
        intro:
            "This is the part most first-time buyers find hardest, and the part that matters most. A few definitions clear up the majority of the confusion.",
        points: [
            "A layout permission — the L.P. number — is the reference the planning authority issues when it sanctions a layout: the land has been laid out as plots with roads, drainage and open space to that authority's requirements.",
            "In this region the sanctioning authority is usually VMRDA, or GVMC where the land falls inside the city's limits. Older layouts may carry a VUDA number from before VMRDA succeeded it.",
            "An L.P. number is not a RERA registration number, and having one does not imply the other. They are issued by different bodies for different purposes. Treat any material that blurs the two as a reason to ask more questions.",
            "\"Approved\" and \"proposed\" are not the same thing. A layout at proposal stage has no permission number yet. Ask which one you are being shown, and ask to see the number.",
            "Jurisdiction is not approval. Saying land falls within a particular authority's limits describes where it is, not that anything has been sanctioned.",
            "Always ask to see the sanctioned copy and check that the number on it matches the number you were quoted.",
        ],
    },
    {
        id: "site-visit",
        icon: ClipboardCheck,
        step: "03",
        title: "What to check during a site visit",
        intro:
            "A site visit is for comparing what you were told against what is on the ground. Go with a list.",
        points: [
            "Ask which plot numbers are being offered and walk to them. A plot on a plan and a plot on the ground are not the same experience.",
            "Check that infrastructure described as existing is physically there — roads formed, drainage laid, boundary walls up, electricity poles in.",
            "Separate what is built from what is planned. Both are legitimate; being told one when the other is true is not.",
            "Look at what surrounds the layout on all four sides, including behind it.",
            "Note the actual dimensions of the specific plots you are considering. Layouts frequently contain several different sizes, and one example size does not describe them all.",
            "Take photographs and note the date. It is a useful record later.",
        ],
    },
    {
        id: "documents",
        icon: ScrollText,
        step: "04",
        title: "Documents to review before you pay",
        intro:
            "Read these — or have an advocate read them — before any payment, including a booking amount.",
        points: [
            "The sanctioned layout plan, with the permission number visible on it.",
            "The title deed and the prior documents that establish the chain of ownership.",
            "The encumbrance certificate, which shows registered charges on the land.",
            "The land schedule with its survey numbers, checked against the layout and against what you were told.",
            "Any approval, permission or registration referenced anywhere in the sale material — if it is quoted to you, it should be produceable.",
            "Receipts for anything you pay, naming what the payment is for and what it is refundable against.",
        ],
    },
    {
        id: "process",
        icon: FileSearch,
        step: "05",
        title: "How the purchase usually proceeds",
        intro:
            "The sequence varies by seller, but the shape is fairly standard. Knowing it makes it easier to tell an ordinary step from an unusual one.",
        points: [
            "Shortlist and visit. Nothing should be paid to see a site.",
            "Document review. This is where an advocate earns their fee — before money moves, not after.",
            "Booking, if you proceed. Ask in writing what the amount holds, for how long, and on what terms it is returned.",
            "Finance, if you are using it. Approved layouts are generally financeable; confirm directly with your lender rather than relying on a seller's description of who lends.",
            "Registration, at the sub-registrar's office, with the sale deed reflecting the plot and dimensions you actually agreed.",
            "Keep every registered document and receipt together. You will want them when you build, and again if you sell.",
        ],
    },
];

const PropertyGuide = () => {
    return (
        <>
            <Seo
                {...PROPERTY_GUIDE_SEO}
                jsonLd={fullGraphForPath("/property-guide")}
            />

            <main className="w-full bg-brand-canvas">
                <PageHero
                    eyebrow="Independent Buyer Guidance"
                    title="Property Guide"
                    description="A practical guide to buying a residential plot — how to read a layout approval, what to check on a site visit, and the documents to review before you pay."
                />

                <div className="border-b border-brand-border bg-brand-canvas py-3">
                    <div className="container-narrow">
                        <Breadcrumbs trail={PROPERTY_GUIDE_SEO.breadcrumb} />
                    </div>
                </div>

                <section className="bg-white py-12 sm:py-16">
                    <div className="container-narrow">
                        <div className="mx-auto max-w-3xl text-center sm:text-left">
                            <p className="eyebrow mb-3">Independent Buyer Guidance</p>
                            <h2 className="section-title text-brand-navy">
                                Five Steps to Buying with Confidence
                            </h2>
                            <p className="section-lede mt-4">
                                Plot buying is the largest purchase most visitors will make and the one they have least practice at. The five sections below outline how the process works — from choosing a layout to checking the registered sale deed.
                            </p>
                        </div>

                        <div className="mx-auto max-w-4xl mt-10 space-y-8 sm:space-y-12">
                            {GUIDES.map((guide) => {
                                const Icon = guide.icon;
                                return (
                                    <Reveal key={guide.id}>
                                        <article
                                            id={guide.id}
                                            className="rounded-panel border border-brand-border bg-brand-canvas p-5 sm:p-8 shadow-soft"
                                        >
                                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center justify-between">
                                                <div className="flex items-center gap-3.5">
                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-card bg-brand-navy text-white shadow-soft">
                                                        <Icon size={20} aria-hidden="true" />
                                                    </div>
                                                    <div>
                                                        <div className="text-[11px] font-bold uppercase tracking-widest text-brand-gold">
                                                            Step {guide.step}
                                                        </div>
                                                        <h3 className="font-serif text-xl font-bold text-brand-navy sm:text-2xl">
                                                            {guide.title}
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>

                                            <p className="mt-4 text-sm text-brand-muted sm:text-base leading-relaxed">
                                                {guide.intro}
                                            </p>

                                            <ul className="mt-6 space-y-3 border-t border-brand-border pt-5">
                                                {guide.points.map((point, idx) => (
                                                    <li
                                                        key={idx}
                                                        className="flex items-start gap-3 text-xs sm:text-sm text-brand-navy leading-relaxed"
                                                    >
                                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </article>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {PROPERTY_GUIDE_SEO?.faqs && (
                    <section className="bg-brand-canvas py-12 sm:py-16 border-t border-brand-border">
                        <div className="container-narrow">
                            <Faq entries={PROPERTY_GUIDE_SEO.faqs} eyebrow="Common Questions" />
                        </div>
                    </section>
                )}

                <SiteVisitCta />
            </main>
        </>
    );
};

export default PropertyGuide;
