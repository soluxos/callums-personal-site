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
      "This is the light from a window, moving across a wall as the day goes by. There’s a blind in the way, and an oak tree outside.",
    facts: [
      ["Try", "Drag the day along, or wave at the leaves"],
      ["Made with", "three.js. The leaves are drawn in code as well"],
      ["When", "November 2026"],
      ["Before this", "I used it as the background of my last site"],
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
      "You can cut this mat and it’ll heal itself. A cut stays open for a moment and then closes from both ends, and the printed lines go back to where they were.",
    facts: [
      ["Try", "Drag the knife across it"],
      ["Made with", "An HTML canvas. The lines on the mat bend around each cut"],
      ["When", "October 2026"],
      [
        "Before this",
        "It was the background of an older version of this site, and you could cut that too",
      ],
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
      "Drops fall in a pond and make ripples, and all of it is drawn with dots. If a part looks grey, it’s only because the dots there are further apart.",
    facts: [
      ["Try", "Dip a finger in, then change the shape"],
      [
        "Made with",
        "WebGL, and an 8 × 8 Bayer matrix, which is a grid that decides where the dots go",
      ],
      ["When", "February 2026"],
    ],
    Card: dynamic(() => import("./ripples/Card")),
    Toy: dynamic(() => import("./ripples/Toy")),
  },
].map(toy => ({ ...toy, href: `/playground/${toy.slug}` }));
