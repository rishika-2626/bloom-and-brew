import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { homeContent } from "../../data/home";
import { cafe } from "../../data/cafe";

export default function FeaturedMenu() {
  return (
    <section className="bg-sand/40 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-muted">
            A taste of Bloom & Brew
          </p>

          <h2 className="text-4xl md:text-6xl">
            Find your favourite.
          </h2>

          <p className="mt-5 text-muted">
            Something delicious for every kind of morning.
          </p>
        </div>

        {/* Featured categories */}
        <div className="grid gap-10 md:grid-cols-3 md:gap-7">
          {homeContent.featured.map((item) => (
            <article key={item.id}>
              <Link to="/menu" className="group block">

                <div className="aspect-[4/5] overflow-hidden bg-sand">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
                  />
                </div>

                <div className="mt-6 flex items-start justify-between gap-3">
                  <h3 className="text-2xl lg:text-3xl">
                    {item.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    className="mt-1 shrink-0 text-caramel transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                <p className="mt-4 text-sm font-medium">
                  From {cafe.currency}{item.price}
                </p>
              </Link>
            </article>
          ))}
        </div>

        {/* Menu CTA */}
        <div className="mt-14 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-3 border-b border-charcoal pb-2 text-sm font-medium transition-colors hover:border-caramel hover:text-caramel"
          >
            View the full menu
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}