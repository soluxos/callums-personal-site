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
  ["Used by", "A few hundred customers as of October 2026. Both versions are live"],
  [
    "Prototype",
    <Away key="prototype" href="https://acquia-source-prototype.netlify.app/ai">
      Try Acquia AI
    </Away>,
  ],
];

// The same moment in both versions: asked for something it can't do, and what it says to do instead.
const REFUSALS = [
  [
    "In the first version, Annie says she can’t do it and that another teammate might.",
    FirstRefusal,
  ],
  [
    "Inside Source, the project tells you where to grant the permission it’s missing.",
    SourceRefusal,
  ],
];

export default function AcquiaAI() {
  return (
    <CaseStudy>
      <Opening
        slug="acquia-ai"
        title="Acquia AI"
        facts={FACTS}
        hero={<Scene shape="hero">{Chat}</Scene>}
      >
        With Acquia AI, you can ask an agent to publish or delete things across your company’s
        websites. I’ve designed it twice now. For the second version, inside Acquia Source, I had to
        work out how a person stays in charge of it.
      </Opening>

      <Passage
        label="The problem"
        title="People need to know what an agent can do, and who asked it to"
        text="Acquia’s products hold a company’s websites, content and code. An agent that can publish or delete any of that is a liability if nobody can tell either of those things."
      />

      <Chapter
        title="The first version had AI teammates"
        text={[
          "When I joined in August 2025 there was a prototype the developers had built and no design system, so I made one and redesigned the product from the ground up. You’d ask for something, and the app would pass it to the AI teammate with the right tools. Phil was a full-stack engineer, and Annie worked in marketing.",
          "The first release shipped in December 2025, four months after I joined.",
        ]}
      >
        <Scene
          phone={520}
          label="Someone asks for a weekly report on outdated modules. The app looks through its AI teammates and passes the job to Phil, who ranks the apps and sends the email."
        >
          {Handover}
        </Scene>
      </Chapter>

      <Chapter
        title="People wanted a single agent"
        text={[
          "UX researchers tested the first version with us, and found that people didn’t like handing work to a team of agents. They wanted one that would get the job done, so Phil and Annie didn’t make it into Source.",
          "The Acquia AI team decided that each project would be the agent instead. A project holds the permissions and the background material, and anyone who’s been added to it can ask it for things. I worked through the alternatives, such as an agent with the same permissions as whoever’s asking, and then designed how the project model works for the people using it. I also built a tour to explain it, which had seven steps until we reviewed it and has three now.",
        ]}
      >
        <Scene
          shape="tall"
          window
          label="There’s a team of AI teammates to choose from. A line comes down past them, and behind it a single project’s chat box gets the same job done."
        >
          {OneAgent}
        </Scene>
      </Chapter>

      <Chapter
        title="What an agent is allowed to do"
        text={[
          "A project has its own permissions, separate from those of the person asking. I based them on the real ones in Cloud Platform, which is Acquia’s hosting product. There are 79 of them, and the agent starts with 19.",
          "If it’s missing one, it says so and tells you where to grant it. I kept that from the first version, where a teammate who couldn’t help would suggest somebody who might.",
        ]}
      >
        <Scene
          box={[1.64, "56%"]}
          label="Nineteen of 79 boxes are ticked. Clearing the caches on staging is one of them, so the agent does it. Clearing them on production isn’t, so it declines."
        >
          {Allowed}
        </Scene>

        {REFUSALS.map(([version, Refusal]) => (
          <Frame key={version} half size={360} caption={version}>
            <Refusal />
          </Frame>
        ))}
      </Chapter>

      <Chapter
        title="Asking before it publishes or deletes"
        text="The agent waits for you to approve anything it’s about to publish, deploy or delete. I decided which actions should stop and wait, and a colleague built the confirmation."
      >
        <Scene
          shape="wide"
          window
          label="Small edits cross a line one after another and come out done. Then a request to delete a site runs into it. Everything turns red, and the request is held there until someone cancels it."
        >
          {Gate}
        </Scene>
      </Chapter>

      <Chapter
        title="What admins can see"
        text="An organisation’s admins get an Activity page, which lists everything the AI has done in every project and links to the conversation behind it. We tell them what they can see on their first visit, and we tell everybody else that admins can read their conversations."
      >
        <Scene
          shape="tall"
          label="An admin opens one line of the activity log and reads the whole conversation behind it. The log records that they did."
        >
          {Transcript}
        </Scene>
      </Chapter>

      <Chapter
        title="Pieces from both versions"
        text="I designed the whole system for the first version. The usage meter in Source was built by a colleague. I’ve rebuilt all of these in code so that you can try them here, and the same goes for everything that moves further up the page."
      >
        <Library />
      </Chapter>

      <Role
        owned="I designed the first version, including its design system, and checked what was built until it shipped. For Source I designed the projects, permissions, context, approvals and admin pages, and built the AI area of the prototype. I also lead the two designers who work under me."
        shared="UX researchers ran the user testing with us. I worked on the requirements for both versions with product, and we settled the rules for what agents can access with product and engineering leads."
        others="Engineers built the original prototype and shipped the first version, and the Acquia AI team chose the project model. Colleagues built parts of the chat, and September’s changes to agent access, on top of my designs."
      />

      <More slug="acquia-ai" />
    </CaseStudy>
  );
}
