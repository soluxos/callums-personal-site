"use client";

import {
  CaseStudy,
  Chapter,
  Frame,
  Opening,
  Passage,
  Role,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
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
    "The product’s original designer designed it, and I built it in React with one other engineer",
  ],
];

export default function SiteStudio() {
  return (
    <CaseStudy>
      <Opening
        slug="site-studio-cohesion"
        title="Site Studio"
        facts={FACTS}
        hero={<Scene shape="hero">{Builder}</Scene>}
      >
        Site Studio lets people build Drupal websites without writing much code. I was hired to
        teach it and demo it, and helped win a deal with Bayer worth £1m a year. After Acquia bought
        us, I rebuilt the whole app in React with one other engineer.
      </Opening>

      <Passage
        label="The problem"
        title="It was low-code, but you still had to know what you were doing"
        text="Good Drupal developers are hard to find, and Site Studio was a way to build a Drupal site with less of their time. Getting a good result still took some front-end knowledge and a sensible set of components, so I was brought in to teach people how to do it, and sometimes whole companies."
      />

      <Chapter
        title="Building a whole site in a day"
        text={[
          "My first big job was a series of tutorial videos. I had to know the product properly before I could teach it, so I built an entire site in it first.",
          "After that I was building whole websites for prospects (companies we hoped would buy it) in a single day, to show them how fast it could be. We recorded those sessions and sent them over afterwards.",
        ]}
      >
        <Scene label="A website goes up section by section as the hours of a day pass. The next day, another one begins.">
          {OneDay}
        </Scene>
      </Chapter>

      <Chapter
        title="A weekend prototype for Bayer"
        text={[
          "On a Friday evening, a director at Acquia told us that Bayer was close to buying licences. We just needed to show them it was worth it, on Monday morning. Our Product Design Director and I spent the weekend designing and building a prototype in Site Studio with Bayer’s branding on it.",
          "We won the deal. It was worth £1m a year to a 12-person startup whose only customer so far had been its partner agency, and Acquia bought us soon after.",
        ]}
      >
        <Scene
          shape="wide"
          window
          label="One web page is cut into the days of a weekend. It’s only boxes on Friday evening, it has plain text by Saturday and the customer’s brand by Sunday, and it’s finished on Monday morning."
        >
          {Weekend}
        </Scene>
      </Chapter>

      <Chapter
        title="Moving Bayer’s websites over"
        text="Bayer had more than 1,000 websites to move onto Site Studio, and we helped them do it over the following year."
      >
        <Scene
          shape="tall"
          window
          label="An old website turns into boxes, then into a rebuilt site. The view pulls back until there are hundreds, all changing the same way."
        >
          {Migration}
        </Scene>
      </Chapter>

      <Chapter
        title="Rebuilding the app in React"
        text="After the acquisition I moved into engineering. Site Studio’s front end was more than 100,000 lines of AngularJS, and there were two of us responsible for all of it. We moved the whole thing to React and redesigned the architecture as we went, and we built the page builder in the middle of it from scratch."
      >
        <Scene
          window
          phone={560}
          label="There are 100,000 lines of code, too small to read, with one white panel in the middle. The lines are deleted until none are left, and then the panel opens and gets to work."
        >
          {Rebuild}
        </Scene>
      </Chapter>

      <Chapter
        title="The layout canvas we built"
        text="This is a screenshot of the real one. The original designer designed it, and I built it with the other front-end engineer. Everything that moves on this page has been redrawn in code, and I’ve used made-up brands."
      >
        <Frame
          size={760}
          src="/images/case-studies/site-studio-cohesion/hero-1.png"
          width={1728}
          height={918}
          density={1}
          part={[368, 365, 1312, 552]}
          phone={[368, 365, 640, 552]}
          alt="The layout canvas of a hero component: containers inside containers, with one of them selected"
        />
      </Chapter>

      <Chapter
        title="The component library"
        text="I built the React components that the whole app used, from the original designer’s designs. There are seven of them here and they all work, so have a play."
      >
        <Library />
      </Chapter>

      <Chapter
        title="Two jobs on the same product"
        text="I was hired to teach people how to use Site Studio, and I left as one of the two engineers building its front end."
      >
        <Years />
      </Chapter>

      <Role
        owned="I made the tutorials and the demo sites, and ran the webinars. Later on I built the React component library and the automated tests for the whole app."
        shared="I made the Bayer prototype with our Product Design Director, and rebuilt the app in React with one other engineer."
        others="The original designer designed the interface. Our directors handled the Bayer contract and the sale to Acquia."
      />

      <Passage
        label="Reflection"
        text={[
          "The Bayer weekend is still how I like to make a case for something. I’d rather build it in the real product with the customer’s branding on it than describe it. It’s why I set up a coded prototype for Acquia Source, which the product team now uses for demos.",
          "I spent nearly five years building and maintaining designs that were mostly somebody else’s. Because of that, I think about how my own designs will be built before I hand them over.",
        ]}
      />

      <More slug="site-studio-cohesion" />
    </CaseStudy>
  );
}
