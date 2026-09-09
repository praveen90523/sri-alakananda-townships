import { useParams } from "react-router-dom";
import ProjectDetail from "../Components/ProjectDetail";
import NotFound from "./NotFound";
import { getProject } from "../data/projects";

/* Route element for /projects/:city/:slug — resolves the URL to a
   project from the shared data and renders the shared detail
   template. Unknown combinations fall through to the 404 page. */
const ProjectPage = () => {
    const { city, slug } = useParams();
    const project = getProject(city, slug);

    if (!project) return <NotFound />;

    return (
        <main className="w-full bg-brand-canvas font-sans text-brand-muted">
            <ProjectDetail project={project} />
        </main>
    );
};

export default ProjectPage;
