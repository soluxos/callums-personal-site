"use client";

import {
  Away,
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

export default function UnionRoasted() {
  return (
    <CaseStudy>
      <Opening
        slug="union-roasted"
        title="Union Roasted"
        facts={FACTS}
        hero={
          <Scene shape="hero" window>
            {Shop}
          </Scene>
        }
      >
        A Shopify site for one of the UK’s best-known specialty coffee roasters. I designed every
        page and built the whole site, and Union still use the design today.
      </Opening>

      <Passage
        label="The problem"
        title="How do you make a Shopify site that doesn’t look like a Shopify site?"
        text="At the kick-off, the client made it very clear they didn’t want a typical one. They wanted something that represented their brand."
      />

      <Chapter
        title="We went to the roastery to see how everything was made"
        text="I’d bought Union coffee in shops myself, which made this a fun one. Union wanted to show off their process, their beans and their partnerships with farmers, which gave me plenty to design with."
      >
        <Scene
          shape="wide"
          window
          label="Green coffee beans pour in from the farm, go brown as they tumble in the roaster, and leap out into a Union bag, which gets its label."
        >
          {Roastery}
        </Scene>
      </Chapter>

      <Chapter
        title="Nothing like a standard theme"
        text={[
          "That gave me a clear reason for the site to look nothing like a standard Shopify theme.",
          "Here’s a made-up theme, turning into the page Union got.",
        ]}
      >
        <Scene
          box={[1.64, "82%"]}
          phone={560}
          label="A plain, made-up shop theme turns over piece by piece and becomes Union’s product page."
        >
          {Makeover}
        </Scene>
      </Chapter>

      <Chapter
        title="Straight off the bag"
        text={[
          "A coffee on the site looks like the bag it comes in. Its name sits in the same band of colour as on the label, with its notes and score underneath.",
          "Union wanted to show off the quality of their beans. Every coffee has its tasting notes, and a quality score in handwriting.",
        ]}
      >
        <Scene
          half
          window
          label="A new label is pressed onto a bag of coffee. Its name, tasting notes and score lift off and land on a product card."
        >
          {OffTheBag}
        </Scene>
        <Scene
          half
          window
          label="A cup of coffee from above. Its tasting notes rise to the surface, and then its quality score is written on it."
        >
          {Tasting}
        </Scene>
      </Chapter>

      <Chapter
        title="All the way to the farm"
        text="A product page is one long story, from the coffee’s details down to the farm it came from."
      >
        <Scene
          shape="tall"
          window
          label="Union’s product page scrolls down from a coffee’s details, past its bag, to the farm that grew it, where its name is painted on a sign."
        >
          {ToTheFarm}
        </Scene>
      </Chapter>

      <Chapter
        title="The library"
        text="Most of these are for choosing a coffee: its roast, its notes and how to brew it. I’ve rebuilt them from the live site in code, along with everything above that moves."
      >
        <Library />
      </Chapter>

      <Chapter
        title="They expected a generic Shopify site"
        text="They got one that looked like them, and they were very happy with it. This is their home page in 2025. Union have added pages since, but these are still my designs."
      >
        <Frame
          size={760}
          src="/images/case-studies/union-roasted/hero.webp"
          alt="The Union Roasted home page: a full-width photo of coffee plants under the navigation, and new arrivals below it"
          width={2400}
          height={1735}
          phone={[133, 0, 844, 867]}
        />
      </Chapter>

      <Role
        owned="The design of every page, from wireframes to high-fidelity, and building the whole site on Shopify."
        shared="The client kick-off and the visit to the roastery, both with the Project Manager."
        others="Project management, by the Project Manager."
      />

      <Passage
        label="Looking back"
        title="I was named Employee of the Month for it, and I’ve still got the trophy"
        text="It’s still one of my favourite projects. If I did it again, I’d keep my working files. The wireframes and early designs didn’t survive, so all I can show here is the finished site."
      />

      <More slug="union-roasted" />
    </CaseStudy>
  );
}
