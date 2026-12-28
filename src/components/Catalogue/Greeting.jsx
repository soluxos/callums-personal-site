"use client";

import NameCursor from "@/components/Stage/NameCursor";
import { useStage } from "@/components/Stage/useStage";
import styles from "./Greeting.module.css";
import { useCursor } from "./useCursor";

/**
 * A few words, and a name on a cursor, the way a designer's is in the tools they work in.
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
                  {letter === " " ? "\u00a0" : letter}
                </span>
              ))}
            </div>
          ))}
        </div>
        <NameCursor name={name} className={styles.cursor} />
      </div>
      <div className={styles.about} data-part="about">
        {children}
      </div>
    </div>
  );
}
