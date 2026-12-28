"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Bag, COFFEES, UnionUI, VERDE_ALTO } from "../ui";
import Flurry from "./Flurry";
import styles from "./Harvest.module.css";
import Kitchen, { BagShadow } from "./Kitchen";
import Sticker from "./Sticker";

const STEPS = [
  ["kitchen", 1700],
  ["banko-dhadhato", 2500],
  ["bourbon-papayo", 2500],
  ["cordillera-de-fuego", 2500],
  ["verde-alto", 1900],
  ["farm", 3800],
];
const [FIRST, LAST] = [1, 4];

/**
 * The homepage card. A bag of coffee in front of the farm it came from. The tiles turn over into
 * the kitchen, the next few coffees come and go, and they turn back to where it started.
 */
export default function Harvest({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "farm" });
  // The farm shows on odd turns, and nothing ever turns back.
  const turns = 2 * lap + 1 + (index >= 0) + (index === STEPS.length - 1);
  const labels = lap * LAST + Math.min(LAST, Math.max(0, index - FIRST + 1));
  const coffee = COFFEES.find(({ id }) => id === step) ?? VERDE_ALTO;
  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene}>
        <Kitchen turns={turns} columns={[-3, 2]} rows={8} farmWidth={900}>
          <div className={styles.stand}>
            <BagShadow />
            <div className={styles.bag} data-pressed={labels ? labels % 2 : undefined}>
              <Bag grind="wholebean">
                <Sticker coffee={coffee} />
              </Bag>
            </div>
          </div>
        </Kitchen>
        <div className={styles.fade} />
        <Flurry count={labels} mode={mode} beans={26} size={0.08} />
      </UnionUI>
    </Stage>
  );
}
