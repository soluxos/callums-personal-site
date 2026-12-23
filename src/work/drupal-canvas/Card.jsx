"use client";

import Stage from "@/components/Stage/Stage";
import { useHost } from "@/components/Stage/host";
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
  ["grab", 260],
  ["open", 1150],
  ["swap", 1050],
  ["select", 260],
  ["type", 850],
  ["look", 850],
  ["close", 1100],
  ["selected", 700],
];
// What the cursor in the intro card does in each, when it comes to do this itself.
const VISIT = {
  drags: ["grab", "open", "close"],
  writes: ["swap", "select", "type"],
  clicks: ["swap", "select"],
  leaves: "selected",
};
const AT = Object.fromEntries(STEPS.map(([name], index) => [name, index]));

/**
 * One component, selected in the editor. A corner of it is dragged out until it's the whole page, it
 * changes, and it's dragged back. On a big enough screen, the cursor in the intro card comes and does it.
 */
export default function Card({ mode }) {
  const { step, index, lap, start } = useLoop(STEPS, { mode, rest: "selected" });
  const at = lap + (index >= AT.swap ? 1 : 0);
  const open = index >= AT.open && index < AT.close;

  const { corner, words } = useHost({ ...VISIT, step, start, resting: index < 0 });

  const typing = step === "type";
  const typed = useTyping(pageOn(at).ending, { typing, speed: 62 });
  // The words change after the photo does.
  const old = pageOn(at - 1).ending;
  const ending =
    step === "swap" ? old : step === "select" ? <Selected>{old}</Selected> : pageOn(at).ending;

  return (
    <Stage mode={mode}>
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
          <SelectionOutline
            label="Hero"
            visible={step === "selected" || VISIT.drags.includes(step)}
          />
        </div>
      </CanvasUI>
    </Stage>
  );
}
