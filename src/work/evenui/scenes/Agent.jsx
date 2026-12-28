"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { EvenUI, Frame, Icon, Mark, ScanLine, ScoreRing } from "../ui";
import styles from "./Agent.module.css";
import Checkout, { FLAWS } from "./Checkout";

const STEPS = [
  ["ask", 1100],
  ["scan", 1300],
  ["found", 1300],
  ["gap", 900],
  ["radius", 900],
  ["height", 900],
  ["size", 1000],
  ["again", 1300],
  ["pass", 4000],
];
const AT = Object.fromEntries(STEPS.map(([name], index) => [name, index]));
const LAST = STEPS.length - 1;
const PAGE = "localhost:5173/checkout";

/* What the agent does, in order. A call to EvenUI has its mark, and an edit is the agent's own. */
const LOG = [
  { from: "scan", tool: "scan_page", says: "/checkout", score: 86, until: "found" },
  { from: "found", tool: "get_finding", says: "3 high, 1 medium" },
  ...FLAWS.map(({ id, change }) => ({ from: id, work: "Edit", says: change })),
  { from: "again", tool: "scan_page", says: "/checkout", score: 100, until: "pass" },
  { from: "pass", tool: "compare_scans", says: "Up 14 points" },
];

/**
 * A page that's already built, with four things wrong with it. Claude Code scans it with EvenUI, puts
 * each one right and scans it again. The next one pushes it all up and out of the way.
 */
export default function Agent({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "pass" });
  const now = lap + (index < 0 ? 0 : 1);
  const runs = index === 0 ? [now - 1, now] : [now];
  const at = index < 0 ? LAST : index;
  const placed = run => ({
    "data-moving": index === 0 ? (run < now ? "out" : "in") : undefined,
  });
  const calls = LOG.filter(({ from }) => at >= AT[from]).length;

  return (
    <Stage mode={mode}>
      <EvenUI data-legible="" className={styles.scene} data-step={step}>
        <EvenUI data-legible="" theme="dark" className={styles.agent}>
          {runs.map(run => (
            <Conversation
              key={run}
              at={run < now ? LAST : at}
              calls={run < now ? LOG.length : calls}
              {...placed(run)}
            />
          ))}
        </EvenUI>

        <div className={styles.canvas}>
          <Frame address={PAGE} className={styles.frame}>
            {runs.map(run => {
              const place = run < now ? LAST : at;
              return (
                <div key={run} className={styles.site} {...placed(run)}>
                  <Checkout marked={place >= AT.found} fixed={Math.max(0, place - AT.found)} />
                </div>
              );
            })}
            <ScanLine active={step === "scan" || step === "again"} key={step} />
          </Frame>
          <Compare at={at} still={mode === "still"} />
        </div>
      </EvenUI>
    </Stage>
  );
}

function Conversation({ at, calls, ...props }) {
  return (
    <div
      className={styles.conversation}
      style={{ "--calls": calls }}
      data-called={calls > 0 || undefined}
      {...props}
    >
      <p>Scan {PAGE} with EvenUI and fix every high and medium issue.</p>
      <ol>
        {LOG.map(({ from, until = from, tool, work, says, score }, index) => (
          <li
            key={index}
            data-shown={at >= AT[from] || undefined}
            data-busy={at === AT[from] || undefined}
          >
            <i>{tool ? <Mark size={16} /> : <Icon name="terminal" size={14} />}</i>
            <b>{tool ?? work}</b>
            <span>{says}</span>
            {score ? <em data-shown={at >= AT[until] || undefined}>{score}</em> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Compare({ at, still }) {
  const done = at === LAST;
  return (
    <div className={styles.compare} data-done={done || undefined}>
      <div>
        <ScoreRing value={86} empty={at < AT.found} still={still} size={72} />
        <span>Before</span>
      </div>
      <Icon name="arrow" size={22} />
      <div>
        <ScoreRing value={100} empty={!done} still={still} size={72} />
        <span>After</span>
      </div>
      <p>
        <b>Up 14 points</b>
        <span>4 issues fixed</span>
      </p>
    </div>
  );
}
