"use client";

import { use, useEffect, useRef, useState } from "react";
import { LoadContext } from "@/components/Stage/ScenePhoto";
import { Life } from "./life";
import styles from "./Wall.module.css";

/** Hangs the light on `node`, and moves it along. Whoever asks for it says where in the day it is. */
async function light(node, advance, onLost) {
  // three.js and the shaders are most of the page's weight, so they come once there's a use for them.
  const { dayAt, Room } = await import("./room");
  const room = new Room(node, { onLost });
  const life = new Life();
  let frame = 0;
  let last = 0;
  let moved = 0;
  let held = false;

  const draw = (dt, still) => {
    const place = advance(dt);
    const push = dt ? Math.min(1, moved / dt / 2600) : 0;
    moved = 0;
    const day = dayAt(place);
    life.update(dt, { place, push, still, windowWidth: room.windowWidth });
    room.render(day, life);
    const ink = day.ink.map(part => Math.round(part * 255)).join(" ");
    node.style.setProperty("--ink", `rgb(${ink})`);
    node.style.setProperty("--ink-faint", `rgb(${ink} / 0.3)`);
  };
  // A new size wipes it, and there may not be another frame coming.
  room.onResize = () => frame || draw(0, held);
  const tick = now => {
    frame = requestAnimationFrame(tick);
    // Never backwards, and never a leap after it's been away.
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    draw(dt);
  };

  return {
    stir: distance => (moved += distance),
    run() {
      held = false;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    /** Once, as it is, with nothing moving. */
    hold() {
      this.stop();
      held = true;
      draw(1, true);
    },
    end() {
      this.stop();
      room.dispose();
    },
  };
}

/**
 * Light from a window, on a wall.
 *
 * advance  gets how many seconds have gone by, and returns the place in the day to draw
 * place    where that is, for when it isn't moving by itself
 */
export default function Wall({ mode, advance, place, children }) {
  const wall = useRef(null);
  const [shown, setShown] = useState(null);
  // How many times it's had to be made again.
  const [again, setAgain] = useState(0);
  const near = use(LoadContext) !== "later";
  const latest = useRef(advance);
  useEffect(() => {
    latest.current = advance;
  });

  useEffect(() => {
    if (!near) return;
    const node = wall.current;
    let gone = false;
    let made = null;
    const onLost = () => setAgain(count => count + 1);
    light(node, dt => latest.current(dt), onLost).then(
      it => {
        if (gone) return it.end();
        made = it;
        setShown(it);
      },
      // Without WebGL it's a plain wall.
      () => {}
    );
    return () => {
      gone = true;
      made?.end();
      setShown(null);
    };
  }, [near, again]);

  useEffect(() => {
    if (!shown) return;
    if (mode === "still") shown.hold();
    else if (mode === "paused") shown.stop();
    else shown.run();
    return () => shown.stop();
  }, [shown, mode]);

  useEffect(() => {
    if (shown && mode === "still") shown.hold();
  }, [shown, mode, place]);

  // Measured from the last place it was, because an iPhone doesn't say how far a finger has moved.
  const from = useRef(null);
  const stir = ({ clientX: x, clientY: y }) => {
    if (from.current) shown?.stir(Math.hypot(x - from.current[0], y - from.current[1]));
    from.current = [x, y];
  };
  const letGo = () => (from.current = null);

  return (
    <div
      ref={wall}
      className={styles.wall}
      data-lit={shown ? true : undefined}
      onPointerMove={stir}
      onPointerLeave={letGo}
      onPointerCancel={letGo}
    >
      {children}
    </div>
  );
}
