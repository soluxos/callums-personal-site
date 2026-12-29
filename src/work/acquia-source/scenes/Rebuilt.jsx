"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Button, Icon, loose, Outline, Select, SourceUI, Tag } from "../ui";
import styles from "./Rebuilt.module.css";

// The page's own rows. Each has two parts that were custom, and become GEL's in turn.
const ROWS = [
  ["edit · Signal UK", "59m ago · Signal Relaunch"],
  ["publish · Signal UK", "2h ago · Signal BAU"],
  ["delete · Signal UK", "4h ago · Signal Platform"],
  ["edit · Brand Assets", "6h ago · Signal DAM Ops"],
  ["publish · Signal UK", "7h ago · Signal BAU"],
  ["edit · Signal UK", "9h ago · Signal Relaunch"],
];
const PARTS = ROWS.length * 2;

const STEPS = [
  ["done", 600],
  ["off", 520],
  ["on", 1250],
  ...Array.from({ length: PARTS }, () => ["swap", 300]),
  ["done", 2000],
];
const SWAPS = 3;

// GEL components on the page, before and after.
const BEFORE = 2;
const AFTER = 60;

/** Something that was custom, and is a GEL component once it's `fixed`. */
const Part = ({ now, shown, fixed, children }) => (
  <span className={styles.part} data-fixed={fixed || undefined} data-shown={shown || undefined}>
    {children}
    <Outline kind="custom" shown={shown && !fixed} />
    <Outline name={now} shown={shown && fixed} />
  </span>
);

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Two digits that roll round. The first one isn't there until it's needed. */
const Count = ({ value }) => {
  const [tens, ones] = [Math.floor(value / 10), value % 10];
  return (
    <strong className={styles.count} data-short={!tens || undefined}>
      {[tens, ones].map((digit, column) => (
        <span key={column}>
          <i style={{ "--digit": digit }}>
            {DIGITS.map(each => (
              <em key={each}>{each}</em>
            ))}
          </i>
        </span>
      ))}
    </strong>
  );
};

/**
 * One page of the prototype, which never moves. The designer tools show what it's made of, and one
 * part after another turns from custom to GEL while the number goes up.
 */
export default function Rebuilt({ mode }) {
  const { step, index } = useLoop(STEPS, { mode, rest: "done" });
  const shown = step !== "off";
  // How many parts have changed so far. While it can't be seen, they all change back.
  const changed = index < 0 || step === "done" ? PARTS : Math.max(0, index - SWAPS + 1);
  const count = Math.round(BEFORE + ((AFTER - BEFORE) * changed) / PARTS);

  return (
    <Stage mode={mode}>
      <SourceUI className={styles.scene} data-step={step}>
        <div className={`${styles.tally} ${loose}`} data-shown={shown || undefined}>
          <Count value={count} />
          <p>
            <i />
            GEL components
          </p>
        </div>

        <div className={styles.page}>
          <div className={styles.heading}>
            <h3>Activity</h3>
            <Icon name="info" size={16} />
            <p>Org-wide AI activity.</p>
            <Outline kind="custom" name="PageHeading" shown={shown} />
          </div>
          <div className={styles.filters}>
            <span className={styles.part} data-fixed="" data-shown={shown || undefined}>
              <Select label="User" value="All users" />
              <Outline name="GelSelect" shown={shown} />
            </span>
            <span className={styles.part} data-fixed="" data-shown={shown || undefined}>
              <Select label="Mechanism" value="All mechanisms" />
              <Outline name="GelSelect" shown={shown} />
            </span>
          </div>
          <ul className={styles.table}>
            {ROWS.map(([action, rest], row) => (
              <li key={rest}>
                <div>
                  <p>
                    <b>Wendy Cho</b>
                    <i> · </i>
                    {action}
                  </p>
                  <small>{rest}</small>
                </div>
                <Part now="GelTag" shown={shown} fixed={changed > row * 2}>
                  <Tag tone="blue">AI action</Tag>
                </Part>
                <Part now="GelButton" shown={shown} fixed={changed > row * 2 + 1}>
                  <Button variant="outline" size="small">
                    View
                  </Button>
                </Part>
              </li>
            ))}
          </ul>
        </div>
      </SourceUI>
    </Stage>
  );
}
