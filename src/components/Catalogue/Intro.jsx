"use client";

import { useStage } from "@/components/Stage/useStage";
import styles from "./Intro.module.css";
import { useCursor } from "./useCursor";

const HELLO = ["Hey,", "I’m"];
const ARROW = "M1.5 1.5 7.9 17.4 10.6 10.6 17.4 7.9Z";

/**
 * The first card in the grid. The name is on a cursor, the way a designer's is in the tools they
 * work in. When it's this card's turn it goes and does some work on the card beside it, or if that isn't
 * in view, goes round the letters. Point at it, and it's yours.
 */
export default function Intro() {
  const { ref, mode, handlers, onLap } = useStage({ turns: true });
  useCursor(ref, mode, onLap);

  return (
    <div ref={ref} className={styles.card} {...handlers}>
      <h1 className="sr-only">Hey, I&rsquo;m Callum.</h1>
      <div className={styles.scene} data-part="scene" aria-hidden="true">
        <div className={styles.hello}>
          {HELLO.map(word => (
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
            Callum
          </span>
        </div>
      </div>
      <div className={styles.about} data-part="about">
        <p>
          I&rsquo;m a product designer and design engineer, leading design on Acquia&nbsp;AI and
          Acquia&nbsp;Source.
        </p>
        <p>
          I&rsquo;ve spent over ten years designing and building B2B products, mostly tools for
          building websites.
        </p>
      </div>
    </div>
  );
}
