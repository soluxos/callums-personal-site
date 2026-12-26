"use client";

import { useEffect, useRef, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { About, Book, Choice, COVERS, TaleUI } from "../ui";
import styles from "./Bookcase.module.css";

const SHELVES = [
  ["reading", "Reading"],
  ["want", "Want to read"],
  ["read", "Read"],
  ["stopped", "Did not finish"],
];

const START = {
  reading: ["frankenstein", "leagues"],
  want: ["moon", "alice", "invisible", "treasure", "mars"],
  read: ["timeMachine", "worlds", "yellow", "oz", "dracula", "centre", "flatland", "jekyll"],
  stopped: ["mobyDick", "phantastes"],
};

// Where a book goes next when nobody's there to say. Every shelf gets one for each it gives away, so
// this can go on for ever.
const ROUND = [
  ["reading", "read"],
  ["want", "reading"],
  ["read", "want"],
];

// The order they start out in, which is the order the keyboard goes through them.
const BOOKS = SHELVES.flatMap(([id]) => START[id]);

const shelfOf = (shelves, name) => SHELVES.map(([id]) => id).find(id => shelves[id].includes(name));

const move = (shelves, name, to) => ({
  ...Object.fromEntries(
    Object.entries(shelves).map(([id, names]) => [id, names.filter(other => other !== name)])
  ),
  // The latest goes at the front, where there's always room to see it.
  [to]: [name, ...shelves[to].filter(other => other !== name)],
});

/**
 * Four shelves, and the book in your hand. Take any book down, then say which shelf it belongs on, and it
 * goes there. The one in hand is a second, solid copy that starts out exactly where the first one stands.
 */
export default function Bookcase({ mode }) {
  const [shelves, setShelves] = useState(START);
  const [name, setName] = useState("frankenstein");
  // Going back to where it stood, while the next one comes out.
  const [last, setLast] = useState(null);
  // On its new shelf for a moment, before it's back in the hand.
  const [away, setAway] = useState(false);
  const [pressed, setPressed] = useState(null);
  const [taken, setTaken] = useState(false);
  const round = useRef(0);
  const itself = mode === "play" && !taken;

  const place = book => {
    const shelf = shelfOf(shelves, book);
    return {
      row: SHELVES.findIndex(([id]) => id === shelf),
      column: shelves[shelf].indexOf(book),
      count: shelves[shelf].length,
    };
  };
  const where = book => {
    const { row, column, count } = place(book);
    return { "--row": row, "--column": column, "--count": count };
  };

  const take = next => {
    if (next === name) return;
    setLast(name);
    setName(next);
    setAway(false);
  };
  const shelve = to => {
    if (shelfOf(shelves, name) === to) return;
    setShelves(all => move(all, name, to));
    setAway(true);
  };

  useEffect(() => {
    if (!last) return;
    const timer = setTimeout(() => setLast(null), 1000);
    return () => clearTimeout(timer);
  }, [last, name]);

  useEffect(() => {
    if (!away) return;
    const timer = setTimeout(() => setAway(false), 1500);
    return () => clearTimeout(timer);
  }, [away, name]);

  // Left to itself, it puts this one where it goes next, then takes down another.
  useEffect(() => {
    if (!itself || away) return;
    const [from, onto] = ROUND[round.current % ROUND.length];
    const here = shelves[from].includes(name);
    if (!here) {
      const timer = setTimeout(() => {
        const names = shelves[from];
        const next = names[names.length - 1];
        setLast(name);
        setName(next);
      }, 1500);
      return () => clearTimeout(timer);
    }
    const down = setTimeout(() => setPressed(onto), 2700);
    const up = setTimeout(() => {
      round.current += 1;
      setPressed(null);
      setShelves(all => move(all, name, onto));
      setAway(true);
    }, 2880);
    return () => {
      clearTimeout(down);
      clearTimeout(up);
      setPressed(null);
    };
  }, [itself, away, name, shelves]);

  return (
    <Stage mode={mode}>
      <TaleUI
        className={styles.scene}
        role="group"
        aria-label="A bookcase"
        onPointerDownCapture={() => setTaken(true)}
        onKeyDownCapture={() => setTaken(true)}
        onFocusCapture={event => event.target.matches(":focus-visible") && setTaken(true)}
      >
        <div className={styles.case}>
          {SHELVES.map(([id, text], row) => (
            <p key={id} className={styles.board} style={{ "--row": row }}>
              <span>{text}</span>
              <span>{shelves[id].length}</span>
            </p>
          ))}
          {BOOKS.map(book => (
            <button
              key={book}
              type="button"
              className={styles.slot}
              style={where(book)}
              aria-label={`${COVERS[book].title}, ${COVERS[book].author}`}
              aria-pressed={book === name}
              data-out={book === name || book === last || undefined}
              onClick={() => take(book)}
            >
              <Book name={book} scale="var(--small)" />
            </button>
          ))}
        </div>

        <div className={styles.hand}>
          {[last, name].filter(Boolean).map(book => (
            <div
              key={book}
              className={styles.held}
              style={where(book)}
              data-back={book === last || away || undefined}
            >
              <div className={styles.turn}>
                <div className={styles.sway}>
                  <Book name={book} solid scale="var(--held)" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.details}>
          <div
            key={name}
            className={styles.words}
            data-new={last !== null || undefined}
            aria-live={taken ? "polite" : "off"}
          >
            <About name={name} quote />
          </div>
          <Choice
            label="Shelf"
            options={SHELVES}
            value={shelfOf(shelves, name)}
            pressed={pressed}
            onChange={shelve}
          />
        </div>
      </TaleUI>
    </Stage>
  );
}
