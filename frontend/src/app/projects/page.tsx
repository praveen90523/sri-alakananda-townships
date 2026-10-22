import { connection } from "next/server";

import JsonLd from "../../components/JsonLd";
import Projects from "../../views/Projects";
import { fullGraphForPath } from "../../data/seo";
import { routeMetadata } from "../../lib/metadata";

/* Every filter lives in the query string (?status=, ?city=, ?type=,
   ?approval=, ?q=), so the page renders per request: the server HTML
   is the filtered list a shared link describes, not an unfiltered one
   that rearranges itself after hydration. The canonical is /projects
   whatever the query. */
export const metadata = routeMetadata("/projects");

export default async function ProjectsPage() {
    await connection();
    return (
        <>
            <JsonLd data={fullGraphForPath("/projects")} />
            <Projects />
        </>
    );
}
