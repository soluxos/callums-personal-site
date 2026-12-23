"use client";

import {
  Arrives,
  Away,
  CaseStudy,
  Chapter,
  Facts,
  Opening,
  Outcome,
  Pair,
  Problem,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import styles from "./CaseStudy.module.css";
import Library from "./Library";
import Allowed from "./scenes/Allowed";
import Chat from "./scenes/Chat";
import Gate from "./scenes/Gate";
import Handover from "./scenes/Handover";
import Layers from "./scenes/Layers";
import OneAgent from "./scenes/OneAgent";
import Transcript from "./scenes/Transcript";

const FACTS = [
  ["Role", "Lead Product Designer"],
  ["Team", "Two designers under me, with product and engineering at Acquia"],
  ["When", "Aug 2025 to now"],
  [
    "Prototype",
    <Away key="prototype" href="https://acquia-source-prototype.netlify.app/ai">
      Try Acquia AI
    </Away>,
  ],
];

const screen = (name, alt, caption, size) => ({
  src: `/images/case-studies/acquia-ai/${name}.webp`,
  alt,
  caption,
  width: 2400,
  height: 1500,
  ...size,
});
const SCREENS = [
  screen(
    "source-dashboard",
    "The Source dashboard with the Ask Acquia AI composer, a project picker and suggested prompts",
    "The composer on the Source dashboard. It knows which project you’re working in and suggests things to ask.",
    { focus: [41, 12], phone: { focus: [66, 12], zoom: 0.6 } }
  ),
  screen(
    "first-version-decline",
    "A chat in the first version of Acquia AI, where the marketing teammate declines a request to audit Acquia Cloud and suggests another teammate might be able to",
    "The first version. Asked for something she can’t do, the marketing teammate says so and suggests who might.",
    { height: 1267, focus: [45, 90], phone: { focus: [49, 90], zoom: 0.7 } }
  ),
  screen(
    "chat-declined",
    "Acquia AI declining to publish Signal UK because the project lacks publish permission, and naming a project that has it",
    "That idea carried straight into Source. Asked from the wrong project, the agent declines and says which one can.",
    { focus: [47, 32], phone: { focus: [59, 26], zoom: 0.62 } }
  ),
];

export default function AcquiaAI() {
  return (
    <CaseStudy>
      <Opening title="Acquia AI">
        AI agents that can publish and delete across a company’s sites. I’ve designed it twice, and
        inside Acquia Source I designed how a person stays in charge of them.
      </Opening>
      <Arrives slug="acquia-ai">
        <Scene shape="hero">{Chat}</Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Outcome figure={<span className={styles.figure}>4 months</span>}>
        from joining to a shipped MVP, in December 2025. As of October 2026, Acquia AI is out to a
        few hundred customers, with both versions live.
      </Outcome>

      <Problem question="What can an AI agent do across a company’s sites, and how does a person stay in charge of it?">
        Acquia’s products hold a company’s sites, content, assets and code. An agent that can
        publish or delete across them is a liability if nobody can tell what it’s allowed to do, or
        who asked.
      </Problem>

      <Chapter
        layout="side"
        title="The standalone app"
        text="The first version framed AI as digital teammates. You’d ask for something, and it would hand the job to the one with the right tools. When I joined there was a prototype and no design system, so I built the system and redesigned the product from the ground up."
      >
        <Scene
          phone={520}
          label="Someone asks for a weekly report on outdated modules. The app looks through its AI teammates and hands the job to Phil, who ranks the apps and sends the email."
        >
          {Handover}
        </Scene>
      </Chapter>

      <Chapter
        layout="tall"
        title="People wanted one agent"
        text={[
          "In testing, run by UX researchers, people didn’t like handing work to a team of AI agents. They wanted one that would get their tasks done.",
          "Inside Source, the Acquia AI team made each project the agent: it holds the permissions, and anyone added to it can ask. I worked through the alternatives and designed the experience.",
        ]}
      >
        <Scene label="A team of AI teammates disappears into one project’s chat box, which gets the job done.">
          {OneAgent}
        </Scene>
      </Chapter>

      <Chapter
        layout="statement"
        title="Destructive actions always ask"
        text="Nothing is published, deployed or deleted until you approve it. Which actions stop was my design. A colleague built the confirmation."
      >
        <Scene label="Everyday requests cross a line and come out done. One to publish a page is held there until it’s approved, and one to delete a site is held until it’s cancelled.">
          {Gate}
        </Scene>
      </Chapter>

      <Pair>
        <Chapter
          title="Agents only do what they’re allowed to"
          text="A project’s permissions are separate from the person asking. If it can’t do something it declines, says why, and points to where that could be granted. Cloud Platform has 79 permissions, and the agent role starts with 19."
        >
          <Scene label="Nineteen of 79 boxes are ticked. Clearing the caches on staging is one of them, so it’s done. Clearing them on production isn’t, so the agent declines.">
            {Allowed}
          </Scene>
        </Chapter>
        <Chapter
          title="Projects hold the context"
          text="Context comes in four layers: the whole organisation, groups of shared material such as brand guidelines, the project, and whatever you attach to the message. Each answer lists the sources it used."
        >
          <Scene label="A question goes through four layers of context. One source lights up in each, and all four are listed on the answer.">
            {Layers}
          </Scene>
        </Chapter>
      </Pair>

      <Chapter
        layout="tall"
        flip
        title="Admins can see everything"
        text="Org admins get an Activity page showing every AI action in every project, with a link to each transcript. A notice on their first visit explains what’s visible to them, and users are told that admins can review transcripts."
      >
        <Scene label="An admin opens one line of the activity log and reads the whole conversation behind it. That’s logged too.">
          {Transcript}
        </Scene>
      </Chapter>

      <Role
        owned="The first version’s design system, a full redesign of its developer-built prototype, and design QA until the MVP shipped. Inside Source, the experience for projects, permissions, context, approvals and admin oversight, and building the AI area of the prototype. I lead the two designers who work under me."
        shared="User testing on the first version, run by UX researchers, and product requirements on both. The rules for what agents can access were settled in a review with product and engineering leads."
        others="The first version’s engineers built the original prototype and shipped the product. The Acquia AI team chose the project model. Colleagues built parts of the chat, and the agent access changes from the September review, on top of my designs."
      />

      <Chapter title="The real thing" act>
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="The library"
        text="Pieces of both versions, rebuilt in code for this page along with everything above that moves, so have a play. I designed the first version’s whole system. Inside Source, a colleague built the usage meter."
      >
        <Library />
      </Chapter>

      <More slug="acquia-ai" />
    </CaseStudy>
  );
}
