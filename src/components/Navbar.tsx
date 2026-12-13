import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/project" },
];

export function Navbar() {
  const location = useLocation();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const current = document.documentElement.getAttribute("data-theme");
    return current === "dark" ? "dark" : "light";
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  };

  return (
    <header className="navbar-wrap">
      <div className="navbar-shell">
        <nav className="navbar-pill" aria-label="Primary navigation">
          <Link to="/" className="brand-link">
            <svg
              width="28"
              height="28"
              viewBox="0 0 64 64"
              aria-hidden="true"
              style={{ flexShrink: 0 }}
            >
              <rect width="64" height="64" rx="18" fill="var(--surface-tint)" stroke="var(--border)" strokeWidth="3" />
              <path
                d="M15 26 L19 11 L29 20 L35 20 L45 11 L49 26 C52 32 51 45 43 50 C37 54 27 54 21 50 C13 45 12 32 15 26Z"
                fill="var(--ginger)"
              />
              <path d="M23 50 L29 31 L32 26 L35 31 L41 50 Z" fill="var(--surface)" />
              <path d="M27 21 L30 25 M32 20 L32 25 M37 21 L34 25" stroke="var(--ginger-deep)" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="24.5" cy="34" r="3.2" fill="var(--olive)" />
              <circle cx="39.5" cy="34" r="3.2" fill="var(--olive)" />
              <ellipse cx="32" cy="40.5" rx="3" ry="2" fill="var(--nose)" />
            </svg>
            <span>{PROFILE.brand}</span>
            <span className="brand-tag">SWE</span>
          </Link>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-item ${active ? "active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-pill-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
              <span className="theme-label">{theme === "light" ? "Light" : "Dark"}</span>
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn desktop-github"
              aria-label="GitHub profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`mobile-nav-link ${location.pathname === item.to ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="mobile-nav-link"
              >
                GitHub
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
