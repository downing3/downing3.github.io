import React from "react";
import { Link } from "react-router-dom";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";

/* Shared building blocks for every case study page. */

export function CaseLayout({ children, accent }) {
  return (
    <div className="min-h-screen bg-paper text-ink" style={accent ? { "--case-accent": accent } : undefined}>
      <SiteNav tone="dark" />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

/** Title block: eyebrow, headline, lede, meta row, then a wide hero image. */
export function CaseHeader({ eyebrow, title, lede, meta = [], hero, heroAlt, heroCaption, heroClassName = "" }) {
  return (
    <header className="mx-auto max-w-page px-6 pt-16 sm:px-10 sm:pt-24">
      <p className="eyebrow text-muted">{eyebrow}</p>
      <h1 className="mt-6 max-w-5xl font-display text-5xl leading-[0.98] sm:text-7xl lg:text-8xl">
        {title}
      </h1>
      {lede && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">{lede}</p>}

      {meta.length > 0 && (
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="eyebrow text-muted">{m.label}</dt>
              <dd className="mt-2 text-[0.95rem] leading-snug">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {hero && (
        <figure className="mt-14">
          <img
            src={hero}
            alt={heroAlt}
            className={`w-full rounded-sm border border-line bg-white ${heroClassName}`}
          />
          {heroCaption && <figcaption className="mt-3 text-sm text-muted">{heroCaption}</figcaption>}
        </figure>
      )}
    </header>
  );
}

/** A numbered section: label column on the left, content on the right (stacked on mobile). */
export function Section({ number, label, title, children, id }) {
  return (
    <section id={id} className="mx-auto max-w-page px-6 sm:px-10">
      <div className="mt-24 grid gap-8 border-t border-line pt-8 sm:mt-32 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="eyebrow text-muted">
            {number && <span className="mr-3 text-accent" style={{ color: "var(--case-accent, #AA4646)" }}>{number}</span>}
            {label}
          </p>
        </div>
        <div className="min-w-0 lg:col-span-9">
          {title && <h2 className="max-w-3xl font-display text-4xl leading-[1.08] sm:text-5xl">{title}</h2>}
          <div className={title ? "mt-8" : ""}>{children}</div>
        </div>
      </div>
    </section>
  );
}

/** Body copy column with comfortable measure. */
export function Prose({ children, className = "" }) {
  return (
    <div
      className={`max-w-2xl space-y-5 text-[1.0625rem] leading-[1.75] text-ink/85 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_li]:pl-1 ${className}`}
    >
      {children}
    </div>
  );
}

/** Image with caption; links to full size. */
export function Figure({ src, alt, caption, className = "", frame = true, tall = false }) {
  return (
    <figure className={`mt-10 ${className}`}>
      <a href={src} target="_blank" rel="noopener noreferrer" className="block">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full ${frame ? "rounded-sm border border-line bg-white" : ""} ${tall ? "mx-auto max-w-xs" : ""}`}
        />
      </a>
      {caption && <figcaption className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{caption}</figcaption>}
    </figure>
  );
}

/** Grid of figures. cols: 2 | 3 | 5 */
export function Gallery({ items, cols = 2, frame = true }) {
  const grid = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
  }[cols];
  return (
    <div className={`mt-10 grid gap-x-6 gap-y-10 ${grid}`}>
      {items.map((it) => (
        <figure key={it.src}>
          <a href={it.src} target="_blank" rel="noopener noreferrer" className="block">
            <img
              src={it.src}
              alt={it.alt}
              loading="lazy"
              className={`w-full ${frame ? "rounded-sm border border-line bg-white" : ""}`}
            />
          </a>
          {it.caption && <figcaption className="mt-3 text-sm leading-relaxed text-muted">{it.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

/** Large figures in a row, used for stats or key facts. */
export function Stats({ items }) {
  return (
    <dl className={`mt-10 grid gap-8 sm:grid-cols-2 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((s) => (
        <div key={s.label} className="border-t border-ink pt-4">
          <dt className="font-display text-5xl leading-none">{s.value}</dt>
          <dd className="mt-3 text-sm leading-relaxed text-muted">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Two-column list of titled items (features, findings, decisions). */
export function Points({ items, numbered = false, cols = 2 }) {
  return (
    <div className={`mt-10 grid gap-x-10 gap-y-8 ${cols === 2 ? "md:grid-cols-2" : ""}`}>
      {items.map((p, i) => (
        <div key={p.title} className="border-t border-line pt-4">
          <h3 className="text-base font-semibold">
            {numbered && <span className="mr-2 text-muted">{String(i + 1).padStart(2, "0")}</span>}
            {p.title}
          </h3>
          <div className="mt-2 space-y-3 text-[0.98rem] leading-relaxed text-ink/80">{p.body}</div>
        </div>
      ))}
    </div>
  );
}

/** Simple table with editorial styling. */
export function Table({ head, rows }) {
  return (
    <div className="mt-10 overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-left text-[0.95rem]">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} className="eyebrow border-b border-ink pb-3 pr-6 font-medium text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line align-top">
              {r.map((c, j) => (
                <td key={j} className={`py-4 pr-6 leading-relaxed ${j === 0 ? "font-medium" : "text-ink/80"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A quiet aside box. */
export function Note({ label = "Note", children }) {
  return (
    <aside className="mt-10 max-w-2xl border-l-2 pl-5" style={{ borderColor: "var(--case-accent, #AA4646)" }}>
      <p className="eyebrow text-muted">{label}</p>
      <div className="mt-2 text-[0.98rem] leading-relaxed text-ink/80">{children}</div>
    </aside>
  );
}

/** Primary link-style button; pass no href to render a disabled "coming soon" state. */
export function CaseButton({ href, children, title }) {
  const base = "inline-flex items-center gap-3 rounded-md border px-5 py-3 font-sans font-medium text-xs uppercase tracking-[0.1em] transition-colors";
  if (!href) {
    return (
      <span title={title} aria-disabled="true" className={`${base} cursor-not-allowed border-line text-muted`}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} border-ink bg-ink text-paper hover:bg-transparent hover:text-ink`}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

/** Closing block with prototype CTA and a link to the next project. */
export function CaseEnd({ children, next }) {
  return (
    <div className="mx-auto max-w-page px-6 sm:px-10">
      <div className="mt-24 flex flex-col gap-10 border-t border-line pb-20 pt-10 sm:mt-32 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-wrap gap-4">{children}</div>
        {next && (
          <Link to={next.to} className="group text-right">
            <span className="eyebrow block text-muted">Next project</span>
            <span className="mt-2 block font-display text-3xl group-hover:text-accent sm:text-4xl">{next.title} →</span>
          </Link>
        )}
      </div>
    </div>
  );
}
