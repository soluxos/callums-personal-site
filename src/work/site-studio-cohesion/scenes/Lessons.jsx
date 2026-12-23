"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  Bar,
  Button,
  Cursor,
  Element,
  ElementGroup,
  Field,
  Icon,
  IconButton,
  LayoutCanvas,
  Outline,
  Panel,
  PublishSwitch,
  scaled,
  Settings,
  Sidebar,
  StudioUI,
} from "../ui";
import { insert } from "../ui/layout";
import { make } from "./Inspace";
import styles from "./Lessons.module.css";
import Photo from "./Photo";
import { prospectFonts } from "./siteFonts";
import { useUpright } from "./useUpright";

// Each beat of the video and how long it holds, in ms. The first goes back to the beginning.
const STEPS = [
  ["back", 520],
  ["start", 800],
  ["press", 180],
  ["open", 1000],
  ["lift", 240],
  ["carry", 400],
  ["over", 460],
  ["dropped", 560],
  ["reach", 780],
  ["liftHeading", 240],
  ["carryHeading", 400],
  ["overHeading", 460],
  ["droppedHeading", 1000],
  ["style", 1200],
  ["focus", 420],
  ["40", 230],
  ["48", 230],
  ["56", 230],
  ["64", 1200],
  ["publish", 1250],
  ["click", 190],
  ["live", 2600],
];
const ORDER = STEPS.map(([name]) => name);
const at = name => ORDER.indexOf(name);

// Upright, the elements are out from the start: there's no empty page to begin on.
const UPRIGHT = STEPS.filter(([name]) => name !== "start" && name !== "press");

/** The line under a video is in parts, one for each thing it shows, filling as it plays. */
const partsOf = steps =>
  [
    ["start", "dropped"],
    ["reach", "droppedHeading"],
    ["style", "64"],
    ["publish", "live"],
  ].map(([from, to]) => {
    const within = steps.filter(([name]) => at(name) >= at(from) && at(name) <= at(to));
    return { from: at(from), to: at(to), length: within.reduce((sum, [, ms]) => sum + ms, 0) };
  });
const PARTS = partsOf(STEPS);
const UPRIGHT_PARTS = partsOf(UPRIGHT);

const slot = { id: "slot", type: "slot" };
const ONE = [make("a-container", "container", undefined, {}, [])];
const TWO = insert(ONE, make("b-heading", "heading"), { parent: "a-container", index: 0 });
const OVER = insert(ONE, slot, { parent: "a-container", index: 0 });

const layoutOn = now => {
  if (now < at("over") || now >= at("live")) return [];
  if (now < at("dropped")) return [slot];
  if (now === at("overHeading")) return OVER;
  return now < at("droppedHeading") ? ONE : TWO;
};

/** Where the camera is, from each of these beats on. */
const SHOTS = [
  [at("publish"), "live"],
  [at("style"), "style"],
  [at("open"), "build"],
  [0, "empty"],
];

/** Where the pointer goes, from each of these beats on: design pixels from the corner of a part. */
const POINTER = [
  [at("publish"), "live", 208, 48],
  [at("style"), "panel", 118, 203],
  [at("droppedHeading"), "sheet", 214, 176],
  [at("carryHeading"), "sheet", 78, 130],
  [at("reach"), "side", 38, 222],
  [at("dropped"), "sheet", 180, 150],
  [at("carry"), "sheet", 68, 84],
  [at("open"), "side", 38, 99],
  [0, "sheet", 40, 32],
];

/** A video of a website being made, close up: from an empty page to a published one. */
export default function Lessons({ mode }) {
  const [scene, upright] = useUpright();
  const { step, index } = useLoop(upright ? UPRIGHT : STEPS, { mode, rest: "live" });
  const now = at(step);
  const between = (from, to) => now >= at(from) && now <= at(to);
  const [, shot] = SHOTS.find(([from]) => now >= from);
  const [, part, x, y] = POINTER.find(([from]) => now >= from);
  const held = between("lift", "over")
    ? "container"
    : between("liftHeading", "overHeading")
      ? "heading"
      : null;
  // It only shrinks again once nobody can see it.
  const size = between("press", "focus") ? 32 : between("40", "56") ? Number(step) : 64;

  return (
    <Stage mode={mode}>
      <StudioUI ref={scene} className={styles.scene} data-shot={shot}>
        <div className={styles.world}>
          <div className={styles.sheet}>
            <div>
              <IconButton
                icon="plus"
                label="Elements"
                kind="primary"
                hovered={between("start", "press")}
                pressed={step === "press"}
              />
              <IconButton icon="undo" label="Undo" disabled={now < at("dropped")} />
              <IconButton icon="redo" label="Redo" disabled />
            </div>
            <LayoutCanvas
              layout={layoutOn(now)}
              width={332}
              selected={now >= at("droppedHeading") ? "b-heading" : "a-container"}
              still={mode === "still"}
            />
          </div>

          <div
            className={styles.sidebar}
            data-open={upright || between("open", "click") || undefined}
          >
            <Sidebar>
              <ElementGroup title="Layout elements">
                <Element type="container" taken={held === "container"} hovered={step === "open"} />
                <Element type="row" />
              </ElementGroup>
              <ElementGroup title="Content elements">
                <Element type="heading" taken={held === "heading"} hovered={step === "reach"} />
                <Element type="paragraph" />
                <Element type="link" />
                <Element type="quote" />
              </ElementGroup>
            </Sidebar>
          </div>

          <div className={styles.panel}>
            <Panel title="Heading" tabs={["Settings", "Styles"]} active="Styles">
              <Bar title="Font">
                <Settings title="Font sizing and alignment">
                  <Field
                    label="Font size"
                    value={size}
                    hovered={between("style", "64")}
                    focused={between("focus", "64")}
                  />
                </Settings>
              </Bar>
            </Panel>
          </div>

          <div
            className={`${styles.page} ${prospectFonts}`}
            data-live={step === "live" || undefined}
          >
            <h4 style={{ "--size": size }}>
              My first site
              <Outline visible={between("style", "64")} />
            </h4>
            <div>
              <Photo name="lane" width={620} />
            </div>
          </div>

          <div className={styles.live}>
            <div className={scaled}>
              <PublishSwitch
                on={step === "live" || between("back", "start")}
                hovered={between("publish", "live")}
                pressed={step === "click"}
              />
            </div>
            <Button className={scaled}>Save</Button>
          </div>

          <div
            className={styles.hand}
            style={{
              "--x": `calc(var(--${part}-x) + ${x})`,
              "--y": `calc(var(--${part}-y) + ${y})`,
            }}
          >
            {["container", "heading"].map(type => (
              <div key={type} className={styles.held} data-shown={held === type || undefined}>
                <Element type={type} lifted />
              </div>
            ))}
            <Cursor pressed={held || ["press", "focus", "click"].includes(step)} />
          </div>
        </div>

        <div className={styles.player}>
          <Icon name="pause" size={18} />
          {(upright ? UPRIGHT_PARTS : PARTS).map(({ from, to, length }) => (
            <i
              key={from}
              style={{ "--length": `${length}ms`, "--share": length }}
              data-state={now < from ? "waiting" : now > to || index < 0 ? "played" : "playing"}
            />
          ))}
        </div>
      </StudioUI>
    </Stage>
  );
}
