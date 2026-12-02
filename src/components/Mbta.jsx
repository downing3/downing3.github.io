import React from "react";
import { CaseLayout, CaseHeader, Section, Prose, Points, Gallery, CaseEnd } from "./ui/Case";
import { nextProject } from "../projects";
import img from "../Assets/Images/mbta.png";
import signInImg from "../Assets/Images/mbta-signin.png";
import homeMapImg from "../Assets/Images/mbta-home-map.png";
import subwayLinesImg from "../Assets/Images/mbta-subway-lines.png";
import commuterRailLinesImg from "../Assets/Images/mbta-commuter-rail-lines.png";
import greenLineScheduleImg from "../Assets/Images/mbta-green-line-schedule.png";

function Mbta() {
  return (
    <CaseLayout>
      <CaseHeader
        eyebrow="Personal project · Summer 2023"
        title="Urban Transit: Independent App Design for Boston Public Transportation"
        lede="An application aimed at simplifying the use of public transportation in Boston."
        meta={[
          { label: "Role", value: "Product designer" },
          { label: "Timeline", value: "Summer 2023" },
          { label: "Tools", value: "Miro, Figma" },
          { label: "Type", value: "Personal project" },
        ]}
        hero={img}
        heroAlt="Screens from the Boston public transportation app concept"
        heroClassName="border-0 bg-transparent"
      />

      <Section number="01" label="Overview" title="Making the T easier to use">
        <Prose>
          <p>
            As a student who uses the public transportation within Boston quite often, I recognized areas where there
            could be improvement. I decided to prototype an application aimed at providing Boston's community with a
            simple way to manage their Charlie Card and navigate to their destination, easing the use of public
            transportation.
          </p>
        </Prose>
      </Section>

      <Section number="02" label="Key features" title="Three jobs, one app">
        <Points
          numbered
          cols={1}
          items={[
            {
              title: "Navigate: Simplify your Commute",
              body: "Users are given the ability to navigate through town using the mode of transportation of their choice - subway, commuter rail, or bus. Through this feature users are able to check where different lines may run throughout the city, at what time their desired vehicle is arriving, or any alerts that may be impeding their transportation experience. This allows for a simple, efficient method of planning.",
            },
            {
              title: "Plan a Trip: A Personal Transit Guide",
              body: "This feature presents you with the most efficient routes available to reach your desired destination. Seamlessly adapt your travel plans based on changing circumstances and stay ahead of delays, ensuring you reach your destination with maximum efficiency. Tailor your preferences, save your preferred routes, and let this app do the heavy lifting to ensure you never miss a connection.",
            },
            {
              title: "Manage Charlie Card",
              body: 'Experience more control over your transit finances with the "Manage Charlie Card" functionality. Conveniently load funds onto your Charlie Card using secure payment options, eliminating the need for physical cash or searching for the nearest Add-Value station. Gain insights into your card balance and a comprehensive transaction history to track expenses and understand your travel patterns.',
            },
          ]}
        />
      </Section>

      <Section number="03" label="Selected screens" title="A closer look at some of the key screens from the app">
        <Gallery
          cols={5}
          frame={false}
          items={[
            { src: signInImg, alt: "Sign in screen", caption: "Sign in" },
            { src: homeMapImg, alt: "Home map screen", caption: "Home & map" },
            { src: subwayLinesImg, alt: "Subway line picker screen", caption: "Subway lines" },
            { src: commuterRailLinesImg, alt: "Commuter Rail line picker screen", caption: "Commuter Rail lines" },
            { src: greenLineScheduleImg, alt: "Green Line schedule screen", caption: "Green Line schedule" },
          ]}
        />
      </Section>

      <CaseEnd next={nextProject("/mbta")} />
    </CaseLayout>
  );
}

export default Mbta;
