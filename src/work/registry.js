import dynamic from "next/dynamic";

/**
 * Everything on the homepage, in order. To add something, make a folder for it and list it here.
 *
 * size  its shape as "columns x rows", for a 4, 2 and 1 column grid. A row is half a column, so "1x2"
 *       and "2x4" are squares. "@3" starts it in the third column. See Masonry.
 * Card  the one big idea on its homepage card
 */
export const registry = [
  {
    slug: "drupal-canvas",
    title: "Drupal Canvas",
    meta: ["Acquia", "Product design"],
    href: "/case-studies/drupal-canvas",
    size: { 4: "3x4", 2: "2x3", 1: "1x2" },
    Card: dynamic(() => import("./drupal-canvas/Card")),
  },
  {
    slug: "acquia-ai",
    title: "Acquia AI",
    meta: ["Acquia", "Product design"],
    href: "/case-studies/acquia-ai",
    size: "2x2",
    Card: dynamic(() => import("./acquia-ai/Card")),
  },
  {
    slug: "union-roasted",
    title: "Union Roasted",
    meta: ["WeMakeWebsites", "Design and build"],
    href: "/case-studies/union-roasted",
    size: { 4: "1x4@3", 2: "1x4", 1: "1x3" },
    Card: dynamic(() => import("./union-roasted/Card")),
  },
  {
    slug: "evenui",
    title: "EvenUI",
    meta: ["Own product", "Desktop app"],
    href: "/case-studies/evenui",
    size: { 4: "1x2@4", 2: "1x2" },
    Card: dynamic(() => import("./evenui/Card")),
  },
  {
    slug: "nifty",
    title: "Nifty",
    meta: ["Side project", "Framer template"],
    href: "https://nifty.framer.website",
    size: { 4: "1x2@4", 2: "1x2" },
    Card: dynamic(() => import("./nifty/Card")),
  },
  {
    slug: "acquia-source",
    title: "Acquia Source",
    meta: ["Acquia", "Product design"],
    href: "/case-studies/acquia-source",
    size: { 4: "2x4", 2: "2x3", 1: "1x3" },
    Card: dynamic(() => import("./acquia-source/Card")),
  },
  {
    slug: "crisp",
    title: "Crisp",
    meta: ["Side project", "Framer template"],
    href: "https://crisp.framer.website",
    size: { 4: "1x4@3", 2: "1x3" },
    Card: dynamic(() => import("./crisp/Card")),
  },
  {
    slug: "maybe",
    title: "Maybe",
    meta: ["Side project", "Framer template"],
    href: "https://maybe.framer.website",
    size: { 4: "1x4@4", 2: "1x3" },
    Card: dynamic(() => import("./maybe/Card")),
  },
  {
    slug: "your-next-tale",
    title: "Your Next Tale",
    meta: ["Side project", "Web app"],
    href: "https://yournexttale.com",
    size: { 4: "2x4", 2: "2x3" },
    Card: dynamic(() => import("./your-next-tale/Card")),
  },
  {
    slug: "site-studio-cohesion",
    title: "Site Studio",
    meta: ["Acquia", "Design and engineering"],
    href: "/case-studies/site-studio-cohesion",
    size: { 4: "2x2@3", 2: "2x2" },
    Card: dynamic(() => import("./site-studio-cohesion/Card")),
  },
];

/** The ones with a page of their own here. */
export const studies = registry.filter(({ href }) => href.startsWith("/case-studies/"));
