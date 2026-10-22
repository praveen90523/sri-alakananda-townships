import PrivacyPolicy from "../../views/PrivacyPolicy";
import { pageMetadata } from "../../lib/metadata";

/* Not in INDEXABLE_ROUTES (and so not in the sitemap), but indexable,
   as it always was. Its canonical is now its own URL: the Vite page
   left <Seo path> at its default, which declared the HOME PAGE as the
   canonical of this one. */
export const metadata = pageMetadata({
    title: "Privacy Policy | Sri Alakananda Townships",
    description: "Privacy policy and data protection practices of Sri Alakananda Townships Pvt. Ltd.",
    path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
    return <PrivacyPolicy />;
}
