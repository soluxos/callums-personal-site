"use client";

import { useEffect, useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { StudioUI } from "../ui";
import styles from "./OneDay.module.css";
import { ProspectPage, PROSPECTS } from "./prospects";

const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17];
const PAGES = [0, 1, 2];
/** Every page has four sections, so one goes down every forty minutes. */
const EACH = 4;
const SECTIONS = PAGES.length * EACH;
const LAND = 500;

const STEPS = [
  ["night", 1250],
  ...Array.from({ length: SECTIONS }, (_, index) => [`section ${index + 1}`, LAND]),
  ["whole", 2900],
];

/** What time it is, on the playhead. It's written straight to the page: it changes too often to render. */
function Time({ from, running }) {
  const time = useRef(null);
  useEffect(() => {
    const node = time.current;
    const began = performance.now() - from * LAND;
    const tell = () => {
      const spent = running ? Math.min(from + 1, (performance.now() - began) / LAND) : from;
      const minutes = Math.min(480, Math.floor((spent * 40) / 5) * 5);
      node.textContent = `${9 + Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
    };
    tell();
    if (!running) return;
    const timer = setInterval(tell, 60);
    return () => clearInterval(timer);
  }, [from, running]);
  return <span ref={time}>17:00</span>;
}

/**
 * A day laid out from left to right, nine until five, with a website going up under it: each page
 * is as wide as the time it took. Then it's the next day, and another one.
 */
export default function OneDay({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "whole" });
  // Every lap starts with the night before, so the day that's on is the one after the last.
  const today = index < 0 ? lap : lap + 1;
  const done = step === "whole" ? SECTIONS : Math.max(0, index);
  const begun = step !== "night";
  const working = begun && step !== "whole";

  return (
    <Stage mode={mode}>
      <StudioUI
        className={styles.scene}
        style={{ "--today": today, "--along": done / SECTIONS }}
        data-night={step === "night" || undefined}
        data-over={step === "whole" || undefined}
      >
        <div className={styles.world}>
          {[today - 1, today, today + 1].map(day => {
            const prospect = PROSPECTS[(day + PROSPECTS.length) % PROSPECTS.length];
            return (
              <div key={day} className={styles.day} style={{ "--day-number": day }}>
                <ol>
                  {HOURS.map(hour => (
                    <li key={hour} style={{ "--hour": hour - 9 }}>
                      {hour}:00
                    </li>
                  ))}
                </ol>
                {PAGES.map(page => (
                  <div key={page} className={styles.sheet} style={{ "--page": page }}>
                    <ProspectPage
                      prospect={prospect}
                      page={page}
                      down={day < today ? EACH : day > today ? 0 : done - page * EACH}
                      live={day === today && index > 0}
                    />
                  </div>
                ))}
              </div>
            );
          })}
          <div className={styles.now}>
            <Time from={working ? done - 1 : done} running={working && mode !== "paused"} />
          </div>
        </div>
      </StudioUI>
    </Stage>
  );
}
