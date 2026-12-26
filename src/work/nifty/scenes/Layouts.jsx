"use client";

import { useEffect, useId, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { Layout, LAYOUTS, NiftyUI } from "../ui";
import styles from "./Layouts.module.css";

// It goes round them in jumps, so that each is nothing like the last. Seven and thirty share nothing, so
// it gets to them all.
const JUMP = 7;

/** One page, and thirty ways to lay it out. Pick any, and everything on the page finds its new place. */
export default function Layouts({ mode }) {
  const group = useId();
  const [number, setNumber] = useState(0);
  const [taken, setTaken] = useState(false);
  const itself = mode === "play" && !taken;

  useEffect(() => {
    if (!itself) return;
    const timer = setTimeout(() => setNumber(n => (n + JUMP) % LAYOUTS.length), 1900);
    return () => clearTimeout(timer);
  }, [itself, number]);

  return (
    <Stage mode={mode}>
      <NiftyUI
        className={styles.scene}
        onFocusCapture={event => event.target.matches(":focus-visible") && setTaken(true)}
      >
        <div className={styles.page}>
          <Layout number={number} />
        </div>
        <fieldset className={styles.picker}>
          <legend className="sr-only">Layout</legend>
          {LAYOUTS.map((_, index) => (
            <label key={index} className={styles.option}>
              <input
                type="radio"
                name={group}
                aria-label={`Layout ${index + 1} of ${LAYOUTS.length}`}
                checked={index === number}
                onChange={() => {
                  setTaken(true);
                  setNumber(index);
                }}
              />
              <Layout number={index} plain />
            </label>
          ))}
        </fieldset>
      </NiftyUI>
    </Stage>
  );
}
