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
import Bookcase from "./scenes/Bookcase";
import Discover from "./scenes/Discover";
import Progress from "./scenes/Progress";

const FACTS = [
  ["What", "Side project, a web app"],
  ["For", "Anyone with a pile of books by the bed"],
  ["Price", "Free"],
  [
    "Start a bookcase",
    <Away key="site" href="https://yournexttale.com">
      yournexttale.com
    </Away>,
  ],
];

export default function YourNextTale() {
  return (
    <CaseStudy>
      <Opening title="Your Next Tale">
        Your whole reading life, on one bookcase. There’s a shelf for what you’re reading, what’s
        next, what you’ve finished and what you gave up on.
      </Opening>
      <Arrives slug="your-next-tale">
        <Scene shape="hero" phone={680}>
          {Bookcase}
        </Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Chapter
        act
        layout="statement"
        title="Something to read next"
        text="Discover ranks the best of fantasy and science fiction. Turn a cover over for the story, or put it straight on a shelf. The app has the real covers. These were drawn for this page, for books old enough to belong to everyone."
      >
        <Scene phone={400}>{Discover}</Scene>
      </Chapter>

      <Chapter
        layout="side"
        title="Page by page"
        text="Log where you’ve got to, and give it a rating at the end. On here the cover fills in as you go."
      >
        <Scene phone={520}>{Progress}</Scene>
      </Chapter>

      <More slug="your-next-tale" />
    </CaseStudy>
  );
}
