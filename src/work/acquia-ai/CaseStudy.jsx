"use client";

import {
  Arrives,
  CaseStudy,
  Chapter,
  More,
  Opening,
  Points,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import Scene from "@/components/CaseStudy/Scene";
import Library from "./Library";
import Activity from "./scenes/Activity";
import Allowed from "./scenes/Allowed";
import Chat from "./scenes/Chat";
import Fold from "./scenes/Fold";
import Gate from "./scenes/Gate";
import Handover from "./scenes/Handover";
import Layers from "./scenes/Layers";

const FACTS = [
  ["Role", "Lead Product Designer"],
  ["Team", "Two designers under me, with product and engineering at Acquia"],
  ["When", "Aug 2025 to now"],
  ["Outcome", "Out to a few hundred customers as of October 2026, with both versions live"],
];
const PROTOTYPE = {
  href: "https://acquia-source-prototype.netlify.app/ai",
  label: "Try Acquia AI in the live prototype",
};

const OWNED = [
  "The first version’s design system, and a full redesign of the developer-built prototype",
  "Design QA on the first version’s MVP until it shipped",
  "Inside Source, the experience design for projects and their permissions, context, approvals and admin oversight",
  "Working through the alternatives to the project model, and what each would mean",
  "Building the AI area of the Source prototype",
  "Leading the two designers who work under me",
];
const SHARED = [
  "User testing on the first version, run by UX researchers",
  "Product requirements, worked through with product management on both versions",
  "The rules for what agents can access, settled in a review with product and engineering leads",
];
const OTHERS = [
  "The first version’s engineers built the original prototype and shipped the product",
  "The Acquia AI team chose the project model",
  "Inside Source, colleagues built parts of the chat and the agent access changes from the September review, on top of my designs",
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
    "chat-approval",
    "A publish confirmation above the chat box, naming the page and with Reject and Approve buttons",
    "Publishing a new page waits for approval. A colleague built the confirmation and the usage meter under the composer."
  ),
  screen(
    "source-dashboard",
    "The Source dashboard with the Ask Acquia AI composer, a project picker and suggested prompts",
    "The composer on the Source dashboard. It knows which project you’re working in and suggests things to ask."
  ),
  screen(
    "onboarding",
    "The first step of the Acquia AI tour, explaining projects, chats, context and access",
    "The first-run tour. I built it with seven steps, and we cut it to three after a review."
  ),
  screen(
    "users",
    "The Acquia AI users page, listing people, their access level and their projects",
    "Who can reach what: admins, project members, and people with no project access."
  ),
  screen(
    "activity",
    "The Activity page, listing AI actions by user, project and mechanism, with a notice about what admins can see",
    "Activity: who did what, through which project, with the transcript one click away."
  ),
  screen(
    "first-version-decline",
    "A chat in the first version of Acquia AI, where the marketing teammate declines a request to audit Acquia Cloud and suggests another teammate might be able to",
    "The first version. Asked for something she can’t do, the marketing teammate says so and suggests who might.",
    { width: 1440, height: 760, wide: true }
  ),
];

const RESULTS = [
  "As of October 2026, Acquia AI is out to a few hundred customers",
  "The first version’s MVP shipped in December 2025, four months after I joined, and the standalone app is still running",
  "It’s live inside Acquia Source with all four parts of its model: projects, agent permissions, confirmed destructive actions and the admin activity page",
  "The agent access rules were reviewed and agreed with product and engineering leads",
];

export default function AcquiaAI() {
  return (
    <CaseStudy>
      <Opening title="Acquia AI" facts={FACTS} link={PROTOTYPE}>
        AI agents that can publish and delete across a company’s sites. I’ve designed it twice, and
        inside Acquia Source I designed how a person stays in charge of them.
      </Opening>
      <Arrives slug="acquia-ai">
        <Scene shape="hero">{Chat}</Scene>
      </Arrives>

      <Chapter
        title="The problem"
        lead="What can an AI agent do across a company’s sites, and how does a person stay in charge of it?"
        text="Acquia’s products hold a company’s sites, content, assets and code. An agent that can publish or delete across them is a liability if nobody can tell what it’s allowed to do, or who asked."
      />

      <Role
        summary="I was the lead designer on both versions. I took the first from a developer-built prototype to a shipped MVP. For the second, inside Acquia Source, I designed the experience for the project model the Acquia AI team chose, mapped the agent role onto Cloud Platform’s real permissions and built the AI area of the prototype. A few colleagues have since added features on top."
        owned={OWNED}
        shared={SHARED}
        others={OTHERS}
      />

      <Chapter
        title="The standalone app"
        text="The first version framed AI as digital teammates. You’d ask for something, and it would hand the job to the one with the right tools. When I joined there was a prototype and no design system, so I built the system and redesigned the product from the ground up."
      >
        <Scene
          phone={480}
          label="Someone asks for a weekly report on outdated modules. The app looks through its AI teammates and hands the job to Phil, who ranks the modules and sends the email."
        >
          {Handover}
        </Scene>
      </Chapter>

      <Chapter
        title="People wanted one agent"
        text="In testing, run by UX researchers, people didn’t like handing work to a team of AI agents. They wanted one that would get their tasks done. Inside Source, the Acquia AI team made each project the agent: it holds the permissions, and anyone added to it can ask."
      >
        <Scene
          phone={480}
          label="Seven AI teammates drop into a folder, which becomes one project with a box to ask it things."
        >
          {Fold}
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

      <Chapter
        title="Agents only do what they’re allowed to"
        text="A project’s permissions are separate from the person asking. If it can’t do something, it declines, explains why, and points to where that could be granted or which project can already do it. Cloud Platform has 79 permissions, and the agent role starts with 19."
      >
        <Scene
          phone={540}
          label="Nineteen of Cloud’s 79 permissions are ticked. A request to clear staging’s caches is allowed. A request to deploy to production isn’t, so the agent declines."
        >
          {Allowed}
        </Scene>
      </Chapter>

      <Chapter
        title="Destructive actions always ask"
        text="Before it publishes, deploys or deletes, a confirmation says what’s about to happen and what it will change. Nothing happens until you approve or reject it. Which actions stop for approval was my design, and a colleague built the confirmation."
      >
        <Scene
          phone={480}
          label="Everyday requests pass through a line and come out done. One to publish a page stops there until it’s approved, and one to delete a site stops until it’s cancelled."
        >
          {Gate}
        </Scene>
      </Chapter>

      <Chapter
        title="Admins can see everything"
        text="Org admins get an Activity page showing every AI action in every project, with a link to each transcript. A notice on their first visit explains what’s visible to them, and users are told that admins can review transcripts."
      >
        <Scene
          phone={560}
          label="Requests finish in four projects and each is added to one activity log. An admin opens a transcript, and that’s logged too."
        >
          {Activity}
        </Scene>
      </Chapter>

      <Chapter
        title="The library"
        text="Pieces of both versions, rebuilt in code for this page, so have a play. I designed the first version’s whole system. Inside Source, a colleague built the confirmation and the usage meter."
      >
        <Library />
      </Chapter>

      <Chapter
        title="The real thing"
        text="Everything above is a small version made for this page. These are from the Source prototype, apart from the last, which is the first version."
      >
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter title="Results">
        <Points items={RESULTS} />
      </Chapter>

      <More slug="acquia-ai" />
    </CaseStudy>
  );
}
