import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "../ui/ScrollToTop";
import PageSEO from "../ui/PageSEO";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <PageSEO />
      <ScrollToTop />

      <a
        href="#main-content"
        className="sr-only z-100 bg-ivory px-6 py-3 text-charcoal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}