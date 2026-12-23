"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { LapContext } from "@/components/Stage/turns";

/*
 * Two scenes side by side are both as near to the middle of the screen as each other, so only the
 * first would ever play by itself. These two take turns instead: when one's story is over, the other
 * one tells its own. Stacked up on a phone there's no need, and each plays when it's in the middle.
 */
const SIDE_BY_SIDE = "(min-width: 672px)";
const listeners = new Set();
const seen = [false, false];
let turn = 0;

const pass = to => {
  turn = to;
  listeners.forEach(listener => listener());
};
const subscribe = listener => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** `place` is 0 or 1. Gives its scene the `mode` it should have, for as long as it has the turn. */
export default function Turns({ place, mode, children }) {
  const now = useSyncExternalStore(
    subscribe,
    () => turn,
    () => 0
  );
  const visible = mode === "play" || mode === "rest";

  useEffect(() => {
    seen[place] = visible;
    // Gone, so it isn't kept waiting for.
    if (!visible && turn === place && seen[1 - place]) pass(1 - place);
  }, [place, visible]);

  // The second is only ever told to play when it has a pointer on it, or the middle to itself.
  useEffect(() => {
    if (mode === "play" && place === 1) pass(1);
  }, [mode, place]);

  const onLap = useCallback(() => {
    if (!seen[1 - place] || !window.matchMedia(SIDE_BY_SIDE).matches) return false;
    pass(1 - place);
    return true;
  }, [place]);

  const together = visible && typeof window !== "undefined" && matchMedia(SIDE_BY_SIDE).matches;
  const given = together ? (now === place ? "play" : "rest") : mode;
  return <LapContext value={onLap}>{children(given)}</LapContext>;
}
