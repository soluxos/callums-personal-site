"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import { Counts, Cursor, DEVICES, EvenUI, Icon, Outline, Segmented } from "../ui";
import styles from "./Devices.module.css";
import Photo from "./Photo";

const STEPS = [
  ["to-desktop", 800],
  ["desktop", 750],
  ["desktop-found", 2100],
  ["to-tablet", 800],
  ["tablet", 750],
  ["tablet-found", 2100],
  ["to-mobile", 800],
  ["mobile", 750],
  ["mobile-found", 3000],
];

/* What's wrong at each size: [high, medium, low], and where. The first one has its name showing. */
const FOUND = {
  desktop: { counts: [1, 1, 0], ids: ["round", "card"] },
  tablet: { counts: [2, 1, 0], ids: ["round", "note", "card"] },
  mobile: { counts: [3, 1, 0], ids: ["heading", "round", "note", "order"] },
};
const ISSUES = {
  round: ["high", "a.btn · border-radius: 7px"],
  card: ["medium"],
  note: ["high"],
  heading: ["high", "h1 · font-size: 45px"],
  order: ["medium"],
};
const PLACES = { desktop: 0, tablet: 2, mobile: 3 };

/* Each word's width, and where it goes when the heading takes one line, two and three, in ems. */
const WIDTHS = { Milk: 1.843, from: 2.117, the: 1.412, field: 1.895, next: 1.91, door: 2.108 };
const SPACE = 0.23;
const PLACED = Object.keys(WIDTHS).map(word => ({ word, at: [] }));
for (const breaks of [[6], [3, 3], [2, 2, 2]]) {
  let next = 0;
  breaks.forEach((count, line) => {
    const words = PLACED.slice(next, (next += count));
    const whole = words.reduce((sum, { word }) => sum + WIDTHS[word] + SPACE, -SPACE);
    let x = -whole / 2;
    for (const { word, at } of words) {
      at.push([x, line]);
      x += WIDTHS[word] + SPACE;
    }
  });
}

/*
 * A word that changes line fades out of one and into the other, so nothing slides over anything else.
 * There's one of it for each line it's ever on. While it can't be seen, it waits where it's needed next:
 * --x4 is that for a phone, where the widest page has two lines as well.
 */
const WORDS = PLACED.flatMap(({ word, at }) =>
  [...new Set(at.map(([, line]) => line))].map(line => {
    const next = places => places.map(place => at[place]).find(place => place[1] === line)?.[0];
    const [first, second, third] = [next([0, 1, 2]), next([1, 2, 0]), next([2, 0, 1])];
    return {
      word,
      line,
      style: {
        "--line": line,
        "--x1": `${first}em`,
        "--x2": `${second}em`,
        "--x3": `${third}em`,
        "--x4": `${next([2, 1]) ?? third}em`,
        ...Object.fromEntries(at.map((place, index) => [`--on${index + 1}`, +(place[1] === line)])),
      },
    };
  })
);

const WALKS = [
  ["The bottom field", "field"],
  ["Down by the river", "marsh"],
  ["Azaleas in May", "azaleas"],
];

/**
 * One result, held still. Pressing another device changes how wide it is, which puts its words on
 * more lines, and what's wrong with it.
 */
export default function Devices({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "mobile-found" });
  const [, going, device] = step.match(/^(to-)?(\w+)/);
  // Until it's pressed, it's the size before.
  const sizes = Object.keys(PLACES);
  const size = going ? sizes[(sizes.indexOf(device) + 2) % 3] : device;
  const found = step.endsWith("-found") || Boolean(going);
  const { counts, ids } = FOUND[size];

  const mark = (id, side) => {
    const [level, tag] = ISSUES[id];
    const order = ids.indexOf(id);
    return (
      <Outline
        level={level}
        number={order < 0 ? null : order + 1}
        tag={tag}
        side={side}
        index={Math.max(0, order)}
        state={!found || order < 0 ? undefined : order ? "marked" : "selected"}
      />
    );
  };

  return (
    <Stage mode={mode}>
      <EvenUI data-legible="" className={styles.scene} data-step={step} data-size={size}>
        <div className={styles.toolbar}>
          <Segmented compact options={DEVICES} active={PLACES[size]} />
          <div data-shown={found || undefined}>
            <Counts counts={counts} />
          </div>
        </div>

        <div className={styles.frame}>
          <header>
            <span className={styles.left}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.address}>
              <Icon name="globe" size={13} />
              localhost:4321
            </span>
            <span className={styles.right}>
              {sizes.map(name => (
                <span key={name} data-shown={name === size || undefined}>
                  {DEVICES[PLACES[name]].size}
                </span>
              ))}
            </span>
          </header>

          <div className={styles.page}>
            <nav>
              <b className={styles.left}>Lower Farm</b>
              <p>
                <span>Milk</span>
                <span>Butter</span>
                <span>Visit</span>
              </p>
              <span className={styles.right}>
                <span className={styles.order}>
                  Order
                  {mark("order", "right")}
                </span>
              </span>
            </nav>
            <div className={styles.photo}>
              <Photo name="cows" width={540} />
            </div>
            <h3>
              {WORDS.map(({ word, line, style }) => (
                <span key={word + line} style={style}>
                  {word}
                </span>
              ))}
              <div>{mark("heading", "middle")}</div>
            </h3>
            <div className={styles.note}>
              <span>Bottled at six.</span>
              <span>On your step by eight.</span>
              <span>On your step by eight.</span>
              {mark("note", "middle")}
            </div>
            <span className={styles.round}>
              Start a round
              {mark("round", "middle")}
            </span>
            <div className={styles.walks}>
              {WALKS.map(([name, photo], index) => (
                <figure key={name}>
                  <div>
                    <Photo name={photo} width={170} />
                  </div>
                  <figcaption>{name}</figcaption>
                  {index === 1 ? mark("card") : null}
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.hand} data-place={PLACES[device]}>
          <Cursor x={0} y={0} />
        </div>
      </EvenUI>
    </Stage>
  );
}
