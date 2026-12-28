import dynamic from "next/dynamic";

/**
 * All the work, in the order it's in on the Work page. To add something, make a folder for it and list it here.
 * For it to be on the homepage as well, add it to src/home.js.
 *
 * wide    its place in the queue for being two columns wide, 1 first. See `share` in Masonry
 * object  the one thing on its card: how wide it is, in columns, and its width over its height. About
 *         half a column is right. The space around it is what makes it worth looking at.
 * Card    draws it
 */
export const registry = [
  {
    slug: "drupal-canvas",
    title: "Drupal Canvas",
    meta: ["Acquia", "Product design"],
    href: "/case-studies/drupal-canvas",
    wide: 1,
    object: [1.04, 1.6],
    Card: dynamic(() => import("./drupal-canvas/Card")),
  },
  {
    slug: "acquia-ai",
    title: "Acquia AI",
    meta: ["Acquia", "Product design"],
    href: "/case-studies/acquia-ai",
    wide: 4,
    object: [0.72, 2.8],
    Card: dynamic(() => import("./acquia-ai/Card")),
  },
  {
    slug: "union-roasted",
    title: "Union Roasted",
    meta: ["WeMakeWebsites", "Design and build"],
    href: "/case-studies/union-roasted",
    object: [0.41, 0.625],
    Card: dynamic(() => import("./union-roasted/Card")),
  },
  {
    slug: "acquia-source",
    title: "Acquia Source",
    meta: ["Acquia", "Product design"],
    href: "/case-studies/acquia-source",
    wide: 5,
    object: [0.54, 1.06],
    Card: dynamic(() => import("./acquia-source/Card")),
  },
  {
    slug: "evenui",
    title: "EvenUI",
    meta: ["Own product", "Desktop app"],
    href: "/case-studies/evenui",
    object: [0.5, 1.3],
    Card: dynamic(() => import("./evenui/Card")),
  },
  {
    slug: "nifty",
    title: "Nifty",
    meta: ["Side project", "Framer template"],
    href: "/case-studies/nifty",
    object: [0.56, 1.1],
    Card: dynamic(() => import("./nifty/Card")),
  },
  {
    slug: "crisp",
    title: "Crisp",
    meta: ["Side project", "Framer template"],
    href: "/case-studies/crisp",
    object: [0.5, 0.74],
    Card: dynamic(() => import("./crisp/Card")),
  },
  {
    slug: "your-next-tale",
    title: "Your Next Tale",
    meta: ["Side project", "Web app"],
    href: "/case-studies/your-next-tale",
    wide: 2,
    object: [1.5, 2.6],
    Card: dynamic(() => import("./your-next-tale/Card")),
  },
  {
    slug: "site-studio-cohesion",
    title: "Site Studio",
    meta: ["Acquia", "Design and engineering"],
    href: "/case-studies/site-studio-cohesion",
    wide: 3,
    object: [0.98, 2.2],
    Card: dynamic(() => import("./site-studio-cohesion/Card")),
  },
  {
    slug: "maybe",
    title: "Maybe",
    meta: ["Side project", "Framer template"],
    href: "/case-studies/maybe",
    object: [0.5, 0.8],
    Card: dynamic(() => import("./maybe/Card")),
  },
];

/** The ones with a page of their own here. */
export const studies = registry.filter(({ href }) => href.startsWith("/case-studies/"));
