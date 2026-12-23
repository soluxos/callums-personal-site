"use client";

import {
  Arrives,
  Away,
  CaseStudy,
  Chapter,
  Facts,
  Opening,
  Pair,
  Problem,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import Library from "./Library";
import Makeover from "./scenes/Makeover";
import OffTheBag from "./scenes/OffTheBag";
import Roastery from "./scenes/Roastery";
import Shop from "./scenes/Shop";
import Tasting from "./scenes/Tasting";
import ToTheFarm from "./scenes/ToTheFarm";

const FACTS = [
  ["Role", "Web designer and developer"],
  ["Team", "Me and a Project Manager at WeMakeWebsites"],
  ["When", "Aug 2018 to Sep 2018"],
  [
    "Outcome",
    <>
      Still in use years later, at <Away href="https://unionroasted.com">unionroasted.com</Away>
    </>,
  ],
];

const SIZE = { width: 2400, height: 1735 };
const SCREENS = [
  {
    src: "/images/case-studies/union-roasted/hero.webp",
    alt: "The Union Roasted home page, with a full-width photo of coffee plants",
    caption: "The home page.",
    // Only cropped on a phone, where the headline is too wide to fit.
    focus: [50, 100],
    ...SIZE,
  },
  {
    src: "/images/work/union-roasted/screen-coffees.webp",
    alt: "Related coffees, each with its photo, name, tasting notes, quality score and roast",
    caption: "Related coffees, at the bottom of a product page.",
    focus: [18, 18],
    ...SIZE,
  },
  {
    src: "/images/case-studies/union-roasted/union-blog.webp",
    alt: "A Union Roasted article about ten years of sourcing wild forest coffee in Ethiopia",
    caption: "An article about sourcing wild forest coffee in Ethiopia.",
    focus: [42, 34],
    // The whole headline.
    phone: { focus: [50, 100], zoom: 0.5 },
    ...SIZE,
  },
];

export default function UnionRoasted() {
  return (
    <CaseStudy>
      <Opening title="Union Roasted">
        A Shopify site for one of the UK’s best-known specialty coffee roasters. I designed every
        page and built the whole site, and Union still use the design today.
      </Opening>
      <Arrives slug="union-roasted">
        <Scene shape="hero">{Shop}</Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Problem question="How do you make a Shopify site that doesn’t look like a Shopify site?">
        At the kick-off, the client made it very clear they didn’t want a typical one. They wanted
        something that represented their brand.
      </Problem>

      <Chapter
        layout="statement"
        title="We went to the roastery to see how everything was made"
        text="I’d bought Union coffee in shops myself, which made this a fun one. Union wanted to show off their process, their beans and their partnerships with farmers, which gave me plenty to design with."
      >
        <Scene label="Green coffee beans pour in from the farm, go brown as they tumble in the roaster, and leap out into a Union bag, which gets its label.">
          {Roastery}
        </Scene>
      </Chapter>

      <Chapter
        layout="side"
        title="Nothing like a standard theme"
        text={[
          "That gave me a clear reason for the site to look nothing like a standard Shopify theme.",
          "My wireframes and early designs didn’t survive, so this is an illustration: a made-up theme, turning into the page Union got.",
        ]}
      >
        <Scene
          phone={560}
          label="A plain, made-up shop theme turns over piece by piece and becomes Union’s product page."
        >
          {Makeover}
        </Scene>
      </Chapter>

      <Pair>
        <Chapter
          title="Straight off the bag"
          text="A coffee on the site looks like the bag it comes in. Its name sits in the same band of colour as on the label, with its notes and score underneath."
        >
          <Scene label="A new label is pressed onto a bag of coffee. Its name, tasting notes and score lift off and land on a product card.">
            {OffTheBag}
          </Scene>
        </Chapter>
        <Chapter
          title="Notes and a score"
          text="Union wanted to show off the quality of their beans. Every coffee has its tasting notes, and a quality score in handwriting."
        >
          <Scene label="A cup of coffee from above. Its tasting notes rise to the surface, and then its quality score is written on it.">
            {Tasting}
          </Scene>
        </Chapter>
      </Pair>

      <Chapter
        layout="tall"
        title="All the way to the farm"
        text="A product page is one long story, from the coffee’s details down to the farm it came from."
      >
        <Scene label="Union’s product page scrolls down from a coffee’s details, past its bag, to the farm that grew it, where its name is painted on a sign.">
          {ToTheFarm}
        </Scene>
      </Chapter>

      <Role
        owned="The design of every page, from wireframes to high-fidelity, and building the whole site on Shopify. I was the only designer and developer on it."
        shared="The discovery: the client kick-off and the visit to the roastery, both with the Project Manager."
        others="Project management, by the Project Manager."
      />

      <Chapter
        act
        title="The real thing"
        text="The client was very happy with it. They expected a generic Shopify site and got one that looked like them. This is the live site, captured in 2025. Union have added pages since, but these are still my designs."
      >
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="The library"
        text="These are all pieces of the live site. I’ve rebuilt them in code for this page, along with everything above that moves, so have a play."
      >
        <Library />
      </Chapter>

      <Chapter
        act
        title="Reflection"
        text={[
          "It’s still one of my favourite projects. I was named Employee of the Month for it before I left WeMakeWebsites, and I’ve still got the trophy to prove it.",
          "If I did it again, I’d keep my working files. The wireframes and early designs didn’t survive, so all I can show here is the finished site.",
        ]}
      />

      <More slug="union-roasted" />
    </CaseStudy>
  );
}
