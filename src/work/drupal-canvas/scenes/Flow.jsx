"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import { Button, CanvasUI, Icon, Panel, Select, StatusBadge, TreeItem } from "../ui";
import styles from "./Flow.module.css";

const STEPS = [
  ["tangle", 3000],
  ["simplify", 1300],
  ["one", 800],
  ["two", 850],
  ["three", 1250],
  ["four", 3000],
];
const ORDER = STEPS.map(([name]) => name);

/*
 * The old flow. Each node is [label, along, across, the step it becomes part of], in fractions of
 * the scene. On a narrow screen "along" runs down instead of across.
 */
const NODES = [
  ["Structure", 0.05, 0.22, 0],
  ["Content types", 0.17, 0.62, 0],
  ["Manage display", 0.13, 0.9, 0],
  ["Custom display settings", 0.3, 0.12, 1],
  ["View modes", 0.35, 0.44, 1],
  ["Block layout", 0.3, 0.8, 1],
  ["Theme template", 0.5, 0.26, 1],
  ["Field formatters", 0.47, 0.64, 2],
  ["Layout options", 0.55, 0.94, 2],
  ["Permissions", 0.66, 0.1, 2],
  ["Map fields", 0.68, 0.48, 2],
  ["Clear cache", 0.72, 0.8, 3],
  ["Preview", 0.84, 0.26, 3],
  ["Is it an override?", 0.86, 0.62, 3],
  ["Start again", 0.95, 0.9, 0],
];
const EDGES = [
  [0, 1],
  [0, 3],
  [1, 2],
  [1, 4],
  [2, 5],
  [3, 6],
  [3, 7],
  [4, 5],
  [4, 9],
  [5, 7],
  [5, 8],
  [6, 9],
  [6, 11],
  [7, 10],
  [8, 10],
  [8, 14],
  [9, 13],
  [10, 12],
  [11, 13],
  [12, 14],
  [13, 7],
  [14, 1],
];

// Where each step sits when the flow runs down: its middle, so that the gaps between them are even.
const DOWN = [0.109, 0.33, 0.602, 0.914];

const W = 1000;
const H = 400;
const round = n => Math.round(n * 10) / 10;

/** Leaves and arrives along the direction of travel, the way flow charts do. */
const curve = ([a, b], down) => {
  const [, u1, v1] = NODES[a];
  const [, u2, v2] = NODES[b];
  // Downwards, the ones that go back up have less room to turn round in.
  const reach = down && u2 < u1 ? 0.05 : Math.max(0.07, Math.abs(u2 - u1) * 0.5);
  const at = (u, v) =>
    down ? `${round((0.12 + v * 0.76) * H)} ${round(u * W)}` : `${round(u * W)} ${round(v * H)}`;
  return `M${at(u1, v1)}C${at(u1 + reach, v1)} ${at(u2 - reach, v2)} ${at(u2, v2)}`;
};

const Tangle = ({ down }) => (
  <svg
    className={down ? styles.down : styles.across}
    viewBox={down ? `0 0 ${H} ${W}` : `0 0 ${W} ${H}`}
    preserveAspectRatio="none"
  >
    {EDGES.map((edge, index) => (
      <path key={edge.join()} d={curve(edge, down)} pathLength="1" style={{ "--order": index }} />
    ))}
  </svg>
);

/** The same job, before and after: a route nobody could follow becomes four steps. */
export default function Flow({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "four" });
  const at = ORDER.indexOf(step);
  const reached = Math.max(0, at - 1);
  const chosen = at >= 4;

  return (
    <Stage mode={mode}>
      <CanvasUI
        className={styles.scene}
        data-step={step}
        data-simple={at > 0 || undefined}
        style={{
          "--reached": Math.max(0, reached - 1),
          "--reached-down": DOWN[Math.max(0, reached - 1)],
        }}
      >
        <div className={styles.map}>
          <Tangle />
          <Tangle down />
          {NODES.map(([label, along, across, to], index) => (
            <span
              key={label}
              className={styles.node}
              style={{
                "--along": along,
                "--across": across,
                "--to": to,
                "--down": DOWN[to],
                "--order": index,
              }}
            >
              {label}
            </span>
          ))}

          <div className={styles.path}>
            <i />
            <i />
          </div>

          <Step index={0} name="Templates" reached={reached}>
            <Panel title="Templates" icon="layers">
              <div className={styles.rows}>
                <TreeItem label="Global" tone="region" />
                <TreeItem label="Content" tone="folder" open />
              </div>
            </Panel>
          </Step>
          <Step index={1} name="Add" reached={reached} narrow>
            <Button icon="plus" pressed={step === "two"}>
              Add template
            </Button>
          </Step>
          <Step index={2} name="Choose" reached={reached}>
            <Panel title="Add new template" action="close">
              <Select
                label="Content type"
                placeholder="Select"
                value={chosen ? "Article" : undefined}
                focused={step === "three"}
              />
              <Select
                label="Template"
                placeholder="Select"
                value={chosen ? "Full content" : undefined}
              />
            </Panel>
          </Step>
          <Step index={3} name="Design it" reached={reached}>
            <Panel title="Article" icon="page">
              <div className={styles.done}>
                <Icon name="check" size={16} />
                Full content
                <StatusBadge status="draft" />
              </div>
            </Panel>
          </Step>
        </div>
      </CanvasUI>
    </Stage>
  );
}

function Step({ index, name, reached, narrow, children }) {
  return (
    <div
      data-px=""
      className={styles.step}
      style={{ "--index": index, "--down": DOWN[index] }}
      data-narrow={narrow}
      data-active={reached === index + 1 || undefined}
      data-passed={reached > index || undefined}
    >
      <span className={styles.stepName}>
        <b>{index + 1}</b>
        {name}
      </span>
      {children}
    </div>
  );
}
