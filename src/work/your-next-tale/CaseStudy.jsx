"use client";

import { Away, CaseStudy, Chapter, Opening } from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import Bookcase from "./scenes/Bookcase";
import Discover from "./scenes/Discover";
import Progress from "./scenes/Progress";

const FACTS = [
  ["What", "Side project, a web app"],
  ["For", "Readers, especially of fantasy and sci-fi"],
  ["Price", "Free"],
  [
    "Try it",
    <Away key="site" href="https://yournexttale.com">
      yournexttale.com
    </Away>,
  ],
];

export default function YourNextTale() {
  return (
    <CaseStudy>
      <Opening
        slug="your-next-tale"
        title="Your Next Tale"
        facts={FACTS}
        hero={
          <Scene shape="hero" phone={680}>
            {Bookcase}
          </Scene>
        }
      >
        This is a web app for keeping track of what you read. You get a shelf for the books you’re
        reading, one for what’s next and one for what you’ve finished, plus another for the ones you
        gave up on.
      </Opening>

      <Chapter
        title="Finding your next book"
        text={[
          "The Discover page ranks the best of fantasy and science fiction. You can turn a cover over to read what the book’s about, or put it straight on one of your shelves.",
          "The app has the real covers. The ones here were drawn for this page, and they’re all for books old enough to be out of copyright.",
        ]}
      >
        <Scene shape="wide" phone={400}>
          {Discover}
        </Scene>
      </Chapter>

      <Chapter
        title="Keeping track of where you are"
        text="You tell it which page you’ve got to, then give the book a rating when you finish. I’ve made the cover fill in as you go on this page."
      >
        <Scene phone={520}>{Progress}</Scene>
      </Chapter>

      <More slug="your-next-tale" />
    </CaseStudy>
  );
}
