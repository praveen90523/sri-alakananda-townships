import JsonLd from "../../components/JsonLd";
import Locations from "../../views/Locations";
import { fullGraphForPath } from "../../data/seo";
import { routeMetadata } from "../../lib/metadata";

export const metadata = routeMetadata("/locations");

export default function LocationsPage() {
    return (
        <>
            <JsonLd data={fullGraphForPath("/locations")} />
            <Locations />
        </>
    );
}
