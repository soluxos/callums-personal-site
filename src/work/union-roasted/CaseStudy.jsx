"use client";

import {
  Arrives,
  Away,
  CaseStudy,
  Chapter,
  More,
  Opening,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import Scene from "@/components/CaseStudy/Scene";
import Library from "./Library";
import Brief, { WORDS } from "./scenes/Brief";
import LongPage from "./scenes/LongPage";
import Makeover from "./scenes/Makeover";
import OffTheBag from "./scenes/OffTheBag";
import Process from "./scenes/Process";
import Shop from "./scenes/Shop";

const SITE = "https://unionroasted.com";

const FACTS = [
  ["Role", "Web designer and developer"],
  ["Team", "Me and a Project Manager at WeMakeWebsites"],
  ["When", "Aug 2018 to Sep 2018"],
  ["Outcome", "A site that looks like Union, still in use years later"],
];

const OWNED = [
  "The design of every page, from wireframes to high-fidelity",
  "Building the whole site on Shopify",
];
const SHARED = ["The client kick-off and the visit to the roastery, with the Project Manager"];
const OTHERS = ["Project management, by the Project Manager"];

const SIZE = { width: 2400, height: 1735 };
const SCREENS = [
  {
    src: "/images/case-studies/union-roasted/hero.webp",
    alt: "The Union Roasted home page, with a full-width photo of coffee plants",
    caption: "The home page.",
    ...SIZE,
  },
  {
    src: "/images/case-studies/union-roasted/product-hero.webp",
    alt: "The product page for Verde Alto, a Costa Rican coffee, with size and grind options",
    caption: "A product page, with a size and grind to choose.",
    ...SIZE,
  },
  {
    src: "/images/work/union-roasted/screen-farm-story.webp",
    alt: "The farm section of the Verde Alto page, with its story over a photo of the farm’s sign",
    caption: "Further down the same page, the farm it came from.",
    ...SIZE,
  },
  {
    src: "/images/work/union-roasted/screen-coffees.webp",
    alt: "Three related coffees, each with its photo, name, tasting notes, quality score and roast",
    caption: "Related coffees, further down again.",
    ...SIZE,
  },
  {
    src: "/images/case-studies/union-roasted/union-blog.webp",
    alt: "A Union Roasted article about ten years of sourcing wild forest coffee in Ethiopia",
    caption: "An article about sourcing wild forest coffee in Ethiopia.",
    ...SIZE,
  },
];

export default function UnionRoasted() {
  return (
    <CaseStudy>
      <Opening
        title="Union Roasted"
        facts={FACTS}
        link={{ href: SITE, label: "Visit unionroasted.com" }}
      >
        A Shopify site for one of the UK’s best-known specialty coffee roasters. I designed every
        page and built the whole site, and Union still use the design today.
      </Opening>
      <Arrives slug="union-roasted">
        <Scene shape="hero">{Shop}</Scene>
      </Arrives>

      <Chapter
        title="The problem"
        lead="How do you make a Shopify site that doesn’t look like a Shopify site?"
        text="At the kick-off, the client made it very clear they didn’t want a typical one. This is paraphrased from that conversation. It isn’t a real transcript."
      >
        <Scene label={`Two cups of coffee and a conversation. ${WORDS}`}>{Brief}</Scene>
      </Chapter>

      <Role
        summary="I was the only designer and developer on this project. I worked alongside a Project Manager, and we did the discovery together."
        owned={OWNED}
        shared={SHARED}
        others={OTHERS}
      />

      <Chapter
        title="Getting to know Union"
        text="I’d bought Union coffee in shops myself, which made this a fun one. The Project Manager and I went to the roastery to see how everything was made. Union wanted to show off their process, the quality of their beans and their partnerships with farmers, which gave me plenty to design with."
      >
        <Scene label="Green coffee beans roll in from the farm, darken as they go round the roaster, and end up in a Union bag.">
          {Process}
        </Scene>
      </Chapter>

      <Chapter
        title="Nothing like a standard theme"
        text="What I learned gave me a clear reason for the site to look nothing like a standard Shopify theme. My wireframes and early designs didn’t survive, so this is an illustration: a made-up theme, turning into the page Union got."
      >
        <Scene label="A plain, made-up shop theme turns over piece by piece and becomes Union’s product page.">
          {Makeover}
        </Scene>
      </Chapter>

      <Chapter
        title="Straight off the bag"
        text="A coffee on the site looks like the bag it comes in. Its name sits in the same band of colour as on the label, with its notes and score underneath."
      >
        <Scene label="A new label is pressed onto a bag of coffee. Its name, tasting notes and score lift off and land on a product card.">
          {OffTheBag}
        </Scene>
      </Chapter>

      <Chapter
        title="All the way to the farm"
        text="A product page is one long story, from the coffee’s details down to the farm it came from."
      >
        <Scene
          shape="tall"
          label="Union’s product page scrolls from the coffee, to its details, to the farm that grew it, to other coffees to try."
        >
          {LongPage}
        </Scene>
      </Chapter>

      <Chapter
        title="The library"
        text="These are all pieces of the live site. I’ve rebuilt them in code for this page, with a little extra movement, so have a play."
      >
        <Library />
      </Chapter>

      <Chapter
        title="The real thing"
        text="Everything above is a small version made for this page. This is the live site, captured in 2025. Union have added pages since, but these are still my designs."
      >
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="Results"
        text={
          <>
            The client was very happy with it. They expected a generic Shopify site and got one that
            looked like them. Years later, <Away href={SITE}>unionroasted.com</Away> still uses my
            design.
          </>
        }
      />

      <Chapter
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
