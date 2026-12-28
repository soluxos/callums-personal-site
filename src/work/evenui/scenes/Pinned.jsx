"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { EvenUI, FixCard, Frame, Mark, Outline, ScanLine, ScoreRing } from "../ui";
import { Home, ISSUES } from "./Halcyon";
import styles from "./Pinned.module.css";

// Each loop picks up the next one. `end` is how far down the page has to be in view to show it.
const PICKS = [
  { id: "colour", end: 434 },
  { id: "spacing", end: 1902 },
  { id: "radius", end: 434 },
];

const STEPS = [
  ["press", 170],
  ["copy", 950],
  ["release", 560],
  ["scan", 1600],
  ["found", 550],
  ["pin", 650],
  ["fix", 2900],
];
const DONE = "fix";

/** The fix is copied, a scan passes down the page, and the next issue is pinned with its own. */
export default function Pinned({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: DONE });
  const past = name => index >= STEPS.findIndex(([at]) => at === name);

  // Until it lets go, everything is where the last loop left it.
  const held = !past("release");
  const pinned = held || past("pin");
  // The pick changes while nothing is pinned, so the loop ends on what the next one starts from.
  const pick = PICKS[(lap + (past("scan") ? 1 : 0)) % PICKS.length];
  const issue = ISSUES.find(({ id }) => id === pick.id);
  const showing = step !== "release";

  const mark = id => {
    const { level } = ISSUES.find(issue => issue.id === id);
    const state = !showing
      ? undefined
      : !pinned
        ? "marked"
        : id === issue.id
          ? "selected"
          : "dimmed";
    return <Outline level={level} number={1} state={state} data-issue={id} />;
  };

  return (
    <Stage mode={mode}>
      <EvenUI
        className={styles.scene}
        data-step={step}
        data-pick={issue.id}
        style={{
          "--end": pinned ? pick.end : 0,
          "--lines": issue.css.split("\n").length,
        }}
      >
        <header className={styles.header}>
          <ScoreRing value={79} size={44} empty={step === "scan"} still={mode === "still"} />
          <div>
            <h4>{step === "scan" ? "Scanning" : "Needs work"}</h4>
            <p>halcyon.app</p>
          </div>
          <Mark size={24} />
        </header>

        <Frame address="halcyon.app" className={styles.frame}>
          <div className={styles.page}>
            <Home device="mobile" mark={mark} />
          </div>
          <ScanLine active={step === "scan"} />
        </Frame>

        <div className={styles.fix} data-shown={held || past("fix") || undefined}>
          <FixCard
            {...issue}
            pressed={step === "press"}
            copied={step === "copy" || step === "release"}
          />
        </div>
      </EvenUI>
    </Stage>
  );
}
