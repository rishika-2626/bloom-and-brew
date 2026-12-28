import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { homeContent } from "../../data/home";

export default function OurStory() {
  const { story } = homeContent;

  return (
    <section className="bg-ivory px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-24">

        {/* Photography */}
        <div className="aspect-[5/4] overflow-hidden">
          <img
            src={story.image}
            alt="Espresso machine preparing freshly brewed coffee"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Story */}
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted">
            {story.eyebrow}
          </p>

          <h2 className="text-4xl leading-tight md:text-6xl">
            {story.title}
          </h2>

          <p className="mt-7 text-base leading-loose text-muted">
            {story.description}
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 border-b border-charcoal pb-2 text-sm font-medium transition-colors hover:text-caramel"
          >
            Discover our story
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}