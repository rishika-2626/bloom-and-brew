import { Coffee, ArrowRight } from "lucide-react";
import { cafe } from "./data/cafe";

function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-ivory px-6">
      <div className="max-w-2xl text-center">
        <Coffee
          size={40}
          className="mx-auto mb-6 text-caramel"
          strokeWidth={1.5}
        />

        <p className="text-xs uppercase tracking-[0.3em] text-muted mb-5">
          Coffee · Brunch · Slow mornings
        </p>

        <h1 className="font-heading text-5xl md:text-7xl text-charcoal">
          {cafe.brandName}
        </h1>

        <p className="mt-6 text-lg text-muted">
          {cafe.tagline}
        </p>

        <button
          className="mt-8 inline-flex items-center gap-3
          bg-sage text-white px-7 py-4
          transition-colors hover:bg-charcoal"
        >
          Explore our menu
          <ArrowRight size={18} />
        </button>

        <p className="mt-12 text-xs text-muted">
          A fictional café concept
        </p>
      </div>
    </main>
  );
}

export default App;