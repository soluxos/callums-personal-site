"use client";

import { useEffect, useRef, useState } from "react";
import { onTheme } from "@/components/Theme/theme";
import { whenLost } from "../lost";
import { Pond } from "./pond";
import styles from "./Water.module.css";

// How large its dots are, in pixels.
const DOT = 2;
// Already under way when it's first seen. Each is [across, down, seconds old].
const FALLEN = [
  [0.44, 0.46, 1.5],
  [0.62, 0.6, 0.5],
  [0.52, 0.36, 3.2],
];

/**
 * A pond with drops falling in it.
 *
 * every  how long there is between drops, in seconds: [at rest, playing]
 * shape  what the ripples are, as a place in `SHAPES`
 */
export default function Water({ mode, every = [1.9, 1.3], shape = 0, ...props }) {
  const canvas = useRef(null);
  const [pond, setPond] = useState(null);
  const next = useRef(0.8);
  // How many times it's had to be made again.
  const [again, setAgain] = useState(0);
  // With less motion asked for, nothing falls in it, but it still answers to a finger.
  const [stirred, setStirred] = useState(false);

  useEffect(() => {
    // A canvas can't have a second context once its first is thrown away, so each go gets a new one.
    const holder = canvas.current;
    const node = document.createElement("canvas");
    let made;
    try {
      made = new Pond(node, DOT);
    } catch {
      return;
    }
    holder.append(node);
    const dip = () => {
      made.ink = getComputedStyle(holder).color;
      if (made.width) made.frame(0);
    };
    dip();
    const stop = onTheme(dip);
    const stopListening = whenLost(node, () => setAgain(count => count + 1));
    let started = false;
    const watch = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = holder;
      if (!width || !height) return;
      made.resize(width, height);
      if (!started) for (const [x, y, age] of FALLEN) made.drop(x * width, y * height, { age });
      started = true;
      made.frame(0);
    });
    watch.observe(holder);
    setPond(made);
    return () => {
      watch.disconnect();
      stop();
      stopListening();
      made.end();
      node.remove();
      setPond(null);
    };
  }, [again]);

  useEffect(() => {
    if (!pond) return;
    pond.shape = shape;
    if (pond.width) pond.frame(0);
  }, [pond, shape]);

  const pause = every[mode === "play" ? 1 : 0];
  const moving = mode === "play" || mode === "rest";
  const still = mode === "still";
  useEffect(() => {
    if (!pond || !(moving || (still && stirred))) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (still) {
        pond.frame(dt, true);
        if (!pond.busy) setStirred(false);
        return;
      }
      next.current -= dt;
      if (next.current <= 0) {
        pond.rain(0.75 + Math.random() * 0.4);
        next.current = pause * (0.7 + Math.random() * 0.6);
      }
      pond.frame(dt);
    });
    return () => cancelAnimationFrame(frame);
  }, [pond, moving, still, stirred, pause]);

  // Where the last one landed, so that a pointer going across leaves a trail of them, evenly spaced.
  const trail = useRef(null);
  const touch = (event, hard, gap = 0) => {
    if (!pond || !(moving || still)) return;
    const box = event.currentTarget.getBoundingClientRect();
    const at = [event.clientX - box.left, event.clientY - box.top];
    const from = trail.current;
    if (gap && from && Math.hypot(at[0] - from[0], at[1] - from[1]) < gap) return;
    trail.current = at;
    if (gap && !from) return;
    pond.drop(...at, { hard, touched: true });
    if (still) setStirred(true);
  };

  return (
    <div
      ref={canvas}
      className={styles.water}
      onPointerMove={event => touch(event, 0.34, 54)}
      onPointerDown={event => touch(event, 1)}
      onPointerLeave={() => (trail.current = null)}
      {...props}
    />
  );
}
