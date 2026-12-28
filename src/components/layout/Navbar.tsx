import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cafe } from "../../data/cafe";
import { navigation } from "../../data/navigation";

export default function Navbar() {
  const location = useLocation();

  const [openLocation, setOpenLocation] = useState<string | null>(null);

  const isOpen = openLocation === location.key;

  const closeMenu = () => setOpenLocation(null);

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-ivory/95 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="font-heading text-2xl font-semibold tracking-tight"
        >
          {cafe.brandName}
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `text-sm transition-colors hover:text-caramel ${
                  isActive
                    ? "text-caramel font-semibold"
                    : "text-charcoal"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          to="/visit#reservation"
          className="hidden bg-charcoal px-6 py-3 text-sm
          text-white transition-colors hover:bg-sage lg:inline-flex"
        >
          Book a table
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() =>
            setOpenLocation(isOpen ? null : location.key)
          }
          className="p-2 lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-sand lg:hidden"
          >
            <div className="flex flex-col gap-5 px-6 py-8">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `text-base ${
                      isActive ? "text-caramel" : "text-charcoal"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <Link
                to="/visit#reservation"
                onClick={closeMenu}
                className="mt-2 bg-charcoal px-6 py-3 text-center text-white"
              >
                Book a table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}