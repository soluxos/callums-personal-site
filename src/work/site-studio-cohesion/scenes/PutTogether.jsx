"use client";

import { useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import {
  Cursor,
  Element,
  ElementGroup,
  IconButton,
  LayoutCanvas,
  Search,
  Sidebar,
  StudioUI,
} from "../ui";
import { change, insert, measure, remove } from "../ui/layout";
import Inspace, { HOME, make } from "./Inspace";
import styles from "./PutTogether.module.css";

const WIDTH = 300;

// Each beat of the story and how long it holds, in ms.
const STEPS = [
  ["toElement", 900],
  ["lift", 260],
  ["carry", 380],
  ["over", 560],
  ["dropped", 1700],
  ["toImage", 800],
  ["liftImage", 260],
  ["carryImage", 330],
  ["overImage", 620],
  ["droppedImage", 2000],
  ["toUndo", 850],
  ["undo", 170],
  ["undone", 1050],
  ["undoAgain", 170],
  ["leave", 1100],
];
const ORDER = STEPS.map(([name]) => name);

const PARAGRAPH = make("x-text", "paragraph");
const slot = { id: "slot", type: "slot" };

const folded = () => ({ closed: true });
const START = change(change(HOME, "f-row", folded), "o-quote", folded);
const TEXT = insert(START, PARAGRAPH, { parent: "c-text", index: 1 });
const BELOW = insert(remove(TEXT, "b-photo"), make("b-photo", "image", undefined, { photo: 0 }), {
  parent: "a-hero",
  index: 1,
});

/** What the page is made from on each beat, and what the canvas shows while something's carried. */
const layoutOn = at => {
  if (at < ORDER.indexOf("dropped") || at >= ORDER.indexOf("leave")) return START;
  if (at < ORDER.indexOf("droppedImage") || at >= ORDER.indexOf("undone")) return TEXT;
  return BELOW;
};
const WITHOUT = remove(TEXT, "b-photo");
const CANVASES = {
  over: insert(START, slot, { parent: "c-text", index: 1 }),
  liftImage: insert(WITHOUT, slot, { parent: "a-hero", index: 0 }),
  carryImage: insert(WITHOUT, slot, { parent: "a-hero", index: 0 }),
  overImage: insert(WITHOUT, slot, { parent: "a-hero", index: 1 }),
};

const rowOf = (layout, id) => measure(layout, WIDTH).rows.find(row => row.id === id);
const IMAGE = rowOf(TEXT, "b-photo");
const FALL = rowOf(BELOW, "b-photo").y - IMAGE.y;
const INTO = rowOf(TEXT, "x-text");

// Where the pointer is, measured from the canvas's corner. A beat without one stays where it was.
const SIDE = { x: -170, y: 176 };
const POINTER = {
  toElement: [SIDE.x, SIDE.y],
  carry: [INTO.x + 40, INTO.y + 24],
  toImage: [IMAGE.x + 104, IMAGE.y + 24],
  carryImage: [IMAGE.x + 112, IMAGE.y + FALL + 28],
  toUndo: [86, -26],
  leave: [212, 330],
};
const pointerOn = at => {
  for (let i = at; i >= 0; i--) if (POINTER[ORDER[i]]) return POINTER[ORDER[i]];
  return POINTER.leave;
};

/** A layout being put together, and the page it makes. */
export default function PutTogether({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "rest" });
  const at = ORDER.indexOf(step);
  const between = (from, to) => at >= ORDER.indexOf(from) && at <= ORDER.indexOf(to);
  const world = useRef(null);

  const layout = layoutOn(at);
  const [x, y] = pointerOn(at);
  const carrying = between("lift", "over");
  const lifting = between("liftImage", "overImage");
  const selected = between("dropped", "toImage")
    ? "x-text"
    : between("liftImage", "undo")
      ? "b-photo"
      : "d-heading";

  return (
    <Stage mode={mode}>
      <StudioUI
        ref={world}
        className={styles.scene}
        data-picking={between("toElement", "carry") || undefined}
        data-placing={step === "over" || between("liftImage", "overImage") || undefined}
      >
        <div className={styles.world}>
          <div className={styles.page}>
            <div>
              <Inspace
                layout={layout}
                selected={lifting || carrying ? undefined : selected}
                still={mode === "still"}
              />
            </div>
          </div>

          <div className={styles.sidebar}>
            <Sidebar>
              <Search />
              <ElementGroup title="Content elements">
                <Element type="heading" />
                <Element type="paragraph" taken={carrying} />
                <Element type="link" />
                <Element type="quote" />
              </ElementGroup>
              <ElementGroup title="Media elements">
                <Element type="image" />
              </ElementGroup>
              <ElementGroup title="Layout elements">
                <Element type="container" />
                <Element type="row" />
              </ElementGroup>
            </Sidebar>
          </div>

          <div className={styles.canvas}>
            <div className={styles.tools}>
              <IconButton icon="plus" label="Elements" kind="primary" />
              <IconButton
                icon="undo"
                label="Undo"
                pressed={step === "undo" || step === "undoAgain"}
                disabled={at < ORDER.indexOf("dropped") || step === "leave"}
              />
              <IconButton icon="redo" label="Redo" disabled={!between("undone", "leave")} />
            </div>
            <LayoutCanvas
              layout={CANVASES[step] ?? layout}
              width={WIDTH}
              selected={selected}
              still={mode === "still"}
              lifted={
                lifting
                  ? {
                      rows: [IMAGE],
                      dx: step === "liftImage" ? 0 : 8,
                      dy: step === "liftImage" ? -2 : FALL + 4,
                    }
                  : undefined
              }
            />
            <div className={styles.hand}>
              <div
                className={styles.carried}
                style={{ "--x": x, "--y": y }}
                data-shown={carrying || undefined}
              >
                <Element type="paragraph" lifted />
              </div>
              <Cursor
                x={x}
                y={y}
                pressed={carrying || lifting || step === "undo" || step === "undoAgain"}
                hidden={mode === "still"}
              />
            </div>
          </div>
        </div>
      </StudioUI>
    </Stage>
  );
}
