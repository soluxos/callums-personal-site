"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import { StudioUI } from "../ui";
import styles from "./Weekend.module.css";
import Wrenfield, { STAGES } from "./Wrenfield";

const DAYS = [
  ["Fri", "day", "evening"],
  ["Sat", "urday"],
  ["Sun", "day"],
  ["Mon", "day", "morning"],
];

/** Where each day gives way to the next, as shares of the page, on every beat. */
const CUTS = {
  spread: [0.25, 0.5, 0.75],
  friday: [0.76, 0.84, 0.92],
  saturday: [0.08, 0.84, 0.92],
  sunday: [0.08, 0.16, 0.92],
  monday: [0.08, 0.16, 0.24],
  landed: [0, 0, 0],
};

/**
 * The same, upright: down the page in its own pixels, and always in the space between two things on
 * it. A day that's over, or yet to come, is out of the way altogether.
 */
const TOP = 0;
const END = "100%";
const SEAMS = {
  spread: [243, 397, 505],
  friday: [END, END, END],
  saturday: [TOP, END, END],
  sunday: [TOP, TOP, END],
  monday: [TOP, TOP, TOP],
  landed: [TOP, TOP, TOP],
};
const STEPS = [
  ["spread", 1500],
  ["friday", 1800],
  ["saturday", 1700],
  ["sunday", 1700],
  ["monday", 1300],
  ["landed", 2800],
];

/**
 * One page, cut into the days of the weekend it was made in. Each day in turn opens up to show how
 * far the page had got.
 */
export default function Weekend({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "spread" });
  const edges = [0, ...CUTS[step], 1];
  const seams = [TOP, ...SEAMS[step]];
  const starts = day => ({
    "--from": edges[day],
    "--at": seams[day] === END ? END : `calc(${seams[day]} * var(--u))`,
  });

  return (
    <Stage mode={mode}>
      <StudioUI className={styles.scene} data-landed={step === "landed" || undefined}>
        <div className={styles.sheet}>
          {STAGES.map((stage, day) => (
            <div
              key={stage}
              className={styles.day}
              style={starts(day)}
              data-top={seams[day] === TOP || undefined}
            >
              <div>
                <Wrenfield stage={stage} />
              </div>
            </div>
          ))}
        </div>
        <div className={styles.days}>
          {DAYS.map(([short, rest, time], day) => (
            <div
              key={short}
              className={styles.label}
              style={{ ...starts(day), "--i": day }}
              data-open={edges[day + 1] - edges[day] > 0.2 || undefined}
              data-shut={edges[day + 1] === edges[day] || undefined}
            >
              <span>
                {short}
                <i>
                  {rest}
                  {time ? <b> {time}</b> : null}
                </i>
              </span>
            </div>
          ))}
        </div>
      </StudioUI>
    </Stage>
  );
}
