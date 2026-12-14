import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { site } from "../../data/site";
import Container from "./Container";

function CvAction({ className = "", onNavigate }) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-ink-strong transition-colors hover:bg-accent-hover active:bg-accent";

  if (site.cvUrl) {
    return (
      <a
        href={site.cvUrl}
        download={site.cvFileName}
        className={`${baseClasses} ${className}`}
      >
        Download CV
      </a>
    );
  }

  return (
    <Link
      to="/contact"
      onClick={onNavigate}
      className={`${baseClasses} ${className}`}
    >
      Request CV
    </Link>
  );
}

function navLinkClass({ isActive }) {
  return [
    "py-1 text-sm font-semibold transition-colors",
    isActive
      ? "border-b-2 border-accent text-ink"
      : "text-ink-muted hover:text-ink",
  ].join(" ");
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-sm">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={closeMenu}
          aria-label={`${site.brandName} home`}
          className="flex items-center rounded-md"
        >
          <img
            src="/yggdrasil-logo.webp"
            alt={`${site.brandName} logo`}
            width={56}
            height={56}
            className="size-14 object-contain"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {site.navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <CvAction />
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <XMarkIcon aria-hidden="true" className="size-5" />
          ) : (
            <Bars3Icon aria-hidden="true" className="size-5" />
          )}
        </button>
      </Container>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-surface md:hidden"
        >
          <Container className="flex flex-col gap-3 py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {site.navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    [
                      "rounded-md px-3 py-2 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-accent-soft text-ink"
                        : "text-ink-muted hover:bg-canvas hover:text-ink",
                    ].join(" ")
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <CvAction className="w-full" onNavigate={closeMenu} />
          </Container>
        </div>
      )}
    </header>
  );
}

export default Navigation;
