"use client";

import { useContext, useEffect, useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { LapContext } from "@/components/Stage/turns";
import styles from "./Card.module.css";
import { END, GOLDEN, START, timeAt, wrap } from "./day";
import Wall from "./Wall";

// How long a day takes, in seconds.
const DAY = 13;
const ease = t => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

/** A patch of wall, late in the afternoon. When it's its turn a whole day goes by, and it's afternoon again. */
export default function Card({ mode }) {
  const onLap = useContext(LapContext);
  const clock = useRef(null);
  // How far through that day it is, from 0 to 1, or nothing while it stays where it is.
  const gone = useRef(null);
  const playing = mode === "play";
  const wanted = useRef(playing);
  useEffect(() => {
    wanted.current = playing;
  }, [playing]);

  const advance = dt => {
    if (gone.current === null && wanted.current) gone.current = 0;
    if (gone.current === null) return GOLDEN;
    gone.current = Math.min(1, gone.current + dt / DAY);
    const place = wrap(GOLDEN + ease(gone.current) * (END - START));
    if (gone.current === 1) {
      gone.current = null;
      onLap?.();
    }
    if (clock.current) clock.current.textContent = timeAt(place);
    return place;
  };

  return (
    <Stage mode={mode}>
      <div className={styles.frame}>
        <Wall mode={mode} advance={advance}>
          <span ref={clock} className={styles.clock}>
            {timeAt(GOLDEN)}
          </span>
        </Wall>
      </div>
    </Stage>
  );
}
