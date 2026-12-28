import {
  MapPin,
  Clock,
  Coffee,
  Phone,
  Mail,
} from "lucide-react";
import { cafe } from "../../data/cafe";

export default function VisitInfo() {
  return (
    <div>
      <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted">
        We'd love to see you
      </p>

      <h2 className="text-4xl md:text-5xl">
        Find us.
      </h2>

      <p className="mt-5 leading-relaxed text-muted">
        A little escape from the everyday, right here
        in the city.
      </p>

      <div className="mt-10 space-y-8">

        {/* Location */}
        <div className="flex items-start gap-4">
          <MapPin
            size={23}
            strokeWidth={1.5}
            className="mt-1 shrink-0 text-sage"
          />

          <div>
            <h3 className="text-xl">Our location</h3>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              {cafe.location.city}, {cafe.location.state}
              <br />
              {cafe.location.country}
            </p>

            {cafe.location.mapsUrl && (
              <a
                href={cafe.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block border-b border-charcoal pb-1 text-sm"
              >
                Get directions
              </a>
            )}

            {cafe.isDemo && (
              <p className="mt-2 text-xs text-muted">
                Fictional café location for demonstration.
              </p>
            )}
          </div>
        </div>

        {/* Opening hours */}
        <div className="flex items-start gap-4">
          <Clock
            size={23}
            strokeWidth={1.5}
            className="mt-1 shrink-0 text-sage"
          />

          <div>
            <h3 className="text-xl">Opening hours</h3>

            <div className="mt-3 space-y-3 text-sm text-muted">
              <div>
                <p className="font-medium text-charcoal">
                  Monday – Friday
                </p>
                <p>{cafe.hours.weekdays}</p>
              </div>

              <div>
                <p className="font-medium text-charcoal">
                  Saturday – Sunday
                </p>
                <p>{cafe.hours.weekends}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact details */}
        {cafe.contact.phone && (
          <div className="flex items-start gap-4">
            <Phone
              size={23}
              strokeWidth={1.5}
              className="mt-1 shrink-0 text-sage"
            />

            <div>
              <h3 className="text-xl">Give us a call</h3>

              <a
                href={`tel:${cafe.contact.phone}`}
                className="mt-2 block text-sm text-muted"
              >
                {cafe.contact.phone}
              </a>
            </div>
          </div>
        )}

        {cafe.contact.email && (
          <div className="flex items-start gap-4">
            <Mail
              size={23}
              strokeWidth={1.5}
              className="mt-1 shrink-0 text-sage"
            />

            <div>
              <h3 className="text-xl">Write to us</h3>

              <a
                href={`mailto:${cafe.contact.email}`}
                className="mt-2 block text-sm text-muted"
              >
                {cafe.contact.email}
              </a>
            </div>
          </div>
        )}

        {/* Walk-ins */}
        <div className="flex items-start gap-4">
          <Coffee
            size={23}
            strokeWidth={1.5}
            className="mt-1 shrink-0 text-sage"
          />

          <div>
            <h3 className="text-xl">Walk-ins welcome</h3>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              Drop by whenever you're in the neighbourhood.
              Reservations are recommended for weekends.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 aspect-[5/4] overflow-hidden">
        <img
          src="/images/home/experience.jpg"
          alt="Welcoming cafe seating surrounded by plants"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}