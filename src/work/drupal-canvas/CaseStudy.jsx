"use client";

import {
  Arrives,
  Away,
  CaseStudy,
  Chapter,
  More,
  Opening,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import Scene from "@/components/CaseStudy/Scene";
import Library from "./Library";
import AskFor from "./scenes/AskFor";
import Editor from "./scenes/Editor";
import Flow from "./scenes/Flow";
import Sorting from "./scenes/Sorting";
import Usage from "./scenes/Usage";
import WriteCode from "./scenes/WriteCode";

const FACTS = [
  ["Role", "Design lead (Senior Product Designer), joined as a front-end engineer"],
  ["Team", "Around 20 engineers, a product manager and three junior designers"],
  ["When", "Jan 2025 to Dec 2025"],
  ["Outcome", "On 13,604 sites, under ten months after 1.0"],
];

const OWNED = [
  "The whole Figma design system, built on Radix to match the codebase, with rules for using it",
  "A ground-up redesign of the entire UI, so every part of Canvas works the same way",
  "The product shell: the panels and top bar, and how they expand with what you’re doing",
  "User flows and designs for every feature, both the redesigned ones and the new ones",
  "Design review of the UI engineering built",
  "Leading the three junior designers who joined under me",
];
const SHARED = [
  "Interaction details, worked out with the engineers building them",
  "Requirements, often worked out with product before there was anything to design",
];
const OTHERS = [
  "Engineering built and shipped Canvas, and chose the tech stack",
  "Earlier designers created the first UI, which I pulled into the system before redesigning it",
  "The junior designers designed individual features, such as asymmetric translations",
];

const screen = (name, alt, caption, size = { width: 2880, height: 2080 }) => ({
  src: `/images/case-studies/drupal-canvas/${name}`,
  alt,
  caption,
  ...size,
});
const SCREENS = [
  screen(
    "drupal-canvas-hero.webp",
    "Drupal Canvas editing a travel site’s home page, with the templates panel on the left, the page in the middle and page settings on the right",
    "The page editor. The shell stays as small as it can, and only grows when a task needs more.",
    { width: 2400, height: 1733 }
  ),
  screen(
    "cms-content.png",
    "The Canvas content list, with an article open for editing in a side panel",
    "The content list. Every panel behaves the same way, so you never lose your place."
  ),
  screen(
    "code-editor.png",
    "The Canvas code editor, writing a code component with a live preview and its props alongside",
    "The code editor. I designed all three of these, and the Canvas engineers built them."
  ),
];

export default function DrupalCanvas() {
  return (
    <CaseStudy>
      <Opening title="Drupal Canvas" facts={FACTS}>
        Drupal’s new page builder, now on over 13,500 sites. I joined as a front-end engineer and
        ended up leading its design, from the design system to a redesign of the whole product.
      </Opening>
      <Arrives slug="drupal-canvas">
        <Scene shape="hero">{Editor}</Scene>
      </Arrives>

      <Chapter
        title="The problem"
        lead="How do you make building and editing pages in Drupal approachable, without losing the power and flexibility its users rely on?"
        text="Drupal is one of the most powerful content management systems around, and it has a long reputation for being hard to use. Canvas was meant to fix that."
      />

      <Role
        summary="I led the design of Drupal Canvas, but I didn’t start it. When I joined, engineering had already chosen the tech and earlier designers had produced a first UI. I designed the whole design system, then redesigned the entire UI so it held together as one product."
        owned={OWNED}
        shared={SHARED}
        others={OTHERS}
      />

      <Chapter
        title="From chaos to a system"
        text="The project was moving quickly, and nobody had pulled the design work into a system yet. So I started doing it: auditing what we had, consolidating it into components and organising everything into atoms, molecules and organisms. I took out every option we weren’t going to use, so a designer couldn’t make an incorrect UI any more."
      >
        <Scene label="Scattered, outdated design files sort themselves into atoms, molecules and organisms.">
          {Sorting}
        </Scene>
      </Chapter>

      <Chapter
        title="Complex flows, made simple"
        text="Every feature started as a detailed user flow. Canvas workflows can get complicated, and the flows let engineers see how I’d turned them into something simple before anyone built anything."
      >
        <Scene label="A tangled flow chart becomes four steps: open templates, add one, choose its content type, design it.">
          {Flow}
        </Scene>
      </Chapter>

      <Chapter
        title="Code lives here too"
        text="Canvas has its own code editor. Write a component in the browser, see it take shape beside the code, then add it to your components."
      >
        <Scene label="A sign-up form is written in a code editor, styled, and added to the component library.">
          {WriteCode}
        </Scene>
      </Chapter>

      <Chapter
        title="AI, built in"
        text="AI was a requirement, so it was built in to feel as seamless as possible. Ask for something and it becomes part of the page."
      >
        <Scene label="A request is typed into a prompt, and a new section appears on the page.">
          {AskFor}
        </Scene>
      </Chapter>

      <Chapter
        title="The library"
        text="Every component has rules for how to use it, so every part of Canvas feels like the same product. I’ve rebuilt these in code for this page, so have a play."
      >
        <Library />
      </Chapter>

      <Chapter
        title="The real thing"
        text="Everything above is a small version made for this page. This is the product itself."
      >
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="Results"
        text={
          <>
            Canvas 1.0 was released on 4 December 2025. In{" "}
            <Away href="https://www.drupal.org/project/usage/canvas">drupal.org’s usage count</Away>{" "}
            for the week of 20 September 2026 it was on 13,604 sites, and it hasn’t dropped below
            7,000 in any week since mid-June.
          </>
        }
      >
        <Scene phone={420}>{Usage}</Scene>
      </Chapter>

      <Chapter
        title="Reflection"
        text={[
          "Canvas is where I went from the engineer on the team to its design lead, and it started with a job nobody had got round to: pulling the design work into a system. I’d do that part the same way again.",
          "I’ve taken the same idea further on Acquia Source. Instead of a design file that mirrors the code, the prototype’s pages are being rebuilt on Acquia’s own design system, so engineering can take the code straight from them.",
        ]}
      />

      <More slug="drupal-canvas" />
    </CaseStudy>
  );
}
