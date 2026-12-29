"use client";

import { useEffect, useRef, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { About, Book, loose, PageSlider, Stars, TaleUI } from "../ui";
import styles from "./Progress.module.css";

// [book, how many pages, where each sitting got to, stars out of five]
const READS = [
  ["timeMachine", 118, [31, 74, 118], 5],
  ["treasure", 240, [62, 151, 240], 4],
  ["phantastes", 212, [48, 133, 212], 4],
];

const ease = t => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Eases `page` on to `to`, a page at a time. Returns a way to stop. */
function turnPages(from, to, setPage, onEnd) {
  const length = 1300;
  const start = performance.now();
  let frame = requestAnimationFrame(function tick(now) {
    const t = Math.min((now - start) / length, 1);
    setPage(Math.round(from + (to - from) * ease(t)));
    if (t < 1) frame = requestAnimationFrame(tick);
    else onEnd();
  });
  return () => cancelAnimationFrame(frame);
}

/** A book, read in three sittings and then rated. Its cover fills in as the pages go by. */
export default function Progress({ mode }) {
  const [read, setRead] = useState({ index: 0, stars: 0 });
  const [page, setPage] = useState(READS[0][2][1]);
  const [last, setLast] = useState(null);
  const [turning, setTurning] = useState(false);
  const [taken, setTaken] = useState(false);
  const itself = mode === "play" && !taken;

  const [name, pages, sittings, rating] = READS[read.index % READS.length];
  const at = useRef(page);
  useEffect(() => {
    at.current = page;
  });

  // One thing at a time, from wherever it's got to: a sitting, then the stars, then another book.
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!itself) return;
    const next = sittings.find(sitting => sitting > at.current);
    const done = () => {
      setTurning(false);
      setBeat(n => n + 1);
    };
    let stop = () => {};
    const timer = setTimeout(
      () => {
        if (next) {
          setTurning(true);
          stop = turnPages(at.current, next, setPage, done);
        } else if (!read.stars) {
          setRead(now => ({ ...now, stars: rating }));
          done();
        } else {
          setLast(read.index);
          setRead({ index: read.index + 1, stars: 0 });
          setPage(0);
          done();
        }
      },
      next ? 1000 : read.stars ? 2300 : 500
    );
    return () => {
      clearTimeout(timer);
      stop();
      setTurning(false);
    };
  }, [itself, beat, read, sittings, rating]);

  useEffect(() => {
    if (last === null) return;
    const timer = setTimeout(() => setLast(null), 900);
    return () => clearTimeout(timer);
  }, [last]);

  const use = change => value => {
    setTaken(true);
    change(value);
  };

  return (
    <Stage mode={mode}>
      <TaleUI
        className={`${styles.scene} ${loose}`}
        data-new={last !== null || undefined}
        onFocusCapture={event => event.target.matches(":focus-visible") && setTaken(true)}
      >
        <div className={styles.covers}>
          {[last, read.index]
            .filter(index => index !== null)
            .map(index => (
              <div
                key={index}
                className={styles.cover}
                data-gone={index === last || undefined}
                style={{ "--done": index === last ? 1 : page / pages }}
              >
                <Book name={READS[index % READS.length][0]} scale="var(--large)" />
                <Book name={READS[index % READS.length][0]} scale="var(--large)" />
              </div>
            ))}
        </div>
        <div className={styles.details}>
          <div key={read.index} className={styles.words}>
            <About name={name} />
          </div>
          <PageSlider page={page} pages={pages} dragging={turning} onChange={use(setPage)} />
          <Stars value={read.stars} onChange={use(stars => setRead(now => ({ ...now, stars })))} />
        </div>
      </TaleUI>
    </Stage>
  );
}
