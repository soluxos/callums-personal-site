"use client";

import { memo } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { Book, TaleUI } from "./ui";

// The books, though they don't stand in this order: each is three on from the one before it. No book is
// ever in view twice.
const ORDER = [
  ...["dracula", "timeMachine", "yellow", "mobyDick", "frankenstein", "dorian", "worlds"],
  ...["invisible", "moon", "treasure", "alice", "moreau", "jekyll", "centre", "phantastes"],
  ...["flatland", "leagues", "mars", "oz", "lostWorld"],
];

// From one book to the next, in design pixels.
const PITCH = 92;

// How many books it moves along each time, and how many are needed either side of the middle.
const STRIDE = 3;
const REACH = 7;

// The next book to take down, from the middle.
const PICKS = [0, -1, 1];

const STEPS = [
  ["return", 820],
  ["travel", 1250],
  ["pull", 1250],
  ["read", 1900],
];

function bookAt(place) {
  const index = (((place * 3) % ORDER.length) + ORDER.length) % ORDER.length;
  // Paperbacks are never all quite the same size.
  return { name: ORDER[index], fit: 1 - ((index * 7) % 4) * 0.02 };
}

const Shelved = memo(function Shelved({ place, taken }) {
  const { name, fit } = bookAt(place);
  return (
    <div
      className={styles.slot}
      style={{ "--x": place * PITCH, "--fit": fit }}
      data-taken={taken || undefined}
    >
      <Book name={name} scale="var(--fit)" />
    </div>
  );
});

/**
 * One shelf, with no end to it. A book at a time comes off it, turns round to be looked at, and goes
 * back; then it's a few books along to the next. They're added at one end and dropped from the other.
 */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "read" });
  // Once the last book is back where it was, everything is about the next.
  const visit = lap + (index > 0 ? 1 : 0);
  const middle = visit * STRIDE;
  const across = PICKS[visit % PICKS.length];
  const { name, fit } = bookAt(middle + across);
  const travelling = step === "travel";

  const first = lap * STRIDE - REACH;
  const places = Array.from({ length: STRIDE + REACH * 2 + 1 }, (_, i) => first + i);

  return (
    <Stage mode={mode}>
      <TaleUI className={styles.scene} data-step={step}>
        <div className={styles.shelf}>
          <div className={styles.books} style={{ "--middle": middle * PITCH }}>
            {places.map(place => (
              <Shelved key={place} place={place} taken={!travelling && place === middle + across} />
            ))}
          </div>
          <span className={styles.board} />
        </div>

        <div className={styles.held} style={{ "--from-x": across * PITCH, "--fit": fit }}>
          <div className={styles.turn}>
            <div className={styles.sway}>
              <Book name={name} solid scale="var(--held)" />
            </div>
          </div>
        </div>
      </TaleUI>
    </Stage>
  );
}
