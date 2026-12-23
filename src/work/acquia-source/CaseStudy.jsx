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
  Shot,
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
      <Away href="https://acquia-source-prototype.netlify.app/">The prototype</Away> has the full
      design
    </>,
  ],
];

const file = name => ({
  src: `/images/case-studies/acquia-source/${name}.webp`,
  width: 2400,
  height: 1500,
});

/**
 * The real screens, as pieces. The menu is cut out along its own edges, so that it's the menu you see
 * and not the dashboard behind it. The others each start at the corner of a panel: the first leaves
 * out its count of components, which goes up and down as that page changes. Their sizes are in the
 * stylesheet; `zoom` is only the largest each gets, so that a sharp enough file is asked for.
 */
const Pieces = () => (
  <div className={styles.pieces}>
    <figure className={styles.menu}>
      <div>
        <Shot
          {...file("nav-popout")}
          zoom={1.33}
          alt="The navigation, with Dashboard open as a nested list and the pages in Digital assets popped out beside it"
        />
        <Shot {...file("nav-popout")} zoom={1.33} alt="" />
      </div>
      <figcaption>
        The section you’re in opens as a list. Point at another and its pages pop out.
      </figcaption>
    </figure>
    <Shot
      className={styles.tools}
      {...file("designer-tools")}
      zoom={1.2}
      alt="Part of the AI Activity page with designer tools on. The filters and the table are outlined in orange, and the menus and tags in them in blue"
      caption="The designer tools, on the AI Activity page."
    />
    <Shot
      className={styles.patterns}
      {...file("patterns")}
      alt="The pattern library: how to use it, then the first patterns for laying out a page"
      caption="The pattern library, with a working example of each."
    />
  </div>
);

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

      <Problem question="Half a dozen products, each with its own interface. What would make them feel like one platform?">
        Acquia grew by building and buying products: hosting, site building, a DAM, Web Governance
        and more. Each came with its own navigation and its own way of managing people, so customers
        relearn where things live every time they switch.
      </Problem>

      <Chapter
        layout="side"
        title="Where it started"
        text="I designed the first version, Command Center, to test whether one shell could hold sites, insights, assets and AI. Its AI panel could already build a site from a prompt."
      >
        <Scene label="Someone asks Command Center’s AI panel for a Valentine’s Day site. It appears at the front of their list of sites, then opens.">
          {FirstVersion}
        </Scene>
      </Chapter>

      <Chapter
        layout="statement"
        title="One navigation for every product"
        text="Its one job was to stop customers noticing that Source is several products, so I organised it by what people do. The four older menus here are stand-ins."
      >
        <Scene label="Four products’ menus, side by side. One navigation opens between them, and everything in them moves into it, until all four Users become one. It pushes them off the side and opens the whole product.">
          {OneMenu}
        </Scene>
      </Chapter>

      <Chapter
        title="A prototype everyone can build in"
        text="By the summer Figma couldn’t keep up, so I started a coded prototype. I’ve written most of its 900-plus commits by prompting Replit’s agent and later Claude Code. It runs on one set of sample data, so a site is the same one wherever you find it."
      >
        <Scene label="One site, The Signal UK, found on the dashboard, in the sites list and in an AI chat.">
          {SameSite}
        </Scene>
      </Chapter>

      <Chapter
        layout="side"
        flip
        title="Making it safe to contribute"
        text="Designers, engineers and product people all add to it, mostly through AI coding sessions. Four lint rules catch what a machine can. The designer tools I built show everyone the rest: blue is the design system, orange is custom."
      >
        <Scene label="Something that isn’t in the design system is outlined in orange, a lint rule names what it breaks, and it becomes the real component, in blue.">
          {Guardrails}
        </Scene>
      </Chapter>

      <Chapter
        layout="tall"
        title="Rebuilding it on GEL"
        text="Engineering couldn’t reuse the first prototype’s code, so I’m rebuilding it on GEL, Acquia’s design system. The AI Activity page went from 2 GEL components to 60. So far 35 pages are done."
      >
        <Scene label="The AI Activity page. One part after another turns from custom to GEL, while a count of its GEL components goes from 2 to 60.">
          {Rebuilt}
        </Scene>
      </Chapter>

      <Chapter
        title="The library"
        text="The buttons, tags and cards come from GEL, which is the work of Acquia’s design system team. I designed what they add up to. These are small versions, rebuilt in code for this page like everything above."
      >
        <Library />
      </Chapter>

      <Chapter
        act
        title="The menu, up close"
        text="This is from the prototype. Source is live with this navigation, but many of the features I designed were cut for time before release."
      >
        <Pieces />
      </Chapter>

      <Role
        owned="The navigation, the prototype with its guardrails and its rebuild on GEL, and leading the two designers under me."
        shared="A library of 24 UI patterns, unified user management, and how existing products come into the new shell."
        others="Security, asset management, site deployment and parts of the AI chat, by colleagues, and GEL, by its own team."
      />

      <More slug="acquia-source" />
    </CaseStudy>
  );
}
