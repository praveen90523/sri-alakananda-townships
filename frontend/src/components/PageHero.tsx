import HeroCanvas from "./HeroCanvas";
import Reveal from "./Reveal";

/* ============================================================
   PAGE HERO — the one banner every inner listing / discovery
   page uses. Projects, Locations, the Property Guide, Project
   and Videos all render THIS; none of them styles a
   hero of its own any more.

   WHY IT CARRIES NO PHOTOGRAPH
   ----------------------------
   The site runs two deliberately different visual systems:

     home page        large project imagery, where a real
                      photograph of a real layout earns its place
     inner listings   THIS — deep navy, typography as the subject
     project detail   the project's own genuine photography

   A listing page covers many layouts at once, so any single
   photograph on it is either unrepresentative or decorative. Both
   of those are how the earlier stock and AI banners got here. The
   ground below is CSS — navy, a soft brand glow and a faint
   surveyor's grid (see HeroCanvas) — so there is no image to be
   wrong, nothing to load, and the words are the only thing on it.

   HIERARCHY, fixed for every page that uses it:

     gold eyebrow      .eyebrow-on-dark, the Home page's size
             ↓
     white heading     .display-2 in Playfair — always the loudest
             ↓
     light paragraph   .lede-on-dark, held to max-w-2xl so a wide
                       screen never runs it into a single line

   Only the three strings change between pages. If a page needs a
   different hero, it needs a reason, not a copy of this file.

   `immediate` on the Reveals: a hero is above the fold on every
   screen, so gating it behind an IntersectionObserver would hide
   the largest element on the page until script runs. See
   .reveal-immediate in src/app/globals.css.
   ============================================================ */

interface PageHeroProps {
    eyebrow: string;
    title: string;
    description?: string;
}

const PageHero = ({ eyebrow, title, description }: PageHeroProps) => (
    <section className="relative flex min-h-[300px] w-full items-center overflow-hidden sm:min-h-[380px] lg:min-h-[430px]">
        <HeroCanvas />

        <div className="container-x relative z-10 py-14 text-center">
            <Reveal immediate>
                <p className="eyebrow-on-dark mb-4">{eyebrow}</p>
            </Reveal>

            <Reveal immediate delay={80}>
                <h1 className="display-2 mx-auto max-w-4xl text-white">{title}</h1>
            </Reveal>

            {description && (
                <Reveal immediate delay={160}>
                    <p className="lede-on-dark mx-auto mt-5 max-w-2xl">{description}</p>
                </Reveal>
            )}
        </div>
    </section>
);

export default PageHero;
