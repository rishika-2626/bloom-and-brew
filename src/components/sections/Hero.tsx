import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { homeContent } from "../../data/home";

export default function Hero() {
  const { hero } = homeContent;
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100svh-80px)] items-center justify-center overflow-hidden">

      <img
        src={hero.image}
        alt=""
        fetchPriority="high"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/50" />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.9 }}
        className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center text-white"
      >
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] sm:text-sm">
          {hero.eyebrow}
        </p>

        <h1 className="text-5xl leading-[1.1] sm:text-7xl lg:text-8xl">
          {hero.title}
          <br />
          <span className="italic">{hero.highlight}</span>
        </h1>

        <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
          {hero.description}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-3 bg-ivory px-8 py-4 text-sm font-medium text-charcoal transition-colors hover:bg-sand"
          >
            Explore our menu
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/visit"
            className="inline-flex items-center justify-center border border-white/70 px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-charcoal"
          >
            Visit us
          </Link>
        </div>
      </motion.div>

      <a
        href="#introduction"
        aria-label="Scroll to introduction"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 text-white sm:block"
      >
        <ArrowDown size={22} strokeWidth={1.5} />
      </a>
    </section>
  );
}