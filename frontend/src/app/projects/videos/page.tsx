import JsonLd from "../../../components/JsonLd";
import ProjectVideos from "../../../views/ProjectVideos";
import { VIDEOS_HERO } from "../../../data/media";
import { fullGraphForPath } from "../../../data/seo";
import { routeMetadata } from "../../../lib/metadata";

export const metadata = routeMetadata("/projects/videos", {
    image: VIDEOS_HERO.src,
    imageAlt: VIDEOS_HERO.alt,
});

export default function ProjectVideosPage() {
    return (
        <>
            <JsonLd data={fullGraphForPath("/projects/videos")} />
            <ProjectVideos />
        </>
    );
}
