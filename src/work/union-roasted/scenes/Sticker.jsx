"use client";

import { useState } from "react";
import { BagLabel } from "../ui";
import styles from "./Sticker.module.css";

/** A label, and its corner, which turns up. */
function Label({ coffee }) {
  return (
    <>
      <div className={styles.face}>
        <BagLabel coffee={coffee} />
      </div>
      <div className={styles.corner}>
        <i />
      </div>
    </>
  );
}

/** The label on a bag. Give it another coffee and it peels off, and the new one is pressed on. */
export default function Sticker({ coffee }) {
  const [{ now, was, count }, setShown] = useState({ now: coffee, was: null, count: 0 });
  if (coffee !== now) setShown({ now: coffee, was: now, count: count + 1 });
  return (
    <>
      <div key={count} className={styles.sticker} data-new={count > 0 || undefined}>
        <Label coffee={now} />
      </div>
      {was ? (
        <div key={count - 1} className={styles.sticker} data-old="">
          <Label coffee={was} />
        </div>
      ) : null}
    </>
  );
}
