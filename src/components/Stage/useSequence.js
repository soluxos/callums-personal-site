"use client";

import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { LapContext } from "./turns";

// A pointer only passing over a card shouldn't set it off.
const INTENT = 90;

/**
 * Steps through a named timeline while `mode` is "play", looping for as long as it stays that way,
 * and sits on `rest` otherwise.
 *
 *   const step = useSequence([["reach", 700], ["grab", 250]], { mode, rest: "done" });
 *
 * It is never cut off: when play stops, the current loop runs on to its end, which should match
 * `rest`. Off screen it freezes and picks up from the same step. With reduced motion it never runs.
 *
 * Define `steps` outside the component: a new array restarts the current step.
 */
export function useSequence(steps, options) {
  return useLoop(steps, options).step;
}

/**
 * The same, for scenes that move on to something new each time round: `lap` counts the loops that
 * have finished. Keep adding to angles and positions with it, and nothing ever has to rewind.
 * `index` is the current step's place in the timeline, or -1 at rest. `start` sets off a single loop,
 * whatever the mode. `invite` returns whether someone is coming to call `start`, so it needn't itself.
 */
export function useLoop(steps, { mode, rest, invite }) {
  const [{ index, lap }, setPlace] = useState({ index: -1, lap: 0 });
  const running = index >= 0;
  const moving = mode === "play" || mode === "rest";

  const onLap = useContext(LapContext);
  const wanted = useRef(false);
  useEffect(() => {
    wanted.current = mode === "play";
  }, [mode]);

  useEffect(() => {
    if (running || mode !== "play") return;
    let timer = 0;
    const begin = () => {
      // Asks again, in case they change their mind.
      if (invite?.()) timer = setTimeout(begin, 400);
      else setPlace(place => ({ ...place, index: 0 }));
    };
    timer = setTimeout(begin, INTENT);
    return () => clearTimeout(timer);
  }, [running, mode, invite]);

  useEffect(() => {
    if (!running || !moving) return;
    const timer = setTimeout(() => {
      if (index < steps.length - 1) return setPlace({ index: index + 1, lap });
      const over = onLap?.();
      // Anyone who might come gets asked first, once this has come to rest.
      const again = wanted.current && !over && !invite;
      setPlace({ index: again ? 0 : -1, lap: lap + 1 });
    }, steps[index][1]);
    return () => clearTimeout(timer);
  }, [running, moving, index, lap, steps, onLap, invite]);

  const start = useCallback(
    () => setPlace(place => (place.index < 0 ? { ...place, index: 0 } : place)),
    []
  );

  const resting = !running || mode === "still";
  return { step: resting ? rest : steps[index][0], index: resting ? -1 : index, lap, start };
}

/** Types `text` out while `typing`, first letter at once; shows all of it once `done`. */
export function useTyping(text, { typing, done, speed = 42 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!typing) return;
    const timer = setInterval(() => setCount(n => Math.min(n + 1, text.length)), speed);
    return () => {
      clearInterval(timer);
      setCount(0);
    };
  }, [typing, text, speed]);

  return done ? text : typing ? text.slice(0, count + 1) : "";
}
