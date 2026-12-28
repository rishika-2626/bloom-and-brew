import { Link } from "react-router-dom";
import { cafe } from "../../data/cafe";
import { navigation } from "../../data/navigation";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="font-heading text-3xl">
              {cafe.brandName}
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand/80">
              {cafe.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 font-body text-sm font-semibold uppercase tracking-widest">
              Explore
            </h3>

            <div className="flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-sand/80 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="mb-5 font-body text-sm font-semibold uppercase tracking-widest">
              Opening hours
            </h3>

            <div className="space-y-4 text-sm text-sand/80">
              <div>
                <p>Monday – Friday</p>
                <p>{cafe.hours.weekdays}</p>
              </div>

              <div>
                <p>Saturday – Sunday</p>
                <p>{cafe.hours.weekends}</p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="mb-5 font-body text-sm font-semibold uppercase tracking-widest">
              Find us
            </h3>

            <p className="text-sm leading-relaxed text-sand/80">
              {cafe.location.city}, {cafe.location.state}
              <br />
              {cafe.location.country}
            </p>

            {cafe.isDemo && (
              <p className="mt-3 text-xs text-sand/60">
                Demo location
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-sand/70 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {cafe.name}.
            All rights reserved.
          </p>

          {cafe.isDemo && (
            <p>A fictional café website concept.</p>
          )}
        </div>
      </div>
    </footer>
  );
}