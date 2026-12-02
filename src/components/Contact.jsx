import React from "react";
import SiteNav from "./ui/SiteNav";
import SiteFooter from "./ui/SiteFooter";
import bg from "../Assets/Images/main.png";
import resume from "../Assets/Files/Resume.pdf";

const links = [
  { label: "Email", value: "naomidowning07@gmail.com", href: "mailto:naomidowning07@gmail.com" },
  { label: "LinkedIn", value: "in/naomi-downing", href: "https://www.linkedin.com/in/naomi-downing" },
  { label: "GitHub", value: "downing3", href: "https://github.com/downing3" },
  { label: "Résumé", value: "Download PDF", href: resume, download: "naomidowning-resume.pdf" },
];

function Contact() {
  return (
    <div className="relative flex min-h-[100svh] flex-col bg-cover bg-center" style={{ backgroundImage: `url(${bg})` }}>
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
      <SiteNav tone="light" overlay />
      <main className="relative mx-auto mt-auto w-full max-w-page px-6 pb-10 pt-32 text-white sm:px-10">
        <p className="eyebrow text-white/75">Contact</p>
        <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] sm:text-8xl">
          Let's <em>talk.</em>
        </h1>
        <ul className="mt-14 border-t border-white/25">
          {links.map((l) => (
            <li key={l.label} className="border-b border-white/25">
              <a
                href={l.href}
                download={l.download}
                target={l.download || l.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-baseline justify-between gap-6 py-5"
              >
                <span className="eyebrow text-white/70">{l.label}</span>
                <span className="min-w-0 break-words text-right font-display text-2xl group-hover:text-accent sm:text-4xl">
                  {l.value} <span aria-hidden="true" className="text-xl">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <div className="relative">
        <SiteFooter tone="light" bordered={false} />
      </div>
    </div>
  );
}

export default Contact;
