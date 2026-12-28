"use client";

import { Away, CaseStudy, Chapter, Opening } from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import Home from "./scenes/Home";
import IntoItself from "./scenes/IntoItself";

const FACTS = [
  ["What", "Side project, a Framer template"],
  ["For", "Designers who have a portfolio and something to sell"],
  ["When", "2023"],
  [
    "See it",
    <Away key="site" href="https://maybe.framer.website">
      maybe.framer.website
    </Away>,
  ],
];

export default function Maybe() {
  return (
    <CaseStudy>
      <Opening slug="maybe" title="Maybe" facts={FACTS} hero={<Scene shape="hero">{Home}</Scene>}>
        Maybe is a light template for Framer, which is a tool for building websites. It’s for
        designers who sell things as well as make them, so it’s a portfolio with a shop in it.
      </Opening>

      <Chapter
        title="Selling the template in its own demo"
        text="One of the products in the demo shop is Maybe itself. That means there’s a picture of Maybe inside Maybe, and there’s another one inside that, and you can see where this is going."
      >
        <Scene
          shape="wide"
          window
          phone={370}
          label="The template’s home page has a picture of itself on it. The view zooms into that picture, which has a picture of itself on it as well, and it never gets to the end."
        >
          {IntoItself}
        </Scene>
      </Chapter>

      <More slug="maybe" />
    </CaseStudy>
  );
}
