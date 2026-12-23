"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Canvas, EvenUI, Frame, Icon, Mark, ScanLine, ScoreRing } from "../ui";
import styles from "./AgentLoop.module.css";
import Pricing from "./Pricing";

const STEPS = [
  ["ask", 2300],
  ["system", 1100],
  ["build", 2500],
  ["scan", 1900],
  ["found", 1300],
  ["size", 1300],
  ["blue", 1300],
  ["card", 1300],
  ["again", 1900],
  ["compare", 3800],
];
const LAST = STEPS.length - 1;
const AT = Object.fromEntries(STEPS.map(([name], index) => [name, index]));

/* What the agent does, in order. A call to EvenUI has its mark; the rest is the agent's own work. */
const LOG = [
  { from: "system", tool: "get_design_system", says: "Halcyon" },
  { from: "build", work: "Write", says: "pricing.html" },
  { from: "scan", until: "found", tool: "scan_page", says: "localhost:3000/pricing", score: 86 },
  { from: "size", tool: "get_finding", says: "Font size 42px isn’t on the Halcyon type scale" },
  { from: "blue", tool: "get_finding", says: "#2463eb is a near-duplicate of #2563eb" },
  { from: "card", work: "Edit", says: "pricing.css" },
  {
    from: "again",
    until: "compare",
    tool: "scan_page",
    says: "localhost:3000/pricing",
    score: 100,
  },
  { from: "compare", tool: "compare_scans", says: "17 issues fixed" },
];

/**
 * Claude Code builds a page with the design system, scans it through EvenUI, fixes what it's told
 * about and scans it again. The next request pushes it all up and out of the way.
 */
export default function AgentLoop({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "compare" });
  const now = lap + (index < 0 ? 0 : 1);
  const at = index < 0 ? LAST : index;
  const still = mode === "still";
  // Both the conversation and the page it made are replaced by the next ones from below. Upright, the
  // conversation is one long scroll, and the last page stays until there's a new one to show.
  const runs = index < 0 ? [now] : [now - 1, now];
  const leaving = run => ({
    "data-moving": index === 0 && run < now ? "out" : undefined,
    "data-past": (index > 0 && run < now) || undefined,
  });
  const calls = LOG.filter(({ from }) => at >= AT[from]).length;

  return (
    <Stage mode={mode}>
      <EvenUI className={styles.scene} data-step={step}>
        <EvenUI theme="dark" className={styles.agent}>
          <div className={styles.feed} style={{ "--now": now, "--calls": calls }}>
            {runs.map(run => (
              <Conversation
                key={run}
                at={run < now ? LAST : at}
                style={{ "--run": run }}
                {...leaving(run)}
                {...(index === 0 && run === now ? { "data-moving": "in" } : null)}
              />
            ))}
          </div>
        </EvenUI>

        <Canvas className={styles.canvas}>
          <Frame address="localhost:3000/pricing" className={styles.frame}>
            {(index > AT.build ? [now] : runs).map(run => {
              const place = run < now ? LAST : at;
              return (
                <div
                  key={run}
                  className={styles.site}
                  {...leaving(run)}
                  data-replaced={(run < now && index >= AT.build) || undefined}
                >
                  <Pricing
                    built={place >= AT.build}
                    marked={place >= AT.found}
                    fixed={Math.max(0, place - AT.found)}
                  />
                </div>
              );
            })}
            <ScanLine active={step === "scan" || step === "again"} key={step} />
          </Frame>
          <Compare at={at} still={still} />
        </Canvas>
      </EvenUI>
    </Stage>
  );
}

function Conversation({ at, ...props }) {
  return (
    <div className={styles.conversation} {...props}>
      <p>
        Build a pricing page for the prototype using the Halcyon design system, then audit it with
        EvenUI and fix anything off-system.
      </p>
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
  const done = at >= AT.compare;
  return (
    <div
      className={styles.compare}
      data-shown={at >= AT.found || undefined}
      data-done={done || undefined}
    >
      <div>
        <ScoreRing value={86} empty={at < AT.found} still={still} size={46} />
        <span>Before</span>
      </div>
      <Icon name="arrow" size={16} />
      <div>
        <ScoreRing value={100} empty={!done} still={still} size={46} />
        <span>After</span>
      </div>
      <p>
        <b>Up 14 points</b>
        17 issues fixed<span>. Nothing left to fix.</span>
      </p>
    </div>
  );
}
