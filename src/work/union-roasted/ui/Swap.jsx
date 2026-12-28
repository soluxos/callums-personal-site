"use client";

import { useState } from "react";
import styles from "./ui.module.css";

/**
 * Whatever's inside comes in when `on` changes, as what was there goes out.
 *
 * move  "rise" comes up from below, for words. "open" is drawn across from the side, for pictures.
 */
export function Swap({ on, move = "rise", children }) {
  const [{ now, was, count }, setShown] = useState({ now: { on, children }, count: 0 });
  if (on !== now.on) setShown({ now: { on, children }, was: now, count: count + 1 });
  return (
    <span className={styles.swap} data-move={move}>
      {was ? (
        <span
          key={count - 1}
          data-old=""
          aria-hidden="true"
          onAnimationEnd={() => setShown(shown => ({ ...shown, was: undefined }))}
        >
          {was.children}
        </span>
      ) : null}
      <span key={count} data-new={count > 0 || undefined}>
        {children}
      </span>
    </span>
  );
}
