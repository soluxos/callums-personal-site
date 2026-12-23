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

function Buttons() {
  const [state, setState] = useState();
  useEffect(() => {
    if (!state) return;
    const [next, ms] = state === "busy" ? ["done", 900] : [undefined, 1400];
    const timer = setTimeout(() => setState(next), ms);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <div className={styles.row}>
      <Button state={state} onClick={() => setState(state ?? "busy")}>
        Save
      </Button>
      <Button variant="soft" icon="plus" {...picture}>
        Add
      </Button>
      <IconButton icon="dots" label="More" {...picture} />
      <p className="sr-only" role="status">
        {state === "done" ? "Saved" : ""}
      </p>
    </div>
  );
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

const COLOURS = [
  ["Action", "#0090ff"],
  ["Component", "#8e4ec6"],
  ["Region", "#30a46c"],
  ["Changed", "#fff7c2"],
  ["Text", "#1c2024"],
  ["Quiet text", "#60646c"],
];

const Colours = () => (
  <div className={styles.colours}>
    <ColourSwatches colours={COLOURS} radius="4px" />
  </div>
);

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

const FILES = {
  "index.jsx": {
    code: `export default function Card({ title }) {
  return (
    <article>
      <h3>{title}</h3>
      <a href="/journal">Read more</a>
    </article>
  );
}`,
  },
  "index.css": {
    language: "css",
    code: `article {
  padding: 24px;
  border-radius: 6px;
  background: #fbf6ef;
}`,
  },
};

function Code() {
  const [file, setFile] = useState("index.jsx");
  return (
    <Panel className={styles.code}>
      <Tabs label="Files" tabs={Object.keys(FILES)} active={file} onChange={setFile} />
      <CodeBlock key={file} {...FILES[file]} />
    </Panel>
  );
}

const ALIGN = ["left", "center", "right"].map((icon, index) => ({
  icon,
  label: ["Left", "Centre", "Right"][index],
}));

function Toggle() {
  const [active, setActive] = useState(0);
  return <Segmented label="Align" options={ALIGN} active={active} onChange={setActive} />;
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

const ICONS = [
  ...["component", "region", "slot", "layers", "page", "folder"],
  ...["image", "code", "spark", "eye", "search", "plus"],
  ...["left", "center", "right", "up", "down", "trash"],
];

const Icons = () => (
  <div className={styles.icons}>
    {ICONS.map(name => (
      <span key={name}>
        <Icon name={name} size={18} />
      </span>
    ))}
  </div>
);

const Type = () => (
  <div className={styles.type}>
    <span>Aa</span>
    <p>
      <b>Panel title</b> 12 semibold
    </p>
    <p>
      <span>Field text</span> 12 regular
    </p>
    <p>
      <small>Label</small> 11 regular
    </p>
  </div>
);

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
  ["Button", "One solid button to a view", "1x1", Buttons],
  ["Layers", "Everything on the page, in order", "1x2", Layers],
  ["Colour", "Click one to copy it", { 4: "2x1", 1: "1x1" }, Colours],
  ["Status", "How far a page has got", "1x1", Statuses],
  ["Toolbar", "Always above the page", { 4: "2x1", 1: "1x1" }, LiveToolbar],
  ["Code", "Written where it’s used", { 4: "2x2", 1: "1x2" }, Code],
  ["Toggle", "For one of a few", "1x1", Toggle],
  ["Icon", "One set, everywhere", "1x2", Icons],
  ["Slider", "For amounts judged by eye", "1x1", Amount],
  ["Type", "Inter, kept small", "1x2", Type],
  ["Component", "The parts of a page", "1x2", Tiles],
  ["Field", "Changes the page as you type", "1x1", TextField],
  ["Selection", "Purple means component", "1x2", Selection],
  ["Photo picker", "Chosen by looking", "1x1", PhotoPicker],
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
