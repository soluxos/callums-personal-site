"use client";

import { useRef } from "react";
import Knife from "./Knife";
import styles from "./Mat.module.css";
import toy from "./Toy.module.css";
import { useMat } from "./useMat";

const CUTS = [
  [
    [0.14, 0.72],
    [0.3, 0.42],
    [0.5, 0.58],
    [0.72, 0.28],
  ],
  [
    [0.24, 0.2],
    [0.44, 0.3],
    [0.62, 0.64],
    [0.84, 0.76],
  ],
  [
    [0.2, 0.5],
    [0.42, 0.72],
    [0.6, 0.4],
    [0.82, 0.48],
  ],
];
const STEP = 3;
// How long it's left alone for before it carries on by itself, in seconds.
const ALONE = 4;

/** The whole mat, and a knife to use on it. It cuts itself until someone takes over. */
export default function Toy({ mode }) {
  const turn = useRef(0);
  const wait = useRef(0.6);
  const cutting = useRef(null);
  const still = mode === "still";

  const { canvas, knife, mat } = useMat({
    mode,
    square: width => Math.max(19, Math.min(26, width / 34)),
    prepare: mat => mat.finish(CUTS.at(-1)),
    tick(mat, dt) {
      if (still || mat.stroke || mat.held) return;
      wait.current -= dt;
      if (wait.current > 0) return;
      mat.release(mat.cuts.at(-1));
      mat.perform(CUTS[turn.current++ % CUTS.length], {
        done(cut) {
          mat.release(cut);
          wait.current = 1.1;
        },
      });
    },
  });

  const place = event => {
    const box = canvas.current.getBoundingClientRect();
    return [(event.clientX - box.left) / mat.scale, (event.clientY - box.top) / mat.scale];
  };
  const hold = (event, up) => {
    const [x, y] = place(event);
    // Whatever it was in the middle of, it leaves.
    if (mat.stroke) {
      mat.release(mat.stroke.cut);
      mat.stroke = null;
    }
    mat.cuts.forEach(cut => cut !== cutting.current && mat.release(cut));
    mat.held = true;
    mat.knife = { x, y, up };
  };
  const leave = () => {
    if (!mat) return;
    mat.release(cutting.current);
    cutting.current = null;
    if (mat.knife) mat.knife = { ...mat.knife, up: 1 };
    mat.show(0);
    mat.held = false;
    wait.current = ALONE;
  };

  return (
    <div
      className={`${styles.mat} ${toy.mat}`}
      role="img"
      aria-label="A green cutting mat with a craft knife over it. Dragging across it leaves a cut, which closes up again."
      onPointerEnter={event => mat && event.pointerType === "mouse" && hold(event, 1)}
      onPointerDown={event => {
        if (!mat || event.button) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        hold(event, 0);
        cutting.current = mat.begin(place(event));
      }}
      onPointerMove={event => {
        if (!mat) return;
        const cut = cutting.current;
        if (!cut) return event.pointerType === "mouse" && hold(event, 1);
        const moves = event.nativeEvent.getCoalescedEvents?.() ?? [];
        const points = [...cut.points];
        for (const move of moves.length ? moves : [event]) {
          const [x, y] = place(move);
          const [lastX, lastY] = points.at(-1);
          if (Math.hypot(x - lastX, y - lastY) >= STEP) points.push([x, y]);
        }
        if (points.length !== cut.points.length) mat.extend(cut, points);
        hold(event, 0);
      }}
      onPointerUp={event => {
        if (!mat || !cutting.current) return;
        mat.release(cutting.current);
        cutting.current = null;
        if (event.pointerType === "mouse") hold(event, 1);
        else leave();
      }}
      onPointerCancel={leave}
      onPointerLeave={event => event.pointerType === "mouse" && !cutting.current && leave()}
    >
      <canvas ref={canvas} />
      <Knife ref={knife} />
    </div>
  );
}
