"use client";

import { memo } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { Book, TaleUI } from "./ui";

// The order books stand in: up each column, then on to the next. No two alike end up side by side, and
// no book is ever in view twice.
const ORDER = [
  ...["dracula", "timeMachine", "yellow", "mobyDick", "frankenstein", "dorian", "worlds"],
  ...["invisible", "moon", "treasure", "alice", "moreau", "jekyll", "centre", "phantastes"],
  ...["flatland", "leagues", "mars", "oz", "lostWorld"],
];
const SHELVES = [0, 1, 2];

// In design pixels: a column, and the upright after every fifth.
const COLUMN = 146;
const BAY = 5;
const UPRIGHT = 32;

// How many columns the bookcase moves along each time, and how many are needed either side of the middle.
const STRIDE = 3;
const REACH = 5;

// The next book to take down: columns from the middle, and shelves from the bottom.
const PICKS = [
  [0, 1],
  [-1, 0],
  [1, 2],
  [1, 0],
];

const STEPS = [
  ["return", 820],
  ["travel", 1250],
  ["pull", 1250],
  ["read", 1900],
];

const placeOf = column => column * COLUMN + Math.floor(column / BAY) * UPRIGHT;

function bookAt(column, shelf) {
  const index = (((column * 3 + shelf) % ORDER.length) + ORDER.length) % ORDER.length;
  // Paperbacks are never all quite the same size.
  return { name: ORDER[index], fit: 1 - ((index * 7) % 4) * 0.02 };
}

const Column = memo(function Column({ column, taken }) {
  return (
    <div className={styles.column} style={{ "--x": placeOf(column) }}>
      {SHELVES.map(shelf => {
        const { name, fit } = bookAt(column, shelf);
        return (
          <div
            key={shelf}
            className={styles.slot}
            style={{ "--shelf": shelf, "--fit": fit }}
            data-taken={shelf === taken || undefined}
          >
            <Book name={name} scale="calc(var(--life) * var(--fit))" />
          </div>
        );
      })}
      {column % BAY === 0 ? <span className={styles.upright} /> : null}
    </div>
  );
});

/**
 * A bookcase from wall to wall. One book at a time comes off its shelf, spins round to be looked at, and
 * goes back; then it's a few steps along to the next. It never runs out: columns are added at one end
 * and dropped from the other.
 */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "read" });
  // Once the last book is back where it was, everything is about the next.
  const visit = lap + (index > 0 ? 1 : 0);
  const middle = visit * STRIDE;
  const [across, shelf] = PICKS[visit % PICKS.length];
  const { name, fit } = bookAt(middle + across, shelf);
  const travelling = step === "travel";

  const first = lap * STRIDE - REACH;
  const columns = Array.from({ length: STRIDE + REACH * 2 + 1 }, (_, i) => first + i);

  return (
    <Stage mode={mode}>
      <TaleUI className={styles.scene} data-step={step}>
        <div className={styles.case}>
          <div className={styles.camera}>
            {SHELVES.map(row => (
              <span key={row} className={styles.back} style={{ "--shelf": row }} />
            ))}
            <div className={styles.books} style={{ "--middle": placeOf(middle) }}>
              {columns.map(column => (
                <Column
                  key={column}
                  column={column}
                  taken={!travelling && column === middle + across ? shelf : null}
                />
              ))}
            </div>
            {SHELVES.map(row => (
              <span key={row} className={styles.board} style={{ "--shelf": row }} />
            ))}
          </div>
          <span className={styles.veil} />
        </div>
        <span className={styles.plinth} />

        <div
          className={styles.held}
          style={{
            "--from-x": placeOf(middle + across) - placeOf(middle),
            "--shelf": shelf,
            "--fit": fit,
          }}
        >
          <span className={styles.shadow} />
          <div className={styles.turn}>
            <div className={styles.sway}>
              <Book name={name} solid scale="calc(var(--life) * var(--held))" />
            </div>
          </div>
        </div>
      </TaleUI>
    </Stage>
  );
}
