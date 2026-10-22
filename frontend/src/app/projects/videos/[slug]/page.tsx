import JsonLd from "../../../../components/JsonLd";
import ProjectVideos from "../../../../views/ProjectVideos";
import { VIDEO_MENU_GROUPS } from "../../../../data/videos";
import { fullGraphForPath } from "../../../../data/seo";

/* /projects/videos/:slug scrolls to and outlines one video's card. It
   is the same page as /projects/videos, with the same metadata and the
   same canonical — a deep link, not a page of its own. */
export { metadata } from "../page";

export const generateStaticParams = () =>
    VIDEO_MENU_GROUPS.flatMap((group) => group.videos.map((video) => ({ slug: video.slug })));

export default async function ProjectVideoPage({ params }: PageProps<"/projects/videos/[slug]">) {
    const { slug } = await params;
    return (
        <>
            <JsonLd data={fullGraphForPath("/projects/videos")} />
            <ProjectVideos slug={slug} />
        </>
    );
}
