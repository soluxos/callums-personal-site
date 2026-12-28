"use client";

import { useEffect, useRef, useState } from "react";
import { control } from "../ui";

const TYPED = { before: "Stay for ", from: "the sunset", to: "one more" };

/**
 * The editor's demonstration of itself. Each beat is a small, complete action that uses the same
 * controls a visitor would, found by their `data-demo` name so it works at any size. The last beats
 * undo the first ones, so it can go round for ever. `done` marks the point after which a beat has
 * happened: stopped before it, a beat starts again; stopped after it, the next one follows.
 */
const BEATS = [
  async ({ point, press, wait, act, done }) => {
    await point("[data-swatch='1']");
    await press();
    act.set({ photo: 1 });
    done();
    await wait(1500);
  },
  ({ retype }) => retype(TYPED.from, TYPED.to),
  async ({ point, wait, act, hold, done }) => {
    act.setTab("Components");
    await point("[data-demo='Quote']");
    hold(true);
    await wait(180);
    act.setCarried("Quote");
    await wait(260);
    await point("[data-id='hero']", { x: 0.56, y: 0.93 }, () => act.setGap(1));
    await wait(420);
    hold(false);
    act.setCarried(null);
    act.setGap(null);
    act.insert("Quote", 1);
    done();
    await wait(2000);
  },
  async ({ point, press, wait, act, done }) => {
    await point("[data-demo='publish']");
    await press();
    act.publish();
    done();
    await wait(3700);
  },
  async ({ point, press, wait, act, done }) => {
    await point("[data-demo='remove']");
    await press();
    act.remove();
    done();
    await wait(1300);
  },
  async ({ point, press, wait, act, done }) => {
    await point("[data-swatch='0']");
    await press();
    act.set({ photo: 0 });
    done();
    await wait(1300);
  },
  ({ retype }) => retype(TYPED.to, TYPED.from),
];

export function useDemo({ stage, mode, act }) {
  const [cursor, setCursor] = useState({ x: 420, y: 360 });
  const [pressed, setPressed] = useState(false);
  const [typing, setTyping] = useState(false);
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
    const act = actions.current;
    const done = () => {
      beat.current = (beat.current + 1) % BEATS.length;
    };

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

    const point = async (selector, { x = 0.5, y = 0.5 } = {}, onNear) => {
      const node = stage.current.querySelector(selector);
      const box = node?.getBoundingClientRect();
      const frame = stage.current.getBoundingClientRect();
      if (!box) return;
      setCursor({
        x: box.left - frame.left + box.width * x,
        y: box.top - frame.top + box.height * y,
      });
      leave();
      await wait(520);
      // Carrying something, it's the page that answers.
      if (onNear) onNear();
      else {
        under = node.closest(`.${control}`);
        under.setAttribute("data-hover", "");
      }
      await wait(340);
    };

    const hold = held => {
      setPressed(held);
      under?.toggleAttribute("data-pressed", held);
    };
    const press = async () => {
      hold(true);
      await wait(150);
      hold(false);
    };

    const retype = async (from, to) => {
      await point("[data-demo='text'] input", { x: 0.7 });
      await press();
      setTyping(true);
      await wait(350);
      for (let n = from.length - 1; n >= 0; n--) {
        act.set({ heading: TYPED.before + from.slice(0, n) });
        await wait(26);
      }
      await wait(160);
      for (let n = 1; n <= to.length; n++) {
        act.set({ heading: TYPED.before + to.slice(0, n) });
        await wait(62);
      }
      done();
      await wait(700);
      setTyping(false);
      await wait(500);
    };

    const run = async () => {
      await wait(1100);
      const tools = { point, press, retype, wait, act, done, hold };
      for (;;) await BEATS[beat.current](tools);
    };
    // Interrupted: let go of everything, and pick up from the start of this beat next time.
    run().catch(() => {
      leave();
      setPressed(false);
      setTyping(false);
      act.setCarried(null);
      act.setGap(null);
    });
    return () => stop.abort();
  }, [running, stage]);

  return {
    running,
    typing,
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
