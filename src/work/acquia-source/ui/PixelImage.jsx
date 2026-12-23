"use client";

import { useEffect, useRef } from "react";
import styles from "./ui.module.css";

// Blocks across the picture at each level. Every block splits into four at the next, until the
// picture itself takes over.
const LEVELS = [30, 60, 120, 240];
const DURATION = 1700;

// The same scatter every time, so server and browser never disagree.
const noise = (x, y, level) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + level * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

/** Every change of one block to the next level, in the order a diagonal wave reaches them. */
function plan(ratio) {
  const changes = [];
  for (let level = 1; level <= LEVELS.length; level++) {
    const across = LEVELS[Math.min(level, LEVELS.length) - 1];
    const down = Math.ceil(across * ratio);
    for (let y = 0; y < down; y++) {
      for (let x = 0; x < across; x++) {
        const wave = (x / across) * 0.72 + (y / down) * 0.28;
        const at = wave * 0.52 + (level - 1) * 0.1 + noise(x, y, level) * 0.16;
        changes.push({ at, level, x: x / across, y: y / down, w: 1 / across, h: 1 / down });
      }
    }
  }
  const last = changes.reduce((most, { at }) => Math.max(most, at), 0);
  for (const change of changes) change.at /= last;
  return changes.sort((a, b) => a.at - b.at);
}

/**
 * A picture that resolves out of coarse blocks when `sharp`, and falls back into them when not.
 * It only ever redraws the blocks that change, so a whole pass is cheap.
 */
export function PixelImage({ src, width, height, sharp, still }) {
  const ref = useRef(null);
  const state = useRef({ done: 0, progress: 0, levels: null, changes: null });
  const wanted = useRef(sharp);

  useEffect(() => {
    let cancelled = false;
    const image = new window.Image();
    image.src = src;
    image
      .decode()
      .then(() => {
        if (cancelled) return;
        const canvas = ref.current;
        const { width: w, height: h } = canvas;
        const s = state.current;
        s.levels = LEVELS.map(across => {
          const small = document.createElement("canvas");
          small.width = across;
          small.height = Math.ceil((across * h) / w);
          const context = small.getContext("2d");
          context.imageSmoothingQuality = "high";
          context.drawImage(image, 0, 0, small.width, small.height);
          return small;
        });
        s.levels.push(image);
        s.changes = plan(h / w);
        const context = canvas.getContext("2d");
        context.imageSmoothingEnabled = false;
        const whole = wanted.current;
        context.drawImage(whole ? image : s.levels[0], 0, 0, w, h);
        s.progress = whole ? 1 : 0;
        s.done = whole ? s.changes.length : 0;
        canvas.dataset.ready = "";
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    wanted.current = sharp;
    const s = state.current;
    if (!s.changes) return;
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    const target = sharp ? 1 : 0;

    const paint = ({ x, y, w, h }, level) => {
      const source = s.levels[level];
      const sw = source.naturalWidth || source.width;
      const sh = source.naturalHeight || source.height;
      // Rounded outwards to whole pixels, so neighbours never leave a seam.
      const left = Math.floor(x * canvas.width);
      const top = Math.floor(y * canvas.height);
      const right = Math.ceil((x + w) * canvas.width);
      const bottom = Math.ceil((y + h) * canvas.height);
      const across = (right - left) / canvas.width;
      const tall = (bottom - top) / canvas.height;
      context.drawImage(
        source,
        (left / canvas.width) * sw,
        (top / canvas.height) * sh,
        across * sw,
        tall * sh,
        left,
        top,
        right - left,
        bottom - top
      );
    };
    const goTo = progress => {
      s.progress = progress;
      while (s.done < s.changes.length && s.changes[s.done].at <= progress) {
        const change = s.changes[s.done++];
        paint(change, change.level);
      }
      while (s.done > 0 && s.changes[s.done - 1].at > progress) {
        const change = s.changes[--s.done];
        paint(change, change.level - 1);
      }
    };

    if (still) return goTo(target);

    let frame = 0;
    let last = performance.now();
    const tick = now => {
      const change = Math.min(now - last, 50) / DURATION;
      last = now;
      goTo(target ? Math.min(1, s.progress + change) : Math.max(0, s.progress - change * 1.7));
      if (s.progress !== target) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [sharp, still]);

  return <canvas ref={ref} width={width} height={height} className={styles.pixels} />;
}
