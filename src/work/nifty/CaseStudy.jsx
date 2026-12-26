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
import Layouts from "./scenes/Layouts";
import Shopfront from "./scenes/Shopfront";
import Tiles from "./scenes/Tiles";

const FACTS = [
  ["What", "Side project, a Framer template"],
  ["For", "Anyone selling products online"],
  ["Price", "Free"],
  [
    "See it",
    <Away key="site" href="https://nifty.framer.website">
      nifty.framer.website
    </Away>,
  ],
];

export default function Nifty() {
  return (
    <CaseStudy>
      <Opening title="Nifty">
        A free Framer template that makes selling products online easier. Clean, ready to go, and a
        bit more cheerful than most shops.
      </Opening>
      <Arrives slug="nifty">
        <Scene shape="hero">{Shopfront}</Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Chapter
        act
        layout="statement"
        title="Over 30 layouts"
        text="Whatever’s for sale, there’s a way to lay it out. I’ve sketched thirty of them here. Pick one, and the page rearranges itself."
      >
        <Scene phone={560}>{Layouts}</Scene>
      </Chapter>

      <Chapter
        layout="side"
        title="A logo with two sides"
        text="The mark is four plain tiles. For this page I gave each of them something louder on the back."
      >
        <Scene
          phone={380}
          box={[1.21, "70%"]}
          label="The logo’s four black and white tiles turn over, one after another, to show bright patterns."
        >
          {Tiles}
        </Scene>
      </Chapter>

      <More slug="nifty" />
    </CaseStudy>
  );
}
