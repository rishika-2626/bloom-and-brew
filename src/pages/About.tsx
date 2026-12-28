import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import SplitSection from "../components/ui/SplitSection";
import OurValues from "../components/sections/OurValues";
import ReservationCTA from "../components/sections/ReservationCTA";
import { aboutContent } from "../data/about";

export default function About() {
  return (
    <>
      <PageHeader {...aboutContent.header} />

      <SplitSection {...aboutContent.story} />

      <OurValues />

      <SplitSection
        {...aboutContent.philosophy}
        reverse
      >
        <Link
          to="/gallery"
          className="inline-flex items-center gap-3 border-b border-charcoal pb-2 text-sm font-medium transition-colors hover:text-caramel"
        >
          Take a look around
          <ArrowRight size={17} />
        </Link>
      </SplitSection>

      {/* Brand quote */}
      <section className="border-t border-sand bg-ivory px-6 py-20 text-center md:py-28">
        <div className="mx-auto max-w-3xl">
          <span
            aria-hidden="true"
            className="font-heading text-7xl leading-none text-caramel"
          >
            “
          </span>

          <blockquote className="font-heading text-3xl italic leading-relaxed md:text-5xl">
            The best moments are the ones we take
            the time to enjoy.
          </blockquote>

          <p className="mt-7 text-xs uppercase tracking-[0.25em] text-muted">
            The Bloom & Brew philosophy
          </p>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}