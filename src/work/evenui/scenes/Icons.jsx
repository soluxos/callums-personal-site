"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { EvenUI, Mark, MARKS } from "../ui";
import styles from "./Icons.module.css";

const STEPS = [
  ["six", 2300],
  ["pick", 1300],
  ["sizes", 3400],
  ["into", 1000],
];
const PICKED = 5;

/**
 * Six icons, and the sixth is picked: it grows, and is tried small, on its own and beside the name.
 * Then straight into the square in the middle of it, which is what the next six turn out to be on.
 */
export default function Icons({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "sizes" });
  const picked = index !== 0;
  const sizes = index < 0 || index >= 2;
  return (
    <Stage mode={mode}>
      <EvenUI className={styles.scene} data-step={step} data-into={index === 3 || undefined}>
        <div className={styles.six} data-picked={picked || undefined} key={lap}>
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
        <div className={styles.square} />
      </EvenUI>
    </Stage>
  );
}
