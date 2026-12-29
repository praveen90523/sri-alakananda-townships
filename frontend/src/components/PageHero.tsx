
import Reveal from "./Reveal";

interface PageHeroProps {
    eyebrow: string;
    title: string;
    description?: string;
}

const PageHero = ({ eyebrow, title, description }: PageHeroProps) => (
    <section className="editorial-hero bg-brand-navy">
        

        <div className="container-x relative z-10 py-14">
            <Reveal immediate>
                <p className="eyebrow-on-dark mb-4">{eyebrow}</p>
            </Reveal>

            <Reveal immediate delay={80}>
                <h1 className="display-2 max-w-4xl text-white">{title}</h1>
            </Reveal>

            {description && (
                <Reveal immediate delay={160}>
                    <p className="lede-on-dark mt-5 max-w-2xl">{description}</p>
                </Reveal>
            )}
        </div>
    </section>
);

export default PageHero;
