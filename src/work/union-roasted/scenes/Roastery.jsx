"use client";

import { memo, useCallback, useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Bag, BagLabel, COFFEES, Photo, UnionUI } from "../ui";
import Drum from "./Drum";
import { BagShadow } from "./Kitchen";
import styles from "./Roastery.module.css";

const STEPS = [
  ["roast", 4300],
  ["pack", 2900],
  ["label", 1100],
  ["farm", 2300],
];
const LABEL = 2;

const px = value => `${value.toFixed(2)}px`;

/** One in the line of bags. They only change one at a time, so the others are left alone. */
const InLine = memo(function InLine({ coffee, from, done, filling, pressed }) {
  return (
    <div className={styles.bag} style={{ "--from": from }}>
      <BagShadow />
      <div data-filling={filling || undefined}>
        <Bag grind={done ? "wholebean" : undefined} width={220}>
          <div
            className={styles.label}
            data-on={done || undefined}
            data-pressed={pressed || undefined}
          >
            <BagLabel coffee={coffee} />
          </div>
        </Bag>
      </div>
    </div>
  );
});

/**
 * The whole roastery at once. A drum of green beans goes brown over the fire, leaps out into a bag,
 * and gets its label, while the next lot is poured in from the farm.
 */
export default function Roastery({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "rest" });
  const bag = lap + (index >= 0 ? 1 : 0);
  const labelled = index < 0 || index >= LABEL;

  const scene = useRef(null);
  const place = useCallback(({ drum, bag: { x, base, width } }) => {
    const { style } = scene.current;
    style.setProperty("--drum-x", px(drum.x));
    style.setProperty("--drum-y", px(drum.y));
    style.setProperty("--drum-r", px(drum.radius));
    style.setProperty("--base-x", px(x));
    style.setProperty("--base-y", px(base));
    style.setProperty("--k", px(width / 492));
  }, []);

  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene} ref={scene} data-step={step}>
        <div className={styles.farm}>
          <Photo name="picker" width={1280} />
          <h4>Farm</h4>
        </div>
        <div className={styles.roast}>
          <h4>Roast</h4>
        </div>
        <div className={styles.pack}>
          <h4>Bag</h4>
        </div>

        <div className={styles.works}>
          <Drum mode={mode} beat={step} onPlan={place} />
        </div>

        <div className={styles.line}>
          {[bag - 1, bag, bag + 1].map(number => (
            <InLine
              key={number}
              coffee={COFFEES[(number + COFFEES.length) % COFFEES.length]}
              from={number - bag}
              done={number < bag || (number === bag && labelled)}
              filling={number === bag && step === "pack"}
              pressed={number === bag && index >= LABEL}
            />
          ))}
        </div>
      </UnionUI>
    </Stage>
  );
}
