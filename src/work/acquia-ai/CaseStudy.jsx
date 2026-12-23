"use client";

import {
  Arrives,
  Away,
  CaseStudy,
  Chapter,
  Facts,
  Opening,
  Outcome,
  Problem,
  Shot,
} from "@/components/CaseStudy/CaseStudy";
import More from "@/components/CaseStudy/More";
import Scene from "@/components/CaseStudy/Scene";
import styles from "./CaseStudy.module.css";
import Library from "./Library";
import { FirstRefusal, SourceRefusal } from "./Refusals";
import Allowed from "./scenes/Allowed";
import Chat from "./scenes/Chat";
import Gate from "./scenes/Gate";
import Handover from "./scenes/Handover";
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

const PICTURES = "/images/case-studies/acquia-ai";

// The same moment in both versions: asked for something it can't do, and what it says to do instead.
const REFUSALS = [
  {
    version: "The first version",
    said: "Perhaps another teammate has access to Acquia Cloud.",
    small: <FirstRefusal />,
    shot: {
      src: `${PICTURES}/first-version-decline.webp`,
      alt: "The first version. Asked to check Acquia Cloud applications, Annie, the marketing specialist, says she has no access to them, and suggests another teammate or being given access.",
      width: 1440,
      height: 760,
      density: 1,
      from: [395, 448],
      zoom: 0.93,
    },
  },
  {
    version: "Inside Source",
    said: "Grant it on the project’s Agent access page, or use a project that has it, like Signal BAU.",
    small: <SourceRefusal />,
    shot: {
      src: `${PICTURES}/chat-declined.webp`,
      alt: "Inside Source. Asked to publish Signal UK, the agent declines because Signal Relaunch has no permission to, and says where to grant it and which project already has it.",
      width: 2400,
      height: 1500,
      from: [388, 341],
      zoom: 1.3,
    },
  },
];

const ROLE = [
  [
    "I owned",
    "all",
    "The first version’s design system, redesign and design QA; inside Source, the experience for projects, permissions, context, approvals and oversight, and building the AI area of the prototype; and leading the two designers under me.",
  ],
  [
    "I shared",
    "some",
    "User testing run by UX researchers, product requirements on both versions, and the rules for what agents can access, settled with product and engineering leads.",
  ],
  [
    "Others did",
    undefined,
    "Engineers built the original prototype and shipped the first version, the Acquia AI team chose the project model, and colleagues built parts of the chat and September’s agent access changes on top of my designs.",
  ],
];
const MARKS = { all: "M4 8.5 7 11.5 12.5 5", some: "M4 8H12" };

/** Who did what, as the product would put it: all of it, some of it, or none. */
const Record = () => (
  <div className={styles.record}>
    {ROLE.map(([label, has, line]) => (
      <div key={label}>
        <i data-has={has} aria-hidden="true">
          {has ? (
            <svg viewBox="0 0 16 16">
              <path d={MARKS[has]} />
            </svg>
          ) : null}
        </i>
        <h3>{label}</h3>
        <p>{line}</p>
      </div>
    ))}
  </div>
);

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

      <Outcome figure={<span className={styles.figure}>A few hundred customers</span>}>
        have Acquia AI as of October 2026, with both versions live. The first shipped as an MVP in
        December 2025, four months after I joined.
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
          "Inside Source, the Acquia AI team made each project the agent. It holds the permissions and the context, and anyone added to it can ask. I worked through the alternatives and designed the experience.",
        ]}
      >
        <Scene label="A team of AI teammates to choose from. A line comes down past them, and behind it one project’s chat box gets the same job done.">
          {OneAgent}
        </Scene>
      </Chapter>

      <Chapter
        layout="side"
        flip
        title="Agents only do what they’re allowed to"
        text="A project’s permissions are separate from the person asking. Cloud Platform has 79, and the agent role starts with 19. If one’s missing, the agent declines, says why, and points to where it could be granted. That idea came straight from the first version."
      >
        <Scene label="Nineteen of 79 boxes are ticked. Clearing the caches on staging is one of them, so it’s done. Clearing them on production isn’t, so the agent declines.">
          {Allowed}
        </Scene>
        <div className={styles.refusals}>
          {REFUSALS.map(({ version, said, small, shot }) => (
            <div key={version}>
              <div>
                <h3>{version}</h3>
                <blockquote>“{said}”</blockquote>
              </div>
              {small}
              <Shot className={styles.shot} {...shot} />
            </div>
          ))}
        </div>
      </Chapter>

      <Chapter
        layout="statement"
        title="Destructive actions always ask"
        text="Nothing is published, deployed or deleted until you approve it. Which actions stop was my design. A colleague built the confirmation."
      >
        <Scene label="Small edits cross a line one after another and come out done. Then a request to delete a site runs into it. Everything turns red, and it’s held there until someone cancels it.">
          {Gate}
        </Scene>
      </Chapter>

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

      <Chapter layout="side" title="My role" act>
        <Record />
      </Chapter>

      <Chapter
        title="The library"
        text="Two versions of one product, next to each other. I designed the first one’s whole system. Inside Source, a colleague built the usage meter. Like everything above that moves, they’re rebuilt in code for this page."
      >
        <Library />
      </Chapter>

      <More slug="acquia-ai" />
    </CaseStudy>
  );
}
