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
  Shot,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import styles from "./CaseStudy.module.css";
import Library from "./Library";
import Years from "./Years";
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

/** Site Studio's layout canvas, as it is in the product. Both parts of it come from one picture. */
const REAL = {
  src: "/images/case-studies/site-studio-cohesion/hero-1.png",
  width: 1728,
  height: 918,
  density: 1,
};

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
        text="A director at Acquia had brought us Bayer as a lead. On a Friday evening we heard they were close to buying, and that we had until Monday morning to show them the value. Our Product Design Director and I spent the weekend designing and building a prototype in Site Studio with their brand, and we landed the deal."
      >
        <Scene label="One web page and one headline, cut into the days of a weekend: boxes on Friday evening, plain text on Saturday, the customer’s brand on Sunday, and a finished page on Monday morning.">
          {Weekend}
        </Scene>
      </Chapter>

      <Chapter
        layout="tall"
        title="Then over 1,000 websites"
        text="Bayer had over 1,000 websites to move onto Site Studio over the following year, and we helped them do that too."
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
        text="To show prospects how fast Site Studio could be, I built entire websites for them in a single day. We recorded those sessions and sent them over afterwards."
      >
        <Scene label="A website goes up section by section as the hours of a day pass, then the next day another begins.">
          {OneDay}
        </Scene>
      </Chapter>

      <Chapter
        act
        title="Rebuilding it in React"
        text="After Acquia bought us I moved into engineering, as a Senior Software Engineer. Two of us replaced more than 100,000 lines of AngularJS, redesigned the architecture as we went, and built the visual page builder at the centre of it from scratch."
      >
        <Scene
          phone={560}
          label="100,000 lines of code, too small to read, with one white panel in the middle. The lines are deleted until there are none, and the panel that’s left opens and gets to work."
        >
          {Rebuild}
        </Scene>
      </Chapter>

      <Chapter
        title="The real layout canvas"
        text="The product’s original designer designed it, and the other front-end engineer and I built it. This is a picture of it. Everything that moves on this page is redrawn in code, and the brands in it are invented."
      >
        <div className={styles.product}>
          <Shot
            {...REAL}
            alt="Site Studio’s sidebar, listing the elements a page can be built from"
            from={[0, 80]}
          />
          <Shot
            {...REAL}
            alt="The layout canvas of a hero component: containers inside containers, with one of them selected"
            from={[368, 365]}
          />
        </div>
      </Chapter>

      <Chapter
        title="One library for the whole app"
        text="I built the React component library the whole app used, from the original designer’s designs. These are seven of its pieces, and every one of them works."
      >
        <Library />
      </Chapter>

      <Chapter
        act
        title="Six years, two jobs, one product"
        text="The first job was teaching people to build with Site Studio. The second was building Site Studio."
      >
        <Years />
      </Chapter>

      <Role
        owned="The tutorials, webinars and demo sites, then the React component library and the app’s Cypress tests."
        shared="The Bayer weekend, with our Product Design Director, and the React rebuild, with one other engineer."
        others="The original designer designed the interface, and our directors handled the deal and the acquisition."
      />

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
