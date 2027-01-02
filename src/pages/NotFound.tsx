import { Link } from "react-router-dom";
import { Coffee, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center justify-center bg-ivory px-6 py-24 text-center">
      <div className="mx-auto max-w-xl">

        <Coffee
          size={56}
          strokeWidth={1.2}
          className="mx-auto mb-8 text-caramel"
        />

        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-muted">
          Error 404
        </p>

        <h1 className="text-5xl leading-tight md:text-7xl">
          A little lost?
        </h1>

        <p className="mt-6 leading-relaxed text-muted">
          Looks like this page has wandered off for a
          coffee break. Let's get you somewhere familiar.
        </p>

        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-3 bg-sage px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-charcoal"
        >
          Back to home
          <ArrowRight size={18} />
        </Link>

        <Link
          to="/menu"
          className="mx-auto mt-6 block w-fit border-b border-charcoal pb-1 text-sm"
        >
          Or explore our menu
        </Link>
      </div>
    </section>
  );
}