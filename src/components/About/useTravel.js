import { useCallback, useEffect, useRef, useState } from "react";

const DRAWS = 2000;

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const ease = t => 1 - (1 - t) ** 3;

/**
 * Takes the cursor back through the years as the jobs are read. `band` is the part that sticks, and
 * `list` the jobs, newest first, each with its [from, to] in `spans`. Draws it all the first time it's
 * seen. Written straight to the elements: only the job that's being read is state, or -1 before that.
 * Pointing at a job takes the cursor there, until it's pointed away again or the page moves on.
 *
 *   --hidden  how much of the band has gone under the navigation, in pixels
 *   --low     the same, from none of it (0) to all that will (1)
 *   --at      where the cursor is, from the first job (0) to now (1)
 *   --drawn   how much of it has been drawn, the same way
 */
export function useTravel({ band, list, spans, now }) {
  const [current, setCurrent] = useState(-1);
  const [over, setOver] = useState(-1);
  const visit = useRef(null);
  const point = useCallback((index, tabbed) => {
    setOver(index);
    visit.current?.(index, tabbed);
  }, []);

  useEffect(() => {
    const node = band.current;
    const jobs = [...list.current.children];
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const state = { at: 1, to: 1, read: 1, over: -1, tabbed: 0, drawing: 0, seen: false };
    let frame = 0;
    let last = 0;
    let size = null;

    const draw = () => {
      node.style.setProperty("--at", state.at.toFixed(5));
      node.style.setProperty("--drawn", state.drawing ? state.at.toFixed(5) : 1);
    };

    const tick = time => {
      const passed = Math.min(time - last, 48);
      last = time;
      if (state.drawing) {
        const t = clamp((time - state.drawing) / DRAWS, 0, 1);
        state.at = ease(t);
        if (t === 1) state.drawing = 0;
      } else {
        state.at += (state.to - state.at) * (1 - Math.exp(-passed / 90));
        if (Math.abs(state.to - state.at) < 0.0004 || still.matches) state.at = state.to;
      }
      draw();
      frame = state.drawing || state.at !== state.to ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const read = () => {
      const { nav, short } = size;
      const { top, height } = node.getBoundingClientRect();
      const under = clamp(nav - top, 0, height - short);
      node.style.setProperty("--hidden", `${under}px`);
      node.style.setProperty("--low", (under / (height - short)).toFixed(3));
      if (!state.seen && top < innerHeight * 0.75) {
        state.seen = true;
        if (!still.matches && top > 0) state.drawing = performance.now();
        wake();
      }

      // What's being read is a little way below it.
      const line = nav + short + innerHeight * 0.22;
      const boxes = jobs.map(job => job.getBoundingClientRect());
      const index = boxes.findLastIndex(box => box.top <= line);
      setCurrent(index);
      if (index < 0) {
        state.read = 1;
      } else {
        const [from, to] = spans[index];
        const read = clamp((line - boxes[index].top) / boxes[index].height, 0, 1);
        state.read = (to - (to - from) * read) / now;
        state.drawing = 0;
      }
      // Once the last of them has gone under it, there's nothing left for it to follow.
      node.toggleAttribute("data-done", boxes.at(-1).bottom < nav + short + 16);
      aim();
    };
    const aim = () => {
      const [from, to] = spans[state.over] ?? [];
      state.to = state.over < 0 ? state.read : (from + to) / 2 / now;
      if (state.seen) wake();
    };
    const scrolled = () => {
      // Tabbing to a job can move the page to show it, and it's still the one that's pointed at. After
      // that, whatever the pointer was left on isn't what's being read any more.
      const time = performance.now();
      if (time - state.tabbed < 150) state.tabbed = time;
      else if (state.over >= 0) point(-1);
      read();
    };
    visit.current = (index, tabbed) => {
      state.over = index;
      state.tabbed = tabbed ? performance.now() : 0;
      if (index >= 0) state.drawing = 0;
      aim();
    };
    const measure = () => {
      const style = getComputedStyle(node);
      const px = name => parseFloat(style.getPropertyValue(name));
      size = { nav: px("--spacing-nav"), short: px("--short") };
      read();
    };

    // Nothing's there until it's drawn, unless someone is already further down.
    if (!still.matches && node.getBoundingClientRect().top > innerHeight * 0.75) {
      state.at = 0;
      node.style.setProperty("--drawn", 0);
      node.style.setProperty("--at", 0);
    } else state.seen = true;
    measure();
    addEventListener("scroll", scrolled, { passive: true });
    addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", scrolled);
      removeEventListener("resize", measure);
    };
  }, [band, list, spans, now, point]);

  return { reading: current, over, point };
}
