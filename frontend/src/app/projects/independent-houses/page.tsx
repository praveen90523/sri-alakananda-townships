import JsonLd from "../../../components/JsonLd";
import IndHouses from "../../../views/IndHouses";
import { requireProject } from "../../../data/projects";
import { fullGraphForPath } from "../../../data/seo";
import { routeMetadata } from "../../../lib/metadata";

const BHADRADRI = requireProject("visakhapatnam", "bhadradri-ind-house");

export const metadata = routeMetadata("/projects/independent-houses", {
    image: BHADRADRI.image,
    imageAlt: `${BHADRADRI.name} at ${BHADRADRI.address}`,
});

export default function IndHousesPage() {
    return (
        <>
            <JsonLd data={fullGraphForPath("/projects/independent-houses")} />
            <IndHouses />
        </>
    );
}
