"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  Button,
  Canvas,
  control,
  Counts,
  DEVICES,
  EvenUI,
  FixCard,
  Frame,
  Icon,
  IssueRow,
  Mark,
  NavItem,
  Outline,
  ScanBox,
  ScoreBadge,
  ScoreRing,
  Segmented,
} from "../ui";
import { Home, ISSUES } from "./Halcyon";
import styles from "./RealTool.module.css";
import Thumb from "./Thumb";

const STEPS = [
  ["before", 1700],
  ["bar", 900],
  ["side", 2100],
  ["now", 2300],
  ["press", 260],
  ["open", 1500],
  ["report", 2600],
];

const EARLY = [
  {
    title: "Fixture: inconsistent page",
    path: "inconsistent.html",
    score: 76,
    counts: [12, 10, 2],
  },
  { title: "Fixture: consistent page", path: "consistent.html", score: 100, counts: [0, 0, 0] },
  {
    title: "Fixture: inconsistent page",
    path: "inconsistent.html",
    score: 76,
    counts: [12, 10, 2],
  },
  {
    title: "Fixture: inconsistent page",
    path: "inconsistent.html",
    score: 78,
    counts: [12, 10, 2],
  },
];
const RECENT = [
  {
    kind: "home",
    heading: "Plan, ship and learn together.",
    title: "Halcyon · Plan, ship and learn",
    score: 79,
    counts: [10, 12, 1],
  },
  {
    kind: "split",
    heading: "One calm board for the whole team",
    title: "Product · Halcyon",
    score: 91,
    counts: [3, 8, 4],
  },
  { kind: "docs", heading: "REST API", title: "REST API · Halcyon", score: 95, counts: [1, 3, 5] },
  {
    kind: "dark",
    heading: "4,000 teams plan calmer with Halcyon",
    title: "Customers · Halcyon",
    score: 93,
    counts: [3, 3, 6],
  },
];

/**
 * The first desktop build turns its website-like bar into a sidebar. A scan passes down it, and
 * what's left behind is the app as it is now: no colour except scores, and a sidebar that folds away
 * when a report opens. Another scan brings the first build back.
 */
export default function RealTool({ mode }) {
  const { step, index } = useLoop(STEPS, { mode, rest: "report" });
  const past = name => index >= STEPS.findIndex(([at]) => at === name);
  const resting = index < 0;

  // Whichever is being revealed is on top. Once it covers the other, that one goes back to how it
  // starts, out of sight.
  const early = !resting && !past("now");
  const wiping = step === "before" || step === "now";
  const open = resting || past("open") || step === "before";

  return (
    <Stage mode={mode}>
      <EvenUI className={styles.scene} data-step={step}>
        <div className={styles.build} data-shown={early || undefined}>
          <Early side={!resting && past("side") && !past("press")} />
        </div>
        <div className={styles.build} data-shown={!early || undefined}>
          <Now open={open} pressing={step === "press"} />
        </div>
        <i
          key={wiping ? step : "waiting"}
          className={styles.line}
          data-running={wiping || undefined}
        />
      </EvenUI>
    </Stage>
  );
}

/* The first build ------------------------------------------------------------------- */

const PIECES = [
  { id: "mark", face: <Mark size={20} />, text: "UIScanner" },
  { id: "scans", icon: "grid", text: "Scans", count: 10 },
  { id: "systems", icon: "layers", text: "Design systems", count: 4 },
  { id: "claude", icon: "spark", text: "Claude Code" },
  { id: "search", icon: "search", text: "Search", more: ", or paste a URL to scan…" },
  { id: "new", icon: "plus", text: "New scan" },
];

function Early({ side }) {
  return (
    <div className={styles.early} data-side={side || undefined}>
      <div className={styles.barBacks}>
        <i />
        <i />
      </div>
      <div className={styles.sideBacks}>
        <i />
        <i />
        <p>Recent</p>
        {EARLY.map(({ title, score }, index) => (
          <p key={index}>
            <Icon name="file" size={14} />
            <span>{title}</span>
            <b data-good={score > 84 || undefined}>{score}</b>
          </p>
        ))}
      </div>

      <div className={styles.earlyPanel}>
        <div>
          <h3>Scans</h3>
          <p>
            Audit any page, production, staging or a prototype on localhost, for inconsistent UI.
          </p>
          <div className={styles.earlyBox}>
            <div>
              <Icon name="globe" size={18} />
              <span>https://example.com, localhost:3000 or ./page.html</span>
              <b>
                <Mark size={16} option={0} />
                Scan page
              </b>
            </div>
            <div>
              <Segmented options={DEVICES} active={0} />
              <span>
                <Icon name="layers" />
                Fixture Design System
                <Icon name="chevron" size={14} />
              </span>
              <span>
                <Icon name="dots" />
                Options
              </span>
            </div>
          </div>
          <h4>
            Recent scans <small>10</small>
          </h4>
          <div className={styles.cards}>
            {EARLY.map((scan, index) => (
              <Scan
                key={index}
                {...scan}
                kind="fixture"
                heading={scan.title.slice(9).replace("page", "fixture")}
              />
            ))}
          </div>
        </div>
      </div>

      {PIECES.map(({ id, face, icon, text, more, count }) => (
        <div key={id} className={styles.across} data-piece={id}>
          <div>
            {face ?? <Icon name={icon} size={16} />}
            <span>{text}</span>
            {more ? <span className={styles.more}>{more}</span> : null}
            {count ? <small>{count}</small> : null}
          </div>
        </div>
      ))}
    </div>
  );
}

/* As it is now ----------------------------------------------------------------------- */

const issue = ISSUES.find(({ id }) => id === "colour");

function Now({ open, pressing }) {
  return (
    <div className={styles.now} data-open={open || undefined}>
      <nav>
        <p>
          <Mark size={20} />
          <span>EvenUI</span>
        </p>
        <NavItem icon="plus" label="New scan" solid folded={open} />
        <NavItem icon="search" label="Search" folded={open} />
        <hr />
        <NavItem icon="grid" label="Scans" count={11} active folded={open} />
        <NavItem icon="site" label="Sites" count={2} folded={open} />
        <NavItem icon="layers" label="Design systems" count={1} folded={open} />
        <NavItem icon="spark" label="Claude Code" count="on" folded={open} />
        <div />
        <NavItem icon="options" label="Settings" folded={open} />
        <NavItem icon="fold" label="Collapse sidebar" folded={open} />
      </nav>

      <div className={styles.panel}>
        <div className={styles.scans}>
          <h3>Scans</h3>
          <p>
            Audit any page, production, staging or a prototype on localhost, for inconsistent UI.
          </p>
          <ScanBox />
          <h4>
            Recent scans <small>11</small>
          </h4>
          <div className={styles.cards}>
            {RECENT.map((scan, index) => (
              <Scan key={scan.title} {...scan} path="halcyon.app" pressed={pressing && !index} />
            ))}
          </div>
        </div>

        <div className={styles.report}>
          <section>
            <header>
              <ScoreRing value={79} />
              <div>
                <h4>Needs work</h4>
                <p>halcyon.app</p>
              </div>
            </header>
            {ISSUES.map(item => (
              <IssueRow key={item.id} issue={item} selected={item === issue} />
            ))}
          </section>
          <Canvas className={styles.canvas}>
            <Frame address="halcyon.app" className={styles.frame}>
              <div className={styles.site}>
                <Home
                  device="auto"
                  mark={id => {
                    const { level, tag, side } = ISSUES.find(item => item.id === id);
                    return (
                      <Outline
                        level={level}
                        number={1}
                        tag={tag}
                        side={side}
                        state={!open ? undefined : id === "colour" ? "selected" : "dimmed"}
                      />
                    );
                  }}
                />
              </div>
            </Frame>
          </Canvas>
          <aside>
            <h3>{issue.title}</h3>
            <p>{issue.text}</p>
            <FixCard {...issue} />
            <p>
              Meant to be like this? <Button variant="quiet">Mark as intentional</Button>
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Scan({ kind, heading, title, path, score, change, counts, pressed }) {
  return (
    <article className={`${control} ${styles.scan}`} data-pressed={pressed || undefined}>
      <div>
        <Thumb kind={kind} title={heading} />
        <ScoreBadge value={score} change={change} />
      </div>
      <h5>{title}</h5>
      <p>{path} · Desktop</p>
      <Counts counts={counts} />
    </article>
  );
}
