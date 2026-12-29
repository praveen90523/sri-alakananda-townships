import Link from "next/link";
import { ArrowUpRight, Box, FileText } from "lucide-react";
import { FEATURED_PROJECTS } from "../data/projects";
import manifest from "../data/cinema.json";
import Reveal from "./Reveal";

const project = FEATURED_PROJECTS.find(
  (item) => item.slug === "sri-lakshmi-narasimha-nagar",
)!;

export function FeaturedLayout() {
  return (
    <section className="film-feature" id="featured-layout">
      <div className="container-x section-pad grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="eyebrow-on-dark">
            Featured project · {project.locality}
          </p>
          <h2 className="display-2 my-5">{project.name}</h2>
          <p className="lede-on-dark">{project.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-7 border-y border-white/25 py-5 font-serif text-2xl">
            <span>{project.extent}</span>
            <span>{project.plots}</span>
            <span>{project.lpNo}</span>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <Link href={project.path} className="btn-accent whitespace-nowrap border border-transparent">
              Explore the Plots <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/township-tour" className="btn whitespace-nowrap border border-brand-gold bg-transparent text-brand-gold hover:bg-brand-gold/10">
              <Box size={16} aria-hidden="true" /> Experience in 3D
            </Link>
          </div>
        </Reveal>
        <Reveal>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/cinema/day/${manifest.day.desktop.at(-1)}-1280.webp`}
              alt="Conceptual aerial view of the entrance, internal roads and plots"
              width={1280}
              height={720}
              loading="lazy"
            />
            <figcaption className="mt-2 text-xs text-brand-on-dark">
              Conceptual visualization
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

export function PlotExploration() {
  return (
    <section className="bg-brand-canvas">
      <div className="container-x section-pad grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Residential plots</p>
          <h2 className="section-title my-4">Inside the layout</h2>
          <p className="section-lede">{project.overview[2]}</p>
        </Reveal>
        <Reveal>
          <h3 className="section-title-sm mb-5">Township highlights</h3>
          <ul className="divide-y divide-brand-border border-y border-brand-border">
            {project.amenities.map(({ icon: Icon, label }) => (
              <li className="flex items-center gap-4 py-3" key={label}>
                <Icon size={19} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function MasterPlan() {
  return (
    <section id="master-plan" className="film-plan">
      <div className="container-x section-pad grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="eyebrow">{project.name}</p>
          <h2 className="section-title my-4">Master Plan</h2>
          <p className="section-lede">
            Review the project brochure and ask to see the sanctioned layout
            copy on your site visit.
          </p>
        </Reveal>
        <div className="border-y border-brand-border py-7">
          <dl className="mb-6 grid grid-cols-2 gap-5">
            {project.masterPlanFacts?.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-brand-muted">{fact.label}</dt>
                <dd className="font-serif text-2xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm">
            {project.locality} · {project.region}
          </p>
          <p className="font-serif text-3xl my-3">{project.lpNo}</p>
          {project.assets.brochure && (
            <a className="btn-secondary" href={project.assets.brochure.path}>
              <FileText size={16} /> Open project brochure (PDF)
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function LocationAdvantages() {
  return (
    <section className="bg-white">
      <div className="container-x section-pad grid gap-8 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Location advantages</p>
          <h2 className="section-title mt-4">Narava, Visakhapatnam</h2>
          <p className="section-lede mt-4">
            {project.locationAdvantage?.intro}
          </p>
        </Reveal>
        <Reveal>
          <ul className="border-y border-brand-border divide-y divide-brand-border">
            {project.locationAdvantage?.landmarks?.map((place) => (
              <li key={place} className="py-3">
                {place}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
