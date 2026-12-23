import Greeting from "./Greeting";

const HELLO = ["Hey,", "I’m"];
// Along the bottom of one word, back through the other, and home.
const ROUTE = [
  [4, 0.1, 0.5],
  [6, 0.1, 0.16],
  [2, 0.2, 0.12],
  [0, 0, 0.1],
];

/**
 * The first card in the grid. When it's this card's turn, the cursor goes and does some work on the
 * card beside it, or if that isn't in view, goes round the letters.
 */
export default function Intro() {
  return (
    <Greeting lines={HELLO} route={ROUTE} name="Callum" turns>
      <h1 className="sr-only">Hey, I&rsquo;m Callum.</h1>
      <p>
        I&rsquo;m a product designer and design engineer, leading design on Acquia&nbsp;AI and
        Acquia&nbsp;Source.
      </p>
      <p>
        I&rsquo;ve spent over ten years designing and building B2B products, mostly tools for
        building websites.
      </p>
    </Greeting>
  );
}
