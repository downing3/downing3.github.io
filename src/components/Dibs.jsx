import React from "react";
import { CaseLayout, CaseHeader, Section, Prose, Points, Figure, Gallery, Stats, CaseButton, CaseEnd } from "./ui/Case";
import { nextProject } from "../projects";
import dibsimg from "../Assets/Images/dibs.png";
import stickie from "../Assets/Images/stickie.jpeg";
import proto from "../Assets/Images/proto.jpeg";
import flowItemType from "../Assets/Images/dibs-flow-item-type.png";
import flowMapListView from "../Assets/Images/dibs-flow-map-list-view.png";
import flowConfirmPost from "../Assets/Images/dibs-flow-confirm-post.png";
import flowUploadImage from "../Assets/Images/dibs-flow-upload-image.png";
import pressBostonCom from "../Assets/Images/dibs-press-bostoncom.png";
import pressGlobe from "../Assets/Images/dibs-press-globe.png";
import pressStooping from "../Assets/Images/dibs-press-stooping.png";
import finalScreens from "../Assets/Images/dibs-final-screens.png";
import iteration1 from "../Assets/Images/dibs-iteration1.png";
import iteration2 from "../Assets/Images/dibs-iteration2.png";
import iteration3 from "../Assets/Images/dibs-iteration3.png";

function Dibs() {
  return (
    <CaseLayout>
      <CaseHeader
        eyebrow="Innovation fellowship · Spring 2023"
        title="Reducing Waste on College Campuses"
        lede="An application aimed at reducing waste on college campuses, and promoting sustainable consumption habits amongst students."
        meta={[
          { label: "Role", value: "Lead product design / front-end dev" },
          { label: "Timeline", value: "Spring 2023" },
          { label: "Tools", value: "Figma, React, TailwindCSS, Google Maps API, Google Firebase" },
          { label: "Program", value: "Innovation fellowship" },
        ]}
        hero={dibsimg}
        heroAlt="Screens from the Dibs web application"
        heroClassName="border-0 bg-transparent"
      />

      <Section number="01" label="Problem" title="Problem Statement & Validation">
        <Prose>
          <p>
            In 2022, my best friend and I lived off-campus in Boston. During this time we experienced two move-out
            periods - this is when we realized how large of an issue waste production during moving periods is. The
            town of Allston had even coined a term "Allston Christmas", a time when college students, riddled with
            unwanted items, would leave them on the streets, hoping someone would find their lightly-used items and
            take them home. We recognized the need for a more-organized system to aid students in their disposal and
            collection, and thus came 'dibs!', our solution.
          </p>
        </Prose>
        <Gallery
          cols={3}
          items={[
            { src: pressBostonCom, alt: "Boston.com article: A brief guide to staying sane during the madness of Allston Christmas" },
            { src: pressGlobe, alt: "Boston Globe article: Confessions of an Allston Christmas newbie" },
            { src: pressStooping, alt: "Article: Allston Christmas every week, a guide to greater Boston stooping" },
          ]}
        />
      </Section>

      <Section number="02" label="Research" title="User Research & Key Insights">
        <Prose>
          <p>
            After conducting 50 user interviews and sending out a survey to students, we were able to conclude that what
            we believed was an issue, truly was an issue.
          </p>
        </Prose>
        <Stats
          items={[
            { value: "85%", label: "of interviewees said they struggled with time when moving" },
            { value: "70%", label: "of interviewees said they struggled with money when moving" },
            { value: "60%", label: "of interviewees said they struggled with finding furniture when moving" },
          ]}
        />
      </Section>

      <Section number="03" label="Competition" title="Competitive Analysis">
        <Points
          cols={1}
          items={[
            {
              title: "Facebook Marketplace",
              body: (
                <>
                  <p><strong>Strengths:</strong> Large user base, convenient communication, social integration</p>
                  <p><strong>Weaknesses:</strong> Direct interaction between buyer and seller, limited anonymity, potential for unresponsive users</p>
                </>
              ),
            },
            {
              title: "eBay",
              body: (
                <>
                  <p><strong>Strengths:</strong> Large variety of items, buyer & seller protection, advanced search & filter options</p>
                  <p><strong>Weaknesses:</strong> Seller fees, competition & pricing pressure, shipping logistics, counterfeit & fraudulent listings</p>
                </>
              ),
            },
            {
              title: "Craigslist",
              body: (
                <>
                  <p><strong>Strengths:</strong> Anonymity, flexible transactions</p>
                  <p><strong>Weaknesses:</strong> Limited trust and accountability, inconsistent quality of listings, communication challenges, safety concerns, lack of specificity impacting user's quality of search</p>
                </>
              ),
            },
          ]}
        />
        <h3 className="mt-16 font-display text-3xl">Key Takeaways</h3>
        <Points
          numbered
          cols={1}
          items={[
            {
              title: "Lack of Respect for Users' Time",
              body: "Respecting a user's time and providing an efficient platform is crucial for enhancing user experience and satisfaction, this is essential because people value efficiency and convenience in their online interactions.",
            },
            {
              title: "Need for Specialized Platform",
              body: "Specialized platforms are crucial because they cater to specific needs and target audiences, providing tailored experienced and focused solutions. Platforms highly-saturated in their available services may be difficult to navigate, and users may find less specialization in their desired product or service.",
            },
            {
              title: "Simple User Interface",
              body: "Having an intuitive user interface (UI) that is simple and easy to use is vital, because users appreciate a seamless and straightforward experience that allows them to navigate effortlessly and achieve their goals efficiently. By prioritizing simplicity and intuitiveness in UI design, a platform can create a positive user experience, foster user engagement, and build long-term user loyalty.",
            },
          ]}
        />
      </Section>

      <Section number="04" label="Scoping" title="Project Scoping & Initial Sketches">
        <Gallery
          items={[
            { src: stickie, alt: "Initial Brainstorming of Product - Stickie", caption: "Initial brainstorming of product" },
            { src: proto, alt: "Initial Brainstorming of Product - Proto", caption: "Initial brainstorming of product" },
          ]}
        />
      </Section>

      <Section number="05" label="Flows" title="User Flowcharts & LoFi Prototypes">
        <Prose>
          <p>
            Before building out the high-fidelity designs, I mapped out the core user flows and sketched low-fidelity
            wireframes to work through the logic and layout of each feature.
          </p>
        </Prose>
        <Gallery
          frame={false}
          items={[
            { src: flowItemType, alt: "User flow and wireframes for specifying item type when posting" },
            { src: flowMapListView, alt: "User flow and wireframes for viewing items by map or list" },
            { src: flowConfirmPost, alt: "User flow and wireframes for confirming a post before submitting" },
            { src: flowUploadImage, alt: "User flow and wireframes for the upload step when posting" },
          ]}
        />
      </Section>

      <Section number="06" label="Iteration 1" title="Teal and yellow">
        <Prose>
          <p>
            The first round of high-fidelity designs explored a teal and yellow color palette with a hamburger
            navigation menu.
          </p>
        </Prose>
        <Figure src={iteration1} frame={false} alt="First iteration of high-fidelity screens for dibs, in a teal and yellow color palette" />
      </Section>

      <Section number="07" label="Iteration 2" title="Minimal, with a sage accent">
        <Prose>
          <p>The second iteration moved toward a more minimal layout with a sage green accent color.</p>
        </Prose>
        <Figure src={iteration2} frame={false} alt="Second iteration of high-fidelity screens for dibs, in a sage green and neutral color palette" />
      </Section>

      <Section number="08" label="Validation" title="Solution Validation">
        <Prose>
          <p>Before moving into development, a solution survey was run to test the homepage and post-item page mockups.</p>
        </Prose>
        <Stats
          items={[
            { value: "92%", label: "liked the layout of the homepage" },
            { value: "82%", label: "found the post-item page intuitive" },
          ]}
        />
        <Prose className="mt-10">
          <ul>
            <li>
              The large majority of respondents said they'd use dibs! to both dispose of and find items, rather than
              just one or the other
            </li>
            <li>
              The most-requested piece of info before claiming a free item was its condition, followed by location and
              price
            </li>
          </ul>
        </Prose>
      </Section>

      <Section number="09" label="Iteration 3" title="Black and white">
        <Prose>
          <p>
            Incorporating feedback from the solution survey, the third iteration settled on a clean black-and-white
            palette that carried through to the final designs.
          </p>
        </Prose>
        <Figure src={iteration3} frame={false} alt="Third iteration of high-fidelity screens for dibs, in a black and white color palette" />
      </Section>

      <Section number="10" label="Key features" title="What dibs! does">
        <Points
          numbered
          cols={1}
          items={[
            {
              title: "Post / View / Favorite",
              body: (
                <>
                  <p>Post: If you have furniture you no longer need, you can easily post it on the app. Provide a description, add photos, and specify relevant details. By posting your furniture items, you're opening up the opportunity for other students to discover and claim them.</p>
                  <p>View: When browsing through the app, you can explore a wide variety of listings posted by fellow students. View detailed information, including photos and descriptions, to get a clear picture of each furniture item.</p>
                  <p>Favorite: Found a furniture item you love? Simply mark it as a favorite to save it for future reference. This feature allows you to create a personalized collection of furniture pieces that caught your interest. It's a convenient way to keep track of your preferred items and make informed decisions when it's time to claim or arrange pickups.</p>
                </>
              ),
            },
            {
              title: "Proximity-Based Claiming",
              body: "Proximity-Based Claiming is a unique feature of the app that ensures a fair and efficient furniture exchange experience. Here's how it works: When you come across a furniture item you're interested in, you can only claim it if you're within 300 feet of its location. This means you can't just sit at home and claim items remotely. Instead, you need to physically be in close proximity to the item to secure it through the app. This feature encourages local connections, prevents unfair claiming, and adds a level of excitement to your search for free furniture.",
            },
            {
              title: "Filter by Tags",
              body: "Personalize your search and explore targeted furniture options by applying tags such as color, condition, or item type. Refine your search results to eliminate irrelevant listings, ensuring that the furniture presented to you aligns closely with your desired criteria. It's a powerful feature that saves you time and allows you to focus on finding the perfect furniture pieces that match your unique preferences.",
            },
          ]}
        />
      </Section>

      <Section number="11" label="Final designs" title="Final Designs">
        <Prose>
          <p>
            Incorporating feedback from the solution survey, here are the final high-fidelity screens for browsing
            items, posting a new item, and viewing an item's details.
          </p>
        </Prose>
        <Figure src={finalScreens} frame={false} alt="Final high-fidelity screens for the homepage, post item form, and item details page" />
      </Section>

      <CaseEnd next={nextProject("/dibs")}>
        <CaseButton href="https://www.figma.com/proto/SlVv2eJhHMfaxX39i2agZw/Dibs-Mobile-Prototype?page-id=0%3A1&type=design&node-id=1-264&viewport=809%2C-55%2C0.22&t=U0Cd8YstaFU5In4K-1&scaling=min-zoom&starting-point-node-id=1%3A264&mode=design">
          View final prototype
        </CaseButton>
      </CaseEnd>
    </CaseLayout>
  );
}

export default Dibs;
