"use client";

import {
  Away,
  CaseStudy,
  Chapter,
  Frame,
  Opening,
  Passage,
  Role,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import Library from "./Library";
import AskFor from "./scenes/AskFor";
import Editor from "./scenes/Editor";
import Flow from "./scenes/Flow";
import OnePublish from "./scenes/OnePublish";
import Usage from "./scenes/Usage";
import WriteCode from "./scenes/WriteCode";

const FACTS = [
  ["Role", "I led the design as a Senior Product Designer, after joining as a front-end engineer"],
  ["Team", "Around 20 engineers, a product manager and three junior designers"],
  ["When", "Jan 2025 to Dec 2025"],
  ["Released", "1.0 came out on 4 December 2025"],
];

const FOLDER = "/images/case-studies/drupal-canvas";

// Six pages in a row. The first three are shown above the other three.
export default function DrupalCanvas() {
  return (
    <CaseStudy>
      <Opening
        slug="drupal-canvas"
        title="Drupal Canvas"
        facts={FACTS}
        hero={<Scene shape="hero">{Editor}</Scene>}
      >
        Canvas is a page builder for Drupal, and it’s on over 13,500 sites. I joined as a front-end
        engineer, but nobody had put a design system together, so I started one. I ended up
        redesigning the whole product.
      </Opening>

      <Passage
        label="The problem"
        title="Drupal is powerful, but it’s known for being hard to use"
        text="Drupal is a content management system, which is the software people log in to when they need to change their website. Editing a page in it was clunky, and building a site was worse. Canvas was meant to fix that without taking away the things people rely on Drupal for."
      />

      <Chapter
        title="Turning the design work into one system"
        text={[
          "The project was moving quickly when I joined and nobody had pulled the designs together, so it was hard to build the interface consistently. I went through everything we had and combined it into one set of components.",
          "The code was using Radix, an open source set of interface components. I started from Radix’s own design file and took out every option we weren’t going to use, and after that a designer couldn’t draw something the code didn’t have.",
        ]}
      >
        <Scene
          shape="wide"
          window
          label="There’s a wall of Publish buttons, and no two are the same. They merge into one, which drops into the Canvas toolbar and gets pressed."
        >
          {OnePublish}
        </Scene>
        <Frame
          half
          src={`${FOLDER}/case-study-components.png`}
          alt="The Canvas file upload field, with two images added"
          width={1340}
          height={1178}
          part={[203, 268, 260, 273]}
          size={240}
          caption="I redesigned the file upload field, and this is how it looks with two images in it."
        />
        <Frame
          half
          src={`${FOLDER}/case-study-documented.png`}
          alt="A page of the design system, for the field widget variable"
          width={2720}
          height={1178}
          density={1.5}
          part={[32, 224, 252, 202]}
          size={300}
          caption="Every field has a page like this one, with all of its states and a line on when to use it."
        />
      </Chapter>

      <Chapter
        title="Writing rules for the components"
        text="Over time I redesigned a lot of the components to suit the people using Canvas, and wrote rules for how to use each one. You can try some of them here. I’ve rebuilt them in code for this page, along with everything else that moves."
      >
        <Library />
      </Chapter>

      <Chapter
        title="Drawing every feature as a user flow first"
        text={[
          "Doing something in Canvas can take a lot of steps, so I drew a detailed user flow for each feature. The engineers could see how I’d simplified it before they built anything.",
          "I kept the shell, which is the bars and panels around your page, as small as I could. It only grows when you’re doing something that needs the room.",
        ]}
      >
        <Scene
          shape="tall"
          label="A tangled flow chart straightens out into four steps, which are opening the templates, adding one, choosing its content type and designing it."
        >
          {Flow}
        </Scene>
        <Frame
          src={`${FOLDER}/drupal-canvas-hero.png`}
          alt="Drupal Canvas editing a travel site’s home page, with the templates panel on the left, the page in the middle and page settings on the right"
          width={2880}
          height={2080}
          part={[0, 86, 1440, 708]}
          phone={[0, 86, 660, 560]}
          size={760}
          caption="This is the page editor with the templates panel open. Opening a panel never takes you away from your page, because you only go somewhere else once you’ve picked something in it. The Canvas engineers built this from my designs."
        />
      </Chapter>

      <Chapter
        title="Writing components in the browser"
        text="Canvas has its own code editor, so a developer can write a component in the browser and watch it change beside the code. Once it’s finished they can add it to the components everyone builds pages with."
      >
        <Scene
          phone={560}
          label="A plain card gets its styles one line of code at a time, and is then added to the component library."
        >
          {WriteCode}
        </Scene>
        <Frame
          src={`${FOLDER}/code-editor.png`}
          alt="The Canvas code editor, with a list of components, the code for one of them, and its preview and props alongside"
          width={2880}
          height={2080}
          part={[40, 126, 1400, 512]}
          phone={[340, 166, 480, 420]}
          size={760}
          caption="I designed the code editor as well. It keeps the preview and the component’s settings next to the code."
        />
      </Chapter>

      <Chapter
        title="Asking AI for part of a page"
        text="AI was a requirement for Canvas, and I wanted it to feel like it had always been in the editor. You ask for something and it turns up as a normal section of your page, which you can then edit by hand."
      >
        <Scene
          shape="tall"
          window
          label="Someone asks for a three day plan, and it becomes a new section of the page. Then they rewrite one of its headings by hand."
        >
          {AskFor}
        </Scene>
      </Chapter>

      <Chapter
        title="13,604 sites, less than ten months after 1.0"
        text={
          <>
            That’s{" "}
            <Away href="https://www.drupal.org/project/usage/canvas">drupal.org’s count</Away> for
            the week of 20 September 2026, and it hasn’t dropped below 7,000 in any week since the
            middle of June. There’s a gap in the chart because one of the weeks has no figure.
          </>
        }
      >
        <Scene phone={420}>{Usage}</Scene>
      </Chapter>

      <Role
        owned="I designed the design system, redesigned the whole interface and drew the flows for every feature. I also led the three junior designers who joined under me."
        shared="I worked out the requirements with product, and how things should behave with the engineers building them."
        others="The engineers chose the tech and built Canvas. Earlier designers had already made a first version of the interface, and the junior designers each took on features of their own."
      />

      <Passage
        label="Reflection"
        text={[
          "Pulling the designs into a system was a job nobody had got round to, and doing it is how I was offered the Senior Product Designer role. I’d do that part the same way again.",
          "I’ve gone a step further with it on Acquia Source. On Canvas I had a design file that matched the code, but on Source I’m rebuilding the prototype’s pages with Acquia’s own design system, so the engineers can take the code straight from them.",
        ]}
      />

      <More slug="drupal-canvas" />
    </CaseStudy>
  );
}
