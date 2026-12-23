"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The shop's demonstration of itself, one small, complete action at a time, on the same controls a
 * visitor would use. They're found by their `data-demo` name, so it works at any size. The last
 * beats put back what the first ones changed, so it can go round for ever. `done` marks the point
 * after which a beat has happened: stopped before it, a beat starts again.
 */
const BEATS = [
  step("size-1kg", act => act.setSize("1kg"), 1500),
  step("grind-cafetiere", act => act.setGrind("cafetiere"), 1300),
  step("grind-espresso", act => act.setGrind("espresso"), 1500),
  step("quantity", act => act.setQuantity(3), 1500),
  step("add", act => act.add(), 2300),
  step("quantity", act => act.setQuantity(1), 1100),
  step("next", act => act.turn(1), 6000),
  step("next", act => act.turn(1), 1900),
  step("grind-wholebean", act => act.setGrind("wholebean"), 1300),
  step("size-200g", act => act.setSize("200g"), 1200),
  step("mug", act => act.empty(), 1500),
];

/** Moves to a control, presses it, and gives the result time to be seen. */
function step(name, change, pause) {
  return async ({ point, press, act, done, wait }) => {
    await point(`[data-demo='${name}']`);
    await press();
    change(act());
    done();
    await wait(pause);
  };
}

export function useDemo({ stage, mode, act }) {
  const [cursor, setCursor] = useState({ x: 560, y: 420 });
  const [pressed, setPressed] = useState(false);
  // A visiting pointer pauses it. Using anything ends it for good.
  const [visited, setVisited] = useState(false);
  const [taken, setTaken] = useState(false);
  const running = mode === "play" && !visited && !taken;

  const beat = useRef(0);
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

    // What the cursor is on answers it, just as it would a real one.
    let under = null;
    const leave = () => {
      under?.removeAttribute("data-hover");
      under?.removeAttribute("data-pressed");
      under = null;
    };

    const tools = {
      wait,
      act: () => actions.current,
      done: () => {
        beat.current = (beat.current + 1) % BEATS.length;
      },
      point: async selector => {
        const control = stage.current.querySelector(selector);
        const box = control?.getBoundingClientRect();
        const frame = stage.current.getBoundingClientRect();
        if (!box) return;
        setCursor({
          x: box.left - frame.left + box.width * 0.56,
          y: box.top - frame.top + box.height * 0.6,
        });
        if (control !== under) {
          // It sets off slowly, and slows down again well before it stops.
          await wait(140);
          leave();
          await wait(540);
          control.setAttribute("data-hover", "");
          under = control;
        }
        await wait(220);
      },
      press: async () => {
        setPressed(true);
        under?.setAttribute("data-pressed", "");
        await wait(170);
        under?.removeAttribute("data-pressed");
        setPressed(false);
      },
    };
    const run = async () => {
      await wait(1000);
      for (;;) await BEATS[beat.current](tools);
    };
    // Interrupted: let go, and start this beat again next time.
    run().catch(() => {
      leave();
      setPressed(false);
    });
    return () => stop.abort();
  }, [running, stage]);

  return {
    running,
    cursor: { ...cursor, pressed },
    handlers: {
      onPointerMove: event => event.pointerType === "mouse" && setVisited(true),
      onPointerLeave: () => setVisited(false),
      onPointerDownCapture: () => setTaken(true),
      onKeyDownCapture: () => setTaken(true),
      onFocusCapture: event => event.target.matches(":focus-visible") && setTaken(true),
    },
  };
}
