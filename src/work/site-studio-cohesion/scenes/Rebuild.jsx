"use client";

import { memo, use, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LoadContext } from "@/components/Stage/ScenePhoto";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Cursor, IconButton, LayoutCanvas, loose, scaled, StudioUI } from "../ui";
import { change } from "../ui/layout";
import { HOME } from "./Inspace";
import { eraser, LINES, write } from "./lines";
import styles from "./Rebuild.module.css";

const STEPS = [
  ["hold", 1500],
  ["go", 3400],
  ["reach", 900],
  ["press", 180],
  ["open", 2300],
  ["next", 1500],
];
const [HOLD, GO, REACH, PRESS, OPEN] = STEPS.keys();
const GOING = STEPS[GO][1] - 300;

const OPENED = ["f-row", "o-quote"].reduce(
  (layout, id) => change(layout, id, () => ({ closed: true })),
  HOME
);
const CLOSED = change(OPENED, "c-text", () => ({ closed: true }));

/** How wide the layout is, in design pixels, with room to spare or without. The stylesheet has these too. */
const [ROOMY, NARROW] = [540, 336];

const say = number => number.toLocaleString("en-GB");

/** The picture of all the code, once there's any need for it, and again whenever the scene changes size. */
function useCode(scene) {
  const near = use(LoadContext) !== "later";
  const [code, setCode] = useState(null);
  const [width, setWidth] = useState(ROOMY);

  useLayoutEffect(() => {
    const node = scene.current;
    const look = () => setWidth(node.clientWidth < 1000 ? NARROW : ROOMY);
    look();
    const observer = new ResizeObserver(look);
    observer.observe(node);
    return () => observer.disconnect();
  }, [scene]);

  useEffect(() => {
    if (!near) return;
    const node = scene.current;
    let turn = 0;
    const draw = async () => {
      turn += 1;
      const mine = turn;
      const { clientWidth, clientHeight } = node;
      if (!clientWidth) return;
      const gaps = [...node.querySelectorAll("[data-now] > [data-gap]")].map(
        ({ offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h }) => [x, y, w, h]
      );
      const [[x, y, w, h]] = gaps;
      const size = {
        width: clientWidth,
        height: clientHeight,
        density: Math.min(2, window.devicePixelRatio),
      };
      const pause = () =>
        new Promise(done => requestAnimationFrame(() => done(mine === turn && scene.current)));
      const written = await write({ ...size, gaps, centre: [x + w / 2, y + h / 2] }, pause);
      if (written) setCode({ ...written, ...size });
    };
    const observer = new ResizeObserver(draw);
    observer.observe(node);
    return () => {
      turn += 1;
      observer.disconnect();
    };
  }, [scene, near, width]);

  return [code, width];
}

/** Every line of it, until it's `going`, and then fewer and fewer. `count` is told how many are left. */
function Code({ code, going, moving, count }) {
  const canvas = useRef(null);
  const work = useRef(null);

  useLayoutEffect(() => {
    if (!code) return;
    const paint = canvas.current.getContext("2d");
    [canvas.current.width, canvas.current.height] = [code.picture.width, code.picture.height];
    paint.drawImage(code.picture, 0, 0);
    work.current = { take: eraser(paint, code), spent: work.current?.spent ?? 0 };
  }, [code]);

  useEffect(() => {
    if (!going || !moving || !code) return;
    const number = count.current;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const { current } = work;
      current.spent += now - last;
      last = now;
      const part = Math.min(1, current.spent / GOING);
      const left = current.take(part * part * (1.7 - 0.7 * part));
      number.firstChild.nodeValue = say(Math.round((left / code.count) * LINES));
      if (part < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [going, moving, code, count]);

  return <canvas ref={canvas} className={styles.code} data-written={code ? true : undefined} />;
}

/** `at` is how far along this one is: before its code goes, or after. Only one of them ever changes. */
const Screen = memo(function Screen({ n, now, at, code, width, mode }) {
  const count = useRef(null);
  const gone = at > GO;
  const opened = at >= OPEN;
  return (
    <div className={styles.screen} style={{ "--n": n }} data-now={now || undefined}>
      <i className={styles.place} data-gap />
      {gone ? null : (
        <Code
          code={code}
          going={at === GO}
          moving={mode === "play" || mode === "rest"}
          count={count}
        />
      )}
      <p className={`${styles.count} ${loose}`} data-gap>
        <b ref={count}>{gone ? "0" : say(LINES)}</b>
        lines of AngularJS
      </p>
      <div className={`${styles.panel} ${scaled}`} data-open={opened || undefined}>
        <div className={styles.tools}>
          <IconButton icon="plus" label="Elements" kind="primary" />
          <IconButton icon="undo" label="Undo" />
          <IconButton icon="redo" label="Redo" disabled />
        </div>
        <div className={styles.canvas}>
          <LayoutCanvas
            layout={opened ? OPENED : CLOSED}
            width={width}
            selected={opened ? "d-heading" : undefined}
            reached={at === REACH || at === PRESS ? "c-text" : undefined}
            pressed={at === PRESS}
            still={mode === "still"}
          />
          <Cursor
            x={at < REACH ? width * 0.7 : width - (at >= OPEN ? 200 : 50)}
            y={at < REACH ? 330 : at >= OPEN ? 172 : 112}
            hidden={at < REACH || at > OPEN}
            pressed={at === PRESS}
          />
        </div>
      </div>
    </div>
  );
});

/**
 * 100,000 lines of AngularJS, all of them there to be seen, with one part of the app built in React in
 * the middle. The lines go, and what's left opens up and gets to work. Then along comes the next lot.
 */
export default function Rebuild({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "hold" });
  const scene = useRef(null);
  const [code, width] = useCode(scene);
  const moving = step === "next";
  const now = lap + (moving ? 1 : 0);
  return (
    <Stage mode={mode}>
      <StudioUI ref={scene} className={styles.scene} style={{ "--now": now, "--canvas": width }}>
        <div className={styles.strip}>
          {/* The next one's put there while nothing's moving, long before it's needed. */}
          {[lap, lap + 1].map(n => (
            <Screen
              key={n}
              n={n}
              now={n === now}
              at={n > lap ? HOLD : moving ? STEPS.length : Math.max(HOLD, index)}
              code={code}
              width={width}
              mode={mode}
            />
          ))}
        </div>
      </StudioUI>
    </Stage>
  );
}
