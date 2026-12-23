"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence, useTyping } from "@/components/Stage/useSequence";
import {
  CanvasUI,
  Cursor,
  Field,
  PaletteTile,
  Panel,
  Property,
  Segmented,
  Selected,
  SelectionOutline,
  Slider,
  Swatches,
  Toolbar,
} from "../ui";
import styles from "./ComposePage.module.css";
import Photo from "./Photo";
import { Hero, HERO_PHOTOS, MINIATURES, Places, SiteHeader } from "./TravelSite";

const HEADING = { stays: "Stay for ", from: "the sunset", to: "one more" };

// Each beat of the story and how long it holds, in ms.
const STEPS = [
  ["toPhoto", 720],
  ["photo", 1250],
  ["toHeading", 620],
  ["select", 380],
  ["type", 60 * HEADING.to.length + 420],
  ["toPublish", 780],
  ["press", 200],
  ["live", 3200],
  ["clear", 750],
  ["toHero", 800],
  ["lift", 420],
  ["carry", 900],
  ["place", 1700],
];
const ORDER = STEPS.map(([name]) => name);

// Where the pointer is on each beat, in design pixels. A beat without one stays where it was.
const POINTER = {
  rest: [596, 386],
  toPhoto: [776, 300],
  toHeading: [834, 230],
  toPublish: [588, 50],
  live: [640, 420],
  clear: [420, 380],
  toHero: [100, 226],
  carry: [452, 262],
  place: [596, 386],
};

// Narrow cards show about half the scene: the page, or whichever panel is in use (x of its centre).
const FOCUS = { page: 466, settings: 674, palette: 246 };

const latest = (map, step) => {
  if (step === "rest") return map.rest;
  for (let i = ORDER.indexOf(step); i >= 0; i--) if (map[ORDER[i]]) return map[ORDER[i]];
  return map.rest;
};

export default function ComposePage({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "rest" });
  const at = ORDER.indexOf(step);
  const between = (from, to) => at >= ORDER.indexOf(from) && at <= ORDER.indexOf(to);

  const view = between("toPhoto", "type")
    ? "settings"
    : between("toHero", "lift")
      ? "palette"
      : "page";

  const [x, y] = latest(POINTER, step);
  const live = step === "live";
  const empty = between("clear", "carry");
  // The old photo and heading come back only once the hero has faded out, so nothing jumps.
  const photo = between("photo", "clear") ? 1 : 0;

  const typing = step === "type";
  const typed = useTyping(HEADING.to, { typing, done: between("toPublish", "clear"), speed: 60 });
  const ending = between("type", "clear") ? typed : HEADING.from;
  const heading = (
    <>
      {HEADING.stays}
      {step === "select" ? <Selected>{ending}</Selected> : ending}
    </>
  );

  return (
    <Stage mode={mode} data-step={step} data-view={view}>
      <div className={styles.window}>
        <CanvasUI className={styles.scene} style={{ "--focus": FOCUS[view] }}>
          <div className={styles.glow} data-empty={empty || undefined}>
            {HERO_PHOTOS.slice(0, 2).map((name, index) => (
              <div key={name} data-photo={name} data-shown={index === photo || undefined} />
            ))}
          </div>

          <div className={styles.page} data-live={live || undefined}>
            <SiteHeader />
            <div className={styles.dropZone} data-open={step === "carry" || undefined} />
            <div className={styles.below} data-closed={between("clear", "lift") || undefined}>
              <Places />
            </div>
          </div>

          <div className={styles.hero} data-live={live || undefined}>
            <Hero photo={photo} heading={heading} caret={typing} />
            <SelectionOutline label="Hero" visible={!live && !empty} />
          </div>

          <div className={`${styles.layer} ${styles.palette}`} data-away={live || undefined}>
            <Panel title="Components" action="search">
              <div className={styles.tiles}>
                {Object.entries(MINIATURES).map(([name, picture]) => (
                  <PaletteTile
                    key={name}
                    label={name}
                    taken={name === "Hero" && between("lift", "carry")}
                    highlighted={name === "Hero" && step === "toHero"}
                  >
                    {picture}
                  </PaletteTile>
                ))}
              </div>
            </Panel>
          </div>

          <div
            className={`${styles.layer} ${styles.settings}`}
            data-away={live || empty || undefined}
          >
            <Panel title="Hero" icon="component" action="dots">
              <Field label="Heading" value={heading} focused={typing || step === "select"} />
              <Property label="Photo">
                <Swatches active={photo} pressed={step === "photo" ? 1 : -1}>
                  {HERO_PHOTOS.map(name => (
                    <Photo key={name} name={name} />
                  ))}
                </Swatches>
              </Property>
              <Property label="Shade" value="50%">
                <Slider value={50} />
              </Property>
              <Property label="Align">
                <Segmented options={["left", "center", "right"]} active={0} />
              </Property>
            </Panel>
          </div>

          <div className={`${styles.layer} ${styles.toolbar}`} data-live={live || undefined}>
            <Toolbar title="Homepage" published={live} pressed={step === "press"} />
          </div>

          <Cursor
            x={x}
            y={y}
            pressed={["photo", "select", "press", "lift", "carry"].includes(step)}
            hidden={mode === "still" || live}
          />
        </CanvasUI>
      </div>
    </Stage>
  );
}
