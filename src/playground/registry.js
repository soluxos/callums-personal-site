import dynamic from "next/dynamic";

/**
 * Everything in the Playground, in order. To add something, make a folder for it and list it here: its card,
 * its page and its address all come from this.
 *
 * meta    the small line on its card
 * wide    its place in the queue for being two columns wide, 1 first. See `share` in Masonry
 * object  the one thing on its card: how wide it is, in columns, and its width over its height
 * about   a line or two on what it is
 * facts   up to four [label, value] pairs
 * Card    draws the card, and gets `mode`
 * Toy     is the thing itself, on its page. It gets `mode` too
 * window  true for a toy that would otherwise fill its card to the edges on a phone, and false for one that
 *         can hang over its own edges
 */
export const toys = [
  {
    slug: "daylight",
    title: "Daylight",
    meta: ["three.js", "November 2026"],
    wide: 1,
    object: [0.86, 1.5],
    about:
      "The light from a window, going across a wall as the day goes by. There’s a blind in the way, and an oak tree outside.",
    facts: [
      ["Try", "Dragging the day along, or waving at the leaves"],
      ["Made with", "three.js. Even the leaves are drawn in code"],
      ["When", "November 2026"],
      ["Before this", "It was the wall behind my last site"],
    ],
    window: true,
    Card: dynamic(() => import("./daylight/Card")),
    Toy: dynamic(() => import("./daylight/Toy")),
  },
  {
    slug: "cutting-mat",
    title: "Cutting mat",
    meta: ["Canvas", "October 2026"],
    object: [0.6, 1.4],
    about:
      "A cutting mat that heals itself. A cut stays open for a moment, then closes up from the ends, and the lines go back to where they were.",
    facts: [
      ["Try", "Dragging the knife across it"],
      ["Made with", "A canvas, and a lot of bent lines"],
      ["When", "October 2026"],
      ["Before this", "You could cut the background of an older version of this site"],
    ],
    window: false,
    Card: dynamic(() => import("./cutting-mat/Card")),
    Toy: dynamic(() => import("./cutting-mat/Toy")),
  },
  {
    slug: "ripples",
    title: "Ripples",
    meta: ["WebGL", "February 2026"],
    object: [0.66, 1],
    about:
      "Drops falling in a pond, drawn in nothing but dots. There are no greys: each dot is either there or it isn’t.",
    facts: [
      ["Try", "Dipping a finger in, then changing the shape"],
      ["Made with", "WebGL, and an 8 × 8 Bayer matrix"],
      ["When", "February 2026"],
    ],
    Card: dynamic(() => import("./ripples/Card")),
    Toy: dynamic(() => import("./ripples/Toy")),
  },
].map(toy => ({ ...toy, href: `/playground/${toy.slug}` }));
