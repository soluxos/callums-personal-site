"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Rock.module.css";

const STEPS = [
  ["back", 1100],
  ["whole", 900],
  ["cut", 420],
  ["read", 3000],
];

// A letter for every eighth of the way round, starting low on the left.
const LETTERS = [..."BRIGHTON"].map((letter, index) => [letter, 202.5 + index * 45]);

/** The end of a stick, with the letters that go all the way through it. */
const End = () => (
  <svg viewBox="-50 -50 100 100">
    <circle r="50" className={styles.skin} />
    <circle r="41" className={styles.middle} />
    <g className={styles.letters}>
      {LETTERS.map(([letter, angle], index) => (
        <text key={index} textAnchor="middle" transform={`rotate(${angle}) translate(0 -22)`}>
          {letter}
        </text>
      ))}
    </g>
    <circle r="6.5" className={styles.heart} />
  </svg>
);

/** A length of it: the end that faces us, the side, and just enough of the far end to be round. */
const Piece = ({ className }) => (
  <div className={`${styles.piece} ${className}`}>
    <span className={styles.far} />
    <span className={styles.side} />
    <span className={styles.near}>
      <End />
    </span>
  </div>
);

/** A stick of Brighton rock. A slice comes off the end and turns to face you, and then goes back on. */
export default function Rock({ mode }) {
  const { step } = useLoop(STEPS, { mode, rest: "read" });
  return (
    <Stage mode={mode}>
      <div className={styles.scene} data-step={step}>
        <div className={styles.lying}>
          <Piece className={styles.stick} />
        </div>
        <div className={styles.slice}>
          <Piece className={styles.cut} />
        </div>
      </div>
    </Stage>
  );
}
