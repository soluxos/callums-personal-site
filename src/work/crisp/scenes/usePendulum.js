"use client";

import { useEffect } from "react";

const RADIANS = Math.PI / 180;

/**
 * Swings `ref` like a lamp on a cord, for as long as `mode` lets it. Nothing is keyframed, so there
 * is no loop to join: it finds its own way to a wide swing on "play", back to a sway on "rest", and
 * a mouse brushing past gives it a push. So does a tap on it.
 *
 * Sets --swing (degrees), and --swing-x and --swing-y (the sine and cosine of it).
 */
export function usePendulum(ref, { mode, rest = 2.6, play = 15, period = 3.6 }) {
  const moving = mode === "rest" || mode === "play";
  const wide = mode === "play";

  useEffect(() => {
    const node = ref.current;
    if (!moving) return;

    const pace = (2 * Math.PI) / period;
    const reach = wide ? play : rest;
    let angle = parseFloat(node.style.getPropertyValue("--swing")) || 0;
    let speed = Number(node.dataset.speed) || pace * rest;
    let last = performance.now();
    let frame = requestAnimationFrame(tick);

    function tick(now) {
      // A long gap is a dropped frame or a tab coming back: carry on from where it was.
      let left = Math.min((now - last) / 1000, 0.05);
      last = now;
      while (left > 0) {
        const step = Math.min(left, 0.008);
        // Energy is fed in below the swing it should have, and drained above it.
        const energy = (angle ** 2 + (speed / pace) ** 2) / reach ** 2;
        const feed = Math.max(-1.4, Math.min(2.4, 2.4 * (1 - energy)));
        speed += (feed * speed - pace ** 2 * (Math.sin(angle * RADIANS) / RADIANS)) * step;
        angle += speed * step;
        left -= step;
      }
      node.style.setProperty("--swing", angle.toFixed(3));
      node.style.setProperty("--swing-x", Math.sin(angle * RADIANS).toFixed(5));
      node.style.setProperty("--swing-y", Math.cos(angle * RADIANS).toFixed(5));
      node.dataset.speed = speed.toFixed(3);
      frame = requestAnimationFrame(tick);
    }

    const push = event => {
      if (event.pointerType !== "mouse") return;
      // A lamp hangs above its light: it leans the way the pointer goes.
      speed = Math.max(-46, Math.min(46, speed - event.movementX * 0.2));
    };
    const tap = event => {
      const { left, right, top, bottom } = node.getBoundingClientRect();
      const { pointerType, clientX: x, clientY: y } = event;
      if (pointerType === "mouse" || x < left || x > right || y < top || y > bottom) return;
      speed = x < (left + right) / 2 ? -46 : 46;
    };
    if (wide) window.addEventListener("pointermove", push, { passive: true });
    if (wide) window.addEventListener("pointerdown", tap, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", push);
      window.removeEventListener("pointerdown", tap);
    };
  }, [ref, moving, wide, rest, play, period]);
}
