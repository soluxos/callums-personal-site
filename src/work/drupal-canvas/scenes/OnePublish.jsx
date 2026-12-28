"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import { Button, CanvasUI, Cursor, Icon, Toolbar } from "../ui";
import styles from "./OnePublish.module.css";

const STEPS = [
  ["wall", 2900],
  ["match", 1500],
  ["fold", 1450],
  ["lift", 1200],
  ["drop", 820],
  ["press", 220],
  ["published", 1700],
];

/*
 * The same button, from a lot of different files. Each has one or two things wrong with it, in the
 * library's own design pixels. The right one is 68 by 28, #0090ff, 4 round the corners, 12 on 550.
 */
const WRONG = [
  { fill: "#0062b8", radius: 0 },
  { fill: "#2f7df6", radius: 14 },
  { fill: "var(--color-card)", edge: "#0d74ce", ink: "#0d74ce" },
  { fill: "#0090ff", size: 13.5, weight: 800 },
  { fill: "#4c6ef5", radius: 9 },
  { fill: "#0a4fb0", size: 10, weight: 500 },
  { fill: "#1f6bff", radius: 7, icon: "up" },
  { fill: "#3aa5ff", size: 15, weight: 400, height: 31 },
  { fill: "#0b5cad", radius: 2, text: "PUBLISH", size: 10, weight: 700, tracking: 0.08 },
  { fill: "#d5efff", ink: "#0d74ce", radius: 6 },
  { fill: "#12a594", radius: 5 },
  { fill: "#2563eb", height: 23, width: 60 },
  { fill: "#0090ff", after: "chevron" },
  { fill: "#ffffff", edge: "#b9bbc6", ink: "#1c2024", radius: 5 },
  { fill: "#0078d4", radius: 1, weight: 700, font: "Arial, Helvetica, sans-serif", size: 12.5 },
  { fill: "#5b9bf8", radius: 14, weight: 700, height: 26 },
  { fill: "#0050b3", radius: 4, icon: "check" },
  { fill: "#0090ff", faded: true },
  { fill: "#1c2024", radius: 6 },
  { fill: "#3b82f6", radius: 11, size: 14, weight: 600, height: 31 },
  { fill: "var(--color-card)", edge: "#4c6ef5", ink: "#4c6ef5", radius: 14, weight: 600 },
  { fill: "#0084ea", size: 12, width: 58, height: 30, radius: 3 },
  { fill: "#1d4ed8", radius: 8, after: "up" },
  { fill: "#0090ff", weight: 400, size: 11, height: 25, radius: 0 },
  { fill: "#006fe6", radius: 5, text: "publish", size: 13 },
  { fill: "#30a46c", radius: 4 },
  { fill: "#2a86ff", size: 12, weight: 800, radius: 0 },
  { fill: "#0b3f86", radius: 14 },
  { fill: "#0090ff", icon: "plus", radius: 8 },
  { fill: "#6aa9ff", weight: 550, radius: 3 },
];

/** Wide, five to a row. Upright, two. Each knows its place in both. */
const CELLS = Array.from({ length: 50 }, (_, index) => ({
  look: WRONG[(index + Math.floor(index / WRONG.length) * 4) % WRONG.length],
  place: {
    "--wide-x": (index % 5) - 2,
    "--wide-row": Math.floor(index / 5),
    "--upright-x": (index % 2) - 0.5,
    "--upright-row": Math.floor(index / 2),
  },
}));

function Wrong({ look }) {
  const { text = "Publish", icon, after, faded, tracking = 0, ...rest } = look;
  return (
    <span
      className={styles.wrong}
      data-faded={faded}
      style={{
        "--fill": rest.fill,
        "--ink": rest.ink,
        "--edge": rest.edge,
        "--radius": rest.radius,
        "--width": rest.width,
        "--height": rest.height,
        "--size": rest.size,
        fontFamily: rest.font,
        fontWeight: rest.weight,
        letterSpacing: tracking ? `${tracking}em` : undefined,
      }}
    >
      {icon ? <Icon name={icon} size={13} /> : null}
      {text}
      {after ? <Icon name={after} size={13} /> : null}
    </span>
  );
}

/** Every version of one button, until there's only the one, in the place it's for. */
export default function OnePublish({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "wall" });
  const landed = step === "press" || step === "published";

  return (
    <Stage mode={mode}>
      <CanvasUI className={styles.scene} data-step={step}>
        {CELLS.map(({ look, place }, index) => (
          <div key={index} className={styles.cell} style={place}>
            <div>
              <Wrong look={look} />
              <Button className={styles.right}>Publish</Button>
            </div>
          </div>
        ))}

        {/* It stays as it was left until the wall has covered for it. */}
        <div className={styles.bar} data-landed={landed || undefined}>
          <Toolbar
            title="Homepage"
            pressed={step === "press"}
            published={step === "published" || step === "wall"}
          />
        </div>
        <div className={styles.one}>
          <Button>Publish</Button>
        </div>
        <div data-px="" className={styles.cursor}>
          <Cursor
            x={step === "press" || step === "drop" ? 5 : 62}
            y={step === "press" || step === "drop" ? 3 : 96}
            pressed={step === "press"}
            hidden={step !== "drop" && step !== "press"}
          />
        </div>
      </CanvasUI>
    </Stage>
  );
}
