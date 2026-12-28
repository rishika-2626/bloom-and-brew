import PageHeader from "../components/ui/PageHeader";
import VisitInfo from "../components/sections/VisitInfo";
import ReservationForm from "../components/sections/ReservationForm";
import VisitFAQ from "../components/sections/VisitFAQ";

export default function Visit() {
  return (
    <>
      <PageHeader
        eyebrow="Your next slow morning"
        title="Come say hello."
        description="There's always a little room for good coffee, delicious food and good company."
      />

      <section className="bg-ivory px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          <VisitInfo />

          <div
            id="reservation"
            className="min-w-0 scroll-mt-28"
          >
            <ReservationForm />
          </div>
        </div>
      </section>

      <VisitFAQ />

      <section className="bg-sage px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-4xl md:text-6xl">
            See you over coffee.
          </h2>

          <p className="mt-5 text-base leading-relaxed">
            Good coffee. Good food. Better mornings.
          </p>
        </div>
      </section>
    </>
  );
}