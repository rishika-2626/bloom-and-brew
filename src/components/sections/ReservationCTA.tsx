import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { cafe } from "../../data/cafe";

export default function ReservationCTA() {
  return (
    <section className="bg-sage px-6 py-24 text-center text-white md:py-32">
      <div className="mx-auto max-w-3xl">

        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em]">
          We'd love to see you
        </p>

        <h2 className="text-5xl leading-tight md:text-7xl">
          Your table awaits.
        </h2>

        <p className="mt-6 text-lg leading-relaxed">
          Come for the coffee. Stay for the company.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-sm sm:flex-row sm:gap-8">
          <span className="inline-flex items-center gap-2">
            <MapPin size={17} />
            {cafe.location.city}, India
          </span>

          <span className="inline-flex items-center gap-2">
            <Clock size={17} />
            Open daily · {cafe.hours.weekdays}
          </span>
        </div>

        <Link
          to="/visit#reservation"
          className="mt-10 inline-flex items-center gap-3 bg-ivory px-8 py-4 text-sm font-medium text-charcoal transition-colors hover:bg-sand"
        >
          Book a table
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}