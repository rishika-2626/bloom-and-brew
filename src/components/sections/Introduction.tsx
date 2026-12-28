import { Coffee } from "lucide-react";
import { homeContent } from "../../data/home";

export default function Introduction() {
  const { introduction } = homeContent;

  return (
    <section
      id="introduction"
      className="scroll-mt-20 bg-ivory px-6 py-24 text-center md:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <Coffee
          size={32}
          strokeWidth={1.3}
          className="mx-auto mb-7 text-caramel"
        />

        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted">
          {introduction.eyebrow}
        </p>

        <h2 className="text-4xl leading-tight md:text-6xl">
          {introduction.title}
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-loose text-muted md:text-lg">
          {introduction.description}
        </p>

        <div className="mx-auto mt-10 h-px w-16 bg-caramel" />
      </div>
    </section>
  );
}