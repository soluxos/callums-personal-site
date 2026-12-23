"use client";

import { useId } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { COFFEES, Score, UnionUI } from "../ui";
import styles from "./Tasting.module.css";

const STEPS = [
  ["sip", 800],
  ["pour", 900],
  ["notes", 900],
  ["score", 2900],
];
const POUR = 1;

/** The coffee turning over in the cup: a few slow streaks, blurred together. */
function Swirl() {
  const id = useId();
  return (
    <svg viewBox="-100 -100 200 200" className={styles.swirl} aria-hidden="true">
      <filter id={`${id}soft`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.200" />
      </filter>
      <g filter={`url(#${id}soft)`}>
        <path d="M-78 10C-70-44-22-76 26-68 66-60 84-20 74 16" />
        <path d="M70 34C52 74 2 86-34 68-62 54-70 26-60-2" />
        <path d="M-44-16C-34-44 0-54 26-42 50-30 56 0 42 24" />
        <path d="M34 40C10 58-26 50-38 26" />
      </g>
    </svg>
  );
}

/** One cup, tasted again and again. What it tastes of rises to the top, and then its score. */
export default function Tasting({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "score" });
  const coffee = COFFEES[(lap + (index >= POUR ? 1 : 0)) % COFFEES.length];
  const [first, second] = [step === "notes" || step === "score", step === "score"];
  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene}>
        <div className={styles.beans}>
          {Array.from({ length: 7 }, (_, at) => (
            <i key={at} />
          ))}
        </div>
        <div className={styles.cup}>
          <div className={styles.inside} />
          <div className={styles.coffee} data-low={step === "sip" || undefined}>
            <div className={styles.turning} style={{ "--turns": lap + (index >= POUR ? 1 : 0) }}>
              <Swirl />
            </div>
            {step === "pour" || step === "notes" ? (
              <div className={styles.ripples}>
                <i />
                <i />
                <i />
              </div>
            ) : null}
            <div key={coffee.id} className={styles.words}>
              <em data-shown={first || undefined}>Notes of</em>
              <b data-shown={first || undefined}>{coffee.notes}</b>
              <span data-shown={second || undefined}>
                <Score>{coffee.score}</Score>
              </span>
            </div>
          </div>
        </div>
      </UnionUI>
    </Stage>
  );
}
