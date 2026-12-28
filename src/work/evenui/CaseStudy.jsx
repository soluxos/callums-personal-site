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
import Agent from "./scenes/Agent";
import Devices from "./scenes/Devices";
import Fix from "./scenes/Fix";
import Icons from "./scenes/Icons";
import OwnRules from "./scenes/OwnRules";
import Report from "./scenes/Report";
import Themes from "./Themes";

const DOWNLOAD = "https://github.com/soluxos/evenui-releases/releases/latest";

const FACTS = [
  ["Role", "Product, design, build and launch"],
  ["Team", "Just me, with a lot of help from Claude Code"],
  ["When", "October 2026, alongside my job at Acquia"],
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
      <Opening
        slug="evenui"
        title="EvenUI"
        facts={FACTS}
        hero={<Scene shape="hero">{Report}</Scene>}
      >
        EvenUI is a desktop app that checks a web page for inconsistent design and shows you where
        to fix it. It’s my own product, for Mac and Windows. I started it on 5 October 2026 and
        released the first version the next day.
      </Opening>

      <Passage
        label="The problem"
        title="Small inconsistencies take ages to find by hand"
        text="They’re usually tiny, like a 22px gap where everything else uses 24, or a blue that’s one shade off the brand blue. To find them you have to inspect one element at a time, and AI agents are building pages faster than anyone can check them. I wanted a tool that would point out every value that didn’t fit."
      />

      <Chapter
        title="Working out each page’s own rules"
        text={[
          "The first version compared spacing with fixed grids of 4, 5 and 8px. If your team used a 6px grid it flagged values all over the page, and people learn to ignore a tool that does that.",
          "Now EvenUI works out what system a page is using before it judges anything. I tried it on four real product sites, and two of them didn’t have one.",
        ]}
      >
        <Scene
          shape="wide"
          label="Every gap on a page is measured and lined up. Fixed grids of 4, 5 and 8px flag most of them, but the page’s own 6px grid only flags one."
        >
          {OwnRules}
        </Scene>
      </Chapter>

      <Chapter
        title="Making the fix easier to see"
        text="Early versions put everything about an issue in one long panel, and it was easy to miss the fix. I split the panel up, so the fix is now in large type with CSS you can paste, and it tells you which line the problem came from."
      >
        <Scene
          phone={600}
          label="An element is outlined on a page. The first version’s long panel scrolls past, and then the fix comes out of it and grows to fill the space, changing 15px to 16px."
        >
          {Fix}
        </Scene>
      </Chapter>

      <Chapter
        title="Choosing a device after the scan"
        text="The scan box used to ask which device you wanted before it did anything. It was the wrong thing to ask first, because it’s something you change once you’ve seen the result. I moved the switch onto the report, and if you’ve already scanned a size it appears straight away."
      >
        <Scene
          shape="tall"
          window
          label="One page stays where it is while its device is switched. It narrows from desktop to tablet to mobile, and different issues are outlined at each size."
        >
          {Devices}
        </Scene>
      </Chapter>

      <Chapter
        title="Letting AI agents check their own work"
        text="I wanted agents like Claude Code to use EvenUI while they’re building a prototype. It runs an MCP server, which is the standard way for an agent to connect to a tool, and there’s a command line version too. An agent can scan the page it’s made, fix what’s wrong and then compare the two to check that the fix worked."
      >
        <Scene
          window
          phone={600}
          label="Claude Code scans a checkout page it has built, which scores 86. It fixes the four issues EvenUI found, then scans the page again and scores 100."
        >
          {Agent}
        </Scene>
      </Chapter>

      <Chapter
        title="Saving colour for the scores"
        text="I made the buttons black in light mode and white in dark mode, so when you do see a colour it’s telling you how serious an issue is or how well a page scored. This is a real report from version 1.0.2, on a demo site I made. You can drag the line across to see it in dark mode."
      >
        <Frame size={1000}>
          <Themes />
        </Frame>
      </Chapter>

      <Chapter
        title="Choosing an icon"
        text="The first icons were violet with a glowing orange dot. I wanted something plainer in a single colour, and went through six more before I settled on a frame around one element, which is also what the app draws on your page."
      >
        <Scene
          box={[2.93, "38%"]}
          phone={500}
          label="There are six black icons in a row. The sixth one grows, and is then shown smaller, on its own and beside the EvenUI name."
        >
          {Icons}
        </Scene>
      </Chapter>

      <Chapter
        title="Parts of EvenUI to try"
        text="I’ve rebuilt these in code for this page, along with the animations above and the sites they’re checking. If you change the theme, all of the others change with it."
      >
        <Library />
      </Chapter>

      <Role
        owned="I came up with the idea, designed the app and decided how it works out what’s inconsistent. I also set the price, set up the store and put out the releases."
        shared="I built it with Claude Code, then tested it on real sites and fixed whatever that turned up."
        others="Lemon Squeezy runs the store, so it looks after the checkout and the licence keys."
      />

      <More slug="evenui" />
    </CaseStudy>
  );
}
