"use client";

import { useEffect, useRef } from "react";
import styles from "./Flurry.module.css";

const FRAMES = 32;
const ACROSS = 8;
const CELL = 152;

/** The same scatter every time, on every machine. */
export function scatter(seed) {
  let state = seed * 7919 + 1;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

let sheet;
/** One bean, tumbling through a full turn in 32 frames. */
export function tumbling() {
  if (!sheet) {
    sheet = new window.Image();
    sheet.src = "/images/work/union-roasted/tumble.webp";
  }
  return sheet;
}

function handful(seed, beans) {
  const random = scatter(seed);
  return Array.from({ length: beans }, (_, index) => {
    // The later ones are nearer: bigger, and past you sooner.
    const near = index / beans;
    return {
      x: (index * 0.618 + random() * 0.24) % 1,
      wait: random() * 1050,
      size: 0.5 + near * near * near * 1.5 + random() * 0.12,
      fall: 1350 - near * 480,
      drift: (random() - 0.5) * 0.16,
      frame: random() * FRAMES,
      spin: (0.018 + random() * 0.02) * (random() > 0.5 ? 1 : -1),
      angle: random() * 6.3,
      turn: (random() - 0.5) * 0.0032,
    };
  });
}

/**
 * Beans falling past, in slow motion. Every new `count` lets go of another handful.
 *
 * size  how long a bean is where the bag stands, as a share of the scene's width
 */
export default function Flurry({ count, mode, beans = 20, size = 0.075 }) {
  const canvas = useRef(null);
  const falling = useRef([]);
  const seen = useRef(count);

  useEffect(() => {
    const image = tumbling();
    if (count !== seen.current) {
      seen.current = count;
      if (mode !== "still") {
        falling.current.push({ age: 0, beans: handful((count % 3) + 1, beans) });
      }
    }
    const node = canvas.current;
    const paint = node.getContext("2d");
    const moving = mode === "play" || mode === "rest";
    if (!moving || !falling.current.length) return;

    const density = Math.min(2, window.devicePixelRatio);
    const [width, height] = [node.clientWidth, node.clientHeight];
    node.width = width * density;
    node.height = height * density;
    paint.scale(density, density);

    let request;
    let last;
    const draw = now => {
      const passed = Math.min(50, now - (last ?? now));
      last = now;
      paint.clearRect(0, 0, width, height);
      falling.current = falling.current.filter(({ age }) => age < 2600);
      for (const group of falling.current) {
        group.age += passed;
        for (const bean of group.beans) {
          const age = group.age - bean.wait;
          const done = age / bean.fall;
          if (done < 0 || done > 1) continue;
          const long = width * size * bean.size;
          const frame = ((Math.floor(bean.frame + age * bean.spin) % FRAMES) + FRAMES) % FRAMES;
          paint.save();
          paint.translate(
            (bean.x + bean.drift * done) * width,
            (0.45 * done + 0.55 * done * done) * (height + 2 * long) - long
          );
          paint.rotate(bean.angle + age * bean.turn);
          paint.drawImage(
            image,
            (frame % ACROSS) * CELL,
            Math.floor(frame / ACROSS) * CELL,
            CELL,
            CELL,
            -long / 2,
            -long / 2,
            long,
            long
          );
          paint.restore();
        }
      }
      if (falling.current.length) request = requestAnimationFrame(draw);
    };
    request = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(request);
  }, [count, mode, beans, size]);

  return <canvas ref={canvas} className={styles.flurry} aria-hidden="true" />;
}
