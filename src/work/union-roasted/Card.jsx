"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import Rain from "./scenes/Rain";
import { Bag } from "./ui/Bag";
import { COFFEES } from "./ui/coffees";
import { UnionUI } from "./ui";

const STEPS = [
  ["drop", 1500],
  ["here", 1900],
];

/** One bag, and then another. A few beans fall past it, roasting on the way down. */
export default function Card({ mode }) {
  const { index, lap } = useLoop(STEPS, { mode, rest: "here" });
  // A loop ends on the bag it brought in, so counting carries straight on into the next.
  const at = lap + (index >= 0 ? 1 : 0);

  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene}>
        <div className={styles.beans}>
          <Rain mode={mode} seed={5} few />
        </div>
        {[at - 1, at, at + 1].map(place => (
          <div key={place} className={styles.bag} style={{ "--from": place - at }}>
            <div>
              <Bag coffee={COFFEES[(place + COFFEES.length) % COFFEES.length]} width={220} />
            </div>
          </div>
        ))}
      </UnionUI>
    </Stage>
  );
}
