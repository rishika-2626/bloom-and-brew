import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="py-32 text-center px-6">
      <h1 className="text-7xl">404</h1>
      <p className="mt-4 text-muted">
        Looks like this page is taking a coffee break.
      </p>

      <Link
        to="/"
        className="inline-block mt-8 bg-charcoal text-white px-6 py-3"
      >
        Back to home
      </Link>
    </section>
  );
}