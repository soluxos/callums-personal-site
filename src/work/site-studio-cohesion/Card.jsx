"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import Photo from "./scenes/Photo";
import { inspaceFont } from "./scenes/siteFonts";
import { Icon, StudioUI } from "./ui";

/*
 * The same three pieces of a page, put together three ways: [left, top, right, bottom], in from each
 * edge as a percentage. `picked` is the piece that gets moved next, `carried` is where it is just
 * before it's let go, and `line` is where it's going.
 */
const LAYOUTS = [
  {
    photo: [0, 0, 46, 0],
    words: [54, 0, 0, 38],
    button: [54, 62, 0, 0],
    picked: "words",
    carried: [5, 16, 59, 28],
    line: 0,
  },
  {
    photo: [44, 0, 0, 38],
    words: [0, 0, 56, 0],
    button: [44, 62, 0, 0],
    picked: "photo",
    carried: [60, 18, 5, 26],
    line: 100,
  },
  {
    photo: [70, 0, 0, 0],
    words: [0, 0, 30, 38],
    button: [0, 62, 30, 0],
    picked: "photo",
    carried: [5, 14, 65, 14],
    line: 0,
  },
];
const layoutOn = at => LAYOUTS[at % LAYOUTS.length];

const STEPS = [
  ["lift", 420],
  ["carry", 950],
  ["drop", 950],
  ["hold", 900],
];
const DROP = 2;

/** Site Studio in one move: pick up a piece of the page, put it somewhere else, and the rest make room. */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "hold" });
  const layout = layoutOn(lap + (index >= DROP ? 1 : 0));
  const moving = step === "lift" || step === "carry";
  // It's the same piece that lands, before the next one is picked.
  const picked = step === "drop" ? layoutOn(lap).picked : layout.picked;

  const place = name => {
    const at = step === "carry" && name === picked ? layout.carried : layout[name];
    const [left, top, right, bottom] = at;
    return { "--l": left, "--t": top, "--r": right, "--b": bottom };
  };
  const block = name => ({
    className: styles.block,
    style: place(name),
    "data-block": name,
    "data-picked": name === picked || undefined,
  });

  return (
    <Stage mode={mode}>
      <StudioUI className={`${styles.scene} ${inspaceFont}`} data-step={step}>
        <div className={styles.page} data-moving={moving || undefined}>
          <div {...block("photo")}>
            <div>
              <Photo name="blinds" width={760} />
            </div>
          </div>
          <div {...block("words")}>
            <p>
              Room <br />
              to think
            </p>
          </div>
          <div {...block("button")}>
            <p>Book a tour</p>
          </div>
          <i
            className={styles.line}
            style={{ "--at": layoutOn(lap).line }}
            data-shown={step === "carry" || undefined}
          />
          <div className={styles.frame} style={place(picked)}>
            <span>
              <Icon name="grip" size={18} />
            </span>
          </div>
        </div>
      </StudioUI>
    </Stage>
  );
}
