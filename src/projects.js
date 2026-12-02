import scoutCover from "./Assets/Images/scout/final-4-grid-badges.webp";
import procureCover from "./Assets/Images/covers/procuretopay.webp";
import dibsMobileCover from "./Assets/Images/covers/dibs-mobile.webp";
import mbtaCover from "./Assets/Images/covers/mbta.webp";
import dibsWebCover from "./Assets/Images/covers/dibs-web.webp";

/* Single source of truth for the project index and "next project" links. Newest first. */
const projects = [
  {
    to: "/scout",
    title: "Scout",
    blurb: "A Chrome extension that shows which clothes are in stock near you, in your size, right on the product grid.",
    context: "Self-initiated · 2026",
    tags: ["Product design", "Research", "Chrome extension"],
    cover: scoutCover,
    coverAlt: "Product grid with Scout's sticker-style stock badges",
  },
  {
    to: "/procuretopay",
    title: "Procure to Pay",
    blurb: "A UX and visual redesign of Boston University's Procurement Office website.",
    context: "BU Spark! client project · 2025",
    tags: ["UI/UX", "Information architecture", "Client work"],
    cover: procureCover,
    coverAlt: "Laptop mockup of the redesigned Procure to Pay homepage",
  },
  {
    to: "/dibstwo",
    title: "Dibs, mobile",
    blurb: "Rethinking Dibs for mobile after student feedback called for a simpler, image-first experience.",
    context: "Launch Lab fellowship · 2023",
    tags: ["Product design", "User testing", "Mobile"],
    cover: dibsMobileCover,
    coverAlt: "Four phone screens from the Dibs mobile app",
  },
  {
    to: "/mbta",
    title: "Urban Transit",
    blurb: "An independent app concept that simplifies getting around Boston on public transportation.",
    context: "Personal project · 2023",
    tags: ["Product design", "Mobile"],
    cover: mbtaCover,
    coverAlt: "Screens from the Boston public transportation app concept",
  },
  {
    to: "/dibs",
    title: "Dibs, web",
    blurb: "A web app that helps college students give away and claim furniture instead of leaving it on the curb.",
    context: "Innovation fellowship · 2023",
    tags: ["Product design", "Front-end", "Research"],
    cover: dibsWebCover,
    coverAlt: "Screens from the Dibs web application",
  },
];

export function nextProject(path) {
  const i = projects.findIndex((p) => p.to.toLowerCase() === path.toLowerCase());
  const n = projects[(i + 1) % projects.length];
  return { to: n.to, title: n.title };
}

export default projects;
