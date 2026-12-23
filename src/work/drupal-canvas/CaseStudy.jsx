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
  Shot,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import styles from "./CaseStudy.module.css";
import Library from "./Library";
import AskFor from "./scenes/AskFor";
import Editor from "./scenes/Editor";
import Flow from "./scenes/Flow";
import OnePublish from "./scenes/OnePublish";
import Usage from "./scenes/Usage";
import WriteCode from "./scenes/WriteCode";

const FACTS = [
  ["Role", "Design lead (Senior Product Designer), joined as a front-end engineer"],
  ["Team", "Around 20 engineers, a product manager and three junior designers"],
  ["When", "Jan 2025 to Dec 2025"],
  ["Released", "1.0 on 4 December 2025"],
];

const FOLDER = "/images/case-studies/drupal-canvas";

// Six pages in a row. The first three are shown above the other three.
const PAGES = {
  src: `${FOLDER}/case-study-documented.png`,
  width: 2720,
  height: 1178,
  density: 1.5,
};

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
            The gap is a week with no figure.
          </>
        }
      >
        <Scene phone={420}>{Usage}</Scene>
      </Chapter>

      <Problem question="How do you make Drupal easier to build with, without losing its power?">
        Drupal is one of the most powerful content management systems around, and it has a long
        reputation for being hard to use. Canvas was meant to fix that.
      </Problem>

      <Chapter
        layout="statement"
        title="First I pulled the design work into one system"
        text="Nobody had yet. I audited what we had, consolidated it, and took out every option we weren’t going to use, so a designer couldn’t make an incorrect UI any more."
      >
        <Scene label="A wall of Publish buttons, no two the same. They become one, which drops into the Canvas toolbar and gets pressed.">
          {OnePublish}
        </Scene>
        <div className={styles.files}>
          <Shot
            className={`${styles.file} ${styles.field}`}
            src={`${FOLDER}/case-study-components.png`}
            alt="The Canvas file upload field in two states: empty, and with two images added"
            width={1340}
            height={1178}
            caption="One of the redesigned fields: file upload, empty and with files added."
          />
          <div className={styles.pages}>
            <Shot
              {...PAGES}
              alt="Three pages of the design system: field widget variable, plain text and long plain text"
              from={[0, 190]}
            />
            <Shot
              {...PAGES}
              alt="Three more: formatted text, long formatted text and number"
              from={[893.5, 190]}
              phone={{ from: [905, 190] }}
              caption="Pages from the design system. Every field has its states, and a line on when to use it."
            />
          </div>
        </div>
      </Chapter>

      <Chapter
        title="Every piece has a rule"
        text="I started from Radix’s own design file, because that’s what the codebase uses, and wrote rules for how to use each piece. I’ve rebuilt these in code for this page, like everything else here that moves."
      >
        <Library />
      </Chapter>

      <Chapter
        act
        layout="tall"
        title="Complex flows, made simple"
        text="Every feature started as a detailed user flow, so engineers could see how I’d turned something complicated into something simple before anyone built it."
      >
        <Scene label="A tangled flow chart becomes four steps: open templates, add one, choose its content type, design it.">
          {Flow}
        </Scene>
        <Shot
          className={styles.editor}
          src={`${FOLDER}/drupal-canvas-hero.png`}
          alt="Drupal Canvas editing a travel site’s home page, with the templates panel on the left, the page in the middle and page settings on the right"
          width={2880}
          height={2080}
          from={[0, 86]}
          zoom={0.75}
          phone={{ zoom: 1 }}
          caption="The page editor, with templates open. The shell stays as small as it can, and only grows when a task needs more. I designed it, and the Canvas engineers built it."
        />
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
        <Shot
          className={styles.code}
          src={`${FOLDER}/code-editor.png`}
          alt="The Canvas code editor, with a list of components, the code for one of them, and its preview and props alongside"
          width={2880}
          height={2080}
          from={[40, 126]}
          zoom={0.85}
          phone={{ from: [340, 166], zoom: 1 }}
          caption="The code editor itself, which I also designed."
        />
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
        owned="The design system, the redesign of the entire UI and the flows for every feature, and I led the three junior designers."
        shared="Interaction details, with the engineers building them, and requirements, with product."
        others="Engineers built it, earlier designers made the first UI, and the junior designers took on individual features."
      />

      <Chapter
        title="Reflection"
        text={[
          "Canvas is where I went from the engineer on the team to its design lead, and it started with a job nobody had got round to: pulling the design work into a system. I’d do that part the same way again.",
          "I’ve taken the same idea further on Acquia Source, where the prototype’s pages are being rebuilt on Acquia’s own design system, so engineering can take the code straight from them.",
        ]}
      />

      <More slug="drupal-canvas" />
    </CaseStudy>
  );
}
