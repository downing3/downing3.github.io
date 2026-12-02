import React from "react";
import { CaseLayout, CaseHeader, Section, Prose, Points, Figure, Gallery, CaseButton, CaseEnd } from "./ui/Case";
import { nextProject } from "../projects";
import sitemapImg from "../Assets/Images/procuretopay-sitemap.jpg";
import homepageImg from "../Assets/Images/procuretopay-homepage.jpg";
import sourcingPageImg from "../Assets/Images/procuretopay-sourcing-page.jpg";
import heroMockupImg from "../Assets/Images/procuretopay-hero-mockup.png";

function ProcureToPay() {
  return (
    <CaseLayout>
      <CaseHeader
        eyebrow="BU Spark! client project · Spring 2025"
        title="Modernizing Procurement: A Website Redesign for BU's Procurement Office"
        lede="A full visual and UX redesign of BU's Procurement Office website, aimed at modernizing outdated content and improving the overall user experience."
        meta={[
          { label: "Role", value: "UI/UX design, client relationship management" },
          { label: "Timeline", value: "Spring 2025" },
          { label: "Tools", value: "Figma" },
          { label: "Client", value: "Boston University Procurement Office" },
        ]}
        hero={heroMockupImg}
        heroAlt="MacBook mockup of the redesigned Procure to Pay homepage"
        heroClassName="border-0 bg-transparent"
      />

      <Section number="01" label="Overview" title="Leading a redesign, from audit to final designs">
        <Prose>
          <p>
            As a BU Spark! fellowship alum, I was invited back to help the Boston University Procurement Office
            modernize their website. Much of the existing content was outdated, and the look and feel no longer
            reflected a clear, modern user experience. I partnered directly with the client to lead a full UI/UX
            redesign — managing the relationship from initial audit through final designs.
          </p>
        </Prose>
      </Section>

      <Section number="02" label="Audit" title="Mapping the Existing Site">
        <Prose>
          <p>
            Before any visual design work began, the first step was understanding the full scope of what already
            existed. I built a complete site map of the Procurement Office's website — auditing every page and subpage
            across areas like Sourcing & Procurement, Travel Services, Payment Services, and Accounts Payable. This gave
            both my team and the client a shared, visual understanding of the site's actual structure, and surfaced
            opportunities to consolidate redundant pages, flag content that needed to move, and make key decisions about
            what to simplify — laying the groundwork for the navigation restructure that followed.
          </p>
        </Prose>
        <Figure
          src={sitemapImg}
          alt="Initial site map and content audit of the BU Procurement Office website"
          caption="Initial site map and content audit. Click to view full size."
        />
      </Section>

      <Section number="03" label="Key features" title="What changed">
        <Points
          numbered
          items={[
            {
              title: "Visual Identity & Branding Refresh",
              body: "The site's outdated look and feel no longer reflected the university's standards or the Procurement Office's role as a trusted resource. We refreshed the visual identity — typography, color palette, and layout — to create a cleaner, more modern, and more credible presence for the office.",
            },
            {
              title: "Restructured Navigation",
              body: "The previous navigation buried key resources and forms behind unclear labels and disorganized menus. We restructured the site's navigation to group related content logically, making it easier for students, faculty, and staff to quickly find the procurement resources they need.",
            },
          ]}
        />
      </Section>

      <Section number="04" label="Selected pages" title="Two of the redesigned pages, shown at full length">
        <Gallery
          items={[
            { src: homepageImg, alt: "Redesigned Procure to Pay homepage", caption: "Homepage" },
            { src: sourcingPageImg, alt: "Redesigned Sourcing page", caption: "Sourcing page" },
          ]}
        />
      </Section>

      <CaseEnd next={nextProject("/procuretopay")}>
        {/* TODO: add the Figma/prototype link as href once it is ready */}
        <CaseButton title="Prototype link coming soon">View final prototype (coming soon)</CaseButton>
      </CaseEnd>
    </CaseLayout>
  );
}

export default ProcureToPay;
