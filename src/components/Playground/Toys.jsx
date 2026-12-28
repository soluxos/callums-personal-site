"use client";

import WorkCard from "@/components/WorkCard/WorkCard";
import { toys } from "@/playground/registry";
import styles from "./Playground.module.css";

/** Cards for everything in the Playground, or for the two that come `after` one of them. */
export default function Toys({ after }) {
  const from = toys.findIndex(({ slug }) => slug === after);
  const shown = after ? [1, 2].map(step => toys[(from + step) % toys.length]) : toys;
  return (
    <div className={styles.toys}>
      {shown.map(({ slug, title, meta, href, object, wide, Card }) => (
        <div key={slug} className={styles.toy} data-wide={(!after && wide) || undefined}>
          <WorkCard {...{ slug, title, meta, href, object, Card }} />
        </div>
      ))}
    </div>
  );
}
