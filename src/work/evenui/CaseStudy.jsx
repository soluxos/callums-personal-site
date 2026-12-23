"use client";

import {
  Arrives,
  Away,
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
import AgentLoop from "./scenes/AgentLoop";
import OneRow from "./scenes/OneRow";
import OwnRules from "./scenes/OwnRules";
import RealTool from "./scenes/RealTool";
import Report from "./scenes/Report";
import WholeSite from "./scenes/WholeSite";

const DOWNLOAD = "https://github.com/soluxos/evenui-releases/releases/latest";

const FACTS = [
  ["Role", "Solo: product, design, build and launch"],
  ["Team", "Just me"],
  ["When", "Started 5 Oct 2026, first release 6 Oct, alongside my job at Acquia"],
  ["Outcome", "Launched for Mac and Windows. No downloads or sales as of 7 Oct 2026"],
];

const OWNED = [
  "The idea: a tool that checks any page, live or local, for one-off spacing, type, colours, radii and borders, and points to each one",
  "Everything it does: page scans, whole-site audits, design systems, comparisons, CI checks and support for AI agents",
  "The design, from the navigation, report and sitemap canvas to the scan box, both themes, motion and the icon",
  "How the scanner decides what’s inconsistent, including working out each page’s own spacing system",
  "Free and Pro, the pricing, the store, and releases for Mac and Windows with updates from inside the app",
  "Testing on real sites and products, and fixing what that turned up",
];

const RESULTS = [
  <>
    The latest release is 1.2.3, from 7 October 2026. You can{" "}
    <Away href={DOWNLOAD}>download it from GitHub</Away>.
  </>,
  "Neither version is code-signed yet, so macOS and Windows both warn you the first time you open it.",
  "Pro is $49.99, once, for up to three computers. Whole-site audits and shareable HTML reports are Pro, and everything else is free.",
  "It works as a desktop app, a command line tool, and an MCP server with 14 tools for AI agents.",
];

const screen = (name, alt, caption) => ({
  src: `/images/case-studies/evenui/${name}.webp`,
  alt,
  caption,
  width: 2400,
  height: 1500,
});
const SCREENS = [
  screen(
    "report",
    "A page report for Halcyon’s home page, with the issue list on the left, a button outlined on the page in the middle and the suggested fix on the right",
    "A page report with one issue selected. The fix names the token to use and gives the CSS to paste."
  ),
  {
    src: "/images/work/evenui/top-bar.webp",
    alt: "An early build with a top bar, violet buttons and a getting-started checklist",
    caption: "An early build with a top bar and violet buttons. It looked like a website.",
    width: 2000,
    height: 1250,
  },
  screen(
    "scans",
    "The home screen in version 1.0.2, with a black New scan button, the scan box and a grid of recent scans",
    "Version 1.0.2: monochrome, set in Satoshi, with every scan shown as a preview."
  ),
  screen(
    "site-map",
    "A site audit of Halcyon, with an average score of 94 across 18 pages laid out as a sitemap",
    "A whole-site audit on its sitemap, with a score on every page."
  ),
  screen(
    "report-dark",
    "The same page report in dark mode",
    "The report in dark mode, where the black buttons turn white."
  ),
  screen(
    "claude-code",
    "The Claude Code page, with the MCP server ready, Claude Code connected and example prompts",
    "One button connects Claude Code, and another adds EvenUI to a prototype’s repo."
  ),
  screen(
    "compare",
    "A comparison of Halcyon’s pricing page, with a score of 86 before and 100 after",
    "Before and after on the pricing page. Agents run the same comparison to check their fixes."
  ),
];

export default function EvenUI() {
  return (
    <CaseStudy>
      <Opening title="EvenUI" facts={FACTS} link={{ href: DOWNLOAD, label: "Download EvenUI" }}>
        A desktop app that checks any web page for inconsistent UI and points to the fix. I came up
        with it, designed and built it, and launched it for Mac and Windows.
      </Opening>
      <Arrives slug="evenui">
        <Scene shape="hero">{Report}</Scene>
      </Arrives>

      <Chapter
        title="The problem"
        lead="How do you check a page for inconsistent UI the way a picky designer would?"
        text="Most inconsistent UI is small: a 22px gap where everything else uses 24, or a blue one shade off the brand blue. Finding it by hand means inspecting elements one at a time, and AI agents build pages faster than anyone can check them."
      />

      <Role
        summary="EvenUI is my own product, a side project alongside my job at Acquia. I came up with it, designed it and built it with Claude Code, then launched it with Free and Pro plans and a store."
        owned={OWNED}
      />

      <Chapter
        title="Judging a page by its own rules"
        text="The first version judged spacing against fixed grids of 4, 5 and 8px. That falls apart for a team on a 6px grid: values get flagged all over the page, and people learn to ignore a tool that cries wolf. So EvenUI now works out each page’s own system before judging anything."
      >
        <Scene label="Three pages are measured one after another. EvenUI finds a 4px grid on one and a different system on the next, then flags only the values that break it.">
          {OwnRules}
        </Scene>
      </Chapter>

      <Chapter
        title="Making it look like a real tool"
        text="The first desktop build had a top bar, like a website. I moved the navigation into a sidebar, which folds into a rail of icons when you open a report. I kept the interface monochrome too, so colour only ever means severity or a score."
      >
        <Scene
          phone={620}
          label="A violet app with a top bar turns monochrome. Its navigation moves into a sidebar, then folds to a rail of icons as a report opens."
        >
          {RealTool}
        </Scene>
      </Chapter>

      <Chapter
        title="Scan once, switch devices"
        text="The scan box used to put everything up front, over three rows. The device was the wrong thing to ask for first, because it’s something you change once you’ve seen the result. Now the box is the address with one quiet row underneath, and the device switch lives on the result."
      >
        <Scene label="A scan box with three rows folds down to an address and one row, and its device switch moves onto the page below, where it changes the page’s size.">
          {OneRow}
        </Scene>
      </Chapter>

      <Chapter
        title="From one page to a whole site"
        text="A page scan can’t tell you whether a site holds together. A site audit scans every page it finds, up to 200, and lays them out on a canvas that pans and zooms like Figma. Zoomed out, the cards tint by score, so the whole site reads as a heat map."
      >
        <Scene
          phone={560}
          label="A site’s pages are found and scored one by one, then the view zooms out until every page is a colour and a score."
        >
          {WholeSite}
        </Scene>
      </Chapter>

      <Chapter
        title="Checking what AI agents build"
        text="Agents like Claude Code can check their own work with EvenUI, through an MCP server with 14 tools. They can fetch a design system before they start, scan what they’ve built, read each issue, and compare before and after to show a fix worked."
      >
        <Scene
          phone={580}
          label="Claude Code builds a pricing page, scans it with EvenUI and scores 86. It fixes what was found, scans again and scores 100."
        >
          {AgentLoop}
        </Scene>
      </Chapter>

      <Chapter
        title="The library"
        text="These are the pieces EvenUI is made from. I’ve rebuilt them in code for this page, so have a play. The first one turns them all dark."
      >
        <Library />
      </Chapter>

      <Chapter
        title="The real thing"
        text="Everything above is a small version made for this page. This is the app itself, from version 1.0.2 unless the caption says otherwise. It was called UIScanner at first, so some screens show the old name. Halcyon is a demo site I made for the screenshots."
      >
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="Results"
        text="EvenUI is out for Mac and Windows. The first release came out on 6 October 2026, and as of 7 October there are no downloads or sales to report yet."
      >
        <Points items={RESULTS} />
      </Chapter>

      <More slug="evenui" />
    </CaseStudy>
  );
}
