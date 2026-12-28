"use client";

import { useEffect, useRef, useState } from "react";
import { places, remove } from "../ui/layout";

const HEADING = "d-heading";

/** What the drawn pointer can be on. Whatever that is, it answers as it would to a real one. */
const ANSWERS = "button, input, textarea, select, [data-part]";

const ease = t => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/**
 * The builder's demonstration of itself. It moves a drawn pointer about the screen and uses the
 * same controls, in the same way, as a visitor would. Whatever it does it undoes again, with the
 * undo button, so it can go round for ever. `done` marks the point after which a beat has happened:
 * stopped before it, the beat starts again; stopped after it, the next one follows.
 */
const BEATS = [
  async ({ point, carryTo, wait, done }) => {
    await point("[data-demo='add-paragraph']", { x: 0.35 });
    await carryTo({ type: "paragraph" }, { parent: "c-text", index: 1 });
    done();
    await wait(1500);
  },
  async ({ point, carryTo, wait, done }) => {
    await point("[data-face='b-photo']", { x: 0.3 });
    await carryTo({ id: "b-photo" }, { parent: "a-hero", index: 1 });
    done();
    await wait(1700);
  },
  async ({ point, press, wait, stacked, tools, done }) => {
    await point(`[data-face='${HEADING}']`, { x: 0.36 });
    await press();
    tools.open(HEADING);
    await wait(900);
    await point("[data-demo='tab-Styles']");
    await press();
    tools.setTab("Styles");
    await wait(700);
    await point("[data-choice='2']");
    await press();
    tools.act({ do: "set", id: HEADING, update: { props: { colour: 2 } } });
    await wait(900);
    await point("[inputmode='decimal']", { x: 0.7 });
    await press();
    // On a phone the settings lie over most of the page, and a heading has to fit in what's left.
    const largest = stacked() ? 54 : 64;
    for (let size = 46; size <= largest; size += 2) {
      tools.act({ do: "set", id: HEADING, update: { props: { size } } });
      await wait(55);
    }
    await wait(1100);
    await point("[data-demo='apply']");
    await press();
    tools.close();
    tools.setTab("Settings");
    done();
    await wait(1300);
  },
  async ({ point, press, wait, tools, now, done }) => {
    while (now().past.length) {
      await point("[data-step='undo']");
      await press();
      tools.step("undo");
      await wait(1000);
    }
    done();
    await wait(900);
  },
];

export function useBuilderDemo({ stage, canvas, cursor, mode, tools, now }) {
  const [pressed, setPressed] = useState(false);
  // A visiting pointer pauses it. Using anything ends it for good.
  const [visited, setVisited] = useState(false);
  const [taken, setTaken] = useState(false);
  const running = mode === "play" && !visited && !taken;

  const beat = useRef(0);
  const at = useRef(null);
  const latest = useRef(null);
  useEffect(() => {
    latest.current = { tools, now };
  });

  useEffect(() => {
    if (!running) return;
    const stop = new AbortController();
    const live = new Proxy({}, { get: (_, name) => latest.current.tools[name] });
    const done = () => {
      beat.current = (beat.current + 1) % BEATS.length;
    };

    const wait = ms =>
      new Promise((resolve, reject) => {
        if (stop.signal.aborted) return reject(stop.signal.reason);
        const timer = setTimeout(resolve, ms);
        stop.signal.addEventListener("abort", () => {
          clearTimeout(timer);
          reject(stop.signal.reason);
        });
      });

    // The control under the pointer, the field it clicked into, and whether its hands are full.
    let under = null;
    let typing = null;
    let holding = false;
    const leave = () => {
      under?.removeAttribute("data-hover");
      under?.removeAttribute("data-pressed");
      under = null;
    };
    const blur = () => {
      typing?.removeAttribute("data-focused");
      typing = null;
    };
    const look = () => {
      if (holding || !at.current || !stage.current) return;
      const { left, top } = stage.current.getBoundingClientRect();
      const seen = document.elementFromPoint(at.current.x + left, at.current.y + top);
      // A choice is drawn by its label, with the real control laid over it.
      const next = stage.current.contains(seen)
        ? (seen.closest("label") ?? seen.closest(ANSWERS))
        : null;
      if (next === under) return;
      leave();
      under = next;
      under?.setAttribute("data-hover", "");
    };

    const put = (x, y) => {
      at.current = { x, y };
      cursor.current.style.transform = `translate(${x}px, ${y}px)`;
      look();
    };

    /** Travels to a point on the stage in a shallow arc. Where that is can move while it's going. */
    const travel = (place, during) =>
      new Promise((resolve, reject) => {
        const from = at.current;
        let to = place();
        const far = Math.hypot(to.x - from.x, to.y - from.y);
        const time = Math.min(1150, 420 + far * 1.05);
        const bend = Math.min(26, far * 0.06);
        const begun = performance.now();
        const tick = now => {
          // The page can be gone a moment before this is told to stop.
          if (stop.signal.aborted || !stage.current) return reject(stop.signal.reason);
          const t = Math.min(1, (now - begun) / time);
          const k = ease(t);
          to = place();
          const arc = Math.sin(Math.PI * k) * bend;
          put(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k - arc);
          during?.();
          if (t < 1) requestAnimationFrame(tick);
          else resolve();
        };
        requestAnimationFrame(tick);
      });

    const point = async (selector, { x = 0.5, y = 0.5 } = {}) => {
      const target = [...stage.current.querySelectorAll(selector)].find(
        node => node.offsetParent && node.getBoundingClientRect().width
      );
      if (!target) return;
      await travel(() => {
        const frame = stage.current.getBoundingClientRect();
        const box = target.getBoundingClientRect();
        return {
          x: box.left - frame.left + box.width * x,
          y: box.top - frame.top + box.height * y,
        };
      });
      await wait(120);
    };

    const press = async () => {
      setPressed(true);
      blur();
      under?.setAttribute("data-pressed", "");
      if (under?.matches("input, textarea")) {
        typing = under;
        typing.setAttribute("data-focused", "");
      }
      await wait(140);
      under?.removeAttribute("data-pressed");
      setPressed(false);
    };

    /** Picks up whatever is under the pointer, takes it to a place in the layout and lets go. */
    const carryTo = async (source, { parent, index }) => {
      const { layout, width } = latest.current.now;
      const { type } = source.id ? { type: "image" } : source;
      const base = source.id ? remove(layout, source.id) : layout;
      const spot = places(base, type, width).spots.find(
        place => place.parent === parent && place.index === index
      );
      const frame = () => stage.current.getBoundingClientRect();
      const tree = () => canvas.current.getBoundingClientRect();
      const px = tree().width / width;
      const from = at.current;
      const onScreen = () => [at.current.x + frame().left, at.current.y + frame().top];
      setPressed(true);
      under?.setAttribute("data-pressed", "");
      await wait(180);
      leave();
      holding = true;
      live.placeCarrier(...onScreen());
      live.carry.start(source, ...onScreen());

      let to = () => ({
        x: tree().left - frame().left + (spot.x + 44) * px,
        y: tree().top - frame().top + (spot.y + 20) * px,
      });
      if (source.id) {
        const row = canvas.current.querySelector(`[data-face='${source.id}']`);
        const lift = from.y + tree().top - row.getBoundingClientRect().top;
        to = () => ({ x: from.x + 10 * px, y: lift + (spot.y + 5) * px });
      }
      await travel(to, () => {
        live.placeCarrier(...onScreen());
        live.carry.move(...onScreen());
      });
      await wait(260);
      setPressed(false);
      live.carry.end(true);
      holding = false;
    };

    const run = async () => {
      if (!at.current) {
        const { width, height } = stage.current.getBoundingClientRect();
        put(width * 0.55, height * 0.62);
      }
      await wait(1000);
      const kit = { point, press, carryTo, wait, done, tools: live };
      kit.now = () => latest.current.now;
      kit.stacked = () => stage.current.clientWidth < 640;
      for (;;) await BEATS[beat.current](kit);
    };
    // Interrupted: let go of everything, and pick up from the start of this beat next time.
    run().catch(() => {
      leave();
      blur();
      setPressed(false);
      // Only what the demo picked up: a visitor might already be carrying something.
      if (holding) live.carry.end(false);
    });
    // Things move under a pointer that's keeping still, too.
    const looking = setInterval(look, 100);
    return () => {
      clearInterval(looking);
      stop.abort();
    };
  }, [running, stage, canvas, cursor]);

  return {
    running,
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
