"use client";

import { useEffect, useState } from "react";
import ColourSwatches from "@/components/CaseStudy/Swatches";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import { picture } from "@/components/Stage/picture";
import styles from "./Library.module.css";
import Photo from "./scenes/Photo";
import { HERO_PHOTOS, MINIATURES } from "./scenes/TravelSite";
import {
  Button,
  CanvasUI,
  CodeBlock,
  Field,
  Icon,
  IconButton,
  PaletteTile,
  Panel,
  Property,
  Segmented,
  Selectable,
  Slider,
  StatusBadge,
  Swatches,
  Tabs,
  Toolbar,
  TreeItem,
} from "./ui";

/** Goes back to `resting` a while after it was last changed. */
function useMoment(resting, ms) {
  const [value, setValue] = useState(resting);
  useEffect(() => {
    if (value === resting) return;
    const timer = setTimeout(() => setValue(resting), ms);
    return () => clearTimeout(timer);
  }, [value, resting, ms]);
  return [value, setValue];
}

const STATUSES = ["draft", "changed", "published"];

function Statuses() {
  const [index, setIndex] = useState(0);
  return (
    <div data-px="" className={styles.status}>
      <StatusBadge
        status={STATUSES[index]}
        aria-label={`Status: ${STATUSES[index]}. Change it`}
        onClick={() => setIndex((index + 1) % STATUSES.length)}
      />
    </div>
  );
}

const ROWS = [
  { id: "header", label: "Header", tone: "region", depth: 0 },
  { id: "content", label: "Content", tone: "region", depth: 0, holds: true },
  { id: "hero", label: "Hero", depth: 1, inside: ["content"] },
  { id: "cards", label: "Cards", depth: 1, inside: ["content"], holds: true },
  { id: "card", label: "Card", depth: 2, inside: ["content", "cards"] },
  { id: "quote", label: "Quote", depth: 1, inside: ["content"] },
  { id: "footer", label: "Footer", tone: "region", depth: 0 },
];

function Layers() {
  const [selected, setSelected] = useState("cards");
  const [closed, setClosed] = useState([]);
  return (
    <Panel className={styles.layers}>
      {ROWS.filter(({ inside = [] }) => !inside.some(id => closed.includes(id))).map(row => {
        const open = !closed.includes(row.id);
        return (
          <TreeItem
            key={row.id}
            label={row.label}
            tone={row.tone}
            depth={row.depth}
            open={row.holds ? open : undefined}
            state={row.id === selected ? "selected" : undefined}
            onClick={() => {
              setSelected(row.id);
              // The first click selects a row; clicking it again folds it.
              if (!row.holds || row.id !== selected) return;
              setClosed(open ? [...closed, row.id] : closed.filter(id => id !== row.id));
            }}
          />
        );
      })}
    </Panel>
  );
}

function LiveToolbar() {
  const [preview, setPreview] = useState(false);
  const [published, setPublished] = useMoment(false, 1800);
  return (
    <Toolbar
      title="Homepage"
      preview={preview}
      published={published}
      onPreview={() => setPreview(!preview)}
      onPublish={() => setPublished(true)}
    />
  );
}

function Amount() {
  const [value, setValue] = useState(40);
  return (
    <Property label="Shade" value={`${value}%`}>
      <Slider label="Shade" value={value} onChange={setValue} />
    </Property>
  );
}

function TextField() {
  const [value, setValue] = useState("Stay for the sunset");
  return <Field label="Heading" value={value} onChange={setValue} autoComplete="off" />;
}

const PHOTO_NAMES = ["Sunset", "Drinks", "Marina"];

function PhotoPicker() {
  const [active, setActive] = useState(0);
  return (
    <Swatches label="Photo" names={PHOTO_NAMES} active={active} onChange={setActive}>
      {HERO_PHOTOS.map(name => (
        <Photo key={name} name={name} width={160} />
      ))}
    </Swatches>
  );
}

function Tiles() {
  const [picked, setPicked] = useState("Hero");
  return (
    <Panel>
      <div className={styles.tiles}>
        {["Hero", "Cards", "Image + text", "Quote"].map(type => (
          <PaletteTile
            key={type}
            label={type}
            highlighted={picked === type}
            aria-pressed={picked === type}
            onClick={() => setPicked(type)}
          >
            {MINIATURES[type]}
          </PaletteTile>
        ))}
      </div>
    </Panel>
  );
}

function Selection() {
  const [selected, setSelected] = useState("sunset");
  return (
    <div className={styles.selection}>
      {[
        ["Hero", "sunset"],
        ["Card", "drinks"],
      ].map(([label, name]) => (
        <div key={name}>
          <Photo name={name} width={320} />
          <Selectable
            label={label}
            selected={selected === name}
            onClick={() => setSelected(name)}
          />
        </div>
      ))}
    </div>
  );
}

/** Sizes are columns by rows, as on the homepage. Every one of these can be used. */
const PIECES = [
  ["Layers", "Everything on the page, in order", "1x2", Layers],
  ["Toolbar", "Always above the page", { 4: "2x1", 1: "1x1" }, LiveToolbar],
  ["Components", "Drawn, so you can pick by looking", "1x2", Tiles],
  ["Selection", "Purple means component", "1x2", Selection],
  ["Field", "Changes the page as you type", "1x1", TextField],
  ["Status", "How far a page has got", "1x1", Statuses],
  ["Photo picker", "Photos, never file names", "1x1", PhotoPicker],
  ["Slider", "For amounts judged by eye", "1x1", Amount],
];

export default function Library() {
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece], index) => (
        <div key={name} {...cells[index]}>
          <article className={styles.piece}>
            <CanvasUI className={styles.stand}>
              <Piece />
            </CanvasUI>
            <h3>
              {name} <span>{use}</span>
            </h3>
          </article>
        </div>
      ))}
    </Masonry>
  );
}
