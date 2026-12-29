"use client";

import Image from "next/image";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { COVERS, TaleUI } from "@/work/your-next-tale/ui";
import styles from "./Books.module.css";

const STEPS = [
  ["open", 1050],
  ["leaf", 1900],
  ["shut", 1050],
  ["swap", 1000],
  ["closed", 900],
];
// By the fourth step it's the next book's turn.
const SWAP = 3;
const LEAVES = [0, 1, 2, 3, 4];

// For when the shelf can't be read: covers drawn for the Your Next Tale case study, of old fantasy and sci-fi.
const DRAWN = [
  ...["timeMachine", "phantastes", "worlds", "leagues", "oz", "mars"],
  ...["frankenstein", "moon", "lostWorld", "invisible"],
].map(name => ({ title: COVERS[name].title, art: COVERS[name].art }));

const Cover = ({ book: { art, cover } }) =>
  art ? (
    <svg viewBox="0 0 120 180">{art}</svg>
  ) : (
    // Already the right size, from the app's own pictures.
    <Image src={cover} alt="" fill unoptimized draggable={false} />
  );

/** A pile of books. The one on top gets leafed through, and then goes to the bottom. */
export default function Books({ mode, details }) {
  const books = details ?? DRAWN;
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "closed" });
  const top = lap + (index >= SWAP ? 1 : 0);

  return (
    <Stage mode={mode}>
      <TaleUI className={styles.scene} data-step={step}>
        {/* From the one that has just gone to the bottom, to the one that's about to show. */}
        {[-1, 0, 1, 2, 3].map(under => {
          const place = top + under;
          if (place < 0) return null;
          return (
            <div
              key={place}
              className={styles.book}
              data-under={under}
              style={{ "--under": under }}
            >
              <div className={styles.body}>
                <div className={styles.block} />
                {under === 0
                  ? LEAVES.map(leaf => (
                      <div key={leaf} className={styles.leaf} style={{ "--nth": leaf }}>
                        <span />
                        <span />
                      </div>
                    ))
                  : null}
                <div className={styles.cover}>
                  <div>
                    <Cover book={books[place % books.length]} />
                  </div>
                  <div />
                </div>
              </div>
            </div>
          );
        })}
      </TaleUI>
    </Stage>
  );
}
