"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The report's demonstration of itself. Every beat uses the same controls a visitor would, found by
 * their `data-demo` name so it works at any size, and only does things EvenUI does: undoing and
 * scanning again are what bring it back to where it started. `done` marks the point after which a
 * beat has happened: stopped before it, a beat starts again; stopped after it, the next one follows.
 */
const BEATS = [
  async ({ press, wait, act, done }) => {
    await press("copy");
    act.setCopied(true);
    done();
    await wait(1500);
  },
  async ({ press, wait, act, done }) => {
    await press("spacing");
    act.choose("spacing");
    done();
    await wait(2500);
  },
  async ({ press, wait, act, done }) => {
    await press("radius");
    act.choose("radius");
    await wait(1500);
    await press("intentional");
    act.markIntentional();
    done();
    await wait(2300);
  },
  async ({ press, wait, act, done }) => {
    await press("undo");
    act.restore();
    done();
    await wait(900);
  },
  async ({ press, wait, act, done }) => {
    await press("scan");
    act.scan();
    done();
    await wait(4000);
  },
  async ({ press, wait, act, done }) => {
    await press("colour");
    act.choose("colour");
    done();
    await wait(2300);
  },
];

export function useDemo({ stage, mode, act }) {
  const [cursor, setCursor] = useState({ x: 640, y: 420 });
  const [pressed, setPressed] = useState(false);
  // A visiting pointer pauses it. Using anything ends it for good.
  const [visited, setVisited] = useState(false);
  const [taken, setTaken] = useState(false);
  const running = mode === "play" && !visited && !taken;

  const beat = useRef(0);
  const byKeyboard = useRef(false);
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

    /** Goes to a control and presses it. One that's gone or out of sight is waited for instead. */
    const press = async name => {
      const target = stage.current.querySelector(`[data-demo="${name}"]`);
      const frame = stage.current.getBoundingClientRect();
      let box = target?.getBoundingClientRect();
      if (box && (box.right > frame.right || box.left < frame.left)) {
        actions.current.reveal(name);
        await wait(600);
        box = target.getBoundingClientRect();
      }
      if (box?.width) {
        const wide = box.width > 160;
        setCursor({
          x: box.left - frame.left + (wide ? box.width * 0.62 : box.width * 0.6),
          y: box.top - frame.top + box.height * (wide ? 0.45 : 0.62),
        });
      }
      await wait(180);
      leave();
      await wait(420);
      if (box?.width) under = target;
      under?.setAttribute("data-hover", "");
      await wait(280);
      setPressed(true);
      under?.setAttribute("data-pressed", "");
      await wait(150);
      under?.removeAttribute("data-pressed");
      setPressed(false);
    };
    const done = () => {
      beat.current = (beat.current + 1) % BEATS.length;
    };

    const run = async () => {
      await wait(1300);
      for (;;) {
        // Read afresh each time, so a beat always acts on what's there now.
        const now = new Proxy({}, { get: (_, name) => actions.current[name] });
        await BEATS[beat.current]({ press, wait, done, act: now });
      }
    };
    // Interrupted: let go, and pick up from the start of this beat next time.
    run().catch(() => {
      leave();
      setPressed(false);
    });
    return () => stop.abort();
  }, [running, stage]);

  const keyboard = useCallback(() => byKeyboard.current, []);

  return {
    running,
    cursor: { ...cursor, pressed },
    keyboard,
    handlers: {
      onPointerMove: event => event.pointerType === "mouse" && setVisited(true),
      onPointerLeave: () => setVisited(false),
      onPointerDownCapture: () => {
        byKeyboard.current = false;
        setTaken(true);
      },
      onKeyDownCapture: () => {
        byKeyboard.current = true;
        setTaken(true);
      },
      onFocusCapture: event => event.target.matches(":focus-visible") && setTaken(true),
    },
  };
}
