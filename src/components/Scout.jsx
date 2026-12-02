import React from "react";
import {
  CaseLayout,
  CaseHeader,
  Section,
  Prose,
  Points,
  Figure,
  Gallery,
  Stats,
  Table,
  Note,
  CaseButton,
  CaseEnd,
} from "./ui/Case";
import { nextProject } from "../projects";
import "./scout-tokens.css";

import heroGrid from "../Assets/Images/scout/final-4-grid-badges.webp";
import journeyMap from "../Assets/Images/scout/diagram-journey-map.webp";
import roadmap from "../Assets/Images/scout/diagram-process-roadmap.webp";
import gapMap from "../Assets/Images/scout/diagram-gap-map.webp";
import personaMap from "../Assets/Images/scout/diagram-persona-map.webp";
import impactEffort from "../Assets/Images/scout/diagram-impact-effort.webp";
import coreFlow from "../Assets/Images/scout/diagram-mvp-core-flow.webp";
import archV1 from "../Assets/Images/scout/diagram-architecture-v1.webp";
import archTiered from "../Assets/Images/scout/diagram-architecture-tiered.webp";
import archBuild from "../Assets/Images/scout/diagram-architecture-build.webp";
import flowOnboarding from "../Assets/Images/scout/flow-1-onboarding.webp";
import flowBrowse from "../Assets/Images/scout/flow-2-browse-to-store.webp";
import wf1 from "../Assets/Images/scout/wireframe-1-setup-location.webp";
import wf2 from "../Assets/Images/scout/wireframe-2-setup-sizes.webp";
import wf3 from "../Assets/Images/scout/wireframe-3-popup-home.webp";
import wf4 from "../Assets/Images/scout/wireframe-4-grid-badges.webp";
import wf5 from "../Assets/Images/scout/wireframe-5-product-panel.webp";
import wf6 from "../Assets/Images/scout/wireframe-6-states.webp";
import dirA from "../Assets/Images/scout/direction-a-quiet-utility.webp";
import dirB from "../Assets/Images/scout/direction-b-bold-signal.webp";
import dirC from "../Assets/Images/scout/direction-c-editorial-mono.webp";
import dirD from "../Assets/Images/scout/direction-d-glass-sticker.webp";
import final1 from "../Assets/Images/scout/final-1-setup-location.webp";
import final1b from "../Assets/Images/scout/final-1b-setup-location-filled.webp";
import final2 from "../Assets/Images/scout/final-2-setup-sizes.webp";
import final2b from "../Assets/Images/scout/final-2b-setup-sizes-filled.webp";
import final3 from "../Assets/Images/scout/final-3-popup-home.webp";
import final4b from "../Assets/Images/scout/final-4b-grid-filter-on.webp";
import final5 from "../Assets/Images/scout/final-5-product-panel.webp";
import final6 from "../Assets/Images/scout/final-6-states.webp";

const SCOUT_MAGENTA = "#A3367F";
const PLACEHOLDER_NOTE = "Retailer header, product images, prices and store names are placeholders.";

/** Small starburst used inside the live badge samples. */
function Starburst({ fill, center }) {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? 10 : 6;
    const a = (Math.PI * 2 * i) / 16 - Math.PI / 2;
    return `${(12 + r * Math.cos(a)).toFixed(2)},${(12 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points={pts} fill={fill} />
      <circle cx="12" cy="12" r="3" fill={center} />
    </svg>
  );
}

/** The five badge states, rendered live from the Scout design tokens. */
function BadgeSamples() {
  const rows = [
    {
      el: (
        <span className="scout-badge scout-badge--plenty">
          <Starburst fill="var(--scout-pink)" center="var(--scout-coral)" /> In stock nearby · M
        </span>
      ),
      meaning: "Plenty in your size at a store within your radius.",
    },
    {
      el: (
        <span className="scout-badge scout-badge--few">
          <Starburst fill="var(--scout-coral)" center="var(--scout-yellow)" /> Few left nearby · M
        </span>
      ),
      meaning: "Low stock. Worth going soon, or calling ahead.",
    },
    {
      el: <span className="scout-badge scout-badge--adjacent">L is nearby</span>,
      meaning: "Your size isn't nearby, but the next size is. Built for the Fit-Checker.",
    },
    {
      el: <span className="scout-badge scout-badge--none">Not nearby in M</span>,
      meaning: "No store in your radius has your size.",
    },
    {
      el: <span className="scout-badge scout-badge--unknown">Can't check · see store tool</span>,
      meaning: "Scout can't read stock here, so it links to the retailer's own tool instead of guessing.",
    },
  ];
  return (
    <div
      className="mt-10 overflow-hidden rounded-[28px] p-6 sm:p-10"
      style={{
        background:
          "radial-gradient(circle at 12% 20%, #F2AEE0 0, transparent 40%), radial-gradient(circle at 90% 85%, #D9603F55 0, transparent 45%), #FBF7F3",
      }}
    >
      <div className="scout-glass rounded-[24px] p-5 sm:p-7">
        <p className="eyebrow" style={{ color: "var(--scout-muted)" }}>
          Badge states · rendered from tokens.css
        </p>
        <ul className="mt-5 divide-y divide-[rgba(163,54,127,0.15)]">
          {rows.map((r, i) => (
            <li key={i} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:gap-8">
              <div className="sm:w-72 sm:shrink-0">{r.el}</div>
              <p className="text-[0.95rem] leading-relaxed" style={{ color: "var(--scout-ink)" }}>
                {r.meaning}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Swatches() {
  const sw = [
    ["Magenta", "#A3367F", "Plenty badges, primary buttons"],
    ["Yellow", "#FFF27A", "Text on magenta, few-left badge"],
    ["Plum", "#7A1F5C", "Text on yellow and pink, links"],
    ["Pink", "#F2AEE0", "Starburst fills, adjacent-size pill"],
    ["Coral", "#D9603F", "Few-left starburst, shapes"],
    ["Ink", "#1E1418", "Body text"],
  ];
  return (
    <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {sw.map(([name, hex, use]) => (
        <li key={name}>
          <div className="aspect-square rounded-full border border-line" style={{ background: hex }} />
          <p className="mt-3 text-sm font-medium">{name}</p>
          <p className="text-xs text-muted">{hex}</p>
          <p className="mt-1 text-xs leading-snug text-muted">{use}</p>
        </li>
      ))}
    </ul>
  );
}

function SeeMore({ label, children }) {
  return (
    <details className="group mt-10 border-t border-line pt-5">
      <summary className="cursor-pointer list-none text-sm font-medium [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">+ {label}</span>
        <span className="hidden group-open:inline">− Hide</span>
      </summary>
      {children}
    </details>
  );
}

function Scout() {
  return (
    <CaseLayout accent={SCOUT_MAGENTA}>
      <CaseHeader
        eyebrow="Self-initiated concept · October 2026"
        title={
          <>
            Scout: what's in stock near you, <em>in your size</em>
          </>
        }
        lede="Scout is a Chrome extension that shows which clothing items are in stock at stores near you, in your size, right on the retailer pages you already browse. I took it from problem framing through research, feasibility testing and hi-fi design to a build spec and a prototype in progress."
        meta={[
          { label: "Role", value: "Product designer: research, journey mapping, interaction and visual design" },
          { label: "Timeline", value: "October 2026" },
          { label: "Type", value: "Self-initiated concept, taken to a working prototype" },
          { label: "Build", value: "Chrome extension (Manifest V3), AI-assisted engineering with Claude Code" },
        ]}
        hero={heroGrid}
        heroAlt="Product grid with Scout's sticker badges and the glass on-page bar"
        heroCaption={`Scout's badges and on-page bar on a retailer's product grid. ${PLACEHOLDER_NOTE}`}
      />

      <div className="mx-auto max-w-page px-6 sm:px-10">
        <Note label="Project status">
          Research, scope, a feasibility spike, flows, wireframes, a clickable prototype, hi-fi design and a build spec
          are done. The build is in progress, and the usability test is planned but hasn't run yet, so every metric on
          this page is a target, not a result. Scout is a portfolio prototype and isn't published to the Chrome Web
          Store.
        </Note>
      </div>

      {/* 01 */}
      <Section number="01" label="Overview" title="Store stock is split up by item, size and store">
        <Prose>
          <p>
            Shoppers who want to try on or pick up clothing today can't quickly tell which items come in their size at
            nearby stores. Retailers that show store stock do it one item at a time, behind a size picker and a store
            selector. Scout puts the answer on the product grid itself.
          </p>
        </Prose>
        <blockquote className="mt-12 max-w-3xl border-l-2 pl-6 font-display text-3xl leading-snug sm:text-4xl" style={{ borderColor: SCOUT_MAGENTA }}>
          The shopper's question is just “what can I get near me, in my size, <em>today?</em>”
        </blockquote>
        <Points
          cols={1}
          items={[
            { title: "Time", body: "Checking ten items means repeating the same size-and-store lookup ten times." },
            { title: "Wasted trips", body: "Shoppers go to a store and find their size gone." },
            {
              title: "Abandoned intent",
              body: "Shoppers give up, or fall back on online orders and returns they wanted to avoid.",
            },
          ]}
        />
      </Section>

      {/* 02 */}
      <Section number="02" label="Framing" title="Six bets to test before designing anything">
        <Prose>
          <p>
            I started with a project brief that named the problem, three proto-personas, and six assumptions. Each
            assumption came with a way to test it and a note on what happens if it's wrong, so research had something
            concrete to confirm or kill.
          </p>
        </Prose>
        <Table
          head={["#", "Assumption", "Risk if wrong"]}
          rows={[
            ["A1", "Shoppers care enough about in-store availability to change how they browse", "High: no product"],
            ["A2", "Size, not item, is the real blocker", "High: changes the core feature"],
            ["A3", "Shoppers browse several retailers in one session", "Medium: a single-retailer tool may be enough"],
            ["A4", "Existing retailer filters (“pick up today”) are unknown or too clunky", "High: no gap to fill"],
            ["A5", "Retailer pages expose enough stock data for an extension to read", "High: no data, no product"],
            ["A6", "Shoppers will trust an extension with their location and sizes", "Medium: affects onboarding"],
          ]}
        />
        <h3 className="mt-16 font-display text-3xl">How might we…</h3>
        <Points
          numbered
          cols={1}
          items={[
            { title: "…show nearby, in-my-size availability at a glance while browsing a product grid?", body: "" },
            { title: "…set up location and sizes once, in under a minute, without feeling invasive?", body: "" },
            { title: "…be honest about stock data that may be stale or approximate?", body: "" },
          ]}
        />
        <Figure
          src={journeyMap}
          alt="Draft journey map; the shopper's mood drops at the “check stock” stage"
          caption="Draft journey map, built from assumptions. The journey breaks at “check stock”, where shoppers repeat the same lookup for every item. Each opportunity in the bottom row maps to a How Might We."
        />
        <Figure
          src={roadmap}
          alt="Eight project phases, from framing to case study, each ending in an artifact"
          caption="The process: eight phases, each ending in an artifact for this case study."
        />
      </Section>

      {/* 03 */}
      <Section number="03" label="Research" title="Everyone shows store stock. No one shows it on the grid, across retailers.">
        <Prose>
          <p>
            I reviewed how Zara, H&amp;M, Uniqlo, Nordstrom and Macy's show store stock, plus Google's cross-retailer
            filters, using each company's own help pages and app listings.
          </p>
        </Prose>
        <Points
          items={[
            {
              title: "Item by item is the norm",
              body: "Zara, H&M and Uniqlo show store stock only on a product page, after you pick a size and color.",
            },
            {
              title: "Grid filters cover one store",
              body: "Nordstrom and Macy's filter results by a single chosen store, framed as pickup rather than browsing.",
            },
            {
              title: "The closest idea is hidden in an app",
              body: "H&M's in-store mode shows which favorites are at a nearby store, but only in its mobile app.",
            },
            {
              title: "Retailers hedge on accuracy",
              body: "Zara calls store stock tentative. Uniqlo warns it may not be real time and shows ranges, not counts.",
            },
          ]}
        />
        <Figure
          src={gapMap}
          alt="Gap map; no tool shows many items across retailers on the pages shoppers browse"
          caption="Retailer tools cluster around one retailer and one item. Google reaches across retailers, but only inside its own search. Scout aims for that corner on the retailer's own pages."
        />

        <h3 className="mt-20 font-display text-3xl">Three personas from published research</h3>
        <Prose className="mt-4">
          <p>
            The personas come from published shopper and returns research combined with the teardown. Behaviors are
            evidence-backed; names and quotes are illustrative until interviews confirm them.
          </p>
        </Prose>
        <Stats
          items={[
            { value: "73.5%", label: "of US adults at least sometimes check inventory online before a store visit (Locala and EMARKETER, 2025)" },
            { value: "24.4%", label: "online apparel return rate (Coresight Research, 2023)" },
            { value: "#1", label: "Size and fit is the top reason for online apparel returns, named by 53% of sellers" },
          ]}
        />
        <Points
          cols={1}
          items={[
            {
              title: "Maya, the Same-Day Shopper (primary)",
              body: (
                <>
                  <p>Needs something specific, soon, and will go to a store today rather than wait for shipping.</p>
                  <p className="font-display text-xl text-ink">“I don't need ten options. I need one that fits, near me, before Saturday.”</p>
                  <p><strong>Scout must:</strong> show in-my-size badges on the grid and name the nearest store that has it.</p>
                </>
              ),
            },
            {
              title: "Jordan, the Fit-Checker",
              body: (
                <>
                  <p>Has been burned by online sizing and wants to try things on, especially jeans and new brands.</p>
                  <p className="font-display text-xl text-ink">“Every brand's medium is different. I'd rather try it on than ship back three sizes.”</p>
                  <p><strong>Scout must:</strong> show adjacent sizes alongside, and flag stores that carry both.</p>
                </>
              ),
            },
            {
              title: "Priya, the Multi-Store Browser",
              body: (
                <>
                  <p>Builds one shopping trip out of several retailers and wants to know which stores are worth the stop.</p>
                  <p className="font-display text-xl text-ink">“I'll hit the mall if I know three stores have what I want.”</p>
                  <p><strong>Scout must (v2):</strong> a saved list across retailers, grouped by store.</p>
                </>
              ),
            },
          ]}
        />
        <Figure
          src={personaMap}
          alt="Persona map placing Maya, Jordan and Priya by urgency and fit uncertainty"
          caption="Designing for Maya first covers the grid badges everyone needs. Jordan adds adjacent sizes, and Priya adds the cross-retailer list."
        />
      </Section>

      {/* 04 */}
      <Section number="04" label="Ideation & scope" title="Fifteen ideas, four must-haves">
        <Prose>
          <p>
            Fifteen feature ideas came out of the How Might We questions. I tied each to the persona it serves, then
            placed them on an impact vs. effort matrix. The MVP takes the two quick wins that build trust and the two
            big bets that deliver the core answer, for two retailers on desktop Chrome.
          </p>
        </Prose>
        <Figure
          src={impactEffort}
          alt="Impact vs. effort matrix of 15 features, with the four MVP must-haves ringed"
          caption="Grid badges and the product panel are high effort because they depend on reading store stock reliably, which made feasibility the next thing to test."
        />
        <Table
          head={["Priority", "Features", "Why"]}
          rows={[
            ["Must", "F1 Onboarding, F2 Grid badges, F3 Product panel, F4 Freshness signal", "The smallest set that turns browsing into “I know where to get this today.” Without F4, wrong data breaks trust."],
            ["Should", "F5 Adjacent sizes, F7 Grid filter", "Cheap once badges exist; F5 brings Jordan in."],
            ["Could (v2)", "F6 Per-brand sizes, F8 Saved list, F9 Trip view, F10 Alerts", "Valuable for Jordan and Priya, but each needs more data or storage."],
            ["Won't", "F11 Map, F12 Reserve, F13 Body-measure sizing, F14 Price tracking, F15 Mobile", "Non-goals, or high effort for an unvalidated problem."],
          ]}
        />
        <Figure
          src={coreFlow}
          alt="MVP core flow, from setup to choosing a store"
          caption="The core flow replaces the item-by-item lookup with one pass over the grid, then a single store choice."
        />
      </Section>

      {/* 05 */}
      <Section number="05" label="Feasibility" title="Testing the riskiest assumption before going hi-fi">
        <Prose>
          <p>
            No data means no product (assumption A5), so I tested data access before any visual design. A desk study
            rated Uniqlo feasible and Zara uncertain, and ruled out a server-side crawler in favor of reading data in
            the shopper's own browser, only for items on screen.
          </p>
          <p>
            Then a hands-on spike on October 2, 2026 tested both retailers directly. Both returned per-size, per-store
            stock from inside their own pages, with no login. Zara, the uncertain one, gave the richest data.
          </p>
        </Prose>
        <Stats
          items={[
            { value: "< 1 s", label: "for six Uniqlo products' store lookups, run in parallel" },
            { value: "17", label: "nearby Zara stores returned, with every size, in a single response" },
            { value: "0", label: "logins or tokens needed on either site" },
          ]}
        />
        <Figure
          src={archV1}
          alt="First architecture: everything runs in the shopper's browser"
          caption="First architecture, from the desk study: everything runs inside Chrome, and the only outside traffic is stock lookups to the retailers themselves."
        />

        <h3 className="mt-20 font-display text-3xl">Scaling past two retailers</h3>
        <Prose className="mt-4">
          <p>
            No single technique covers every site, so Scout uses tiers. On each page it picks the deepest tier the site
            supports, and every tier hands the same result to one shared core and one interface.
          </p>
        </Prose>
        <Points
          numbered
          items={[
            { title: "Retailer adapters", body: "A module per retailer that calls its own stock endpoints. Full depth: grid badges and all stores." },
            { title: "Platform adapters", body: "One module per commerce platform, starting with Shopify, which can cover many smaller stores at once." },
            { title: "Observe the site's checker", body: "When a shopper uses a site's own store checker, Scout reads and remembers the result." },
            { title: "Fallback", body: "On any other site, a calm “can't check” link to the retailer's own store tool. Never a guess." },
          ]}
        />
        <Gallery
          items={[
            { src: archTiered, alt: "Tiered adapters: retailer, platform, observe and fallback, feeding one shared core", caption: "Tiered adapters feeding one shared core" },
            { src: archBuild, alt: "Build architecture: shared core, Shadow DOM UI and adapter plug-ins", caption: "Build architecture: shared core, Shadow DOM UI and adapter plug-ins" },
          ]}
        />
        <h3 className="mt-16 font-display text-2xl">What this changed in the design</h3>
        <Prose className="mt-4">
          <ul>
            <li><strong>A coverage line in the popup,</strong> such as “Full support on this site”, so expectations match each site.</li>
            <li><strong>Calm “can't check” states,</strong> since they become common outside the first two tiers.</li>
            <li><strong>Ranges instead of exact counts,</strong> even where a retailer returns exact units. Store stock changes, and retailers call it tentative themselves.</li>
          </ul>
        </Prose>
      </Section>

      {/* 06 */}
      <Section number="06" label="Flows & wireframes" title="Structure first, in a deliberately neutral style">
        <Prose>
          <p>
            Two user flows set the scope: first-time setup, and going from a product grid to a store. Six mid-fidelity
            screens followed, linked into a clickable prototype for the usability test. They stayed neutral on purpose,
            so feedback would focus on structure and wording rather than looks.
          </p>
        </Prose>
        <Figure src={flowOnboarding} alt="User flow for first-time setup" caption="Flow 1: setup asks for a ZIP code, a radius and sizes once, with one error path for an unrecognized ZIP." />
        <Figure src={flowBrowse} alt="User flow from a product grid to choosing a store" caption="Flow 2: one decision, is your size nearby? If not, keep browsing or see an adjacent size." />
        <Gallery
          cols={3}
          items={[
            { src: wf4, alt: "Wireframe: product grid with stock badges", caption: "Grid with badges and the on-page bar" },
            { src: wf5, alt: "Wireframe: product page with the store panel", caption: "Product page with the store panel" },
            { src: wf6, alt: "Wireframe: all badge states and panel edge cases", caption: "Every badge state and edge case" },
          ]}
        />
        <SeeMore label="See the setup and popup wireframes">
          <Gallery
            cols={3}
            items={[
              { src: wf1, alt: "Wireframe: setup step 1, ZIP code and radius", caption: "Setup 1: ZIP code and radius" },
              { src: wf2, alt: "Wireframe: setup step 2, sizes by category", caption: "Setup 2: sizes by category" },
              { src: wf3, alt: "Wireframe: popup on a retailer page", caption: "Popup on a retailer page" },
            ]}
          />
        </SeeMore>
        <Note label="Change from feedback">
          Every setup choice now starts blank, so the shopper fills it in instead of accepting pre-selected defaults.
        </Note>
      </Section>

      {/* 07 */}
      <Section number="07" label="Visual exploration" title="Four directions, same content">
        <Prose>
          <p>
            Each direction used the same two grid cards and store panel, so they could be compared on style alone.
          </p>
        </Prose>
        <Gallery
          items={[
            { src: dirA, alt: "Direction A, Quiet utility: calm, single blue accent", caption: "A · Quiet utility: calm and native, with one blue accent" },
            { src: dirB, alt: "Direction B, Bold signal: dark panel and lime badges", caption: "B · Bold signal: a dark panel and lime badges" },
            { src: dirC, alt: "Direction C, Editorial mono: black and white, serif and mono type", caption: "C · Editorial mono: black and white, serif and mono type" },
            { src: dirD, alt: "Direction D, Glass sticker: frosted glass over bold magenta, coral and pink (chosen)", caption: "D · Glass sticker (chosen): frosted glass over bold magenta, coral and pink" },
          ]}
        />
        <Prose className="mt-12">
          <p>
            <strong>I chose D, Glass sticker.</strong> It stands out on a busy retailer page without looking like the
            retailer's own UI, and it stays readable: the glass fill never drops below 55% white, and the brighter
            magenta is only used for decorative shapes, never behind text. Each badge also carries a starburst icon,
            so no state relies on color alone.
          </p>
        </Prose>
      </Section>

      {/* 08 */}
      <Section number="08" label="Final design" title={<>Badges that read like <em>stickers</em></>}>
        <Prose>
          <p>
            In the hi-fi design, “InStock Nearby” became Scout. Headlines pair Archivo ExtraBold with one italic accent
            word in Instrument Serif, and every color, radius and glass value lives in a single tokens file handed to the
            build. The badges below are rendered live from that file.
          </p>
        </Prose>
        <BadgeSamples />
        <Swatches />

        <h3 className="mt-20 font-display text-3xl">Setup and popup</h3>
        <Prose className="mt-4">
          <p>Two steps, under a minute, with nothing pre-selected. The popup then summarizes the page and states how well Scout supports the site.</p>
        </Prose>
        <Gallery
          cols={5}
          items={[
            { src: final1, alt: "Scout setup step 1, blank: “Where do you shop?”", caption: "Setup 1, blank" },
            { src: final1b, alt: "Scout setup step 1 with ZIP 10001 and a 10 mile radius chosen", caption: "Setup 1, filled in" },
            { src: final2, alt: "Scout setup step 2, blank: “What sizes do you wear?”", caption: "Setup 2, blank" },
            { src: final2b, alt: "Scout setup step 2 with sizes M, 30 and 9 chosen", caption: "Setup 2, filled in" },
            { src: final3, alt: "Scout popup: “9 of 24 nearby in your size”, with full support on this site", caption: "Popup with coverage line" },
          ]}
        />

        <h3 className="mt-20 font-display text-3xl">On the page</h3>
        <Figure
          src={final4b}
          alt="Product grid filtered to items in stock nearby"
          caption={`“Only show nearby” removes dead ends before the shopper hits them, an idea borrowed from Uniqlo's store filter. ${PLACEHOLDER_NOTE}`}
        />
        <Figure
          src={final5}
          alt="Glass store panel: “3 stores have your size M”"
          caption={`The panel puts the answer first (“3 stores have your size M”), then store rows with stock ranges and freshness, and a pink pill for the adjacent size. ${PLACEHOLDER_NOTE}`}
        />
        <Figure
          src={final6}
          alt="Every Scout badge state and the two panel edge cases"
          caption="Every badge state, plus the two panel edge cases: no nearby store has your size, and Scout can't check this item."
        />
        <h3 className="mt-16 font-display text-2xl">What changed from wireframe to hi-fi</h3>
        <Prose className="mt-4">
          <ul>
            <li><strong>Name and mark.</strong> A pink starburst with a coral heart, set in a magenta pill.</li>
            <li><strong>Badges became stickers,</strong> each with an icon so the state doesn't depend on color.</li>
            <li><strong>Coverage is visible</strong> in the popup, straight out of the tiered adapter model.</li>
            <li><strong>Calmer loading and fallback.</strong> “Checking stores…” became “Scouting stores…”, and “can't check” uses a dashed outline with a link to the retailer's tool.</li>
            <li><strong>The answer leads.</strong> The panel headline is the answer itself, not a label.</li>
          </ul>
        </Prose>
      </Section>

      {/* 09 */}
      <Section number="09" label="Status & next steps" title="Built to be tested">
        <Points
          cols={1}
          items={[
            { title: "Done", body: "Research, scope, feasibility spike, flows, wireframes, clickable prototype, hi-fi design and an engineering build spec." },
            { title: "In progress", body: "The build in Claude Code, starting with the shared core and then adding retailer adapters as plug-ins." },
            { title: "Planned", body: "A moderated, remote usability test with 6 to 8 participants, weighted toward Maya, comparing Scout against Uniqlo's own site." },
          ]}
        />
        <h3 className="mt-16 font-display text-2xl">Usability test targets</h3>
        <Prose className="mt-4">
          <p>These are the goals the test will measure, not results.</p>
        </Prose>
        <Stats
          items={[
            { value: "50%", label: "faster to find three in-stock items in your size than on the retailer's site alone" },
            { value: "< 60 s", label: "to finish setup (ZIP code, radius and sizes)" },
            { value: "90%", label: "or more of badges read correctly at a glance" },
            { value: "4 / 5", label: "or higher trust rating before making a trip" },
          ]}
        />
      </Section>

      <CaseEnd next={nextProject("/scout")}>
        {/* TODO: add href once the demo video and the build link exist */}
        <CaseButton title="Coming soon">Demo video (coming soon)</CaseButton>
        <CaseButton title="Coming soon">View the build (coming soon)</CaseButton>
      </CaseEnd>
    </CaseLayout>
  );
}

export default Scout;
