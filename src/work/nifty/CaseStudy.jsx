"use client";

import { Away, CaseStudy, Chapter, Opening } from "@/components/CaseStudy/CaseStudy";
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
      <Opening
        slug="nifty"
        title="Nifty"
        facts={FACTS}
        hero={<Scene shape="hero">{Shopfront}</Scene>}
      >
        Nifty is a free template for people who want to sell things online. It’s made for Framer,
        which is a tool for building websites, and it’s a bit more cheerful than most shops.
      </Opening>

      <Chapter
        title="More than 30 layouts"
        text="The template has over 30 layouts, so there should be one that suits whatever you’re selling. There are sketches of thirty of them here. If you pick one, the page rearranges itself."
      >
        <Scene shape="wide" phone={560}>
          {Layouts}
        </Scene>
      </Chapter>

      <Chapter
        title="The back of the logo"
        text="Nifty’s logo is made of four plain black and white tiles. I’ve given each of them a back for this page, and the backs are a lot louder."
      >
        <Scene
          phone={380}
          box={[1.21, "70%"]}
          label="The logo’s four black and white tiles turn over one after another, and there’s a bright pattern on the back of each."
        >
          {Tiles}
        </Scene>
      </Chapter>

      <More slug="nifty" />
    </CaseStudy>
  );
}
