"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { ProductNav, SideNav, SourceUI, TopBar, findSection, landing } from "../ui";
import styles from "./OneNavigation.module.css";
import { Page } from "./pages";

const STEPS = [
  ["arrive", 1500],
  ["dock", 1000],
  ["one", 1500],
];

// What each product was, and the part of Source it became.
const ARRIVALS = [
  { product: "building", section: "sites" },
  { product: "dam", section: "assets" },
  { product: "hosting", section: "codebases" },
  { product: "governance", section: "insights" },
];

const turn = count => ((count % ARRIVALS.length) + ARRIVALS.length) % ARRIVALS.length;

/**
 * Products slide in one after another, each with a navigation of its own. Source already has one, so
 * theirs folds away and what they do is simply the next page. It only ever goes forwards.
 */
export default function OneNavigation({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "one" });
  const base = turn(lap);
  const next = turn(lap + 1);
  const joined = index > 0;
  const { section } = ARRIVALS[joined ? next : base];

  const placeOf = at => {
    if (at === base) return "under";
    if (at !== next || index < 0) return "waiting";
    return joined ? "docked" : "arrived";
  };

  const nav = { section, page: landing(section) };

  return (
    <Stage mode={mode} data-step={step}>
      <SourceUI className={styles.scene}>
        <div className={styles.window}>
          <div className={styles.top}>
            <TopBar section={findSection(section).label} page={landing(section)} />
          </div>
          <div className={styles.wide}>
            <SideNav {...nav} />
          </div>
          <div className={styles.narrow}>
            <SideNav {...nav} collapsed />
          </div>
        </div>
        {ARRIVALS.map(({ product, section }, at) => (
          <div
            key={product}
            className={styles.product}
            data-product={product}
            data-at={placeOf(at)}
          >
            <div className={styles.chrome}>
              <ProductNav product={product} />
            </div>
            <div className={styles.page}>
              <Page section={section} page={landing(section)} />
            </div>
          </div>
        ))}
      </SourceUI>
    </Stage>
  );
}
