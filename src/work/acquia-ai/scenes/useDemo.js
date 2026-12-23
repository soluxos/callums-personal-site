"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The chat's demonstration of itself. Each beat is one complete action, using the same controls a
 * visitor would, found by their `data-demo` name so it works at any size. Whatever the cursor is on
 * hovers, and whatever it presses goes down, as they would for a real one. It never undoes anything:
 * the conversations carry on and the last beat leaves things where the first one expects them.
 *
 * `done` marks the point after which a beat has happened. Stopped before it, a beat starts again;
 * stopped after it, the next one follows.
 */
const BEATS = [
  async ({ press, wait, act, lap, done }) => {
    // It says no every other time.
    const approved = lap % 2 === 0;
    await press(approved ? "approve" : "reject");
    act.answer(approved);
    done();
    await wait(4600);
  },
  async ({ choose, wait, done }) => {
    await choose("Signal Relaunch");
    done();
    await wait(700);
  },
  async ({ press, wait, act, done }) => {
    await press("summary");
    act.ask("summary");
    done();
    await wait(6800);
  },
  async ({ press, wait, act, done }) => {
    await press("publish");
    act.ask("publish");
    done();
    await wait(6400);
  },
  async ({ choose, wait, done }) => {
    await choose("Signal BAU");
    done();
    await wait(700);
  },
  async ({ press, wait, act, done }) => {
    await press("publish");
    act.ask("publish");
    done();
    await wait(5600);
  },
];

export function useDemo({ stage, mode, act }) {
  const [at, setAt] = useState(null);
  const [pressed, setPressed] = useState(false);
  // A visiting pointer pauses it. Using anything ends it for good.
  const [visited, setVisited] = useState(false);
  const [taken, setTaken] = useState(false);
  const running = mode === "play" && !visited && !taken;

  const count = useRef(0);
  const actions = useRef(act);
  useEffect(() => {
    actions.current = act;
  });

  useEffect(() => {
    if (!running) return;
    const stop = new AbortController();

    const wait = ms =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, ms);
        stop.signal.addEventListener("abort", () => {
          clearTimeout(timer);
          reject(stop.signal.reason);
        });
      });

    const visible = name =>
      [...stage.current.querySelectorAll(`[data-demo="${name}"]`)].find(
        node => node.offsetWidth && !node.closest("[inert]")
      );

    let under = null;
    const leave = () => {
      under?.removeAttribute("data-hover");
      under?.removeAttribute("data-pressed");
      under = null;
    };

    const press = async name => {
      const control = visible(name);
      const box = control?.getBoundingClientRect();
      if (!box) return;
      leave();
      const frame = stage.current.getBoundingClientRect();
      setAt({
        // Low and to the right, so it doesn't cover what it's pressing.
        x: box.left - frame.left + Math.min(box.width * 0.8, box.width - 14),
        y: box.top - frame.top + box.height * 0.68,
      });
      await wait(560);
      under = control;
      under.setAttribute("data-hover", "");
      await wait(420);
      setPressed(true);
      under.setAttribute("data-pressed", "");
      await wait(150);
      setPressed(false);
      under.removeAttribute("data-pressed");
    };

    // By its card where there is room for one, otherwise from the menu in the composer.
    const choose = async name => {
      if (visible(name)) await press(name);
      else {
        await press("picker");
        actions.current.openMenu(true);
        await wait(420);
        await press(`menu ${name}`);
        actions.current.openMenu(false);
      }
      actions.current.choose(name);
    };

    const run = async () => {
      await wait(1800);
      for (;;) {
        const beat = count.current % BEATS.length;
        await BEATS[beat]({
          press,
          choose,
          wait,
          act: actions.current,
          lap: Math.floor(count.current / BEATS.length),
          done: () => (count.current += 1),
        });
      }
    };
    // Interrupted: it lets go of everything.
    run().catch(() => {
      leave();
      setPressed(false);
      actions.current.openMenu(false);
    });
    return () => stop.abort();
  }, [running, stage]);

  return {
    running,
    at,
    pressed,
    handlers: {
      onPointerMove: event => event.pointerType === "mouse" && setVisited(true),
      onPointerLeave: () => setVisited(false),
      onPointerDownCapture: () => setTaken(true),
      onKeyDownCapture: () => setTaken(true),
      onFocusCapture: event => event.target.matches(":focus-visible") && setTaken(true),
    },
  };
}
