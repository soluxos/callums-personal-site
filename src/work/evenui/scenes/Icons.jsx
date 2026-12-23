"use client";

import { Fragment } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { EvenUI, Mark, MARKS } from "../ui";
import styles from "./Icons.module.css";

const STEPS = [
  ["into", 1050],
  ["six", 2300],
  ["pick", 1100],
  ["sizes", 3600],
];
const PICKED = 5;

/**
 * It waits on the one that was kept. Then straight into the square in the middle of it, which turns out
 * to be what all six are on. The sixth is picked: it grows, and is tried small, on its own and beside the
 * name.
 */
export default function Icons({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "sizes" });
  const picked = step !== "six";
  const sizes = step === "sizes" || step === "into";
  return (
    <Stage mode={mode}>
      <EvenUI className={styles.scene} data-step={step} data-into={step === "into" || undefined}>
        {/* New once they're all covered, so that nothing from before is left to fade out. */}
        <Fragment key={index > 0 ? lap + 1 : lap}>
          <div className={styles.six} data-picked={picked || undefined}>
            {MARKS.map(({ name }, option) => (
              <div
                key={name}
                className={styles.option}
                data-option={option}
                data-chosen={(picked && option === PICKED) || undefined}
              >
                <div>
                  <Mark size={92} option={option} />
                </div>
                <b>{option + 1}</b>
              </div>
            ))}
          </div>
          <div className={styles.sizes} data-shown={sizes || undefined}>
            <div className={styles.small}>
              <i>
                <Mark size={46} />
              </i>
              <i data-light="">
                <Mark size={46} />
              </i>
              <i>
                <Mark size={23} />
              </i>
              <Mark size={44} />
              <Mark size={24} />
            </div>
            <div className={styles.name}>
              <Mark size={34} />
              EvenUI
            </div>
            <div className={styles.name} data-dark="">
              <Mark size={34} />
              EvenUI
            </div>
          </div>
        </Fragment>
        <div className={styles.zoom}>
          <div />
          <Mark size={92} option={PICKED} />
          <div />
        </div>
      </EvenUI>
    </Stage>
  );
}
