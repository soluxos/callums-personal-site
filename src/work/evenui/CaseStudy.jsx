"use client";

import {
  Arrives,
  Away,
  CaseStudy,
  Chapter,
  Facts,
  Frame,
  Opening,
  Problem,
  Role,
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
import Themes from "./Themes";

const DOWNLOAD = "https://github.com/soluxos/evenui-releases/releases/latest";

const FACTS = [
  ["Role", "Solo: product, design, build and launch"],
  ["Team", "Just me"],
  ["When", "Started 5 October 2026 and first released the next day, alongside my job at Acquia"],
  [
    "Download",
    <Away key="download" href={DOWNLOAD}>
      For Mac or Windows
    </Away>,
  ],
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

      <Problem question="Could an extension check a page for inconsistent UI the way a picky designer would?">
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
        text="Early on, everything about an issue sat in one long panel, and the fix was easy to miss. Now it’s in large type, with CSS to paste and the line it came from."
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
        text="The scan box used to ask which device first, but that’s something you change once you’ve seen the result. So the switch lives on the result now, and a size you’ve already scanned swaps in straight away."
      >
        <Scene
          window
          label="One page stays where it is while its device is switched. It narrows from desktop to tablet to mobile, and different issues are outlined at each size."
        >
          {Devices}
        </Scene>
      </Chapter>

      <Chapter
        layout="side"
        flip
        title="Checking what AI agents build"
        text="I wanted agents like Claude Code to check their own work while they build prototypes. So as well as a desktop app, EvenUI is a command line tool and an MCP server with 14 tools. An agent can scan a page, fix what’s wrong, then compare before and after."
      >
        <Scene
          window
          phone={600}
          label="Claude Code scans a checkout page it has built and scores 86. It fixes the four issues EvenUI found, scans again and scores 100."
        >
          {Agent}
        </Scene>
      </Chapter>

      <Chapter
        title="Black and white, so colour means something"
        text="Buttons are black in light mode and white in dark, which leaves colour for severity and scores. This is a real report, from version 1.0.2 on a demo site I made. Drag the line to turn it dark."
        act
      >
        <Frame size={1000}>
          <Themes />
        </Frame>
      </Chapter>

      <Chapter
        title="The library"
        text="I’ve rebuilt EvenUI’s pieces in code for this page, along with its scenes and the sites they check. Have a play: Theme turns every one of them dark."
      >
        <Library />
      </Chapter>

      <Chapter
        title="Six icons, one kept"
        text="The first ones were violet with a glowing orange dot. I wanted something minimal in a single colour, so there were six more, and a frame around a single element became the icon."
        act
      >
        <Scene
          box={[2.93, "38%"]}
          phone={500}
          label="Six black icons in a row. The sixth grows, and is shown smaller, on its own and beside the EvenUI name."
        >
          {Icons}
        </Scene>
      </Chapter>

      <Role
        owned="The idea, the design and how it decides what’s inconsistent, then the pricing, the store and releases."
        shared="The code: I built it with Claude Code, then tested it on real sites and fixed what that turned up."
        others="Lemon Squeezy, the store it’s sold through, handles checkout and issues the licence keys."
      />

      <More slug="evenui" />
    </CaseStudy>
  );
}
