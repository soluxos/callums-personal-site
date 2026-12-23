"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import {
  Button,
  CanvasUI,
  Field,
  Icon,
  IconButton,
  Panel,
  Property,
  Segmented,
  Select,
  Slider,
  StatusBadge,
  Swatches,
  Tabs,
  Toolbar,
  TreeItem,
} from "../ui";
import Photo from "./Photo";
import styles from "./Sorting.module.css";
import { HERO_PHOTOS } from "./TravelSite";

const STEPS = [
  ["mess", 2900],
  ["sort", 1500],
  ["ready", 3800],
];

const photos = HERO_PHOTOS.map(name => <Photo key={name} name={name} />);

/*
 * `at` is where a piece was found: how far from its place (across and down, as a percentage of the
 * scene) and how crooked. `phone` is the same for the pieces a phone has room for. `was` is what its
 * frame was called. `old` are the versions it replaces, which fold into it.
 */
const GROUPS = [
  {
    name: "Atoms",
    pieces: [
      {
        name: "Button",
        at: [55, -3, 5],
        phone: [28.5, -3.8, 5],
        was: "Working files",
        node: <Button>Publish</Button>,
        old: [
          {
            look: "square",
            at: [20, 28, -6],
            phone: [1, 8.1, -6],
            was: "Button copy 3",
            node: "Publish",
          },
          {
            look: "pill",
            at: [82, 5, 8],
            phone: [54.7, 3.5, 8],
            was: "OUT OF DATE",
            node: "Publish",
          },
          {
            look: "outline",
            at: [11, 15, -4],
            phone: [1, -8.8, -4],
            was: "Button copy",
            node: "Save",
          },
        ],
      },
      {
        name: "Icon button",
        at: [9, -18, -7],
        phone: [35.8, -11.2, -7],
        was: "Icons (new)",
        node: (
          <div className={styles.set}>
            <IconButton icon="eye" label="Preview" active />
            <IconButton icon="layers" label="Layers" />
            <IconButton icon="trash" label="Remove" />
          </div>
        ),
      },
      {
        name: "Icon",
        at: [70, 36, -8],
        phone: [33.5, 12.5, -8],
        was: "Icons (old)",
        node: (
          <div className={styles.set} data-icons>
            {["component", "layers", "region", "page", "image", "search", "spark"].map(name => (
              <Icon key={name} name={name} size={16} />
            ))}
          </div>
        ),
      },
      {
        name: "Status",
        at: [19, 34, 7],
        phone: [-0.6, 10.2, 6],
        was: "Section 1",
        node: (
          <div className={styles.set}>
            <StatusBadge status="draft" />
            <StatusBadge status="changed" />
            <StatusBadge status="published" />
          </div>
        ),
        old: [
          {
            look: "tag",
            at: [55, 34, -5],
            phone: [57.5, 16, -5],
            was: "Untitled",
            node: "Unpublished",
          },
        ],
      },
      {
        name: "Toggle",
        at: [61, -24, -5],
        was: "60% concepts",
        fill: true,
        node: <Segmented options={["left", "center", "right"]} active={0} />,
      },
      {
        name: "Slider",
        at: [-4, -17, 4],
        was: "Working files",
        fill: true,
        node: <Slider value={62} />,
      },
    ],
  },
  {
    name: "Molecules",
    pieces: [
      {
        name: "Field",
        at: [32, 40, -4],
        phone: [0.6, 18.6, -4],
        was: "Not the right design at this time",
        fill: true,
        node: <Field label="Heading" value="Stay for the sunset" />,
        old: [
          {
            look: "input",
            at: [-21, 3, 6],
            phone: [-2.2, 3.7, 4],
            was: "[Outdated]",
            node: "Heading",
          },
        ],
      },
      {
        name: "Select",
        at: [-2, -33, 3],
        phone: [2, 7.9, 3],
        was: "Create an override flow",
        fill: true,
        node: <Select label="Content type" value="Article" />,
      },
      {
        name: "Photo picker",
        at: [33, -47, -4],
        was: "Benchmarking",
        fill: true,
        node: (
          <Property label="Photo">
            <Swatches active={0}>{photos}</Swatches>
          </Property>
        ),
      },
      {
        name: "Layers",
        at: [-34, 1, 4],
        was: "Working files 2",
        fill: true,
        node: (
          <div className={styles.tree}>
            <TreeItem label="Content" tone="region" open />
            <TreeItem label="Hero" depth={1} state="selected" />
          </div>
        ),
      },
    ],
  },
  {
    name: "Organisms",
    pieces: [
      {
        name: "Toolbar",
        at: [-3, 62, 3],
        phone: [3.4, 8.2, 2.5],
        was: "Section 1",
        fill: true,
        node: <Toolbar title="Homepage" />,
      },
      {
        name: "Settings panel",
        at: [-28, -1, -4],
        was: "[Outdated] 30%",
        fill: true,
        node: (
          <Panel title="Hero" icon="component" action="dots">
            <Tabs tabs={["Settings", "Page data"]} active="Settings" />
            <Field label="Heading" value="Stay for the sunset" />
            <Property label="Shade" value="50%">
              <Slider value={50} />
            </Property>
            <Property label="Align">
              <Segmented options={["left", "center", "right"]} active={0} />
            </Property>
          </Panel>
        ),
        old: [{ look: "wire", at: [-64, -23, 7], was: "Not the right design at this time" }],
      },
    ],
  },
];

const place = ({ at: [x, y, turn], phone = [0, 0, 0] }, order) => ({
  "--x": x,
  "--y": y,
  "--turn": `${turn}deg`,
  "--phone-x": phone[0],
  "--phone-y": phone[1],
  "--phone-turn": `${phone[2]}deg`,
  "--order": order,
});

/** A file nobody could find anything in, sorted into a design system. */
export default function Sorting({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "ready" });
  let order = 0;

  return (
    <Stage mode={mode}>
      <CanvasUI className={styles.scene} data-step={step}>
        {GROUPS.map(group => (
          <div key={group.name} className={styles.group}>
            <h3>{group.name}</h3>
            {group.pieces.map(piece => (
              <div
                key={piece.name}
                className={styles.slot}
                data-fill={piece.fill || undefined}
                style={{ "--order": order++ }}
              >
                {piece.old?.map(old => (
                  <div
                    key={old.was}
                    className={styles.piece}
                    data-old={old.look}
                    style={place(old, order)}
                  >
                    <span className={styles.was}>{old.was}</span>
                    <span className={styles.old}>{old.node}</span>
                  </div>
                ))}
                <div className={styles.piece} style={place(piece, order)}>
                  <span className={styles.was}>{piece.was}</span>
                  <span className={styles.name}>
                    {piece.name}
                    <Icon name="code" size={9} />
                  </span>
                  {piece.node}
                </div>
              </div>
            ))}
          </div>
        ))}
      </CanvasUI>
    </Stage>
  );
}
