"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { invite, isGuestInView, useHost } from "@/components/Stage/host";
import NameCursor from "@/components/Stage/NameCursor";
import Stage from "@/components/Stage/Stage";
import { useLoop, useTyping } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import Photo from "./scenes/Photo";
import { CanvasUI, Selected, SelectionOutline } from "./ui";

const PAGES = [
  { photo: "sunset", ending: "the sunset" },
  { photo: "drinks", ending: "one more" },
  { photo: "marina", ending: "the harbour" },
];
const pageOn = at => PAGES[((at % PAGES.length) + PAGES.length) % PAGES.length];

const STEPS = [
  ["grab", 160],
  ["open", 800],
  ["swap", 560],
  ["select", 220],
  ["type", 740],
  ["look", 1100],
  ["close", 1050],
  ["selected", 600],
];
// What the cursor in the intro card does in each, when it comes to do this itself. It's gone by the
// time the page closes, so that the greeting isn't left without it for long.
const VISIT = {
  drags: ["grab", "open"],
  writes: ["swap", "select", "type"],
  clicks: ["select"],
  leaves: "look",
};
const OUTLINED = ["selected", "grab", "open", "close"];
const AT = Object.fromEntries(STEPS.map(([name], index) => [name, index]));

// How long the hand takes to get here.
const ARRIVES = 620;

/**
 * A hand of the card's own, for when the intro card's is out of view: on a phone it nearly always is.
 * `ask` is for before a loop starts, and holds it up until whoever is doing it gets here.
 */
function useHand() {
  const [here, setHere] = useState(false);
  const since = useRef(0);

  const leave = useCallback(() => {
    since.current = 0;
    setHere(false);
  }, []);
  const ask = useCallback(() => {
    if (invite()) {
      leave();
      return true;
    }
    if (isGuestInView()) return false;
    if (!since.current) {
      since.current = performance.now();
      setHere(true);
    }
    return performance.now() - since.current < ARRIVES;
  }, [leave]);

  return { here, ask, leave };
}

/**
 * One component, selected in the editor. A corner of it is dragged out until it's the whole page, it
 * changes, and it goes back. If it's in view, the cursor in the intro card comes and does it, whether
 * it's that card's turn or someone is pointing at this one. If it isn't, another hand does.
 */
export default function Card({ mode }) {
  const { here, ask, leave } = useHand();
  const { step, index, lap, start } = useLoop(STEPS, { mode, rest: "selected", invite: ask });
  const over = index >= AT.look || (index < 0 && mode !== "play");
  const hand = here && !over;
  useEffect(() => {
    if (over) leave();
  }, [over, leave]);

  const at = lap + (index >= AT.swap ? 1 : 0);
  const open = index >= AT.open && index < AT.close;

  const { corner, words } = useHost({
    ...VISIT,
    step,
    start,
    resting: index < 0,
    wanted: mode === "play",
  });

  const typing = step === "type";
  const typed = useTyping(pageOn(at).ending, { typing, speed: 62 });
  // The words change after the photo does.
  const old = pageOn(at - 1).ending;
  const ending =
    step === "swap" ? old : step === "select" ? <Selected>{old}</Selected> : pageOn(at).ending;

  // The hand stays at the end of whatever's written.
  const scene = useRef(null);
  const writing = VISIT.writes.includes(step) || step === VISIT.leaves;
  useLayoutEffect(() => {
    if (!hand || !writing) return;
    const from = scene.current.getBoundingClientRect();
    const { right, bottom, height } = words.current.getBoundingClientRect();
    scene.current.style.setProperty("--end-x", `${right + 5 - from.left}px`);
    scene.current.style.setProperty("--end-y", `${bottom - 0.3 * height - from.top}px`);
  }, [hand, writing, typed, step, words]);

  return (
    <Stage mode={mode} ref={scene}>
      <CanvasUI
        className={styles.scene}
        data-open={open || undefined}
        data-dark={open || undefined}
        data-dark-opens={step === "close" ? "closing" : ""}
      >
        <div className={styles.window}>
          {[at - 1, at].map(place => (
            <div key={place} className={styles.photo} data-new={place > 0 || undefined}>
              <div>
                <Photo name={pageOn(place).photo} width={1100} priority={place === 0} />
              </div>
            </div>
          ))}
          <div className={styles.shade} />
        </div>
        <p ref={words} className={styles.heading}>
          Stay for {typing ? typed : ending}
          {typing ? <i /> : null}
        </p>
        <div ref={corner} className={styles.outline}>
          <SelectionOutline label="Hero" visible={OUTLINED.includes(step)} />
        </div>
        <div
          className={styles.hand}
          data-here={hand || undefined}
          data-writing={writing || undefined}
          data-down={VISIT.drags.includes(step) || undefined}
          data-click={VISIT.clicks.includes(step) || undefined}
        >
          <NameCursor name="Callum" />
        </div>
      </CanvasUI>
    </Stage>
  );
}
