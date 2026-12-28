"use client";

import { Away, CaseStudy, Chapter, Opening } from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import Home from "./scenes/Home";
import LampLight from "./scenes/LampLight";

const FACTS = [
  ["What", "Side project, a Framer template"],
  ["For", "Designers and developers who need a portfolio"],
  ["When", "2023"],
  [
    "See it",
    <Away key="site" href="https://crisp.framer.website">
      crisp.framer.website
    </Away>,
  ],
];

export default function Crisp() {
  return (
    <CaseStudy>
      <Opening
        slug="crisp"
        title="Crisp"
        facts={FACTS}
        hero={
          <Scene shape="hero" window>
            {Home}
          </Scene>
        }
      >
        Crisp is a dark portfolio template for Framer, which is a tool for building websites. I made
        the photos as big as they’d go and kept everything else out of their way.
      </Opening>

      <Chapter
        title="How dark it is"
        text="It’s nearly black from top to bottom, so your work ends up as the brightest thing on the page. You can give the lamp a nudge if you need more light."
      >
        <Scene
          shape="wide"
          window
          phone={520}
          label="A lamp swings from its cord in a dark room, lighting up the words “Hey you” on the wall behind it."
        >
          {LampLight}
        </Scene>
      </Chapter>

      <More slug="crisp" />
    </CaseStudy>
  );
}
