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
        A dark Framer template for portfolios. The photos are as big as they’ll go, and everything
        else keeps quiet.
      </Opening>

      <Chapter
        title="Best with the lights off"
        text="It’s nearly black all the way down, so whatever you put on it is the brightest thing in the room. Give the lamp a nudge."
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
