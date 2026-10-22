import JsonLd from "../../components/JsonLd";
import About from "../../views/About";
import { fullGraphForPath } from "../../data/seo";
import { routeMetadata } from "../../lib/metadata";

export const metadata = routeMetadata("/about");

export default function AboutPage() {
    return (
        <>
            <JsonLd data={fullGraphForPath("/about")} />
            <About />
        </>
    );
}
