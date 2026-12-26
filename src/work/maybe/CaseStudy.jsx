"use client";

import {
  Arrives,
  Away,
  CaseStudy,
  Chapter,
  Facts,
  Opening,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import Home from "./scenes/Home";
import IntoItself from "./scenes/IntoItself";

const FACTS = [
  ["What", "Side project, a Framer template"],
  ["For", "Designers with a portfolio, and something to sell"],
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
      <Opening title="Maybe">
        A light Framer template for designers who sell things as well as make them. It’s part
        portfolio, part shop.
      </Opening>
      <Arrives slug="maybe">
        <Scene shape="hero">{Home}</Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Chapter
        act
        layout="statement"
        title="It’s for sale on itself"
        text="The demo needed something to sell, and one of the things it sells is Maybe. So there’s a Maybe in the Maybe, and it goes on like that."
      >
        <Scene
          window
          phone={370}
          label="The template’s home page has a picture of itself on it. It zooms into the picture, which has a picture of itself on it, and never gets to the end."
        >
          {IntoItself}
        </Scene>
      </Chapter>

      <More slug="maybe" />
    </CaseStudy>
  );
}
