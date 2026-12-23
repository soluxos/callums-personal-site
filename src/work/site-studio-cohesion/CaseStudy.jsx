"use client";

import {
  Arrives,
  CaseStudy,
  Chapter,
  Figures,
  More,
  Opening,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import Scene from "@/components/CaseStudy/Scene";
import styles from "./CaseStudy.module.css";
import Library from "./Library";
import Builder from "./scenes/Builder";
import Lessons from "./scenes/Lessons";
import Migration from "./scenes/Migration";
import OneDay from "./scenes/OneDay";
import Rebuild from "./scenes/Rebuild";
import Weekend from "./scenes/Weekend";

const FACTS = [
  ["Role", "Senior Frontend Designer, then Senior Software Engineer"],
  ["Team", "A 12-person startup, then Acquia"],
  ["When", "Sep 2018 to Jan 2025"],
  ["Outcome", "A £1m ARR customer, an acquisition, and the whole app rebuilt in React"],
];

const OWNED = [
  "A series of tutorial videos, taking a new user from nothing to a shipped site",
  "Demo sites, including whole sites for prospects in a single day",
  "Webinars for hundreds of prospective users, and training for customers’ teams",
  "The React component library the whole app used",
  "A Cypress test suite covering the whole app",
];
const SHARED = [
  "Demos at prospects’ offices, with our Head of Marketing",
  "The weekend prototype that won the Bayer deal, with our Product Design Director",
  "Helping Bayer move over 1,000 websites onto Site Studio",
  "The React rebuild and the visual page builder, with one other front-end engineer",
];
const OTHERS = [
  "The product’s original designer designed its interface",
  "A Senior Director of Solutions Architecture at Acquia brought us the lead for Bayer",
  "Our directors handled the commercial deal and the acquisition",
];

const screen = (name, alt, caption) => ({
  src: `/images/case-studies/site-studio-cohesion/${name}`,
  alt,
  caption,
  width: 1728,
  height: 918,
});
const SCREENS = [
  screen(
    "hero-4.webp",
    "A demo site for a co-working brand, with Site Studio’s editing panel open on its hero component",
    "Editing a page. The product’s original designer designed these screens, and the other front-end engineer and I built them."
  ),
  screen(
    "hero-1.png",
    "Site Studio’s component builder, editing the layout canvas of a hero component",
    "Building a component on the layout canvas."
  ),
  screen(
    "hero-2.png",
    "Settings for a container inside the hero component, with layout styles applied",
    "The settings for one container inside it."
  ),
  screen(
    "hero-3.png",
    "Site Studio’s style editor, setting the h1 font size for each screen size",
    "The style editor, with a font size for each screen."
  ),
];

const FIGURES = [
  ["£1m", "ARR deal with Bayer, at a company whose only customer had been our partner agency"],
  ["1,000+", "websites Bayer moved onto Site Studio"],
  ["1,000+", "customers, which Site Studio grew to over those years"],
  ["$45m", "in attached revenue over those years, from hosting deals that included it"],
];

export default function SiteStudio() {
  return (
    <CaseStudy>
      <Opening title="Site Studio" facts={FACTS}>
        A low-code site builder for Drupal. I taught people to use it and helped win its biggest
        customer. After Acquia bought us, I rebuilt the whole app in React with one other engineer.
      </Opening>
      <div>
        <Arrives slug="site-studio-cohesion">
          <Scene shape="hero">{Builder}</Scene>
        </Arrives>
        <p className={styles.credit}>
          A small version of the builder, so have a go. The product’s original designer designed
          this interface, and the other front-end engineer and I built it in React.
        </p>
      </div>

      <Chapter
        title="The problem"
        lead="How do you get people building good Drupal sites with a low-code tool that’s still technical underneath?"
        text="Good Drupal developers are hard to find, and Site Studio was a low-code way to build Drupal sites. Good results still took front-end knowledge and a sensible component library."
      />

      <Role
        summary="I had two jobs here. Until the acquisition, I made people good at the product and helped sell it. After it I moved into engineering, and spent nearly five years as one of the two front-end engineers responsible for the whole app."
        owned={OWNED}
        shared={SHARED}
        others={OTHERS}
      />

      <Chapter
        title="Teaching it"
        text="My first big job was a video series covering everything a new user needed to go from nothing to shipping a site, so I learned the product by building a whole site in it from scratch. After that came webinars for hundreds of people, and training for customers’ teams. The video below was made for this page."
      >
        <Scene label="A video of Site Studio, close up. A container and a heading are dragged onto an empty page, the heading is made bigger, and the page is published.">
          {Lessons}
        </Scene>
      </Chapter>

      <Chapter
        title="A whole site in a day"
        text="To show prospects how fast Site Studio could be, I built entire websites for them in a single day, and we sent them the recordings afterwards. I also designed and built sites on stage at live events. The three sites here are invented."
      >
        <Scene label="A website goes up page by page as the hours of a day pass, then the next day another begins.">
          {OneDay}
        </Scene>
      </Chapter>

      <Chapter
        title="The weekend that won Bayer"
        text="One Friday evening we were told Bayer was close to buying licences, and that we needed to show them the value on Monday morning. Our Product Design Director and I spent the weekend designing and building a prototype in Site Studio with Bayer’s brand, presented it that Monday and landed the deal. The brand in this one is invented."
      >
        <Scene
          phone={560}
          label="One web page across a weekend: boxes on Friday evening, plain text on Saturday, the customer’s brand on Sunday, and a finished page on Monday morning."
        >
          {Weekend}
        </Scene>
      </Chapter>

      <Chapter
        title="Then over 1,000 websites"
        text="Bayer had over 1,000 websites to move onto Site Studio over the following year, and we helped them do that too. The ones here are invented."
      >
        <Scene label="Old websites, all different, stream into Site Studio, become boxes, and come out the other side rebuilt with one brand.">
          {Migration}
        </Scene>
      </Chapter>

      <Chapter
        title="Rebuilding it in React"
        text="After Acquia bought us, two of us moved more than 100,000 lines of AngularJS to React, redesigned the architecture as we went, and built the visual page builder at the centre of it from scratch. I also built a Cypress test suite that covered the whole app. The old code here is a stand-in."
      >
        <Scene
          phone={480}
          label="One after another, parts of Site Studio turn over from AngularJS code to working React components, and each one’s Cypress test passes."
        >
          {Rebuild}
        </Scene>
      </Chapter>

      <Chapter
        title="The library"
        text="Site Studio’s original designer designed these pieces, and I built the React component library the whole app used. I’ve rebuilt some of them for this page, so have a play."
      >
        <Library />
      </Chapter>

      <Chapter title="The real thing" text="Site Studio after the React rebuild.">
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="Results"
        text="Acquia acquired the company soon after the Bayer deal, and two of us rebuilt the whole app in React."
      >
        <Figures items={FIGURES} />
      </Chapter>

      <Chapter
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
