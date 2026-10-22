import JsonLd from "../components/JsonLd";
import Home from "../views/Home";
import { fullGraphForPath } from "../data/seo";
import { routeMetadata } from "../lib/metadata";

export const metadata = routeMetadata("/");

export default function HomePage() {
    return (
        <>
            <JsonLd data={fullGraphForPath("/")} />
            <Home />
        </>
    );
}
