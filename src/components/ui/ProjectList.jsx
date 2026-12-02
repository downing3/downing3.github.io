import React from "react";
import { Link } from "react-router-dom";
import projects from "../../projects";

/** Editorial project index: large cover, title, one-line blurb, context and tags. */
function ProjectList() {
  return (
    <ol className="grid gap-x-10 gap-y-20 md:grid-cols-2">
      {projects.map((p, i) => (
        <li key={p.to} className={i === 0 ? "md:col-span-2" : ""}>
          <Link to={p.to} className="group block">
            <div
              className={`overflow-hidden rounded-sm border border-line bg-[#1A1A1A] ${
                i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"
              }`}
            >
              <img
                src={p.cover}
                alt={p.coverAlt}
                loading={i < 2 ? "eager" : "lazy"}
                className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
                  p.to === "/scout" || p.to === "/procuretopay" ? "object-cover object-top" : "object-contain p-6"
                }`}
              />
            </div>
            <div className={`mt-5 grid gap-2 ${i === 0 ? "md:grid-cols-12 md:gap-10" : ""}`}>
              <div className={i === 0 ? "md:col-span-5" : ""}>
                <p className="eyebrow text-muted">
                  <span className="mr-3">{String(i + 1).padStart(2, "0")}</span>
                  {p.context}
                </p>
                <h3 className="mt-2 font-display text-4xl leading-tight group-hover:text-accent sm:text-5xl">{p.title}</h3>
              </div>
              <div className={i === 0 ? "md:col-span-7 md:pt-7" : ""}>
                <p className="max-w-xl text-[1.02rem] leading-relaxed text-ink/80">{p.blurb}</p>
                <p className="mt-3 text-sm text-muted">{p.tags.join(" · ")}</p>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export default ProjectList;
