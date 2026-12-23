"use client";

import { useCallback, useRef } from "react";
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
          <Photo name="picker" width={1900} />
          <h4>Farm</h4>
        </div>
        <div className={styles.roast}>
          <h4>Roast</h4>
        </div>
        <div className={styles.pack}>
          <h4>Bag</h4>
        </div>

        <div className={styles.works}>
          <Drum mode={mode} beat={step} onPlan={place}>
            <svg viewBox="-120 -120 240 240" className={styles.drum}>
              <g className={styles.turning}>
                <circle r="107.500" />
                <circle r="101.500" />
                {Array.from({ length: 24 }, (_, at) => (
                  <circle key={at} r="1.400" transform={`rotate(${at * 15}) translate(104.500)`} />
                ))}
                {Array.from({ length: 8 }, (_, at) => (
                  <path
                    key={at}
                    d="M101-3.400H93.500a3.400 3.400 0 0 0 0 6.800H101"
                    transform={`rotate(${at * 45})`}
                  />
                ))}
              </g>
            </svg>
          </Drum>
        </div>

        <div className={styles.line}>
          {[bag - 1, bag, bag + 1].map(number => {
            const coffee = COFFEES[(number + COFFEES.length) % COFFEES.length];
            const done = number < bag || (number === bag && labelled);
            return (
              <div key={number} className={styles.bag} style={{ "--from": number - bag }}>
                <BagShadow />
                <div data-filling={(number === bag && step === "pack") || undefined}>
                  <Bag grind={done ? "wholebean" : undefined} width={330}>
                    <div
                      className={styles.label}
                      data-on={done || undefined}
                      data-pressed={(number === bag && index >= LABEL) || undefined}
                    >
                      <BagLabel coffee={coffee} />
                    </div>
                  </Bag>
                </div>
              </div>
            );
          })}
        </div>
      </UnionUI>
    </Stage>
  );
}
