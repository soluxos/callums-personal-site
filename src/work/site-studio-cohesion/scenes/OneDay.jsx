"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { StudioUI } from "../ui";
import styles from "./OneDay.module.css";
import { ProspectPage, PROSPECTS } from "./prospects";
import { useUpright } from "./useUpright";

/*
 * Each beat: how long it lasts, what time it is by the end of it, which page the camera is on, how
 * far down that page it has scrolled, and how many sections of each page are done.
 */
const BEATS = [
  { name: "night", ms: 900, hour: 8.5, page: 0, down: 0, done: [0, 0, 0, 0] },
  { name: "dawn", ms: 700, hour: 9, page: 0, down: 0, done: [0, 0, 0, 0] },
  { name: "first", ms: 750, hour: 9.6, page: 0, down: 0, done: [1, 0, 0, 0] },
  { name: "second", ms: 700, hour: 10.2, page: 0, down: 150, done: [2, 0, 0, 0] },
  { name: "third", ms: 700, hour: 10.8, page: 0, down: 400, done: [3, 0, 0, 0] },
  { name: "fourth", ms: 850, hour: 11.4, page: 0, down: 480, done: [4, 0, 0, 0] },
  { name: "pageTwo", ms: 1150, hour: 12.7, page: 1, down: 60, done: [4, 4, 0, 0] },
  { name: "pageThree", ms: 1150, hour: 14.2, page: 2, down: 240, done: [4, 4, 4, 0] },
  { name: "pageFour", ms: 1150, hour: 15.6, page: 3, down: 60, done: [4, 4, 4, 4] },
  { name: "whole", ms: 3000, hour: 17.4, page: "all", down: 0, done: [4, 4, 4, 4] },
];

/*
 * Upright, the camera is close to one page at a time, so there's always something on it already.
 * `share` is how far down the page it has scrolled, out of as far as it goes.
 */
const UPRIGHT = [
  { name: "night", ms: 900, hour: 8.5, page: 0, share: 0, done: [2, 0, 0, 0] },
  { name: "dawn", ms: 650, hour: 9, page: 0, share: 0, done: [3, 0, 0, 0] },
  { name: "first", ms: 750, hour: 9.8, page: 0, share: 0.35, done: [4, 0, 0, 0] },
  { name: "second", ms: 950, hour: 11, page: 0, share: 1, done: [4, 0, 0, 0] },
  { name: "pageTwo", ms: 1250, hour: 12.6, page: 1, share: 0.3, done: [4, 4, 0, 0] },
  { name: "pageThree", ms: 1250, hour: 14.2, page: 2, share: 0.5, done: [4, 4, 4, 0] },
  { name: "pageFour", ms: 1250, hour: 15.6, page: 3, share: 0.7, done: [4, 4, 4, 4] },
  { name: "whole", ms: 3000, hour: 17.4, page: "all", share: 0, done: [4, 4, 4, 4] },
];

const stepsOf = beats => beats.map(({ name, ms }) => [name, ms]);
const STEPS = stepsOf(BEATS);
const UPRIGHT_STEPS = stepsOf(UPRIGHT);

/** How many hours of ruler there are to a day. The night in between is cut short. */
const DAY = 10;
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17];

/** Whole sites going up in a day each, for one prospect after another. */
export default function OneDay({ mode }) {
  const [scene, upright] = useUpright();
  const beats = upright ? UPRIGHT : BEATS;
  const { index, lap } = useLoop(upright ? UPRIGHT_STEPS : STEPS, { mode, rest: "whole" });
  const done = beats.at(-1);
  const beat = beats[index] ?? done;
  // Which day it is. Each day has its own site, and they never come back round the same way.
  const today = index < 0 ? lap : lap + 1;
  const sun = Math.max(-1, Math.min(1, (beat.hour - 13.2) / 4.2));

  return (
    <Stage mode={mode}>
      <StudioUI
        ref={scene}
        className={styles.scene}
        style={{ "--sun": sun, "--beat": `${beat.ms}ms` }}
        data-night={beat.name === "night" || undefined}
      >
        <div className={styles.morning} />
        <div className={styles.evening} />
        <div className={styles.dark} />

        {[today - 1, today, today + 1].map(day => {
          const prospect = PROSPECTS[(day + 3) % 3];
          const on = day === today ? beat : day < today ? done : beats[0];
          return (
            <div
              key={day}
              className={styles.site}
              data-when={day === today ? "today" : day < today ? "gone" : "next"}
            >
              <div
                className={styles.world}
                data-page={on.page}
                data-quick={on.name.startsWith("page") || undefined}
                data-live={(day === today && index > 1) || undefined}
                style={{ "--down": on.down, "--share": on.share }}
              >
                {on.done.map((down, page) => (
                  <div key={page} className={styles.sheet} style={{ "--n": page }}>
                    <ProspectPage prospect={prospect} page={page} down={down} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div className={styles.clock}>
          <div className={styles.ruler} style={{ "--now": today * DAY + beat.hour - 9 }}>
            {[today - 1, today, today + 1].map(day => (
              <ol key={day} style={{ "--day": day * DAY }}>
                {HOURS.map(hour => (
                  <li key={hour} style={{ "--h": hour - 9 }}>
                    {hour}:00
                  </li>
                ))}
              </ol>
            ))}
          </div>
          <i className={styles.now} />
        </div>
      </StudioUI>
    </Stage>
  );
}
