"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Canvas, DEVICES, EvenUI, Frame, Icon, Mark, ScanLine, Segmented } from "../ui";
import { Home } from "./Halcyon";
import styles from "./OneRow.module.css";

const STEPS = [
  ["next", 2300],
  ["less", 1900],
  ["tablet", 1500],
  ["scan", 1700],
  ["desktop", 2600],
];
const LAST = STEPS.length - 1;

const BEFORE = [
  { icon: "page", label: "Single page" },
  { icon: "site", label: "Whole site" },
];
const AFTER = [
  { icon: "page", label: "Page" },
  { icon: "site", label: "Whole site" },
];
const SIZES = ["mobile", "tablet", "desktop"];

/**
 * Three rows of options fold into one beneath the address, and the one that was about looking at
 * the result goes and lives on it. Then the next set of rows comes up from below.
 */
export default function OneRow({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "desktop" });
  // A new box arrives as soon as the loop starts, and the last one is still leaving.
  const now = lap + (index < 0 ? 0 : 1);

  return (
    <Stage mode={mode}>
      <EvenUI className={styles.scene} data-step={step}>
        {index === 0 ? <Page key={now - 1} at={LAST} leaving /> : null}
        <Page key={now} at={index < 0 ? LAST : index} arriving={index === 0} />
      </EvenUI>
    </Stage>
  );
}

function Page({ at, arriving, leaving }) {
  const less = at >= 1;
  // The last three options are listed widest first, and the page starts on the narrowest.
  const device = at >= 4 ? 0 : at >= 2 ? 2 : 3;

  return (
    <div
      className={styles.page}
      data-less={less || undefined}
      data-arriving={arriving || undefined}
      data-leaving={leaving || undefined}
    >
      <div className={styles.lift}>
        <h3>Scans</h3>
        <p>Audit any page, production, staging or a prototype on localhost, for inconsistent UI.</p>

        <div className={styles.box}>
          <i />
          <i />
          <i className={styles.field} />
          <div className={styles.address}>
            <Icon name="globe" size={18} />
            halcyon.app
          </div>
          <div className={styles.kind}>
            <Segmented options={BEFORE} active={0} />
            <Segmented options={AFTER} active={0} />
          </div>
          <p className={styles.hint}>Audits one page in depth.</p>
          <div className={styles.system}>
            <Icon name="layers" size={16} />
            <span>Add a design system</span>
            <span>
              Halcyon
              <Icon name="chevron" size={14} />
            </span>
          </div>
          <div className={styles.options}>
            <span>
              <Icon name="dots" size={16} />
            </span>
            <span>
              <Icon name="options" size={16} />
            </span>
            Options
          </div>
          <div className={styles.go}>
            <Icon name="page" size={16} />
            <span>Scan page</span>
            <Icon name="arrow" size={16} />
          </div>
        </div>

        <div className={styles.result}>
          <header>
            <Mark size={18} />
            <b>Halcyon</b>
            <span>halcyon.app</span>
          </header>
          <Canvas className={styles.canvas}>
            {SIZES.map(size => (
              <Frame
                key={size}
                address="halcyon.app"
                className={styles.frame}
                data-size={size}
                data-shown={DEVICES[device].label.toLowerCase() === size || undefined}
              >
                <Home device={size} />
              </Frame>
            ))}
            <ScanLine active={at === 3} />
          </Canvas>
        </div>

        <div className={styles.devices} data-device={at === 3 ? 0 : device}>
          <i />
          <i />
          {DEVICES.map(({ icon, label }, place) => (
            <div key={label} data-active={place === (at === 3 ? 0 : device) || undefined}>
              <Icon name={icon} size={16} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
