import Terms from "../../views/Terms";
import { pageMetadata } from "../../lib/metadata";

/* Canonical is now its own URL — see the note in privacy-policy/page.tsx. */
export const metadata = pageMetadata({
    title: "Terms & Conditions | Sri Alakananda Townships",
    description: "Terms and conditions governing the use of the Sri Alakananda Townships Pvt. Ltd. website and layout information.",
    path: "/terms",
});

export default function TermsPage() {
    return <Terms />;
}
