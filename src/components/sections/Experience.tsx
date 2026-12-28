import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { homeContent } from "../../data/home";

export default function Experience() {
  const { experience } = homeContent;

  return (
    <section className="bg-sand/40 px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-24">

        {/* Text */}
        <div className="max-w-xl lg:order-1">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted">
            {experience.eyebrow}
          </p>

          <h2 className="text-4xl leading-tight md:text-6xl">
            {experience.title}
          </h2>

          <p className="mt-7 text-base leading-loose text-muted">
            {experience.description}
          </p>

          <Link
            to="/gallery"
            className="mt-8 inline-flex items-center gap-3 border-b border-charcoal pb-2 text-sm font-medium transition-colors hover:text-caramel"
          >
            Explore our space
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Photography */}
        <div className="aspect-[5/4] overflow-hidden lg:order-2">
          <img
            src={experience.image}
            alt="Cosy café seating surrounded by green plants"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}