import React from "react";
import SiteNav from "./ui/SiteNav";
import SiteFooter from "./ui/SiteFooter";
import ProjectList from "./ui/ProjectList";

function Projects() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav tone="dark" />
      <main className="mx-auto max-w-page px-6 pb-24 pt-16 sm:px-10 sm:pt-24">
        <p className="eyebrow text-muted">Work, 2023 to 2026</p>
        <h1 className="mt-6 font-display text-6xl leading-none sm:text-8xl">Projects</h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/80">
          Case studies in product design, research and front-end development, from fellowship and client work to
          self-initiated concepts.
        </p>
        <div className="mt-16 border-t border-line pt-14">
          <ProjectList />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export default Projects;
