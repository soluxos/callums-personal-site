"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

// Degrees a second. It takes its time while the cover can be seen, and hurries round the back.
const PACE = { rest: 42, play: 220 };
const LINGER = 0.87;

/**
 * Turns `ref` round for ever by setting --turn, in degrees. Changing mode only changes its speed,
 * and gradually. Returns how many times it has gone past `at` degrees.
 */
export function useSpin(ref, mode, at) {
  const [round, setRound] = useState(0);
  const pace = PACE[mode];

  useEffect(() => {
    const node = ref.current;
    if (!pace) return;

    let turn = Number(node.style.getPropertyValue("--turn")) || 0;
    let speed = Number(node.dataset.speed) || 0;
    let last = performance.now();
    let frame = requestAnimationFrame(tick);

    function tick(now) {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      speed += (pace - speed) * (1 - Math.exp(-seconds * 4));
      const before = turn;
      turn += speed * (1 - LINGER * Math.cos((turn * Math.PI) / 180)) * seconds;
      const passed = before < at && turn >= at;
      if (turn >= 360) turn -= 360;
      node.style.setProperty("--turn", turn.toFixed(2));
      node.dataset.speed = speed.toFixed(2);
      // In this very frame, or it would be caught changing.
      if (passed) flushSync(() => setRound(times => times + 1));
      frame = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(frame);
  }, [ref, pace, at]);

  return round;
}
