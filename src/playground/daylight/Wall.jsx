"use client";

import { use, useEffect, useRef, useState } from "react";
import { LoadContext } from "@/components/Stage/ScenePhoto";
import { Life } from "./life";
import styles from "./Wall.module.css";

/** Hangs the light on `node`, and moves it along. Whoever asks for it says where in the day it is. */
async function light(node, advance) {
  // three.js and the shaders are most of the page's weight, so they come once there's a use for them.
  const { dayAt, Room } = await import("./room");
  const room = new Room(node);
  const life = new Life();
  let frame = 0;
  let last = 0;
  let moved = 0;

  const draw = (dt, still) => {
    const place = advance(dt);
    const push = dt ? Math.min(1, moved / dt / 2600) : 0;
    moved = 0;
    const day = dayAt(place);
    life.update(dt, { place, push, still, windowWidth: room.windowWidth });
    room.render(day, life);
    node.style.setProperty(
      "--ink",
      `rgb(${day.ink.map(part => Math.round(part * 255)).join(" ")})`
    );
  };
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
    light(node, dt => latest.current(dt)).then(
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
  }, [near]);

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

  return (
    <div
      ref={wall}
      className={styles.wall}
      data-lit={shown ? true : undefined}
      onPointerMove={event => shown?.stir(Math.hypot(event.movementX, event.movementY))}
    >
      {children}
    </div>
  );
}
