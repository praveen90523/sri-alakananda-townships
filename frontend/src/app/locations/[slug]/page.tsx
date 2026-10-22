import { notFound } from "next/navigation";

import JsonLd from "../../../components/JsonLd";
import LocationPage from "../../../views/LocationPage";
import { LOCATIONS, getLocation } from "../../../data/locations";
import { fullGraphForPath } from "../../../data/seo";
import { routeMetadata } from "../../../lib/metadata";

/* The state hub and the three district hubs share one template. Only
   those four slugs exist: anything else is a real 404, so
   /locations/anything cannot answer 200 with an empty shell. */
export const dynamicParams = false;

export const generateStaticParams = () => LOCATIONS.map((location) => ({ slug: location.slug }));

export const generateMetadata = async ({ params }: PageProps<"/locations/[slug]">) => {
    const location = getLocation((await params).slug);
    return location ? routeMetadata(location.path) : {};
};

export default async function LocationRoute({ params }: PageProps<"/locations/[slug]">) {
    const location = getLocation((await params).slug);
    if (!location) notFound();

    return (
        <>
            <JsonLd data={fullGraphForPath(location.path)} />
            <LocationPage location={location} />
        </>
    );
}
