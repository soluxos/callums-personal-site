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
import FirstVersion from "./scenes/FirstVersion";
import Guardrails from "./scenes/Guardrails";
import OneMenu from "./scenes/OneMenu";
import Rebuilt from "./scenes/Rebuilt";
import SameSite from "./scenes/SameSite";
import Shell from "./scenes/Shell";

const FACTS = [
  ["Role", "Lead Product Designer"],
  ["Team", "Two designers under me, with engineers and product leads across Acquia"],
  ["When", "January 2026 to now"],
  [
    "Status",
    <>
      Live, with fewer features than I designed.{" "}
      <Away href="https://acquia-source-prototype.netlify.app/">The prototype</Away> has the full
      design
    </>,
  ],
];

const screen = (name, alt, caption, focus) => ({
  src: `/images/case-studies/acquia-source/${name}.webp`,
  alt,
  caption,
  focus,
  width: 2400,
  height: 1500,
});
const SCREENS = [
  screen(
    "nav-popout",
    "The dashboard with its section of the navigation open as a nested list, and the Digital assets pages popped out beside it",
    "The section you’re in opens as a nested list. Hovering another, here Digital assets, pops its pages out."
  ),
  // Cropped to leave out its count of components, which goes up and down as the page changes.
  screen(
    "designer-tools",
    "The AI Activity page with designer tools on, and every component outlined and labelled",
    "Designer tools on the AI Activity page, with every component outlined and labelled.",
    [0, 66]
  ),
  screen(
    "patterns",
    "The patterns library, grouped into page layout, collections, forms, feedback and display",
    "The patterns library, with a working example of each pattern.",
    [7, 0]
  ),
];

export default function AcquiaSource() {
  return (
    <CaseStudy>
      <Opening title="Acquia Source">
        One platform for every Acquia product. I lead its design: I designed the navigation they all
        sit in, and built the <span style={{ whiteSpace: "nowrap" }}>104-route</span> prototype the
        product team demos from.
      </Opening>
      <Arrives slug="acquia-source">
        <Scene shape="hero">{Shell}</Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Problem question="How do you make half a dozen products, each with its own interface, feel like one platform?">
        Acquia grew by building and buying products: hosting, site building, a DAM, Web Governance
        and more. Each came with its own navigation and its own way of managing people, so customers
        relearn where things live every time they switch.
      </Problem>

      <Chapter
        layout="side"
        title="Where it started"
        text="The first version was called Command Center. I designed it to test whether one shell could hold sites, insights, assets and AI. Its AI panel could build a site from a prompt, which is where a lot of the Acquia AI thinking began."
      >
        <Scene label="Someone asks Command Center’s AI panel for a Valentine’s Day site. It appears at the front of their list of sites, then opens.">
          {FirstVersion}
        </Scene>
      </Chapter>

      <Chapter
        layout="statement"
        title="One navigation for every product"
        text="I organised it by what people do, like sites, AI and digital assets, rather than by which product powers each area. Its one job was to stop customers noticing that Source is several products."
      >
        <Scene label="Four products’ menus, side by side. One navigation opens between them, and everything in them moves into it, until all four Users become one.">
          {OneMenu}
        </Scene>
      </Chapter>

      <Chapter
        title="A prototype everyone can build in"
        text="By the summer, Figma couldn’t keep up. In July 2026 I started a coded prototype and made it the reference for the whole platform. Everything in it runs on one set of sample data, so a site you see on the dashboard is the same one in the sites list, and the same one the AI talks about."
      >
        <Scene label="One site, The Signal UK, found on the dashboard, in the sites list and in an AI chat.">
          {SameSite}
        </Scene>
      </Chapter>

      <Chapter
        layout="side"
        flip
        title="Making it safe to contribute"
        text="Designers, engineers and product people all add to it, mostly through their own AI coding sessions. Four custom lint rules check what a machine can, and each error names the rule it breaks. The designer tools I built in outline every component, blue for the design system and orange for anything custom."
      >
        <Scene label="Something that isn’t in the design system is outlined in orange, a lint rule names what it breaks, and it becomes the real component, in blue.">
          {Guardrails}
        </Scene>
      </Chapter>

      <Chapter
        layout="tall"
        title="Rebuilding it on GEL"
        text="The first prototype was built from exported code, which engineering couldn’t reuse. So I’m rebuilding it on GEL, Acquia’s design system. The AI Activity page went from 2 design system components and 67 custom ones to 60 and 7. So far 35 pages are done, and the rest fall back to the original until they are."
      >
        <Scene label="The AI Activity page. One part after another turns from custom to GEL, while a count of its GEL components goes from 2 to 60.">
          {Rebuilt}
        </Scene>
      </Chapter>

      <Role
        owned="The navigation, the prototype, the guardrails around it and its rebuild on GEL. I wrote most of its 900-plus commits, by prompting Replit’s agent and later Claude Code. I also review and merge colleagues’ pull requests, and lead the two designers who work under me."
        shared="A library of 24 UI patterns, where I turned the R&D design team’s written guidance into working examples. Unified user management, with two colleagues. And the technical approach for bringing existing products into the new shell, with engineering."
        others="Security and CDN rules, the asset management apps and site deployment, each built by the person who owns that area. Colleagues built parts of the AI chat and agent access on top of my designs, and GEL belongs to Acquia’s design system team."
      />

      <Chapter
        act
        title="The real thing"
        text="Everything above is a small version made for this page, and the four older menus are stand-ins. These screens are from the prototype, which has the full design. Source itself is live, including the navigation, the organisation switcher and the AI area, but many of the features I designed were cut for time before release."
      >
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="The library"
        text="The parts the scenes above are made from, rebuilt in code for this page, so have a play. Anything that comes from GEL is the work of Acquia’s design system team."
      >
        <Library />
      </Chapter>

      <More slug="acquia-source" />
    </CaseStudy>
  );
}
