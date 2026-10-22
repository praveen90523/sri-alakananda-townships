import { CONTACT_HERO } from "../../data/media";
import JsonLd from "../../components/JsonLd";
import Contact from "../../views/Contact";
import { fullGraphForPath } from "../../data/seo";
import { routeMetadata } from "../../lib/metadata";

export const metadata = routeMetadata("/contact", { image: CONTACT_HERO.src, imageAlt: CONTACT_HERO.alt });

export default function ContactPage() {
    return (
        <>
            <JsonLd data={fullGraphForPath("/contact")} />
            <Contact />
        </>
    );
}
