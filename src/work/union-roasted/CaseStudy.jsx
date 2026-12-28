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
  ["Team", "Me and a project manager at WeMakeWebsites"],
  ["When", "Aug 2018 to Sep 2018"],
  [
    "Outcome",
    <>
      They still use it, at <Away href="https://unionroasted.com">unionroasted.com</Away>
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
        Union roast coffee, and they wanted an online shop that didn’t look like every other Shopify
        site. I designed every page and built the whole thing, and it’s still the design they use
        today.
      </Opening>

      <Passage
        label="The problem"
        title="They didn’t want a typical Shopify site"
        text="The client made that very clear at the kick-off. They wanted a site that represented their brand, so I had to get to know the brand, the coffee and the people making it, and do it quickly."
      />

      <Chapter
        title="Visiting the roastery"
        text="The project manager and I went to see how everything was made. I’d bought Union’s coffee in shops before, so this was a fun one. They were keen to show off their process, how good their beans are and the farmers they work with, which gave me plenty to design with."
      >
        <Scene
          shape="wide"
          window
          label="Green coffee beans pour in from the farm and go brown as they tumble in the roaster. Then they leap out into a Union bag, which gets its label."
        >
          {Roastery}
        </Scene>
      </Chapter>

      <Chapter
        title="Avoiding the standard theme"
        text={[
          "Shopify comes with ready-made designs, called themes. Union had so much of their own to show that I had a clear reason to make something that looked nothing like one.",
          "The plain theme in this animation is made up, and it turns into the page Union got.",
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
        title="Using what’s on the bag"
        text={[
          "Each coffee on the site looks like the bag it comes in. I put its name in the same band of colour that’s on the label, with the details underneath.",
          "Union wanted people to see the quality of their beans, so every coffee has its tasting notes and a quality score that looks handwritten.",
        ]}
      >
        <Scene
          half
          window
          label="A new label is pressed onto a bag of coffee. The name, tasting notes and score lift off it and land on a product card."
        >
          {OffTheBag}
        </Scene>
        <Scene
          half
          window
          label="You’re looking down at a cup of coffee. Its tasting notes rise to the surface, and then its quality score is written on it."
        >
          {Tasting}
        </Scene>
      </Chapter>

      <Chapter
        title="One long product page"
        text="A product page starts with the details of the coffee, and if you keep scrolling you get to the farm that grew it."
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
        title="Choosing a coffee"
        text="Most of these are there to help you pick a coffee, by how it’s roasted, what it tastes of or how you’re going to make it. I’ve rebuilt them in code from the live site, along with everything above that moves."
      >
        <Library />
      </Chapter>

      <Chapter
        title="What Union got"
        text="They’d expected a generic Shopify site, so they were very happy to get one that looked like them. This is the home page in 2025. Union have added pages since I worked on it, but these are still my designs."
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
        owned="I designed every page, from the first wireframes to the finished designs, and built the whole site on Shopify."
        shared="The project manager and I did the kick-off and the visit to the roastery together."
        others="The project manager ran the project."
      />

      <Passage
        label="Looking back"
        title="I was made employee of the month for this, and I’ve still got the trophy"
        text="It’s one of my favourite projects. I should have looked after my working files as well as I’ve looked after the trophy, because the wireframes and early designs are gone and the finished site is all I can show you."
      />

      <More slug="union-roasted" />
    </CaseStudy>
  );
}
