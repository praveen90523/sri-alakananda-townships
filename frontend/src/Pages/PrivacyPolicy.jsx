import Seo from "../Components/Seo";
import Breadcrumbs from "../Components/Breadcrumbs";
import PageHero from "../Components/PageHero";
import Reveal from "../Components/Reveal";
import SiteVisitCta from "../Components/SiteVisitCta";
import { ADDRESS, EMAIL, LEGAL_NAME, PHONE_DISPLAY } from "../data/site";

const PrivacyPolicy = () => {
    const breadcrumb = [
        { label: "Home", path: "/" },
        { label: "Privacy Policy" },
    ];

    return (
        <main className="w-full bg-brand-canvas font-sans">
            <Seo
                title="Privacy Policy | Sri Alakananda Townships"
                description="Privacy policy and data protection practices of Sri Alakananda Townships Pvt. Ltd."
            />

            <PageHero
                eyebrow="Legal & Governance"
                title="Privacy Policy"
                description="How Sri Alakananda Townships Pvt. Ltd. collects, uses, and safeguards your information when you browse our website or submit an inquiry."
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
                                At <strong>{LEGAL_NAME}</strong>, we respect your privacy and are committed to protecting any personal information you share with us. This Privacy Policy outlines how we collect, use, store, and protect your data when you visit our website or interact with our site visit and inquiry forms.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                1. Information We Collect
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-4">
                                We may collect personal details that you voluntarily provide when contacting us or requesting information about our plotted developments and independent houses:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-brand-muted">
                                <li>Contact details such as your name, phone number, and email address.</li>
                                <li>Specific plot or project preferences (e.g., district, locality, plot size).</li>
                                <li>Preferred site visit dates or scheduling instructions.</li>
                                <li>Log data and web analytics (such as IP address, browser type, and page interaction metrics) collected automatically to improve site performance.</li>
                            </ul>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                2. How We Use Your Information
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-4">
                                Any information you provide is used exclusively for legitimate business and client service purposes:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-brand-muted">
                                <li>To schedule and coordinate free, guided site visits to our layout developments.</li>
                                <li>To respond to your specific inquiries regarding layout sanction numbers (VMRDA/GVMC), plot availability, survey schedules, and pricing.</li>
                                <li>To provide updates on new project launches or construction milestones in Visakhapatnam, Vizianagaram, and Anakapalli.</li>
                                <li>To fulfill regulatory and record-keeping requirements under applicable Indian laws.</li>
                            </ul>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                3. Information Sharing & Disclosure
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                We do not sell, trade, or rent your personal information to third parties or advertising brokers. Your information is shared only with our authorized internal sales and customer support representatives solely for fulfilling your requests, or if required by law or government authorities.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                4. Data Security & Retention
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                We implement standard technical safeguards to protect your personal details against unauthorized access, alteration, or disclosure. We retain personal details only for as long as necessary to fulfill the purposes for which they were collected or as required by applicable laws.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                5. Layout Data & Information Disclaimer
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                                Layout permission numbers, extents, plot counts, and survey schedules listed on this site are reproduced from official records published by {LEGAL_NAME}. Prospective buyers are advised to independently verify all approvals, titles, and legal documents with their own legal counsel prior to entering into any financial transaction or agreement.
                            </p>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-navy mt-8 mb-4">
                                6. Contact Us Regarding Your Privacy
                            </h2>
                            <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-4">
                                If you have any questions or concerns regarding this Privacy Policy or wish to update your contact preferences, please reach out to us:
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

export default PrivacyPolicy;
