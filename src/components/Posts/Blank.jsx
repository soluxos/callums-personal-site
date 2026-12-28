"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { useStage } from "@/components/Stage/useStage";
import styles from "./Posts.module.css";

const REST = "Untitled";

const TITLES = ["Hello, world", "Some thoughts on", REST];

// Each step is what's on the page. A title is typed, thought about, and taken back out.
const STEPS = TITLES.flatMap((title, turn, titles) => {
  const before = titles.at(turn - 1);
  const removed = [...before].map((_, at) => [before.slice(0, before.length - at - 1), 38]);
  const typed = [...title].map((_, at) => [title.slice(0, at + 1), 70 + ((at * 37) % 60)]);
  removed.at(-1)[1] = 620;
  typed.at(-1)[1] = 1500;
  return [...removed, ...typed];
});

/** Before there are any posts: a page, and somebody who can't decide how to begin. */
export default function Blank() {
  const { ref, mode, onLap, handlers } = useStage({ autoplay: true });
  const { step } = useLoop(STEPS, { mode, rest: REST });
  return (
    <div ref={ref} {...handlers} className={styles.blank}>
      <Stage mode={mode} aria-hidden="true">
        <div className={styles.sheet}>
          <p>
            {step}
            <i data-typing={(step && !TITLES.includes(step)) || undefined} />
          </p>
          <span />
          <span />
          <span />
        </div>
      </Stage>
      <p>I haven’t written anything yet</p>
    </div>
  );
}
