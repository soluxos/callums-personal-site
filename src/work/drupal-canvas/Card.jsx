"use client";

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
  ["let go", 380],
  ["open", 1500],
  ["swap", 1300],
  ["select", 360],
  ["type", 1150],
  ["look", 1700],
  ["close", 1250],
  ["selected", 1500],
];
const AT = Object.fromEntries(STEPS.map(([name], index) => [name, index]));

/** One component, selected in the editor. It opens out into the page itself, changes, and closes. */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "selected" });
  const at = lap + (index >= AT.swap ? 1 : 0);
  const open = index >= AT.open && index < AT.close;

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
        data-dark-opens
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
        <p className={styles.heading}>
          Stay for {typing ? typed : ending}
          {typing ? <i /> : null}
        </p>
        <div className={styles.outline}>
          <SelectionOutline label="Hero" visible={index === -1 || step === "selected"} />
        </div>
      </CanvasUI>
    </Stage>
  );
}
