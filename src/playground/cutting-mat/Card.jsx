"use client";

import { useContext, useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { LapContext } from "@/components/Stage/turns";
import Knife from "./Knife";
import styles from "./Mat.module.css";
import { useMat } from "./useMat";

const CUT = [
  [0.17, 0.7],
  [0.34, 0.4],
  [0.54, 0.56],
  [0.76, 0.3],
];

/** A mat with a cut in it. When it's its turn the cut heals, and the knife makes it again. */
export default function Card({ mode }) {
  const onLap = useContext(LapContext);
  const pause = useRef(0);

  const { canvas, knife } = useMat({
    mode,
    square: width => width / 19,
    prepare: mat => mat.finish(CUT),
    tick(mat, dt) {
      if (mode !== "play" || mat.stroke) return;
      // A moment to look at it before it goes round again.
      pause.current -= dt;
      if (pause.current > 0) return;
      mat.release(mat.cuts.at(-1));
      mat.perform(CUT, {
        wait: 2.1,
        done() {
          pause.current = 1.8;
          onLap?.();
        },
      });
    },
  });

  return (
    <Stage mode={mode}>
      <div className={styles.mat}>
        <canvas ref={canvas} />
        <Knife ref={knife} />
      </div>
    </Stage>
  );
}
