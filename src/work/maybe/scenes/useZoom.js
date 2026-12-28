"use client";

import { useEffect } from "react";

// Levels a second. It slows right down as each page comes to fill the card, and hurries in between.
const PACE = { rest: 0.05, play: 0.44 };
const LINGER = 0.64;

/**
 * Sets --zoom on `ref`: how far it is from one page to the one inside it, from 0 up to 1. The two
 * look the same, so 1 is 0 again. Changing mode only changes its speed, and gradually.
 */
export function useZoom(ref, mode) {
  const pace = PACE[mode];

  useEffect(() => {
    const node = ref.current;
    if (!pace) return;

    let zoom = Number(node.style.getPropertyValue("--zoom")) || 0;
    let speed = Number(node.dataset.speed) || 0;
    let last = performance.now();
    let frame = requestAnimationFrame(tick);

    function tick(now) {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      speed += (pace - speed) * (1 - Math.exp(-seconds * 5));
      zoom = (zoom + speed * (1 - LINGER * Math.cos(zoom * 2 * Math.PI)) * seconds) % 1;
      node.style.setProperty("--zoom", zoom.toFixed(5));
      node.dataset.speed = speed.toFixed(4);
      frame = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(frame);
  }, [ref, pace]);
}
