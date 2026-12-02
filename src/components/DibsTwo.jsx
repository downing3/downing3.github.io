import React from "react";
import { CaseLayout, CaseHeader, Section, Prose, Points, Figure, Gallery, CaseButton, CaseEnd } from "./ui/Case";
import { nextProject } from "../projects";
import dibsimg from "../Assets/Images/newdibs.png";
import logoTesting from "../Assets/Images/dibstwo-logo-testing.png";
import flowClaimButton from "../Assets/Images/dibstwo-flow-claim-button.png";
import flowEmojiReactions from "../Assets/Images/dibstwo-flow-emoji-reactions.png";

function DibsTwo() {
  return (
    <CaseLayout>
      <CaseHeader
        eyebrow="Launch Lab fellowship · Fall 2023"
        title="Refining Dibs: A Study in Product Improvement"
        lede="An application aimed at reducing waste on college campuses, and promoting sustainable consumption habits amongst students."
        meta={[
          { label: "Role", value: "Lead product design" },
          { label: "Timeline", value: "Fall 2023" },
          { label: "Tools", value: "Figma, React Native + Expo + TypeScript, Firebase + Google Auth" },
          { label: "Program", value: "Launch Lab fellowship" },
        ]}
        hero={dibsimg}
        heroAlt="Four phone screens from the Dibs mobile app"
        heroClassName="border-0 bg-ink p-6 sm:p-12"
      />

      <Section number="01" label="Overview" title="From web app to mobile, and a pivot along the way">
        <Prose>
          <p>
            Following the development of our web application, we knew we wanted to migrate Dibs over to a mobile app.
            While doing this, we surveyed students and determined that we needed to pivot our design. The feedback
            revealed a strong preference for a more intuitive and user-centric interface. This pivot wasn't just a
            transformation in technology; it was a shift towards a more empathetic and user-driven approach, ensuring
            that Dibs was not only functional but also genuinely aligned with the lifestyle and preferences of its
            primary users – students.
          </p>
        </Prose>
      </Section>

      <Section number="02" label="Design updates" title="Four changes, all toward simplicity">
        <Points
          numbered
          items={[
            {
              title: "Homescreen Simplification",
              body: "By eliminating excess functionality and minimizing distractions, we've transformed the homepage into a clean, posts-centric interface. This update not only declutters the user experience but also ensures that the content — the posts themselves — takes center stage. Now, users can enjoy a more straightforward and intuitive navigation experience right from the start.",
            },
            {
              title: "Emphasis on Imagery",
              body: "The simplified design aesthetic puts the spotlight on the pictures, allowing the users to visually explore items with minimal textual interference. This shift not only makes the app more visually appealing but also aligns with our goal of creating a more immersive and intuitive browsing experience, where the features subtly complement the visual journey.",
            },
            {
              title: "Streamlined Posting Process",
              body: "To make posting on Dibs more efficient and user-friendly, we've optimized the process to require just two key pieces of information: location and description. This streamlined approach not only speeds up the posting process but also aligns with our commitment to simplicity and ease of use.",
            },
            {
              title: "Enhanced Security: Boston University Exclusive Access",
              body: "Access to the app is currently exclusive to Boston University students. This decision was made to bolster security and create a trusted community environment within the app.",
            },
          ]}
        />
      </Section>

      <Section number="03" label="Exploration" title="Logo & UI Exploration">
        <Prose>
          <p>
            Alongside the functional changes, I explored new logo directions and homepage UI treatments to find a look
            and feel that fit the pivot to mobile.
          </p>
        </Prose>
        <Figure src={logoTesting} alt="Logo and homepage UI exploration for the Dibs mobile app" />
      </Section>

      <Section number="04" label="User testing" title="Claim button or emoji reactions?">
        <Prose>
          <p>
            To validate the mobile flow, I ran a user study comparing a notification-and-claim-button flow against an
            emoji-reaction-based alternative.
          </p>
        </Prose>
        <Gallery
          items={[
            {
              src: flowClaimButton,
              alt: "Homescreen option with a formal claim button and in-range user count",
              caption: "Option A: formal claim button",
            },
            {
              src: flowEmojiReactions,
              alt: "Homescreen option using emoji-based reactions instead of a claim button",
              caption: "Option B: emoji reactions",
            },
          ]}
        />
        <Prose className="mt-12">
          <h3 className="font-display text-2xl text-ink">What testers told us</h3>
          <ul>
            <li>
              Testers strongly preferred the notification-and-claim-button flow, since it made the next step clear (get
              notified, see who's nearby, claim it) instead of leaving them guessing what an emoji reaction meant
            </li>
            <li>
              A formal "claim" button was seen as necessary by nearly everyone, both to prevent wasted trips when an
              item was already gone and to create a sense of urgency, compared by one tester to a "book now" or "buy"
              button
            </li>
            <li>
              Several testers flagged that elements like "items near me" and "users in range" made the screen feel
              cluttered, reinforcing the decision to simplify the homescreen
            </li>
            <li>Testers also suggested a light mode option and a comment section for item updates</li>
          </ul>
        </Prose>
      </Section>

      <CaseEnd next={nextProject("/dibstwo")}>
        <CaseButton href="https://www.figma.com/file/uEinSaA0OW9tdjPukbzSlf/Untitled?type=design&node-id=0%3A1&mode=design&t=7PZ3DjrIXcr8tWnq-1">
          View final prototype
        </CaseButton>
      </CaseEnd>
    </CaseLayout>
  );
}

export default DibsTwo;
