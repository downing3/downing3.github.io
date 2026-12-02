import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import resume from "../../Assets/Files/Resume.pdf";

const LINKS = [
  { to: "/projects", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/photography", label: "Photography" },
  { to: "/contact", label: "Contact" },
];

const CASE_PATHS = ["/dibs", "/dibstwo", "/mbta", "/procuretopay", "/scout"];

/**
 * Site-wide navigation.
 * tone="light": white type, for pages over a photo or dark background.
 * tone="dark": ink type on the paper background (sticky, with a hairline).
 */
function SiteNav({ tone = "dark", overlay = false }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const light = tone === "light";
  const text = light ? "text-white" : "text-ink";
  const sub = light ? "text-white/70" : "text-muted";

  const shell = overlay
    ? "absolute inset-x-0 top-0 z-40"
    : light
    ? "sticky top-0 z-40 bg-black/80 backdrop-blur"
    : "sticky top-0 z-40 bg-paper/90 backdrop-blur border-b border-line";

  const isWorkActive = (path) =>
    CASE_PATHS.includes(pathname.toLowerCase()) && path === "/projects";

  return (
    <header className={shell}>
      <nav className="mx-auto flex max-w-page items-center justify-between px-6 py-5 sm:px-10">
        <Link to="/" className={`font-display text-xl leading-none ${text}`}>
          Naomi Mendocino Downing
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `link-underline font-sans font-medium text-xs uppercase tracking-[0.1em] ${text} ${isActive || isWorkActive(l.to) ? "" : "opacity-80 hover:opacity-100"}`
                }
                aria-current={isWorkActive(l.to) ? "page" : undefined}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href={resume}
              download="naomidowning-resume.pdf"
              className={`rounded-md border px-3 py-1.5 font-sans font-medium text-xs uppercase tracking-[0.1em] transition-colors ${
                light
                  ? "border-white/50 text-white hover:bg-white hover:text-ink"
                  : "border-ink/30 text-ink hover:bg-ink hover:text-paper"
              }`}
            >
              Résumé
            </a>
          </li>
        </ul>

        <button
          type="button"
          className={`font-sans font-medium text-xs uppercase tracking-[0.1em] md:hidden ${text}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className={`md:hidden ${light ? "bg-black/90" : "bg-paper border-b border-line"}`}
        >
          <ul className="mx-auto flex max-w-page flex-col gap-4 px-6 pb-6 pt-2">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`font-display text-4xl ${light ? "text-white" : "text-ink"}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a href={resume} download="naomidowning-resume.pdf" className={`text-sm ${sub}`}>
                Download résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default SiteNav;
