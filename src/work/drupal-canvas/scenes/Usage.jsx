"use client";

import { useEffect, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { CanvasUI } from "../ui";
import { RELEASED, USAGE } from "../usage";
import styles from "./Usage.module.css";

const DAY = 864e5;
const MONTHS =
  "January February March April May June July August September October November December".split(
    " "
  );
const LAST = USAGE.length;
const TOP = 15000;
const TICKS = [5000, 10000];

const start = Date.parse(USAGE[0][0]);
const slotOf = date => (Date.parse(date) - start) / (7 * DAY);
const SLOTS = slotOf(USAGE[LAST - 1][0]) + 1;

// Written by hand so the server and every browser agree on it.
const count = number => String(number).replace(/\B(?=(\d{3})+$)/g, ",");
const longDate = date => {
  const [year, month, day] = date.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
};

// Every month that starts inside the chart. `half` ones are kept when there's little room.
const LABELS = Array.from({ length: 13 }, (_, index) => {
  const month = (8 + index) % 12;
  const year = 2025 + Math.floor((8 + index) / 12);
  return {
    name: MONTHS[month].slice(0, 3),
    year: month === 0 || index === 0 ? year : null,
    slot: slotOf(`${year}-${String(month + 1).padStart(2, "0")}-01`),
    keep: index % 3 === 0,
  };
});

/**
 * Which weeks are standing, as [from, to). They go up one at a time, wait, go down in the same
 * order and start again, so the end is the beginning. While someone is reading, all of them stand.
 */
function useWeeks(mode, reading) {
  const [{ from, to }, setSpan] = useState({ from: 0, to: LAST });
  const full = from === 0 && to === LAST;

  useEffect(() => {
    if (mode === "still" || mode === "paused") return;
    const after = (ms, next) => {
      const timer = setTimeout(() => setSpan(next), ms);
      return () => clearTimeout(timer);
    };
    if (reading) {
      if (from > 0) return after(12, { from: from - 1, to });
      if (to < LAST) return after(12, { from, to: to + 1 });
      return;
    }
    if (full) return mode === "play" ? after(4200, { from: 1, to }) : undefined;
    if (from === LAST) return after(700, { from: 0, to: 0 });
    if (from > 0) return after(20, { from: from + 1, to });
    return after(to ? 62 : 120, { from, to: to + 1 });
  }, [mode, reading, from, to, full]);

  return mode === "still" ? { from: 0, to: LAST } : { from, to };
}

/** Sites using Canvas, week by week. Point at one, or use the arrow keys, to read it. */
export default function Usage({ mode }) {
  const [read, setRead] = useState(null);
  const { from, to } = useWeeks(mode, read !== null);
  const shown = read ?? Math.max(0, to - 1);
  const [week, sites] = USAGE[shown];

  const pointAt = event => {
    const box = event.currentTarget.getBoundingClientRect();
    const slot = ((event.clientX - box.left) / box.width) * SLOTS - 0.5;
    let nearest = 0;
    USAGE.forEach(([date], index) => {
      if (Math.abs(slotOf(date) - slot) < Math.abs(slotOf(USAGE[nearest][0]) - slot)) {
        nearest = index;
      }
    });
    setRead(nearest);
  };
  const onKeyDown = event => {
    const move = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
    const jump = { Home: 0, End: LAST - 1 }[event.key];
    if (move === undefined && jump === undefined) return;
    event.preventDefault();
    setRead(jump ?? Math.min(LAST - 1, Math.max(0, (read ?? LAST - 1) + move)));
  };

  return (
    <Stage mode={mode}>
      <CanvasUI className={styles.scene}>
        <p className={styles.reading} data-hidden={from > LAST * 0.6 || to === 0 || undefined}>
          <strong>{count(sites)}</strong>
          <span>sites, week of {longDate(week)}</span>
        </p>

        <div className={styles.chart} style={{ "--slots": SLOTS }}>
          {TICKS.map(tick => (
            <div key={tick} className={styles.tick} style={{ "--at": tick / TOP }}>
              <span>{count(tick)}</span>
            </div>
          ))}

          <div className={styles.release} style={{ "--slot": slotOf(RELEASED) + 0.5 }}>
            <span>1.0 released</span>
          </div>

          <div
            className={styles.bars}
            role="slider"
            tabIndex={0}
            aria-label="Sites using Drupal Canvas each week"
            aria-valuemin={1}
            aria-valuemax={LAST}
            aria-valuenow={(read ?? LAST - 1) + 1}
            aria-valuetext={`${count(USAGE[read ?? LAST - 1][1])} sites, week of ${longDate(USAGE[read ?? LAST - 1][0])}`}
            data-reading={read !== null || undefined}
            onPointerMove={pointAt}
            onPointerDown={pointAt}
            onPointerLeave={() => setRead(null)}
            onPointerCancel={() => setRead(null)}
            onKeyDown={onKeyDown}
            onFocus={event => event.target.matches(":focus-visible") && setRead(read ?? LAST - 1)}
            onBlur={() => setRead(null)}
          >
            {USAGE.map(([date, value], index) => (
              <i
                key={date}
                style={{ "--slot": slotOf(date), "--value": value / TOP }}
                data-up={(index >= from && index < to) || undefined}
                data-read={index === read || undefined}
              >
                <b />
              </i>
            ))}
          </div>

          <div className={styles.months} aria-hidden="true">
            {LABELS.map(({ name, year, slot, keep }) => (
              <span key={slot} style={{ "--slot": slot }} data-keep={keep || undefined}>
                {name}
                {year ? <em> {year}</em> : null}
              </span>
            ))}
          </div>
        </div>
      </CanvasUI>
    </Stage>
  );
}
