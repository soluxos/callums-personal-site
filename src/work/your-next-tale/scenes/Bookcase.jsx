"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Book, Note, Shelf, TaleUI } from "../ui";
import styles from "./Bookcase.module.css";

const ROWS = [
  "mars phantastes invisible leagues dracula centre lostWorld frankenstein",
  "dracula lostWorld timeMachine frankenstein mars invisible leagues phantastes",
  "centre leagues dracula phantastes lostWorld worlds invisible mars",
  "invisible frankenstein yellow centre leagues flatland dracula lostWorld",
  "phantastes mars centre lostWorld invisible frankenstein phantastes leagues",
].map(row => row.split(" "));

// The books taken down, by column and row, on a round trip of the bookcase.
const PICKS = [
  [2, 1],
  [5, 2],
  [5, 3],
  [2, 3],
];

const STEPS = [
  ["return", 750],
  ["travel", 1250],
  ["pull", 1000],
  ["read", 2600],
];

export default function Bookcase({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "read" });
  // The next book is chosen the moment the last one is back on its shelf.
  const [column, row] = PICKS[(lap + (index > 0 ? 1 : 0)) % PICKS.length];
  const name = ROWS[row][column];
  const out = step === "pull" || step === "read";

  return (
    <Stage mode={mode} data-step={step}>
      <TaleUI className={styles.scene}>
        <div className={styles.case}>
          <div className={styles.wall} style={{ "--column": column, "--row": row }}>
            {ROWS.map((books, y) => (
              <Shelf key={y}>
                {books.map((book, x) => (
                  <div
                    key={x}
                    className={styles.slot}
                    data-empty={(x === column && y === row && step !== "travel") || undefined}
                  >
                    <Book name={book} />
                  </div>
                ))}
              </Shelf>
            ))}
          </div>
          <div className={styles.veil} data-shown={out || undefined} />
        </div>

        <div className={styles.held} data-out={out || undefined}>
          <span className={styles.shadow} />
          <div className={styles.turn}>
            <div className={styles.sway}>
              <Book name={name} solid scale="var(--held)" />
            </div>
          </div>
        </div>

        <Note name={name} className={styles.note} data-shown={step === "read" || undefined} />
      </TaleUI>
    </Stage>
  );
}
