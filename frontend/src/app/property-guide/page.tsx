import JsonLd from "../../components/JsonLd";
import PropertyGuide from "../../views/PropertyGuide";
import { fullGraphForPath } from "../../data/seo";
import { routeMetadata } from "../../lib/metadata";

export const metadata = routeMetadata("/property-guide");

export default function PropertyGuidePage() {
    return (
        <>
            <JsonLd data={fullGraphForPath("/property-guide")} />
            <PropertyGuide />
        </>
    );
}
