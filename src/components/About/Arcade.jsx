"use client";

import { use, useEffect, useRef } from "react";
import { LapContext } from "@/components/Stage/turns";
import Stage from "@/components/Stage/Stage";
import styles from "./Arcade.module.css";
import { startGame } from "./game";

/**
 * A creature made of blocks, a ball and a bat. It plays itself until someone moves over it, touches it or
 * uses the arrow keys, and then the bat is theirs.
 */
export default function Arcade({ mode }) {
  const canvas = useRef(null);
  const game = useRef(null);
  const onLap = use(LapContext);
  const lap = useRef(onLap);

  useEffect(() => {
    lap.current = onLap;
  }, [onLap]);

  useEffect(() => {
    game.current = startGame(canvas.current, { onLap: () => lap.current?.() });
    return () => game.current.stop();
  }, []);

  useEffect(() => game.current.setMode(mode), [mode]);

  return (
    <Stage mode={mode}>
      <div
        className={styles.court}
        tabIndex={0}
        role="application"
        aria-label="A small game. A ball knocks blocks out of a creature, and the left and right arrow keys move the bat."
      >
        <canvas ref={canvas} />
      </div>
    </Stage>
  );
}
