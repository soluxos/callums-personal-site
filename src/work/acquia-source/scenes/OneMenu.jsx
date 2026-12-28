"use client";

import localFont from "next/font/local";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  Icon,
  Logo,
  PRODUCTS,
  ProductMark,
  SideNav,
  SourceUI,
  TopBar,
  findSection,
  stack,
} from "../ui";
import styles from "./OneMenu.module.css";
import { Page } from "./pages";

// Hosting is where the engineers are.
const mono = localFont({
  src: "../../../../public/fonts/jetbrains-mono/jetbrains-mono-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--hosting-font",
  preload: false,
});

// Something is in the air for two steps, so there are nearly always two of them on their way.
const FLY = 480;

// It starts at the end, with the last four things going home, so that's what anyone sees first.
const STEPS = [
  ["join", 2 * FLY],
  ["one", 900],
  ["leave", 2700],
  ["go", 2600],
  ["shut", 850],
  ["four", 1250],
  ["open", 900],
  ["sites", FLY],
  ["codebases", FLY],
  ["insights", FLY],
  ["assets", FLY],
  ["down", FLY],
  ["portals", FLY],
  ["workflow", FLY],
  ["in", FLY],
  ["turn", 650],
  ["security", FLY],
  ["compliance", FLY],
  ["last", FLY],
  ["same", 1300],
];
const at = name => STEPS.findIndex(([step]) => step === name);

// Where everything in the old menus ended up: a section, or a page in one.
const USERS = { goes: "join", section: "administration", page: "Users and teams" };
const PLACES = {
  "building/Sites": { goes: "sites", section: "sites" },
  "hosting/Codebases": { goes: "codebases", section: "codebases" },
  "governance/Insights": { goes: "insights", section: "insights" },
  "dam/Assets": { goes: "assets", section: "assets" },
  "dam/Portals": { goes: "portals", section: "assets", page: "Portals" },
  "dam/Workflow": { goes: "workflow", section: "assets", page: "Workflow" },
  "hosting/Security and CDN": {
    goes: "security",
    section: "administration",
    page: "Security and CDN",
  },
  "governance/Compliance": { goes: "compliance", section: "administration", page: "Compliance" },
};

/** The middle of somewhere in the navigation, from its top left, in its own pixels. */
const spot = ({ section, page }) => {
  const { y } = stack(page ? section : null).rows[section];
  return page
    ? { x: 34, y: 52 + y + 60 + findSection(section).pages.indexOf(page) * 36 }
    : { x: 4, y: 52 + y + 20 };
};

const MENUS = Object.entries(PRODUCTS).map(([product, { name, items }]) => ({
  product,
  name,
  items: items.map((item, row) => {
    const place = PLACES[`${product}/${item.label}`] ?? USERS;
    return { ...item, row, place, users: place === USERS, to: spot(place) };
  }),
}));

const sideOf = (product, column) => ({
  "data-product": product,
  "data-side": column < 2 ? "left" : "right",
  style: {
    "--column": column,
    "--side": Math.floor(column / 2),
    "--place": column % 2,
  },
});

// What the navigation is showing: the last thing to arrive is the one that's selected.
const SHOWS = [
  ["join", "administration", "Compliance"],
  ["one", "administration", "Users and teams"],
  ["go", "sites"],
  ["assets", "codebases"],
  ["down", "insights"],
  ["portals", "assets", "Assets"],
  ["in", "assets", "Portals"],
  ["turn", "administration", "Overview"],
  ["last", "administration", "Security and CDN"],
  ["same", "administration", "Compliance"],
].map(([from, section, page]) => ({ from: at(from), section, page }));

/** Where something is: still in its old menu, on its way over, or in the new one. */
const stateAt = (now, { goes }) => {
  const start = at(goes);
  if (now === start) return "going";
  if (now < at("shut")) return "in";
  if (goes === "join" || now < start) return "home";
  return now === start + 1 ? "going" : "in";
};

// Where you are once there's only one of them: the page all four of those went to, then another.
const PAGES = [{ section: "administration", page: "Users and teams" }, { section: "sites" }];

/**
 * Four products side by side, each with a menu of its own. A new one opens between them, and
 * everything they had finds its place in it, until all that's left in each of them is the same thing.
 * Then it pushes them off the side, and opens the product it's the menu of.
 */
export default function OneMenu({ mode }) {
  const { step } = useLoop(STEPS, { mode, rest: "same" });
  const now = at(step);
  const { section, page } = SHOWS.findLast(({ from }) => from <= now);
  const open = PAGES[step === "go" || step === "shut" ? 1 : 0];
  // It's full for as long as anyone can see it, and empties behind the others.
  const arrived = [...Object.values(PLACES), USERS]
    .filter(place => stateAt(step === "shut" ? at("leave") : now, place) === "in")
    .map(({ goes }) => goes);

  return (
    <Stage mode={mode}>
      <SourceUI
        className={`${styles.scene} ${mono.variable}`}
        data-step={step}
        data-doors={{ shut: "shut", four: "shut", leave: "gone", go: "gone" }[step] ?? "open"}
      >
        <SourceUI className={styles.product}>
          <TopBar
            className={styles.top}
            section={findSection(open.section).label}
            page={open.page}
          />
          <span className={styles.mark}>
            <Logo drop />
            <Icon name="caret" size={12} />
          </span>
          <div>
            {PAGES.map(place => (
              <div
                key={place.section}
                className={styles.page}
                data-is={place.section}
                data-shown={place === open || undefined}
              >
                <Page {...place} />
              </div>
            ))}
          </div>
        </SourceUI>

        {MENUS.map(({ product }, column) => (
          <div key={product} className={styles.plate} {...sideOf(product, column)} />
        ))}

        <SourceUI className={styles.source} data-in={arrived.join(" ")}>
          <SideNav section={section} page={page} />
        </SourceUI>

        {MENUS.map(({ product, name, items }, column) => (
          <div key={product} className={styles.items} {...sideOf(product, column)}>
            <header>
              <ProductMark product={product} />
              <b>{name}</b>
            </header>
            {items.map(({ label, icon, row, place, users, to }) => (
              <div
                key={label}
                className={styles.item}
                data-state={stateAt(now, place)}
                data-active={row === 0 || undefined}
                data-users={users || undefined}
                data-echo={(users && product !== "building") || undefined}
                style={{ "--row": row, "--to-x": to.x, "--to-y": to.y }}
              >
                <div>
                  <span className={styles.was}>
                    <Icon name={icon} size={product === "dam" ? 44 : 32} />
                    <b>{label}</b>
                  </span>
                  <span className={styles.is} data-page={place.page ? "" : undefined}>
                    {place.page ? null : <Icon name={place.section} />}
                    {place.page ?? findSection(place.section).label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </SourceUI>
    </Stage>
  );
}
