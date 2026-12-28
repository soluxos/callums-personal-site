"use client";

import { useRef, useState } from "react";
import { END, GOLDEN, START, timeAt, wrap } from "./day";
import styles from "./Toy.module.css";
import Wall from "./Wall";

// How long a day takes, in seconds.
const DAY = 48;

/** The whole wall. The day goes by on its own until someone takes hold of it. */
export default function Toy({ mode }) {
  const place = useRef(GOLDEN);
  const slider = useRef(null);
  const clock = useRef(null);
  const [passing, setPassing] = useState(true);
  // Where they've put it, which is only looked at while nothing's moving.
  const [put, setPut] = useState(GOLDEN);

  const show = at => {
    place.current = at;
    const time = timeAt(at);
    if (!slider.current || clock.current.textContent === time) return;
    clock.current.textContent = time;
    slider.current.value = at;
    slider.current.style.setProperty("--at", (at - START) / (END - START));
    slider.current.setAttribute("aria-valuetext", time);
  };

  const advance = dt => {
    if (passing && mode !== "still") show(wrap(place.current + (dt / DAY) * (END - START)));
    return place.current;
  };

  return (
    <Wall mode={mode} advance={advance} place={put}>
      <div className={styles.controls}>
        {mode === "still" ? null : (
          <button
            type="button"
            className={styles.pass}
            aria-label={passing ? "Stop the day" : "Let the day go by"}
            onClick={() => setPassing(!passing)}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {passing ? (
                <path d="M4 3h2.6v10H4zM9.4 3H12v10H9.4z" />
              ) : (
                <path d="M4.5 2.8v10.4L13 8z" />
              )}
            </svg>
          </button>
        )}
        <span ref={clock} className={styles.clock}>
          {timeAt(GOLDEN)}
        </span>
        <input
          ref={slider}
          type="range"
          aria-label="Time of day"
          aria-valuetext={timeAt(GOLDEN)}
          min={START}
          max={END}
          step={0.01}
          defaultValue={GOLDEN}
          className={styles.slider}
          style={{ "--at": (GOLDEN - START) / (END - START) }}
          onChange={event => {
            const at = Number(event.target.value);
            setPassing(false);
            show(at);
            setPut(at);
          }}
        />
      </div>
    </Wall>
  );
}
