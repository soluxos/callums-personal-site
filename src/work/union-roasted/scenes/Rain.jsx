"use client";

import { useEffect, useRef } from "react";
import { scatter } from "./Flurry";
import styles from "./Rain.module.css";

const SHEET = "/images/work/union-roasted/beans.webp";
const CELL = 152;
const POSES = 12;
const ROASTS = 5;
// Card heights a second. It drifts until something happens, then it pours.
const PACE = { rest: 0.034, play: 0.3 };

/**
 * Beans falling for ever: each one leaves by the bottom as it comes in at the top. How roasted one
 * looks depends only on how far it has fallen. `near` ones are few and large, and keep to the sides, and
 * `few` is a handful, for when there's something else to look at.
 */
export default function Rain({ mode, seed, near, few }) {
  const canvas = useRef(null);
  const state = useRef({ mode, pace: PACE.rest, fallen: 0 });

  useEffect(() => {
    state.current.mode = mode;
    state.current.wake?.();
  }, [mode]);

  useEffect(() => {
    const node = canvas.current;
    const paint = node.getContext("2d");
    const rain = state.current;
    const sheet = new window.Image();
    let frame = 0;
    let last = 0;
    let beans = [];

    const scatterBeans = () => {
      const random = scatter(seed);
      const count = few ? 7 : near ? 6 : 24;
      beans = Array.from({ length: count }, (_, at) => {
        const side = at % 2 ? 1 : -1;
        const depth = random();
        return {
          // Spread evenly down the card, then shaken.
          y: (at * 0.618034 + random() * 0.03) % 1,
          x: near ? 0.5 + side * (0.4 + depth * 0.12) : random() * 1.08 - 0.04,
          size: near ? 0.25 + depth * 0.09 : 0.095 + depth * 0.1,
          // Nearer falls faster.
          pace: near ? 1.5 : 0.7 + depth * 0.5,
          pose: Math.floor(random() * POSES),
          angle: random() * 6.3,
          spin: (random() - 0.5) * 9,
        };
      }).sort((a, b) => a.size - b.size);
    };

    const draw = () => {
      const [width, height] = [node.clientWidth, node.clientHeight];
      if (!width || !sheet.complete) return;
      const density = Math.min(2, window.devicePixelRatio);
      if (
        node.width !== Math.round(width * density) ||
        node.height !== Math.round(height * density)
      ) {
        node.width = Math.round(width * density);
        node.height = Math.round(height * density);
      }
      // As large as the bag beside them, whatever the card's shape.
      const unit = Math.min(width, (height * 348) / 640);
      paint.setTransform(density, 0, 0, density, 0, 0);
      paint.clearRect(0, 0, width, height);
      for (const { x, y, size, pace, pose, angle, spin } of beans) {
        const long = size * unit;
        const fallen = y + rain.fallen * pace;
        const down = ((fallen % 1) + 1) % 1;
        const roast = Math.min(ROASTS - 1.001, Math.max(0, down * 1.25 - 0.12) * (ROASTS - 1));
        const level = Math.floor(roast);
        paint.save();
        paint.translate(x * width, down * (height + long * 1.5) - long * 0.75);
        paint.rotate(angle + fallen * spin);
        const stamp = row =>
          paint.drawImage(
            sheet,
            pose * CELL,
            row * CELL,
            CELL,
            CELL,
            -long / 2,
            -long / 2,
            long,
            long
          );
        stamp(level);
        paint.globalAlpha = roast - level;
        stamp(level + 1);
        paint.restore();
      }
    };

    const tick = now => {
      const wanted = PACE[rain.mode];
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      frame = wanted ? requestAnimationFrame(tick) : 0;
      if (!wanted) return;
      rain.pace += (wanted - rain.pace) * (1 - Math.exp(-seconds * 3));
      rain.fallen += rain.pace * seconds;
      draw();
    };

    rain.wake = () => {
      if (frame || !PACE[rain.mode]) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    scatterBeans();
    sheet.onload = draw;
    sheet.src = SHEET;
    const resize = new ResizeObserver(draw);
    resize.observe(node);
    rain.wake();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      rain.wake = undefined;
    };
  }, [seed, near, few]);

  return <canvas ref={canvas} className={styles.rain} aria-hidden="true" />;
}
