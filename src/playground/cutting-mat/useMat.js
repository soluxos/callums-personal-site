"use client";

import { useEffect, useRef, useState } from "react";
import { Mat } from "./mat";

/**
 * A mat for a canvas, kept at its size, and moving for as long as `mode` says it can.
 *
 * square   how large its squares are, given its width in pixels
 * prepare  sets it up, whenever it's a new size
 * tick     has a say before each frame
 */
export function useMat({ mode, square, prepare, tick }) {
  const canvas = useRef(null);
  const knife = useRef(null);
  const [mat, setMat] = useState(null);
  const latest = useRef({});
  useEffect(() => {
    latest.current = { prepare, square, tick, still: mode === "still" };
  });

  useEffect(() => {
    const node = canvas.current;
    const blade = knife.current;
    const made = new Mat(node, 20);
    made.show = dt => {
      const { still } = latest.current;
      made.frame(dt, still);
      if (!made.knife) return;
      const { x, y, up } = made.knife;
      const { scale } = made;
      // Held off the mat, it's up and to the right of where it'll land, and a little steeper.
      blade.style.transform = `translate(${(x + up * 5) * scale}px, ${(y - up * 8) * scale}px) rotate(${-46 - up * 5}deg)`;
      blade.style.setProperty("--scale", scale);
      blade.dataset.shown = "";
    };
    const watch = new ResizeObserver(() => {
      made.square = latest.current.square(node.clientWidth);
      made.resize(node.clientWidth, node.clientHeight);
      latest.current.prepare?.(made);
      made.show(0);
    });
    watch.observe(node);
    // Its numbers are in the site's own font, which may only just have arrived.
    let gone = false;
    document.fonts?.load("500 8px Satoshi").then(() => {
      if (gone || !made.area) return;
      made.resize(node.clientWidth, node.clientHeight);
      made.show(0);
    });
    setMat(made);
    return () => {
      gone = true;
      watch.disconnect();
    };
  }, []);

  const moving = mode === "rest" || mode === "play" || mode === "still";
  useEffect(() => {
    if (!mat || !moving) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function next(now) {
      frame = requestAnimationFrame(next);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      latest.current.tick?.(mat, dt);
      if (mat.busy || mat.held) mat.show(dt);
    });
    return () => cancelAnimationFrame(frame);
  }, [mat, moving]);

  return { canvas, knife, mat };
}
