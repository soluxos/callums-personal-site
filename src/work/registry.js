import dynamic from "next/dynamic";

/**
 * Everything on the homepage, in order. To add something, make a folder for it and list it here.
 *
 * size    its shape as "columns x rows", for 4, 3, 2 and 1 columns. Give one, or one per column count; a
 *         missing count uses the next one up. See Masonry.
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
    size: { 4: "2x1", 2: "2x1", 1: "1x1" },
    object: [1.04, 1.6],
    Card: dynamic(() => import("./drupal-canvas/Card")),
  },
  {
    slug: "acquia-ai",
    title: "Acquia AI",
    meta: ["Acquia", "Product design"],
    href: "/case-studies/acquia-ai",
    size: { 4: "2x1", 3: "2x1", 2: "1x1" },
    object: [0.72, 2.8],
    Card: dynamic(() => import("./acquia-ai/Card")),
  },
  {
    slug: "union-roasted",
    title: "Union Roasted",
    meta: ["WeMakeWebsites", "Design and build"],
    href: "/case-studies/union-roasted",
    size: "1x1",
    object: [0.41, 0.625],
    Card: dynamic(() => import("./union-roasted/Card")),
  },
  {
    slug: "acquia-source",
    title: "Acquia Source",
    meta: ["Acquia", "Product design"],
    href: "/case-studies/acquia-source",
    size: { 4: "2x1", 3: "1x1" },
    object: [0.54, 1.06],
    Card: dynamic(() => import("./acquia-source/Card")),
  },
  {
    slug: "evenui",
    title: "EvenUI",
    meta: ["Own product", "Desktop app"],
    href: "/case-studies/evenui",
    size: "1x1",
    object: [0.5, 1.3],
    Card: dynamic(() => import("./evenui/Card")),
  },
  {
    slug: "nifty",
    title: "Nifty",
    meta: ["Side project", "Framer template"],
    href: "https://nifty.framer.website",
    size: "1x1",
    object: [0.56, 1.1],
    Card: dynamic(() => import("./nifty/Card")),
  },
  {
    slug: "crisp",
    title: "Crisp",
    meta: ["Side project", "Framer template"],
    href: "https://crisp.framer.website",
    size: "1x1",
    object: [0.5, 0.74],
    Card: dynamic(() => import("./crisp/Card")),
  },
  {
    slug: "your-next-tale",
    title: "Your Next Tale",
    meta: ["Side project", "Web app"],
    href: "https://yournexttale.com",
    size: { 4: "2x1", 2: "2x1", 1: "1x1" },
    object: [1.5, 2.6],
    Card: dynamic(() => import("./your-next-tale/Card")),
  },
  {
    slug: "site-studio-cohesion",
    title: "Site Studio",
    meta: ["Acquia", "Design and engineering"],
    href: "/case-studies/site-studio-cohesion",
    size: { 4: "2x1", 2: "2x1", 1: "1x1" },
    object: [0.98, 2.2],
    Card: dynamic(() => import("./site-studio-cohesion/Card")),
  },
  {
    slug: "maybe",
    title: "Maybe",
    meta: ["Side project", "Framer template"],
    href: "https://maybe.framer.website",
    size: "1x1",
    object: [0.5, 0.8],
    Card: dynamic(() => import("./maybe/Card")),
  },
];

/** The ones with a page of their own here. */
export const studies = registry.filter(({ href }) => href.startsWith("/case-studies/"));
