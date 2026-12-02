import React from "react";
import { Link } from "react-router-dom";
import procureTile from "../Assets/Images/covers/procuretopay.webp";
import scoutTile from "../Assets/Images/scout/direction-d-glass-sticker.webp";
import dibsTile from "../Assets/Images/covers/dibs-mobile.webp";
import SiteNav from "./ui/SiteNav";
import SiteFooter from "./ui/SiteFooter";
import ProjectList from "./ui/ProjectList";

/** Small image tile that sits inline with the oversized name. */
function Tile({ to, src, alt, index, className = "", imgClass = "object-cover" }) {
  return (
    <Link
      to={to}
      className={`group relative inline-block h-[0.78em] w-[1.25em] shrink-0 align-middle ${className}`}
      aria-label={alt}
    >
      <img
        src={src}
        alt=""
        className={`h-full w-full rounded-md transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105 ${imgClass}`}
      />
      <span className="absolute -bottom-5 right-0 hidden font-sans font-medium sm:block text-[0.65rem] font-normal tracking-normal text-muted">
        {index}
      </span>
    </Link>
  );
}

function Hero() {
  return (
    <div className="bg-paper text-ink">
      <SiteNav tone="dark" />

      <section className="mx-auto max-w-page px-6 pt-12 sm:px-10 sm:pt-16">
        <div className="flex justify-between font-sans font-medium text-[0.7rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
          <p>
            Code
            <br />
            Design
            <br />
            Curiosity
          </p>
          <p className="text-right">
            Portfolio
            <br />
            2023 — 2026
          </p>
        </div>

        <h1 className="mt-10 font-display text-[clamp(3rem,11.5vw,10rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
          <span className="flex flex-wrap items-center gap-x-[0.18em]">
            Naomi
            <Tile to="/procuretopay" src={procureTile} alt="Procure to Pay case study" index="(01) Procure to Pay" />
          </span>
          <span className="flex flex-wrap items-center gap-x-[0.18em] sm:pl-[0.4em]">
            <Tile to="/scout" src={scoutTile} alt="Scout case study" index="(02) Scout" />
            Mendocino
          </span>
          <span className="flex flex-wrap items-center gap-x-[0.18em]">
            <em className="not-italic text-accent">Downing</em>
            <Tile
              to="/dibstwo"
              src={dibsTile}
              alt="Dibs mobile case study"
              index="(03) Dibs"
              imgClass="object-cover bg-ink"
            />
          </span>
        </h1>
      </section>

      <section className="mx-auto mt-24 max-w-page px-6 sm:mt-32 sm:px-10">
        <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
          <p className="eyebrow text-muted lg:col-span-3">[ Hello ]</p>
          <div className="lg:col-span-8">
            <p className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.03em] sm:text-[2.6rem]">
              I build things end to end, from the research to the interface to the code under it. With a computer science
              degree from Boston University and a role in product, I work where design and engineering meet, building
              AI-powered tools that make everyday tasks feel effortless.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 font-sans font-medium text-xs uppercase tracking-[0.1em] text-paper hover:bg-accent"
              >
                Selected work ↓
              </a>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-ink/25 px-4 py-2.5 font-sans font-medium text-xs uppercase tracking-[0.1em] hover:border-ink"
              >
                About me ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-page scroll-mt-24 px-6 pb-24 pt-28 sm:px-10 sm:pt-36">
        <div className="mb-14 flex items-end justify-between gap-6">
          <h2 className="font-display text-6xl leading-[0.9] sm:text-8xl">Selected work</h2>
          <p className="eyebrow hidden text-muted sm:block">( 05 projects )</p>
        </div>
        <ProjectList />
      </section>

      <SiteFooter />
    </div>
  );
}

export default Hero;
