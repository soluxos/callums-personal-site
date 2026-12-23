"use client";

import {
  Arrives,
  CaseStudy,
  Chapter,
  Figures,
  More,
  Opening,
  Points,
  Role,
  Screens,
} from "@/components/CaseStudy/CaseStudy";
import Scene from "@/components/CaseStudy/Scene";
import Library from "./Library";
import CommandCenter from "./scenes/CommandCenter";
import GelWall from "./scenes/GelWall";
import Guardrails from "./scenes/Guardrails";
import SameSite from "./scenes/SameSite";
import Shell from "./scenes/Shell";
import Together from "./scenes/Together";

const FACTS = [
  ["Role", "Lead Product Designer"],
  ["Team", "Two designers under me, with engineers and product leads across Acquia"],
  ["When", "Jan 2026 to now"],
  [
    "Outcome",
    "Live, with fewer features than I designed. The 104-route prototype has the full design",
  ],
];

const OWNED = [
  "The information architecture and navigation for desktop, tablet and mobile, with the interaction notes engineering builds from",
  "The prototype itself. I set it up in July 2026 and wrote most of its 900-plus commits, by prompting Replit’s agent and later Claude Code",
  "Rebuilding its pages on GEL, Acquia’s design system, so engineering can take code straight from them",
  "The guardrails that let other people contribute: design rules, lint rules, designer tools and CI checks",
  "Reviewing and merging colleagues’ pull requests",
  "Leading the two designers who work under me",
];
const SHARED = [
  "A library of 24 UI patterns. I turned the R&D design team’s written guidance into working examples that new screens copy",
  "Unified user management, which I’ve worked on with two colleagues",
  "Feature areas where colleagues build their designs on my foundations and I review them",
];
const OTHERS = [
  "Security and CDN rules, the asset management apps and site deployment flows, each built by the person who owns that area",
  "Parts of the Acquia AI chat and agent access, built by colleagues on top of my designs",
  "GEL itself, which belongs to Acquia’s design system team",
];

const screen = (name, alt, caption, rest) => ({
  src: `/images/case-studies/acquia-source/${name}.webp`,
  alt,
  caption,
  width: 2400,
  height: 1500,
  ...rest,
});
const SCREENS = [
  screen(
    "dashboard",
    "The Acquia Source dashboard, with an Ask Acquia AI box above performance cards for every site",
    "The dashboard. Acquia AI sits at the top of the page, above performance across every site."
  ),
  screen(
    "nav-popout",
    "The dashboard with its section of the navigation open as a nested list, and the Digital assets pages popped out beside it",
    "The section you’re in opens as a nested list. Hovering another, here Digital assets, pops its pages out."
  ),
  screen(
    "sites",
    "The sites list, showing site cards with pictures and status",
    "Sites, with filters for analytics, SEO, accessibility and security."
  ),
  screen(
    "insights",
    "The Insights and actions page, listing critical issues and opportunities across sites",
    "Insights and actions: problems and opportunities across every site, each with a “Fix with AI” option."
  ),
  screen(
    "patterns",
    "The patterns library, grouped into page layout, collections, forms, feedback and display",
    "The patterns library, with a working example of each pattern."
  ),
  screen(
    "designer-tools",
    "The AI Activity page with designer tools on: every component outlined and labelled, and a panel of page states and handoff options",
    "Designer tools on the AI Activity page: every component outlined and labelled, page states to force, and a handoff export.",
    { wide: true }
  ),
  screen(
    "foundations",
    "The GEL foundations page, showing colour ramps",
    "Foundations, read straight from GEL’s design tokens."
  ),
  screen(
    "gel-components",
    "The GEL component catalogue",
    "The component catalogue, running on the same code the pages use."
  ),
];

const RESULTS = [
  "Source is live, including the navigation, the organisation switcher and the AI area. Many of the features I designed were cut for time before release",
  "One navigation model covers every product area, from dashboards to AI, on desktop, tablet and mobile",
  "Colleagues across design, engineering and product build their own areas in the prototype, and I review and merge their pull requests",
  "Engineering has GEL versions of 35 pages to build from, plus a list of what GEL is missing",
];

export default function AcquiaSource() {
  return (
    <CaseStudy>
      <Opening
        title="Acquia Source"
        facts={FACTS}
        link={{ href: "https://acquia-source-prototype.netlify.app/", label: "Try the prototype" }}
      >
        One platform for every Acquia product. I lead its design: I designed the navigation they all
        sit in, and built the 104-route prototype the product team demos from.
      </Opening>
      <Arrives slug="acquia-source">
        <Scene shape="hero">{Shell}</Scene>
      </Arrives>

      <Chapter
        title="The problem"
        lead="How do you make half a dozen products, each with its own interface, feel like one platform?"
        text="Acquia grew by building and buying products: hosting, site building, a DAM, Web Governance and more. Each came with its own navigation and its own way of managing people, so customers relearn where things live every time they switch."
      />

      <Role
        summary="I lead design on Acquia Source. I designed the navigation every product sits in, then built the coded prototype the whole team designs, reviews and demos in. Colleagues own the products inside it, like security and asset management, and build them in the same prototype."
        owned={OWNED}
        shared={SHARED}
        others={OTHERS}
      />

      <Chapter
        title="Where it started"
        text="The first version was called Command Center. I designed it to test whether one shell could hold sites, insights, assets and AI. Its AI panel could build a site from a prompt, which is where a lot of the Acquia AI thinking began."
      >
        <Scene label="A prompt is typed into Command Center’s AI panel, and a Valentine’s Day site for a chocolate shop appears beside it.">
          {CommandCenter}
        </Scene>
      </Chapter>

      <Chapter
        title="One navigation for every product"
        text="The navigation had one job: stop customers noticing that Source is several products. I organised it by what people do, like sites, AI and digital assets, rather than by which product powers each area."
      >
        <Scene label="The menus of four separate products come apart, and everything in them finds its place in one navigation.">
          {Together}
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
        title="Making it safe to contribute"
        text="Designers, engineers and product people all add to it, mostly through their own AI coding sessions. Four custom lint rules check what a machine can, and each error names the rule it breaks. The designer tools I built in outline every component, blue for the design system and orange for anything custom."
      >
        <Scene label="Something that isn’t in the design system is outlined in orange, a lint rule names what it breaks, and it becomes the real component, in blue.">
          {Guardrails}
        </Scene>
      </Chapter>

      <Chapter
        title="Rebuilding it on GEL"
        text="The first prototype was built from exported code, which engineering couldn’t reuse. So I’m rebuilding it on GEL, Acquia’s design system. The AI Activity page went from 2 design system components and 67 custom ones to 60 and 7. 35 pages are done so far, and the rest fall back to the original until they are."
      >
        <Scene label="A wall of 104 pages. AI Activity comes close, turns from custom components to GEL’s, and 35 pages turn blue.">
          {GelWall}
        </Scene>
      </Chapter>

      <Chapter
        title="The library"
        text="The parts the scenes above are made from, rebuilt in code for this page, so have a play. Anything that comes from GEL is the work of Acquia’s design system team."
      >
        <Library />
      </Chapter>

      <Chapter
        title="The real thing"
        text="Everything above is a small version made for this page. These screens are from the prototype, which has the full design."
      >
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="Results"
        text="There are no usage numbers to share yet. This is what’s true today."
      >
        <Figures
          items={[
            ["104", "routes in the prototype, which is what the product team demos"],
            ["35", "pages rebuilt on GEL so far"],
            ["24", "UI patterns for new screens to copy"],
          ]}
        />
        <Points items={RESULTS} />
      </Chapter>

      <More slug="acquia-source" />
    </CaseStudy>
  );
}
