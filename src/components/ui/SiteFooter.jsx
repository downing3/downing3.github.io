import React from "react";
import resume from "../../Assets/Files/Resume.pdf";

/** Site-wide footer. tone="light" for dark/photo backgrounds. */
function SiteFooter({ tone = "dark", bordered = true }) {
  const light = tone === "light";
  const text = light ? "text-white/80" : "text-muted";
  const border = bordered ? (light ? "border-t border-white/20" : "border-t border-line") : "";
  return (
    <footer className={`${border}`}>
      <div
        className={`mx-auto flex max-w-page flex-col gap-3 px-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-10 ${text}`}
      >
        <p>© {new Date().getFullYear()} Naomi Mendocino Downing</p>
        <div className="flex gap-6">
          <a className="link-underline" href="mailto:naomidowning07@gmail.com">Email</a>
          <a className="link-underline" href="https://www.linkedin.com/in/naomi-downing">LinkedIn</a>
          <a className="link-underline" href="https://github.com/downing3">GitHub</a>
          <a className="link-underline" href={resume} download="naomidowning-resume.pdf">Résumé</a>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
