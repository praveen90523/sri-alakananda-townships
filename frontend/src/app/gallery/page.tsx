import Link from "next/link";
import GalleryViewer from "./GalleryViewer";
import PageHero from "@/components/PageHero";
import { PROJECTS } from "@/data/projects";
import { absoluteUrl } from "@/data/site";
export const metadata = {
  title: "Project gallery | Sri Alakananda Townships",
  description:
    "Explore project photography and published layouts across our developments.",
  alternates: { canonical: absoluteUrl("/gallery") },
};
export default function Gallery() {
  return (
    <main>
      <PageHero
        eyebrow="Project photography"
        title="Project gallery"
        description="Explore site photographs and published layouts by development."
      />
      <div className="container-x section-pad">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm">
          <Link href="/">Home</Link> / Gallery
        </nav>
        <GalleryViewer
          items={PROJECTS.flatMap((p) =>
            Array.from(new Set([...p.gallery, p.image]))
              .filter((src): src is string => !!src)
              .map((src) => ({
                src,
                name: p.name,
                place: p.locality,
                path: p.path,
              })),
          )}
        />
        <Link href="/projects" className="btn-secondary mt-8">
          All projects
        </Link>
      </div>
    </main>
  );
}
