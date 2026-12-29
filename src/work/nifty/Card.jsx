"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { Button, Doodle, Headline, loose, NiftyUI } from "./ui";

// Where everything lands, on a card 340 square: [shape, middle x, middle y, width, turned by].
const SETS = [
  [
    ["scribble", 46, 44, 128, 0],
    ["blob", 270, 44, 212, -4],
    ["ribbon", 140, 28, 48, -8],
    ["spark", 128, 104, 20, 0],
    ["bean", 40, 226, 104, 38],
    ["bolt", 302, 226, 54, 6],
    ["ring", 262, 262, 24, 10],
  ],
  [
    ["bolt", 44, 58, 82, -12],
    ["pebble", 124, 40, 84, 14],
    ["scribble", 226, 26, 118, 40],
    ["flower", 306, 92, 52, 0],
    ["capsule", 34, 238, 96, -28],
    ["coil", 312, 222, 76, 14],
    ["spark", 268, 268, 20, 0],
  ],
  [
    ["blob", 74, 40, 218, 168],
    ["flower", 196, 60, 58, 20],
    ["ribbon", 266, 40, 64, 24],
    ["ring", 322, 84, 40, 0],
    ["pebble", 32, 218, 66, -16],
    ["scribble", 316, 224, 88, 80],
    ["spark", 74, 262, 20, 0],
  ],
];
const BUTTON = [170, 226];

const STEPS = [
  ["press", 170],
  ["burst", 2700],
];

function Doodles({ set, leaving, first }) {
  return (
    <div className={styles.doodles} data-leaving={leaving || undefined} data-first={first}>
      {set.map(([name, x, y, width, turn], index) => (
        <div
          key={name}
          className={styles.doodle}
          style={{
            "--x": x,
            "--y": y,
            "--from-x": x - BUTTON[0],
            "--from-y": y - BUTTON[1],
            "--turn": turn,
            "--order": index,
          }}
        >
          <div>
            <Doodle name={name} width={width} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** The top of the template's home page. Press its button, and a fresh handful of shapes comes out. */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "burst" });
  const handful = lap + (index === 1 ? 1 : 0);

  return (
    <Stage mode={mode}>
      <NiftyUI className={`${styles.scene} ${loose}`}>
        {[handful - 1, handful]
          .filter(n => n >= 0)
          .map(n => (
            <Doodles
              key={n}
              set={SETS[n % SETS.length]}
              leaving={n < handful}
              first={n === 0 || undefined}
            />
          ))}
        <Headline className={styles.headline}>A new way to sell your products</Headline>
        <div className={styles.button}>
          <Button pressed={step === "press"}>Free download</Button>
        </div>
      </NiftyUI>
    </Stage>
  );
}
