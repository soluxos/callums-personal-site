"use client";

import { useEffect, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Counts, EvenUI, PageCard, PageRow, ScanLine, ScoreRing, ZoomBar, verdict } from "../ui";
import Thumb from "./Thumb";
import styles from "./WholeSite.module.css";

const STEPS = [
  ["start", 1700],
  ["again", 2000],
  ["found", 3500],
  ["map", 4400],
];
const TICK = 140;

/* Halcyon's own audit. `turn` is when a page is found, working outwards from the home page. */
const SECTIONS = [
  {
    title: "About",
    path: "/about",
    score: 91,
    counts: [0, 14, 6],
    kind: "split",
    heading: "Software should feel calm",
    turn: 10,
  },
  {
    title: "Blog",
    path: "/blog/",
    score: 94,
    counts: [0, 11, 2],
    kind: "article",
    heading: "Notes on calmer product work",
    turn: 8,
  },
  {
    title: "Careers",
    path: "/careers",
    score: 96,
    counts: [0, 3, 9],
    kind: "list",
    heading: "Do the best work of your career, calmly",
    turn: 6,
  },
  {
    title: "Changelog",
    path: "/changelog",
    score: 95,
    counts: [1, 3, 5],
    kind: "list",
    heading: "What’s new",
    turn: 4,
  },
  {
    title: "Contact",
    path: "/contact",
    score: 94,
    counts: [1, 5, 5],
    kind: "form",
    heading: "Talk to a human",
    turn: 2,
  },
  {
    title: "Customers",
    path: "/customers",
    score: 96,
    counts: [1, 2, 7],
    kind: "dark",
    heading: "4,000 teams plan calmer with Halcyon",
    turn: 1,
  },
  {
    title: "Docs",
    path: "/docs/",
    score: 96,
    counts: [1, 2, 5],
    kind: "docs",
    heading: "Introduction",
    turn: 3,
  },
  {
    title: "Legal",
    path: "/legal/",
    score: 98,
    note: "2 pages scanned",
    kind: "list",
    heading: "Privacy policy",
    turn: 5,
  },
  {
    title: "Pricing",
    path: "/pricing",
    score: 88,
    counts: [5, 6, 4],
    kind: "pricing",
    heading: "Simple pricing that grows with you",
    turn: 5,
  },
  {
    title: "Product",
    path: "/product",
    score: 94,
    counts: [1, 8, 5],
    kind: "split",
    heading: "One calm board for the whole team",
    turn: 7,
  },
  {
    title: "Security",
    path: "/security",
    score: 95,
    counts: [1, 2, 8],
    kind: "form",
    heading: "Your plans are safe with us",
    turn: 9,
  },
];
const CHILDREN = [
  { under: 6, row: 0, title: "REST API", path: "/docs/api", score: 96, turn: 11 },
  { under: 7, row: 0, title: "Privacy policy", path: "/legal/privacy", score: 98, turn: 12 },
  {
    under: 1,
    row: 0,
    title: "Designing calm software",
    path: "/blog/designing-calm-software",
    score: 91,
    turn: 13,
  },
  { under: 6, row: 1, title: "Quickstart", path: "/docs/getting-started", score: 97, turn: 14 },
  { under: 7, row: 1, title: "Terms of service", path: "/legal/terms", score: 98, turn: 15 },
  {
    under: 1,
    row: 1,
    title: "How we plan two-week cycles",
    path: "/blog/how-we-plan-cycles",
    score: 92,
    turn: 16,
  },
  {
    under: 1,
    row: 2,
    title: "Release notes that write themselves",
    path: "/blog/release-notes",
    score: 92,
    turn: 17,
  },
];
const HOME = { title: "Plan, ship and learn together", path: "/", score: 81, counts: [8, 13, 1] };

// Scores in the order they come in. Legal is a folder, so it isn't one of them.
const SCORES = [HOME, ...[...SECTIONS, ...CHILDREN].filter(page => !page.note)]
  .sort((a, b) => (a.turn ?? 0) - (b.turn ?? 0))
  .map(({ score }) => score);
const PAGES = SCORES.length;
const ISSUES = [25, 94, 102];

/** How many pages have been found so far: one, then the rest at a steady rate. */
function useFound(step, mode) {
  const [count, setCount] = useState(1);
  const looking = step === "found";
  const running = looking && mode !== "paused";

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setCount(n => Math.min(n + 1, PAGES)), TICK);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (!looking) return;
    return () => setCount(1);
  }, [looking]);

  return step === "again" ? 0 : looking ? count : PAGES;
}

/**
 * An audit of a whole site. It begins on the home page, and the view pulls back as more pages are
 * found, until each is only its score and the colour of it. Start with the worst, which is the home
 * page, and that's the beginning again.
 */
export default function WholeSite({ mode }) {
  const { step } = useLoop(STEPS, { mode, rest: "map" });
  const found = useFound(step, mode);
  const still = mode === "still";

  const near = step === "start" || step === "again";
  const far = step === "map";
  const done = found === PAGES;
  const average = Math.round(
    SCORES.slice(0, found || 1).reduce((sum, score) => sum + score, 0) / (found || 1)
  );
  const share = found / PAGES;
  const counts = ISSUES.map((count, level) =>
    found
      ? Math.round(HOME.counts[level] + (count - HOME.counts[level]) * ((found - 1) / (PAGES - 1)))
      : 0
  );

  return (
    <Stage mode={mode}>
      <EvenUI className={styles.scene} data-step={step} data-near={near || undefined}>
        <div className={styles.pan}>
          <div className={styles.world}>
            {SECTIONS.map(({ turn }, index) => (
              <i
                key={index}
                className={styles.link}
                style={{ "--col": index - 5 }}
                data-side={index < 5 ? "left" : index > 5 ? "right" : undefined}
                data-last={index % 10 === 0 || undefined}
                data-found={found > turn || undefined}
              />
            ))}
            {CHILDREN.map(({ under, row, turn }) => (
              <i
                key={turn}
                className={styles.branch}
                style={{ "--col": under - 5, "--row": row }}
                data-found={found > turn || undefined}
              />
            ))}

            <div className={styles.spot} data-found="" data-home="">
              <PageCard {...HOME} far={far} data-scored={found > 0 || undefined}>
                <Thumb kind="home" title="Plan, ship and learn together." />
                <ScanLine active={step === "again"} />
              </PageCard>
            </div>
            {SECTIONS.map(({ kind, heading, turn, ...page }, index) => (
              <div
                key={page.path}
                className={styles.spot}
                style={{ "--col": index - 5, "--turn": turn }}
                data-found={found > turn || undefined}
              >
                <PageCard {...page} far={far} data-scored="">
                  <Thumb kind={kind} title={heading} />
                </PageCard>
              </div>
            ))}
            {CHILDREN.map(({ under, row, turn, ...page }) => (
              <div
                key={page.path}
                className={styles.spot}
                style={{ "--col": under - 5, "--row": row, "--turn": turn }}
                data-child=""
                data-found={found > turn || undefined}
              >
                <PageRow {...page} far={far} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.summary}>
          <div>
            <ScoreRing value={average} empty={!found} still={still} size={50} />
            <p>
              <b>{found ? verdict(average) : "Scanning"}</b>
              {found
                ? `Average of ${found} page${found > 1 ? "s" : ""}`
                : "Reading computed styles"}
            </p>
          </div>
          <div>
            <p>
              Issues
              <b>{counts[0] + counts[1] + counts[2]}</b>
              <Counts counts={counts} />
            </p>
          </div>
          <div>
            <p>
              Pages scanned
              <b>{found}</b>
              {done ? "Every page found" : "Scanning"}
            </p>
            <i style={{ "--share": share }} data-done={done || undefined} />
          </div>
          <div data-waiting={!done || undefined}>
            <p>
              Spacing
              <b>4px grid</b>
              97% of spacing on it
            </p>
          </div>
          <div data-waiting={!done || undefined} data-lit={step === "start" || undefined}>
            <p>
              Start with
              <b>Home page</b>
              <span>
                Lowest score · <em>81</em>
              </span>
            </p>
          </div>
        </div>

        <div className={styles.zoom}>
          <ZoomBar zoom={<i />} />
        </div>

        <div className={styles.minimap}>
          <div className={styles.view}>
            <i />
            <i />
          </div>
          <div className={styles.mini}>
            <i data-found="" data-home="" />
            {SECTIONS.map(({ turn }, index) => (
              <i
                key={index}
                style={{ "--col": index - 5 }}
                data-found={found > turn || undefined}
              />
            ))}
            {CHILDREN.map(({ under, row, turn }) => (
              <i
                key={turn}
                style={{ "--col": under - 5, "--row": row }}
                data-child=""
                data-found={found > turn || undefined}
              />
            ))}
          </div>
        </div>
      </EvenUI>
    </Stage>
  );
}
