"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import Photo from "./scenes/Photo";
import { inspaceFont } from "./scenes/siteFonts";
import { StudioUI } from "./ui";

// The same three pieces of a page, put together three ways: [left, top, right, bottom], in from each
// edge as a percentage.
const LAYOUTS = [
  { photo: [0, 0, 46, 0], words: [54, 0, 0, 38], button: [54, 62, 0, 0] },
  { photo: [44, 0, 0, 38], words: [0, 0, 56, 0], button: [44, 62, 0, 0] },
  { photo: [70, 0, 0, 0], words: [0, 0, 30, 38], button: [0, 62, 30, 0] },
];
const STEPS = [
  ["move", 1500],
  ["hold", 900],
];

/** Site Studio in one move: blocks of a page, and the page rearranging itself around them. */
export default function Card({ mode }) {
  const { index, lap } = useLoop(STEPS, { mode, rest: "hold" });
  const layout = LAYOUTS[(lap + (index >= 0 ? 1 : 0)) % LAYOUTS.length];
  const place = name => {
    const [left, top, right, bottom] = layout[name];
    return { "--l": left, "--t": top, "--r": right, "--b": bottom };
  };

  return (
    <Stage mode={mode}>
      <StudioUI className={`${styles.scene} ${inspaceFont}`}>
        <div className={styles.page}>
          <div className={styles.block} data-block="photo" style={place("photo")}>
            <div>
              <Photo name="terrace" width={900} />
            </div>
          </div>
          <div className={styles.block} data-block="words" style={place("words")}>
            <p>
              Room <br />
              to think
            </p>
          </div>
          <div className={styles.block} data-block="button" style={place("button")}>
            <p>Book a tour</p>
          </div>
        </div>
      </StudioUI>
    </Stage>
  );
}
