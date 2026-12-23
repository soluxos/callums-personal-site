"use client";

import { useStage } from "@/components/Stage/useStage";
import styles from "./Greeting.module.css";
import { useCursor } from "./useCursor";

const ARROW = "M1.5 1.5 7.9 17.4 10.6 10.6 17.4 7.9Z";

/**
 * A few very large letters, and a name on a cursor, the way a designer's is in the tools they work in.
 * The letters get heavier near it, and it becomes yours when you point at the card.
 *
 * lines   the letters, a word to a line
 * route   the way it takes round them by itself. See useCursor.
 * shape   "card", or "page" when it's all there is on the page
 * turns   whether it takes turns at playing with the other cards
 */
export default function Greeting({ lines, route, name, shape = "card", turns, children }) {
  const { ref, mode, handlers, onLap } = useStage(turns ? { turns } : { autoplay: true });
  useCursor(ref, { mode, route, onLap });

  return (
    <div ref={ref} className={styles.card} data-shape={shape} {...handlers}>
      <div className={styles.scene} data-part="scene" aria-hidden="true">
        <div className={styles.hello}>
          {lines.map(word => (
            <div key={word}>
              {[...word].map((letter, index) => (
                <span key={index} data-part="letter">
                  {letter}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.cursor} data-part="cursor">
          <svg viewBox="0 0 19 19" className={styles.arrow}>
            <path d={ARROW} className={styles.rim} />
            <path d={ARROW} />
          </svg>
          <span className={styles.name} data-part="name">
            {name}
          </span>
        </div>
      </div>
      <div className={styles.about} data-part="about">
        {children}
      </div>
    </div>
  );
}
