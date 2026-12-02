import React from "react";
import SiteNav from "./ui/SiteNav";
import SiteFooter from "./ui/SiteFooter";
import img from "../Assets/Images/IMG_4178.png";

const sections = [
  {
    title: "Education",
    items: [
      { head: "Boston University (2020–2024)", body: "B.A. in Computer Science, President of Girls Who Code, Dean's List" },
      { head: "Cornell University (2019)", body: "Course in Adolescent Development" },
      { head: "Hong Kong International School (2017–2020)", body: "33 ACT, Junior Varsity Soccer Captain" },
    ],
  },
  {
    title: "Skills",
    items: [
      { head: "Languages & Frameworks", body: "JavaScript, React, HTML, CSS, Python, Java, Go, C, OCaml, Assembly" },
      {
        head: "Tools & Platforms",
        body: "Microsoft Azure DevOps, GitHub, Jira, Miro, Trello, Claude, Claude Skills, Lovable, Figma, Canva, Photoshop, Illustrator, Microsoft Office",
      },
    ],
  },
  {
    title: "Interests",
    items: [
      { body: "Music, some of my favorite artists are: Bon Iver, Phoebe Bridgers, and Lorde." },
      { body: 'Reading memoirs, one of my favorites is "The Glass Castle" by Jeannette Walls.' },
      { body: "Crocheting, I have created a sweater, scarves, and mittens." },
      { body: "Video Production/Photography" },
    ],
  },
  {
    title: "Top Three",
    items: [
      { head: "Song", body: "Just Like Heaven by The Cure" },
      { head: "Movie", body: "Good Will Hunting" },
      { head: "Book", body: "Heart the Lover by Lily King" },
    ],
  },
];

function AboutMe() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav tone="dark" />
      <main className="mx-auto max-w-page px-6 pb-24 pt-16 sm:px-10 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-muted">About</p>
            <h1 className="mt-6 font-display text-6xl leading-none sm:text-7xl">
              Hi, I'm <em>Naomi.</em>
            </h1>
            <figure className="mt-12 lg:sticky lg:top-28">
              <img src={img} alt="A family walking hand in hand down a tree-lined street" className="w-full rounded-sm" />
            </figure>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-28">
            {sections.map((s) => (
              <section key={s.title} className="border-t border-line pb-12 pt-6">
                <h2 className="eyebrow text-muted">{s.title}</h2>
                <ul className="mt-6 space-y-5">
                  {s.items.map((it, i) => (
                    <li key={i}>
                      {it.head && <p className="font-display text-2xl leading-snug">{it.head}</p>}
                      <p className={it.head ? "mt-1 leading-relaxed text-ink/75" : "text-[1.05rem] leading-relaxed text-ink/85"}>
                        {it.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export default AboutMe;
