"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import { StudioUI, Tile } from "../ui";
import Photo from "./Photo";
import { wrenfieldFont } from "./siteFonts";
import { useUpright } from "./useUpright";
import styles from "./Weekend.module.css";

/** How far the page had got by the end of each day, and what the day is called along the bottom. */
const DAYS = [
  { stage: "layout", name: ["Fri", "day", "evening"] },
  { stage: "plain", name: ["Sat", "urday"] },
  { stage: "branded", name: ["Sun", "day"] },
  { stage: "finished", name: ["Mon", "day", "morning"] },
];

const Mark = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <path d="M3 3h13c8 0 13 5 13 13v13H16C8 29 3 24 3 16Z" fill="currentColor" />
    <path d="M37 37H27c-5 0-8-3-8-8v-9h9c6 0 9 3 9 9Z" fill="var(--apricot)" />
  </svg>
);

const LINKS = ["Our medicines", "Health topics", "Careers"];

/*
 * How much room each letter is given, in ems of the brand's own face. Every day sets its letters in
 * the same places, whatever typeface it has, so a word can change hands halfway through.
 */
const WIDTHS = {
  ...{ H: 0.75, e: 0.551, a: 0.524, l: 0.3, t: 0.393, h: 0.565, ",": 0.245, " ": 0.241 },
  ...{ i: 0.3, n: 0.564, p: 0.597, w: 0.815, o: 0.581, r: 0.385, d: 0.591, s: 0.466 },
};
const TIGHT = 0.042;
const widthOf = letter => WIDTHS[letter] - TIGHT;

/** How wide the same letters are in Times, which are stretched or squeezed a little to fit. */
const TIMES = {
  ...{ H: 0.778, e: 0.444, a: 0.5, l: 0.278, t: 0.333, h: 0.556, ",": 0.25, " ": 0.25 },
  ...{ i: 0.278, n: 0.556, p: 0.556, w: 0.722, o: 0.5, r: 0.444, d: 0.556, s: 0.389 },
};
const fitOf = letter => Math.min(1.06, Math.max(0.9, widthOf(letter) / TIMES[letter]));

/*
 * The page at its two shapes, `across` of its own pixels wide. Each row says where one day ends and
 * the next begins. To start with that's in pixels, or after so many letters of the heading. Once a
 * day is open, the others wait in the margins: those before it from `left`, those after from `right`.
 */
const WIDE = {
  across: 1440,
  side: 72,
  size: 258,
  stripe: 28,
  rows: [
    { is: "top", spread: [330, 648, 1126], left: 14, right: 1368 },
    { is: "line", text: "Health, in", spread: [2, 5, 8], left: 0, right: 1348 },
    { is: "line", text: "plain words", spread: [2, 6, 9], left: 8, right: 1372 },
    { is: "foot", spread: [360, 720, 1080], left: 0, right: 1356 },
  ],
};
const UPRIGHT = {
  across: 390,
  side: 20,
  size: 104,
  stripe: 9,
  rows: [
    { is: "top", spread: [92, 196, 300], left: -1, right: 364 },
    { is: "line", text: "Health,", spread: [1, 3, 5], left: -5, right: 358 },
    { is: "line", text: "in plain", spread: [2, 4, 6], left: -2, right: 366 },
    { is: "line", text: "words", spread: [1, 2, 4], left: -6, right: 360 },
    { is: "foot", spread: [97.5, 195, 292.5], left: -3, right: 363 },
  ],
};

/** Where the three cuts are in a row, on one beat. */
function cutsOf({ is, text, spread, left, right }, { side, size, stripe }, step) {
  if (step === "monday") return [0, 0, 0];
  const open = ["friday", "saturday", "sunday"].indexOf(step);
  if (open >= 0) {
    return [0, 1, 2].map(cut => (cut < open ? left + (cut + 1) * stripe : right + cut * stripe));
  }
  if (is !== "line") return spread;
  return spread.map(
    letters => side + size * [...text].slice(0, letters).reduce((sum, one) => sum + widthOf(one), 0)
  );
}

const STEPS = [
  ["spread", 2300],
  ["friday", 1750],
  ["saturday", 1650],
  ["sunday", 1650],
  ["monday", 3300],
];

/** A box on the layout canvas. */
const Box = ({ type, name, className = "" }) => (
  <div className={`${styles.box} ${className}`}>
    <Tile type={type} />
    <span>{name}</span>
  </div>
);

/** One row of the page, at one stage of being made. */
function Row({ row, stage }) {
  const drawn = stage === "layout";
  switch (row.is) {
    case "top":
      return drawn ? (
        <div className={styles.top}>
          <Box type="image" name="Image" />
          <Box type="row" name="Row for columns" className={styles.links} />
        </div>
      ) : (
        <div className={styles.top}>
          <b>
            <Mark />
            Wrenfield
          </b>
          <div className={styles.links}>
            {LINKS.map(link => (
              <span key={link}>{link}</span>
            ))}
          </div>
        </div>
      );
    case "line":
      return (
        <div className={styles.line}>
          {drawn && row.text === "Health, in" ? <Box type="heading" name="Heading" /> : null}
          <p>
            {[...row.text].map((letter, index) => (
              <span
                key={index}
                style={{ width: `${widthOf(letter)}em`, "--fit": fitOf(letter).toFixed(3) }}
              >
                {letter}
              </span>
            ))}
          </p>
        </div>
      );
    default:
      return drawn ? (
        <div className={styles.foot}>
          <Box type="paragraph" name="Paragraph" className={styles.intro} />
          <Box type="button" name="Button" className={styles.first} />
          <Box type="button" name="Button" className={styles.second} />
        </div>
      ) : (
        <div className={styles.foot}>
          <p className={styles.intro}>
            Clear answers about medicines, conditions and looking after yourself.
          </p>
          <span className={styles.first}>Find a medicine</span>
          <span className={styles.second}>Health topics</span>
        </div>
      );
  }
}

/**
 * One page, cut into the days of the weekend it was made in, and one sentence that runs through all
 * four. Each day in turn opens up to show how far the page had got, and on Monday it's finished.
 *
 * Every row of the page is cut separately. A day slides over the one before it while what's on it
 * slides back to stay where it was, so only the edge appears to move.
 */
export default function Weekend({ mode }) {
  const [scene, upright] = useUpright();
  const step = useSequence(STEPS, { mode, rest: "spread" });
  const page = upright ? UPRIGHT : WIDE;
  const last = page.rows.length - 1;
  // The day that has the page to itself, or -1 when they share it.
  const open = DAYS.findIndex((_, day) => STEPS[day + 1][0] === step);
  const lines = page.rows.filter(({ is }) => is === "line");
  const foot = [0, ...cutsOf(page.rows[last], page, step)];

  return (
    <Stage mode={mode}>
      <StudioUI
        ref={scene}
        className={`${styles.scene} ${wrenfieldFont}`}
        data-step={step}
        style={{ "--across": page.across, "--side": page.side, "--size": page.size }}
      >
        {page.rows.map((row, place) => {
          const cuts = [0, ...cutsOf(row, page, step)];
          const above = row.is === "foot" ? lines.length : Math.max(0, lines.indexOf(row));
          return (
            <div
              key={place}
              className={styles.row}
              data-is={row.is}
              data-last={row === lines.at(-1) || undefined}
              style={{ "--above": above, "--i": place }}
            >
              {DAYS.map(({ stage }, day) => (
                <div
                  key={stage}
                  className={styles.day}
                  data-stage={stage}
                  style={{ "--from": cuts[day] }}
                >
                  <div>
                    {stage === "branded" ? (
                      <div className={styles.whole}>
                        <i />
                        <i />
                      </div>
                    ) : null}
                    {stage === "finished" ? (
                      <div className={styles.whole}>
                        <Photo name="flowers" width={1600} />
                      </div>
                    ) : null}
                    <Row row={row} stage={stage} />
                  </div>
                </div>
              ))}
            </div>
          );
        })}
        <div className={styles.days} style={{ "--i": last }}>
          {DAYS.map(({ name: [short, rest, time] }, day) => (
            <div
              key={short}
              className={styles.name}
              style={{ "--from": foot[day] }}
              data-shut={(open >= 0 && open !== day) || undefined}
            >
              <span data-open={open === day || undefined}>
                {short}
                <i>
                  {rest}
                  {time ? ` ${time}` : null}
                </i>
              </span>
            </div>
          ))}
        </div>
      </StudioUI>
    </Stage>
  );
}
