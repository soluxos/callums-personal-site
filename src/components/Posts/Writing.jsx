"use client";

import { useMemo } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Writing.module.css";

// How long each word takes to type, more or less: longer ones take longer, and so does a full stop.
const typing = word => 26 + word.length * 13 + (/[.!?:]$/.test(word) ? 190 : 0);

/**
 * A post on a card: how it begins, on a sheet of paper, as far as it's been written. When it's its turn all of
 * it gets selected, thrown away and written again. `details` is the paragraphs it begins with.
 */
export default function Writing({ mode, details: paragraphs }) {
  const words = useMemo(() => paragraphs.map(text => text.split(" ")), [paragraphs]);
  const steps = useMemo(() => {
    const all = words.flat();
    return [
      [all.length, 500],
      ["select", 560],
      [0, 700],
      ...all.map((word, index) => [index + 1, typing(word)]),
      [all.length, 1400],
    ];
  }, [words]);
  const total = words.flat().length;
  const { step } = useLoop(steps, { mode, rest: total });
  const written = step === "select" ? total : step;

  let count = 0;
  return (
    <Stage mode={mode}>
      <div className={styles.sheet} data-selected={step === "select" || undefined}>
        {words.map((line, at) => {
          const from = count;
          count += line.length;
          // The cursor is after the last word there is, or before the first.
          const here = written ? written > from && written <= count : !at;
          const shown = Math.max(0, written - from);
          const caret = here ? (
            <i data-typing={(written > 0 && written < total) || undefined} />
          ) : null;
          return (
            <p key={at}>
              <span>{line.slice(0, shown).join(" ")}</span>
              {caret}
              {/* Still there, so that nothing moves as it's written. */}
              <span className={styles.unwritten}>
                {shown && shown < line.length ? " " : ""}
                {line.slice(shown).join(" ")}
              </span>
            </p>
          );
        })}
      </div>
    </Stage>
  );
}
