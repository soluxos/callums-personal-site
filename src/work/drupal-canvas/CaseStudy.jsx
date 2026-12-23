"use client";

import {
  Arrives,
  Away,
  CaseStudy,
  Chapter,
  Facts,
  Opening,
  Problem,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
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
  ["Released", "1.0 on 4 December 2025"],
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
    { width: 2400, height: 1733, focus: [100, 0] }
  ),
  screen(
    "cms-content.png",
    "The Canvas content list, with an article open for editing in a side panel",
    "The content list. Every panel behaves the same way, so you never lose your place.",
    { width: 2880, height: 2080, focus: [100, 4] }
  ),
  screen(
    "code-editor.png",
    "The Canvas code editor, writing a code component with a live preview and its props alongside",
    "The code editor. I designed all three of these, and the Canvas engineers built them.",
    { width: 2880, height: 2080, focus: [28, 0], phone: { focus: [42, 0], zoom: 0.66 } }
  ),
];

export default function DrupalCanvas() {
  return (
    <CaseStudy>
      <Opening title="Drupal Canvas">
        Drupal’s new page builder, now on over 13,500 sites. I joined as a front-end engineer and
        ended up leading its design, from the design system to a redesign of the whole product.
      </Opening>
      <Arrives slug="drupal-canvas">
        <Scene shape="hero">{Editor}</Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Chapter
        title="On 13,604 sites, less than ten months after 1.0"
        text={
          <>
            That’s{" "}
            <Away href="https://www.drupal.org/project/usage/canvas">drupal.org’s count</Away> for
            the week of 20 September 2026. It hasn’t dropped below 7,000 in any week since mid-June.
            The gap is a week it never counted.
          </>
        }
      >
        <Scene phone={420}>{Usage}</Scene>
      </Chapter>

      <Problem question="How do you make building and editing pages in Drupal approachable, without losing the power and flexibility its users rely on?">
        Drupal is one of the most powerful content management systems around, and it has a long
        reputation for being hard to use. Canvas was meant to fix that.
      </Problem>

      <Chapter
        layout="statement"
        title="First I pulled the design work into one system"
        text="Nobody had yet. I audited what we had, consolidated it, and took out every option we weren’t going to use, so a designer couldn’t make an incorrect UI any more."
      >
        <Scene label="Scattered, outdated design files sort themselves into atoms, molecules and organisms.">
          {Sorting}
        </Scene>
      </Chapter>

      <Chapter
        layout="tall"
        title="Complex flows, made simple"
        text="Every feature started as a detailed user flow. Canvas workflows can get complicated, and the flows let engineers see how I’d turned them into something simple before anyone built anything."
      >
        <Scene label="A tangled flow chart becomes four steps: open templates, add one, choose its content type, design it.">
          {Flow}
        </Scene>
      </Chapter>

      <Chapter
        layout="side"
        title="Code lives here too"
        text="Canvas has its own code editor. Write a component in the browser, see it take shape beside the code, then add it to your components."
      >
        <Scene
          phone={560}
          label="A plain card is styled one line of code at a time, then added to the component library."
        >
          {WriteCode}
        </Scene>
      </Chapter>

      <Chapter
        layout="tall"
        flip
        title="AI, built in"
        text="AI was a requirement, so it was built in to feel as seamless as possible. Ask for something and it becomes part of the page."
      >
        <Scene label="A request for a three day plan becomes a new section of the page. Then someone rewrites one of its headings by hand.">
          {AskFor}
        </Scene>
      </Chapter>

      <Role
        owned="The whole design system, built on Radix to match the codebase, and a ground-up redesign of the entire UI. I designed the flows for every feature, reviewed what engineering built, and led the three junior designers who joined under me."
        shared="Interaction details, worked out with the engineers building them, and requirements, often worked out with product before there was anything to design."
        others="Engineering chose the tech, then built and shipped Canvas. Earlier designers created the first UI, and the junior designers designed individual features, such as asymmetric translations."
      />

      <Chapter title="The real thing" act>
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="The library"
        text="Every component has rules for how to use it, so every part of Canvas feels like the same product. I’ve rebuilt these in code for this page, along with everything above that moves, so have a play."
      >
        <Library />
      </Chapter>

      <Chapter
        act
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
