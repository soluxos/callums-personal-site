"use client";

import { useCallback, useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Bag, COFFEES, Photo, UnionUI, VERDE_ALTO } from "../ui";
import { BagShadow } from "./Kitchen";
import styles from "./Process.module.css";
import River from "./River";
import Sticker from "./Sticker";

const STEPS = [...COFFEES.slice(1), COFFEES[0]].map(({ id }) => [id, 4600]);

/** Union's process in one picture: green beans from the farm, round the roaster, into the bag. */
export default function Process({ mode }) {
  const { step } = useLoop(STEPS, { mode, rest: VERDE_ALTO.id });
  const scene = useRef(null);
  const place = useCallback(({ drum, unit }) => {
    const { style } = scene.current;
    style.setProperty("--drum-x", `${drum.x}px`);
    style.setProperty("--drum-y", `${drum.y}px`);
    style.setProperty("--drum-r", `${drum.radius}px`);
    style.setProperty("--scale", `${unit}px`);
  }, []);
  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene} ref={scene}>
        <div className={styles.farm}>
          <Photo name="picker" width={1400} position="66% 50%" />
          <h4>Farm</h4>
        </div>
        <div className={styles.roast}>
          <h4>Roast</h4>
        </div>
        <div className={styles.pack}>
          <h4>Bag</h4>
        </div>
        <div className={styles.drum}>
          <div className={styles.glow} />
          <svg viewBox="-100 -100 200 200">
            <circle r="98.500" />
            <circle r="91" />
            {Array.from({ length: 20 }, (_, at) => (
              <circle key={at} r="1.5" transform={`rotate(${at * 18}) translate(94.800)`} />
            ))}
            <path d="M0-91V-83M0 91V83M-91 0H-83M91 0H83M-64.300-64.300-58.700-58.700M64.300 64.300 58.700 58.700M-64.300 64.300-58.700 58.700M64.300-64.300 58.700-58.700" />
            <circle r="9" />
            <path d="M0-9V-30M7.800 4.500 26 15M-7.800 4.500-26 15" />
          </svg>
        </div>
        <div className={styles.river}>
          <River mode={mode} onCourse={place} />
        </div>
        <div className={styles.bag}>
          <BagShadow />
          <div>
            <Bag grind="wholebean" width={300}>
              <Sticker coffee={COFFEES.find(({ id }) => id === step)} />
            </Bag>
          </div>
        </div>
      </UnionUI>
    </Stage>
  );
}
