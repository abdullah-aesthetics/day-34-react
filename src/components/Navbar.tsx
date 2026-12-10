import { useEffect, useState } from "react";
import type { NavLink } from "../types/landing.ts";

interface NavbarProps {
  brandName: string;
  links: NavLink[];
  ctaLabel: string;
  onCtaClick: () => void; // the parent decides what the button does
}

function Navbar({ brandName, links, ctaLabel, onCtaClick }: NavbarProps) {
  // State: is the mobile menu open? Only the Navbar needs it, so it lives here.
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    // Functional updater: the new value is based on the previous one
    setIsMenuOpen((previous) => !previous);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // Close the open menu when the Escape key is pressed
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"></span>
          {brandName}
        </a>

        {/* The "nav-open" class is added only while the menu is open */}
        <nav id="main-menu" className={isMenuOpen ? "nav nav-open" : "nav"} aria-label="Main">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.id}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-actions">
          <button className="btn btn-primary btn-small" type="button" onClick={onCtaClick}>
            {ctaLabel}
          </button>

          <button
            className={isMenuOpen ? "menu-toggle is-open" : "menu-toggle"}
            type="button"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
          >
            <span className="menu-icon" aria-hidden="true"></span>
            {isMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
