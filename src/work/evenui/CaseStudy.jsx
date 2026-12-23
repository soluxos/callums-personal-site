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
import Library from "./Library";
import Agent from "./scenes/Agent";
import Devices from "./scenes/Devices";
import Fix from "./scenes/Fix";
import Icons from "./scenes/Icons";
import OwnRules from "./scenes/OwnRules";
import Report from "./scenes/Report";
import Sidebar from "./scenes/Sidebar";

const DOWNLOAD = "https://github.com/soluxos/evenui-releases/releases/latest";

const FACTS = [
  ["Role", "Solo: product, design, build and launch"],
  ["Team", "Just me"],
  ["When", "October 2026, alongside my job at Acquia"],
  [
    "Get it",
    <Away key="download" href={DOWNLOAD}>
      Download for Mac or Windows
    </Away>,
  ],
];

const SCREENS = [
  {
    src: "/images/case-studies/evenui/report.webp",
    alt: "A page report for Halcyon’s home page, with the issue list on the left, a button outlined on the page in the middle and the suggested fix on the right",
    caption:
      "A page report with one issue selected. The fix names the token to use and gives the CSS to paste.",
    width: 2400,
    height: 1500,
  },
  {
    src: "/images/case-studies/evenui/site-map.webp",
    alt: "A site audit of Halcyon laid out as a sitemap, with a score on every page",
    caption: "A whole-site audit. Every page it finds goes on a sitemap with its score.",
    width: 2400,
    height: 1500,
    focus: [14, 24],
    phone: { focus: [9, 24] },
  },
  {
    src: "/images/case-studies/evenui/compare.webp",
    alt: "Two scans of Halcyon’s pricing page compared: 86 before, 100 after, up 14 points with 17 issues fixed",
    caption: "Two scans of the same page, before and after its issues were fixed.",
    width: 2400,
    height: 1500,
    focus: [28, 15],
    phone: { focus: [25.5, 15] },
  },
];

export default function EvenUI() {
  return (
    <CaseStudy>
      <Opening title="EvenUI">
        A desktop app that checks any web page for inconsistent UI and points to the fix. I came up
        with it, designed and built it, and launched it for Mac and Windows.
      </Opening>
      <Arrives slug="evenui">
        <Scene shape="hero">{Report}</Scene>
      </Arrives>
      <Facts items={FACTS} />

      <Outcome figure="1 day">
        I started EvenUI on 5 October 2026 and put out the first release the next day. It works as a
        desktop app, a command line tool, and an MCP server with 14 tools for AI agents.
      </Outcome>

      <Problem question="How do you check a page for inconsistent UI the way a picky designer would?">
        Most inconsistent UI is small: a 22px gap where everything else uses 24, or a blue one shade
        off the brand blue. Finding it by hand means inspecting elements one at a time, and AI
        agents build pages faster than anyone can check them.
      </Problem>

      <Chapter
        layout="statement"
        title="Judging a page by its own rules"
        text="The first version used fixed grids of 4, 5 and 8px, so a team on a 6px grid got values flagged all over the page. People learn to ignore a tool that cries wolf. Now it works out each page’s own system first."
      >
        <Scene label="Every gap on a page is measured and lined up. Fixed grids of 4, 5 and 8px flag most of them. The page’s own 6px grid flags one.">
          {OwnRules}
        </Scene>
      </Chapter>

      <Chapter
        layout="side"
        title="Making the fix impossible to miss"
        text="Early on, everything about an issue sat in one long panel, and the fix was easy to miss. I split it into parts that each do one job. The fix is in large type now, with CSS to paste and the line it came from."
      >
        <Scene
          phone={600}
          label="An element is outlined on a page. The first version’s long panel scrolls past, then the fix comes out of it and grows to fill the space: 15px becomes 16px."
        >
          {Fix}
        </Scene>
      </Chapter>

      <Chapter
        layout="tall"
        title="Scan once, switch devices"
        text="The scan box used to ask which device before anything else. That was the wrong thing to ask first, because it’s something you change once you’ve seen the result. So the switch lives on the result now, and a size you’ve already scanned swaps in straight away."
      >
        <Scene label="One page stays where it is while its device is switched. It narrows from desktop to tablet to mobile, and different issues are outlined at each size.">
          {Devices}
        </Scene>
      </Chapter>

      <Chapter
        layout="side"
        flip
        title="Checking what AI agents build"
        text="I wanted agents like Claude Code to check their own work while they build prototypes. They can scan a page, read each issue, fix it, then compare before and after to show that it worked."
      >
        <Scene
          phone={600}
          label="Claude Code scans a checkout page it has built and scores 86. It fixes the four issues EvenUI found, scans again and scores 100."
        >
          {Agent}
        </Scene>
      </Chapter>

      <Pair>
        <Chapter
          title="It looked like a website"
          text="An early build had a bar across the top and violet buttons. I moved the navigation into a sidebar that folds to a rail when you open a report, so the page gets the room. Then the violet went, so colour only ever means severity or a score."
        >
          <Scene label="An early build with a top bar. Its links move into a sidebar and its violet buttons turn black. Opening a report folds the sidebar to a rail.">
            {Sidebar}
          </Scene>
        </Chapter>
        <Chapter
          title="Six icons, one kept"
          text="The first ones were violet with a glowing orange dot. I wanted something modern, minimal and in a single colour, so there were six more, each tried small and beside the name. Number 6, a frame around a single element, became the icon."
        >
          <Scene label="Six black icons. The sixth grows, and is shown smaller, on its own and beside the EvenUI name.">
            {Icons}
          </Scene>
        </Chapter>
      </Pair>

      <Role
        owned="The idea, the product, the design, and how the scanner decides what’s inconsistent. Then Free and Pro, the pricing, the store, and releases for Mac and Windows."
        shared="The code. I built EvenUI with Claude Code, then tested it on real sites and products and fixed what that turned up."
        others="Lemon Squeezy, the store it’s sold through, handles checkout and issues the licence keys."
      />

      <Chapter
        title="The real thing"
        text="This is version 1.0.2, checking Halcyon, a demo site I made for the screenshots."
        act
      >
        <Screens images={SCREENS} />
      </Chapter>

      <Chapter
        title="The library"
        text="These are the pieces EvenUI is made from. I’ve rebuilt them in code for this page, along with everything above that moves and the pages being checked. Have a play: Theme turns them all dark."
      >
        <Library />
      </Chapter>

      <More slug="evenui" />
    </CaseStudy>
  );
}
