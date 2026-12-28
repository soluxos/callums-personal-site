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
import styles from "./CaseStudy.module.css";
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
      <Away href="https://acquia-source-prototype.netlify.app/">The prototype</Away> has the rest
    </>,
  ],
];

const file = name => ({
  src: `/images/case-studies/acquia-source/${name}.webp`,
  width: 2400,
  height: 1500,
});

/** The menu's two panels, exactly where they are in the picture, with nothing behind them. */
const Menu = () => (
  <div className={styles.menu}>
    <Frame
      {...file("nav-popout")}
      part={[0, 0, 239, 745]}
      size={239}
      alt="The navigation, with Dashboard open as a nested list and the pages in Digital assets popped out beside it"
    />
    <Frame {...file("nav-popout")} part={[244, 296.5, 198, 240.5]} size={198} alt="" />
  </div>
);

export default function AcquiaSource() {
  return (
    <CaseStudy>
      <Opening
        slug="acquia-source"
        title="Acquia Source"
        facts={FACTS}
        hero={<Scene shape="hero">{Shell}</Scene>}
      >
        Acquia sells a lot of separate products, and Source brings them together in one place. I
        lead its design, which has meant designing the navigation they all share and building a{" "}
        <span style={{ whiteSpace: "nowrap" }}>104-route</span> prototype that the product team uses
        for demos.
      </Opening>

      <Passage
        label="The problem"
        title="Every product had its own menus and its own way of doing things"
        text="Acquia grew by building some products and buying others, including hosting, a site builder and a digital asset manager. Each one came with its own navigation and its own way of managing people, so customers had to relearn where everything was whenever they switched."
      />

      <Chapter
        title="The first version was called Command Center"
        text="I designed it to test whether one shell could hold sites, insights, assets and AI. It had an AI panel that could build a site from a prompt, and a lot of the thinking behind Acquia AI started there."
      >
        <Scene
          window
          label="Someone asks Command Center’s AI panel for a Valentine’s Day site. It appears at the front of their list of sites, then opens."
        >
          {FirstVersion}
        </Scene>
      </Chapter>

      <Chapter
        title="One navigation for every product"
        text="I wanted customers to stop noticing that Source is several products. The menu is organised by what people come to do, so there’s a section for sites and another for digital assets, whichever product is behind them. The four older menus in this animation are stand-ins I made up."
      >
        <Scene
          shape="wide"
          window
          label="Four products’ menus sit side by side. One navigation opens between them and everything in them moves into it, until the four separate Users pages are one. It pushes them off the side and opens the whole product."
        >
          {OneMenu}
        </Scene>
      </Chapter>

      <Chapter
        title="Moving from Figma to a prototype in code"
        text={[
          "By the summer Figma couldn’t keep up. There were dozens of areas to cover with several designers working on them at once, and product and engineering needed something they could click through. I started a coded prototype in July, and I’ve written most of its 900-plus commits by prompting Replit’s agent and later Claude Code.",
          "It all runs on one set of sample data for a made-up media company called Signal, so the site you see on the dashboard is the same one you’ll find in the sites list and in a chat.",
        ]}
      >
        <Scene label="The same site, The Signal UK, turns up on the dashboard, in the sites list and in an AI chat.">
          {SameSite}
        </Scene>
      </Chapter>

      <Chapter
        title="Keeping everyone’s work consistent"
        text="Designers, engineers and product people all add to the prototype, mostly through their own AI coding sessions. Four lint rules now check the code automatically, and the error tells you which rule you’ve broken. For the things a machine can’t check, I built designer tools into the prototype. They outline anything from the design system in blue and anything custom in orange, so you can spot a problem without reading code."
      >
        <Scene label="Something that isn’t in the design system is outlined in orange, and a lint rule names what it breaks. Then it becomes the real component, outlined in blue.">
          {Guardrails}
        </Scene>
      </Chapter>

      <Chapter
        title="Rebuilding it on GEL"
        text={[
          "Engineering couldn’t reuse the code from the first prototype, so I’m rebuilding it on GEL, which is Acquia’s design system. So far I’ve done 35 pages, and the AI Activity page has gone from 2 GEL components to 60.",
          "When GEL doesn’t have something a page needs, I send it to the GEL team as a request.",
        ]}
      >
        <Scene
          shape="tall"
          label="On the AI Activity page, one part after another turns from custom to GEL, while a count of its GEL components goes from 2 to 60."
        >
          {Rebuilt}
        </Scene>
      </Chapter>

      <Chapter
        title="What’s live, and what’s only in the prototype"
        text="Source is live with this navigation, but a lot of the other features I designed were cut for time before release. These pictures are all from the prototype."
      >
        <Frame
          size={290}
          caption="The section you’re in opens as a list, and hovering over a different one shows you its pages."
        >
          <Menu />
        </Frame>
        <Frame
          half
          {...file("designer-tools")}
          part={[240, 287, 358, 254]}
          size={300}
          alt="Part of the AI Activity page with designer tools on. The table is outlined in orange, and the tags in it in blue"
          caption="These are the designer tools on the AI Activity page. The table is custom, so it’s orange."
        />
        <Frame
          half
          {...file("patterns")}
          part={[299, 506, 273, 231]}
          size={260}
          alt="The first pattern in the pattern library, for the structure of a page"
          caption="The pattern library has a working example of every pattern, so there’s something to copy from."
        />
      </Chapter>

      <Chapter
        title="Parts of Source to try"
        text="The buttons, tags and cards come from GEL, which is made by Acquia’s design system team, and I designed the things they’re used in. These are small copies I’ve rebuilt in code for this page, like the animations above."
      >
        <Library />
      </Chapter>

      <Role
        owned="I designed the navigation, and lead the two designers under me. I also built the prototype and the checks that keep it consistent, and I’m rebuilding it on GEL."
        shared="The R&D design team wrote guidance for 24 UI patterns, and I turned it into working examples. I’ve worked on user management with two colleagues, and with engineering on how existing products move into Source."
        others="Colleagues own security, asset management and site deployment, and built parts of the AI chat. GEL belongs to Acquia’s design system team."
      />

      <More slug="acquia-source" />
    </CaseStudy>
  );
}
