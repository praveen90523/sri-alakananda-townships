import { notFound } from "next/navigation";

import JsonLd from "../../../../components/JsonLd";
import ProjectDetail from "../../../../components/ProjectDetail";
import { PROJECTS, getProject } from "../../../../data/projects";
import { fullGraphForPath, projectSeo } from "../../../../data/seo";
import { pageMetadata } from "../../../../lib/metadata";

/* Route for /projects/:city/:slug — resolves the URL to a project from
   the shared data and renders the shared detail template. Every
   project is built at build time; an unknown combination is a real
   404 (dynamicParams = false), never a 200 with an empty template.
   Old one-segment and moved-city URLs are 301s in next.config.ts. */
export const dynamicParams = false;

export const generateStaticParams = () =>
    PROJECTS.map((project) => ({ city: project.city, slug: project.slug }));

export const generateMetadata = async ({ params }: PageProps<"/projects/[city]/[slug]">) => {
    const { city, slug } = await params;
    const project = getProject(city, slug);
    if (!project) return {};

    const seo = projectSeo(project);
    return pageMetadata({
        title: seo.title,
        description: seo.description,
        path: seo.path,
        image: seo.image,
        imageAlt: seo.imageAlt,
    });
};

export default async function ProjectPage({ params }: PageProps<"/projects/[city]/[slug]">) {
    const { city, slug } = await params;
    const project = getProject(city, slug);
    if (!project) notFound();

    /* No manual hero preload (scripts/prerender-head.mjs added one for
       the Vite build): the hero is a next/image with `preload`, which
       preloads the optimised file it will actually paint. Preloading the
       original URL as well would download the image twice. */
    return (
        <main className="w-full bg-brand-canvas font-sans text-brand-muted">
            <JsonLd data={fullGraphForPath(project.path)} />
            <ProjectDetail city={city} slug={slug} />
        </main>
    );
}
