"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Laptop.module.css";

// A page on a slow connection, one piece after another.
const STEPS = [
  ["press", 260],
  ["blank", 900],
  ["sky", 700],
  ["title", 800],
  ["rule", 600],
  ["count", 2600],
];
const at = step => STEPS.findIndex(([name]) => name === step);

const ROWS = [13, 13, 12, 11];
const VISITS = 41;

const Digits = ({ visits }) => (
  <div className={styles.counter}>
    {[...String(visits).padStart(6, "0")].map((digit, index) => (
      <span key={index}>
        <i key={digit}>{digit}</i>
      </span>
    ))}
  </div>
);

/** An old laptop, with a page on it like the ones people made then. It reloads, and that's one more visit. */
export default function Laptop({ mode }) {
  const { index, lap } = useLoop(STEPS, { mode, rest: "count" });
  // At rest it's all there, and until the button has been pressed so is what was there before.
  const has = step => index <= at("press") || index >= at(step) || undefined;

  return (
    <Stage mode={mode}>
      <div className={styles.laptop}>
        <div className={styles.lid}>
          <div className={styles.screen}>
            <div className={styles.bar}>
              <b data-pressed={index === at("press") || undefined}>
                <svg viewBox="0 0 12 12">
                  <path d="M10 6a4 4 0 1 1-1.2-2.85" />
                  <path d="M10.2 1v2.6H7.6" />
                </svg>
              </b>
              <span>my-website/index.html</span>
            </div>
            <div className={styles.page} data-fresh={index === at("press") || undefined}>
              <div
                className={styles.sky}
                data-on={has("sky")}
                data-coming={index === at("sky") || undefined}
              />
              <p
                className={styles.title}
                data-on={has("title") || index === at("press") || undefined}
              >
                {[..."Welcome!"].map((letter, nth) => (
                  <span key={nth} style={{ "--nth": nth }}>
                    {letter}
                  </span>
                ))}
              </p>
              <div
                className={styles.rule}
                data-on={has("rule") || index === at("press") || undefined}
              />
              <div
                className={styles.visits}
                data-on={has("count") || index === at("press") || undefined}
              >
                <Digits visits={VISITS + lap + (index >= at("blank") ? 1 : 0)} />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.hinge} />
        <div className={styles.base}>
          <div className={styles.deck}>
            <div className={styles.keys}>
              {ROWS.map((count, row) => (
                <div key={row}>
                  {Array.from({ length: count }, (_, key) => (
                    <i key={key} />
                  ))}
                </div>
              ))}
              <div>
                <i />
                <i />
                <i className={styles.space} />
                <i />
                <i />
              </div>
            </div>
            <div className={styles.pad} />
          </div>
        </div>
        <div className={styles.lip} />
      </div>
    </Stage>
  );
}
