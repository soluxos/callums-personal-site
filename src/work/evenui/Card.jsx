"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { EvenUI, Icon } from "./ui";

// Three of the same thing, and one that isn't quite. `was` and `now` are what EvenUI says about it.
const BUTTONS = {
  kind: "buttons",
  items: ["Start free", "Book a demo", "See pricing"],
  what: "radius",
  was: "29px",
  now: "10px",
};
const PLANS = {
  kind: "plans",
  items: [
    ["Starter", "$0"],
    ["Team", "$12"],
    ["Business", "$24"],
  ],
  what: "gap",
  was: "38px",
  now: "12px",
};
const SWITCHES = {
  kind: "switches",
  items: ["Email", "Mentions", "Weekly digest"],
  what: "colour",
  was: "#14b8a6",
  now: "#22c55e",
};
const SETS = [BUTTONS, PLANS, SWITCHES];

const STEPS = [
  ["fix", 1500],
  ["next", 700],
  ["scan", 1050],
  ["found", 2500],
];

function Item({ kind, item }) {
  if (kind === "buttons") return <span className={styles.button}>{item}</span>;
  if (kind === "plans") {
    return (
      <span className={styles.plan}>
        {item[0]}
        <b>{item[1]}</b>
      </span>
    );
  }
  return (
    <span className={styles.setting}>
      {item}
      <i />
    </span>
  );
}

function Finding({ what, was, now, fixed }) {
  const swatch = colour => (colour[0] === "#" ? <i style={{ background: colour }} /> : null);
  return (
    <div className={styles.finding}>
      <b>
        <span>1</span>
        <Icon name="check" size={15} />
      </b>
      <p>
        {what}
        <s>
          {swatch(was)}
          {was}
        </s>
        <Icon name="arrow" size={13} />
        <em>
          {swatch(now)}
          {now}
        </em>
      </p>
    </div>
  );
}

/** Spot the odd one out. EvenUI does, says exactly what's wrong with it, and then they're even. */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "found" });
  const current = lap + (index >= 1 ? 1 : 0);

  return (
    <Stage mode={mode}>
      <EvenUI className={styles.scene}>
        <div className={styles.page}>
          {[current - 1, current]
            .filter(n => n >= 0)
            .map(n => {
              const { kind, items, ...finding } = SETS[n % SETS.length];
              const state = n < current ? "gone" : step;
              return (
                <div
                  key={n}
                  className={styles.set}
                  data-kind={kind}
                  data-state={state}
                  data-first={n === 0 || undefined}
                >
                  {items.map((item, place) => (
                    <div key={place} className={styles.item} style={{ "--place": place }}>
                      <Item kind={kind} item={item} />
                    </div>
                  ))}
                  <Finding {...finding} />
                </div>
              );
            })}
        </div>
        <div className={styles.scan} data-active={step === "scan" || undefined} />
      </EvenUI>
    </Stage>
  );
}
