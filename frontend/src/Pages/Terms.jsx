import Seo from "../Components/Seo";
import Breadcrumbs from "../Components/Breadcrumbs";
import PageHero from "../Components/PageHero";
import Reveal from "../Components/Reveal";
import SiteVisitCta from "../Components/SiteVisitCta";
import { ADDRESS, EMAIL, LEGAL_NAME, PHONE_DISPLAY } from "../data/site";

const Terms = () => {
    const breadcrumb = [
        { label: "Home", path: "/" },
        { label: "Terms & Conditions" },
    ];

    return (
        <main className="w-full bg-brand-canvas font-sans">
            <Seo
                title="Terms & Conditions | Sri Alakananda Townships"
                description="Terms and conditions governing the use of the Sri Alakananda Townships Pvt. Ltd. website and layout information."
            />

            <PageHero
                eyebrow="Legal & Governance"
                title="Terms & Conditions"
                description="Rules, disclaimers, and guidelines governing the use of our website, layout details, and site visit scheduling services."
            />

            <div className="border-b border-brand-border bg-white">
                <div className="container-x py-3.5">
                    <Breadcrumbs trail={breadcrumb} />
                </div>
            </div>

            <section className="bg-white py-12 sm:py-16">
                <div className="container-x max-w-4xl">
                    <Reveal className="space-y-10 text-brand-navy">
                        <div className="prose prose-slate max-w-none">
                            <p className="text-sm sm:text-base leading-relaxed text-brand-muted">
                                Welcome to the official website of <strong>{LEGAL_NAME}</strong>. By accessing, browsing, or using this website, you acknowledge that you have read, understood, and agreed to be bound by the following Terms & Conditions.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                1. Website Purpose & General Scope
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                This website is designed to provide general information regarding residential plotted layouts, independent houses, and real estate developments undertaken by {LEGAL_NAME} across Visakhapatnam, Vizianagaram, and Anakapalli districts in Andhra Pradesh.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                2. Purchaser Verification & Legal Due Diligence
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                All layout permission numbers (such as VMRDA or GVMC permissions), plot counts, extents, survey schedules, and amenity details published on this website are reproduced for informational purposes. They do not constitute a legal offer or contractual guarantee. Intending purchasers are strongly advised to independently verify all approvals, title deeds, land schedules, and registered documents with their own legal counsel prior to making any financial deposit or booking.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                3. Site Visit Scheduling & Free Inspections
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                Site visits scheduled through this website or directly via phone/WhatsApp are offered as guided, non-binding inspections without obligation. Submission of a site visit request does not constitute a plot reservation or price lock until formal documentation and booking receipts are executed.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                4. Intellectual Property
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                All logos, brand names, layout graphic plans, text content, photographs, and media elements on this website are the property of {LEGAL_NAME}. Unauthorized copying, modification, distribution, or commercial reproduction of any material without explicit written permission is strictly prohibited.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                5. Limitation of Liability
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                {LEGAL_NAME} shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use of, or inability to use, this website or reliance on any information presented herein. Project specifications, availability, and pricing are subject to change without prior notice.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                6. Governing Law & Jurisdiction
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                These Terms & Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with the use of this website shall be subject to the exclusive jurisdiction of the competent courts in Visakhapatnam, Andhra Pradesh.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                7. Contact Information
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-4">
                                For any questions, legal inquiries, or formal communications regarding these Terms & Conditions, please contact:
                            </p>
                            <div className="rounded-xl border border-brand-border bg-brand-canvas p-5 text-sm space-y-1.5 text-brand-navy font-medium">
                                <p className="font-bold">{LEGAL_NAME}</p>
                                <p>{ADDRESS.street}, {ADDRESS.locality}, {ADDRESS.region} - {ADDRESS.postalCode}</p>
                                <p>Phone: <a href={`tel:${PHONE_DISPLAY}`} className="underline text-brand-gold">{PHONE_DISPLAY}</a></p>
                                <p>Email: <a href={`mailto:${EMAIL}`} className="underline text-brand-gold">{EMAIL}</a></p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <SiteVisitCta />
        </main>
    );
};

export default Terms;
