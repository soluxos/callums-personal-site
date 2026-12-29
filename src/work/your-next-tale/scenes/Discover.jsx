"use client";

import { useEffect, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { AddButton, Book, COVERS, loose, TaleUI } from "../ui";
import styles from "./Discover.module.css";

// In order. The first three are all there's room for on a phone.
const BOOKS = ["worlds", "alice", "moon", "oz", "yellow"];

/** The best of a genre, in a row. Turn a book over for how it starts, or put it on a shelf. */
export default function Discover({ mode }) {
  const [open, setOpen] = useState(1);
  const [added, setAdded] = useState([]);
  const [pressed, setPressed] = useState(false);
  const [taken, setTaken] = useState(false);
  const itself = mode === "play" && !taken;

  const toggle = name =>
    setAdded(all => (all.includes(name) ? all.filter(other => other !== name) : [...all, name]));

  // Turned over, put on the shelf, turned back: then it's the next one along.
  useEffect(() => {
    if (!itself) return;
    const timers = [
      setTimeout(() => setPressed(true), 2300),
      setTimeout(() => {
        setPressed(false);
        toggle(BOOKS[open]);
      }, 2470),
      // On a phone the last two aren't there to be turned.
      setTimeout(() => setOpen((open + 1) % (window.innerWidth < 672 ? 3 : BOOKS.length)), 4100),
    ];
    return () => {
      timers.forEach(clearTimeout);
      setPressed(false);
    };
  }, [itself, open]);

  const look = index => {
    setTaken(true);
    setOpen(index);
  };

  return (
    <Stage mode={mode}>
      <TaleUI
        className={styles.scene}
        onFocusCapture={event => event.target.matches(":focus-visible") && setTaken(true)}
      >
        {BOOKS.map((name, index) => (
          <article
            key={name}
            className={styles.item}
            data-open={index === open || undefined}
            onPointerEnter={event => event.pointerType === "mouse" && look(index)}
          >
            <button
              type="button"
              className={styles.book}
              aria-label={`${COVERS[name].title}, ${COVERS[name].author}`}
              aria-expanded={index === open}
              onClick={() => look(index)}
            >
              <span className={styles.turn}>
                <Book name={name} solid scale="var(--large)" />
              </span>
            </button>
            <div className={styles.under}>
              <p className={loose}>
                <span>No. {index + 1}</span>
                {COVERS[name].title}
              </p>
              <div inert={index !== open}>
                <AddButton
                  added={added.includes(name)}
                  pressed={pressed && index === open}
                  onClick={() => {
                    look(index);
                    toggle(name);
                  }}
                />
              </div>
            </div>
          </article>
        ))}
      </TaleUI>
    </Stage>
  );
}
