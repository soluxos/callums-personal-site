"use client";

import {
  Arrives,
  CaseStudy,
  Chapter,
  Facts,
  Opening,
  Outcome,
  Problem,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import Library from "./Library";
import Builder from "./scenes/Builder";
import Migration from "./scenes/Migration";
import OneDay from "./scenes/OneDay";
import Rebuild from "./scenes/Rebuild";
import Weekend from "./scenes/Weekend";

const FACTS = [
  ["Role", "Senior Frontend Designer, then Senior Software Engineer"],
  ["Team", "A 12-person startup, then Acquia"],
  ["When", "Sep 2018 to Jan 2025"],
  [
    "Interface",
    "Designed by the product’s original designer. I built it in React with one other engineer",
  ],
];

// These are pictures of a whole window, one pixel to one, and the shared part expects two.
const screen = (name, { focus, phone }, alt, caption) => ({
  src: `/images/case-studies/site-studio-cohesion/${name}`,
  alt,
  caption,
  width: 1728 * 2,
  height: 918 * 2,
  focus,
  phone: { focus: phone },
});
const SCREENS = [
  screen(
    "hero-4.webp",
    { phone: [91, 0] },
    "A demo site for a co-working brand, with Site Studio’s editing panel open on its hero component",
    "Editing a page, after the React rebuild. The product’s original designer designed these screens, and the other front-end engineer and I built them."
  ),
  screen(
    "hero-1.png",
    { focus: [34, 92], phone: [32, 92] },
    "Site Studio’s component builder, editing the layout canvas of a hero component",
    "Building a component on the layout canvas."
  ),
  screen(
    "hero-2.png",
    { focus: [60, 0], phone: [49, 0] },
    "Settings for a container inside the hero component, with layout styles applied",
    "A container’s settings, open over the layout canvas."
  ),
];

export default function SiteStudio() {
  return (
    <CaseStudy>
      <Opening title="Site Studio">
        A low-code site builder for Drupal. I helped land a £1m ARR deal with Bayer for it, and
        after Acquia acquired us, I rebuilt the whole app in React with one other engineer.
      </Opening>
      <Arrives slug="site-studio-cohesion">
        <Scene shape="hero">{Builder}</Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Outcome figure="£1m">
        ARR deal with Bayer, one of the world’s largest pharmaceutical companies, at a company whose
        only customer had been our partner agency. Acquia acquired us soon after.
      </Outcome>

      <Chapter
        layout="statement"
        title="The weekend that won Bayer"
        text="On a Friday evening we heard that Bayer was close to buying, and that we had until Monday morning to show them the value. Our Product Design Director and I spent the weekend designing and building a prototype in Site Studio with their brand, and we landed the deal. The brand here is invented."
      >
        <Scene label="One web page and one headline, cut into the days of a weekend: boxes on Friday evening, plain text on Saturday, the customer’s brand on Sunday, and a finished page on Monday morning.">
          {Weekend}
        </Scene>
      </Chapter>

      <Chapter
        layout="tall"
        title="Then over 1,000 websites"
        text="Bayer had over 1,000 websites to move onto Site Studio over the following year, and we helped them do that too. The ones here are invented."
      >
        <Scene label="An old website turns into boxes, then into a rebuilt site. The view pulls back until there are hundreds, all changing the same way.">
          {Migration}
        </Scene>
      </Chapter>

      <Problem question="How do you get people building good Drupal sites with a low-code tool that’s still technical underneath?">
        Good Drupal developers are hard to find, and good results in Site Studio still took
        front-end knowledge and a sensible component library. I was hired as a Senior Frontend
        Designer to teach people, and whole companies, to build with it.
      </Problem>

      <Chapter
        layout="side"
        title="A whole site in a day"
        text="To show prospects how fast Site Studio could be, I built entire websites for them in a single day. We recorded those sessions and sent them over afterwards. The three sites here are invented."
      >
        <Scene label="A website goes up section by section as the hours of a day pass, then the next day another begins.">
          {OneDay}
        </Scene>
      </Chapter>

      <Chapter
        act
        title="Rebuilding it in React"
        text={[
          "After Acquia bought us I moved into engineering, as a Senior Software Engineer. Two of us replaced more than 100,000 lines of AngularJS, redesigned the architecture as we went, and built the visual page builder at the centre of it from scratch. The old code here is a stand-in.",
          "Over those years Site Studio grew to more than 1,000 customers and $45m in attached revenue, from hosting deals that included it.",
        ]}
      >
        <Scene
          phone={480}
          label="The AngularJS code for each part of Site Studio is deleted to show the working React part in its place, and its Cypress test passes."
        >
          {Rebuild}
        </Scene>
      </Chapter>

      <Role
        owned={[
          "As Senior Frontend Designer: a series of tutorial videos, webinars for hundreds of people, training for customers’ teams, and demo sites, some built in a single day.",
          "As Senior Software Engineer: the React component library the whole app used, and a Cypress test suite covering all of it. New features usually started with me in Figma.",
        ]}
        shared={[
          "The weekend prototype that won Bayer, with our Product Design Director, demos at prospects’ offices, with our Head of Marketing, and helping Bayer move their sites over.",
          "The React rebuild and the visual page builder, with one other front-end engineer.",
        ]}
        others="The product’s original designer designed its interface. A Senior Director of Solutions Architecture at Acquia brought us the lead for Bayer, and our directors handled the commercial deal and the acquisition."
      />

      <Chapter title="The real thing" act>
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="The library"
        text="Site Studio’s original designer designed these pieces, and I built the React component library the whole app used. I’ve rebuilt some of them in code for this page, along with everything above that moves, so have a play."
      >
        <Library />
      </Chapter>

      <Chapter
        act
        title="Reflection"
        text={[
          "The Bayer weekend is still how I like to make a case: build it in the real product, with the customer’s brand on it, and show them that. On Acquia Source the product team demos from a coded prototype I set up, for the same reason.",
          "Those years as one of two front-end engineers changed how I design. I was building and maintaining mostly someone else’s designs, so now I think about how mine will be built before I hand them over.",
        ]}
      />

      <More slug="site-studio-cohesion" />
    </CaseStudy>
  );
}
