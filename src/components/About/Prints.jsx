"use client";

import { useEffect, useRef, useState } from "react";
import ScenePhoto from "@/components/Stage/ScenePhoto";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Prints.module.css";

const STEPS = [
  ["send", 1150],
  ["look", 2300],
];

// Each is [file, what's in it, how straight it was put down, and where].
const PRINTS = [
  ["image-12.jpg", "A boat moored on a cobbled quay in Stockholm", -2.5, 0, 0],
  ["image-7.jpg", "Two cocktails on a table by the sea", 3.5, 3, -3],
  ["image-8.jpg", "The sun going down behind some hills across the water", -5, -4, 2],
  ["image-10.jpg", "Yachts in a marina", 1.5, 2, 3],
  ["image-9.jpg", "A tall tree and a few stars", 6, -2, -2],
  ["image-2.jpg", "A street of old shopfronts", -3.5, 4, 1],
];
// How far to drag one before letting go of it sends it to the bottom, in px.
const FAR = 48;
// How long after someone has had a go before it carries on by itself.
const PATIENCE = 5000;

/** A pile of Callum's photos. Press or drag the top one and it goes to the bottom. */
export default function Prints({ mode }) {
  const [{ taken, side }, setTaken] = useState({ taken: 0, side: 1 });
  const [busy, setBusy] = useState(0);
  const { index, lap } = useLoop(STEPS, {
    mode: busy && mode === "play" ? "rest" : mode,
    rest: "look",
  });
  const sent = taken + lap + (index >= 0 ? 1 : 0);
  const top = sent % PRINTS.length;

  const drag = useRef(null);
  const pile = useRef(null);

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setBusy(0), PATIENCE);
    return () => clearTimeout(timer);
  }, [busy]);

  const put = (x, y) => {
    pile.current.style.setProperty("--dx", `${x}px`);
    pile.current.style.setProperty("--dy", `${y}px`);
  };
  const next = way => {
    setTaken({ taken: taken + 1, side: way });
    setBusy(count => count + 1);
  };

  const onPointerDown = event => {
    if (event.button) return;
    drag.current = { x: event.clientX, y: event.clientY, far: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    put(0, 0);
    setBusy(count => count + 1);
  };
  const onPointerMove = event => {
    if (!drag.current) return;
    const [x, y] = [event.clientX - drag.current.x, event.clientY - drag.current.y];
    drag.current.far = Math.max(drag.current.far, Math.hypot(x, y));
    if (drag.current.far < 4) return;
    pile.current.dataset.held = "";
    put(x, y);
  };
  const onPointerEnd = event => {
    if (!drag.current) return;
    const { x, far } = drag.current;
    const moved = event.type === "pointerup" ? event.clientX - x : 0;
    delete pile.current.dataset.held;
    // A press that didn't go anywhere is a click, which is handled below.
    drag.current = null;
    if (far < 4) return;
    if (Math.abs(moved) > FAR) next(Math.sign(moved));
    else put(0, 0);
    pile.current.dataset.dragged = "";
    setTimeout(() => delete pile.current?.dataset.dragged);
  };

  return (
    <Stage mode={mode}>
      <button
        ref={pile}
        type="button"
        className={styles.pile}
        style={{ "--way": side }}
        aria-label={`${PRINTS[top][1]}. Show the next photo`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClick={() => {
          if ("dragged" in pile.current.dataset) return;
          put(0, 0);
          next(-side);
        }}
      >
        {PRINTS.map(([file, , angle, x, y], place) => {
          const under = (place - top + PRINTS.length) % PRINTS.length;
          const last = under === PRINTS.length - 1;
          return (
            <span
              key={file}
              className={styles.print}
              data-top={under === 0 || undefined}
              data-sent={(last && sent > 0) || undefined}
              style={{
                "--angle": `${angle}deg`,
                "--x": x,
                "--y": y,
                zIndex: PRINTS.length - under,
              }}
            >
              <span>
                <ScenePhoto
                  src={`/images/about/${file}`}
                  fill
                  sizes="(width >= 672px) 500px, 330px"
                />
              </span>
            </span>
          );
        })}
      </button>
    </Stage>
  );
}
