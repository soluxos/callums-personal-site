"use client";

import { useEffect, useRef, useState } from "react";
import Swatches from "@/components/CaseStudy/Swatches";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import { picture } from "@/components/Stage/picture";
import styles from "./Library.module.css";
import { ISSUES } from "./scenes/Halcyon";
import Thumb from "./scenes/Thumb";
import {
  Button,
  Chip,
  control,
  DEVICES,
  EvenUI,
  FixCard,
  Icon,
  IconButton,
  IssueRow,
  Level,
  Mark,
  MARKS,
  Meter,
  NavItem,
  Outline,
  PageCard,
  ScanBox,
  ScoreRing,
  SearchField,
  Segmented,
  Stages,
  STAGES,
  Toast,
  verdict,
  ZoomBar,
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

const THEMES = [
  { label: "Light", icon: "sun" },
  { label: "Dark", icon: "moon" },
];

const Theme = ({ theme, setTheme }) => (
  <Segmented
    label="Theme for every piece"
    options={THEMES}
    active={theme === "dark" ? 1 : 0}
    onChange={index => setTheme(index ? "dark" : "light")}
  />
);

const SCORED = [
  { label: "Home", score: 81 },
  { label: "Pricing", score: 88 },
  { label: "Legal", score: 98 },
];

function Score() {
  const [page, setPage] = useState(0);
  const { score } = SCORED[page];
  return (
    <div className={styles.score}>
      <ScoreRing value={score} size={116} />
      <b>{verdict(score)}</b>
      <Segmented label="Page" options={SCORED} active={page} onChange={setPage} />
    </div>
  );
}

/** Works like the real one: press Scan page and it goes through everything a scan does. */
function Scan() {
  const [address, setAddress] = useState("halcyon.app");
  const [kind, setKind] = useState(0);
  const [at, setAt] = useState(STAGES.length);
  const running = at < STAGES.length;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setAt(at + 1), 620);
    return () => clearTimeout(timer);
  }, [at, running]);
  return (
    <div className={styles.scan}>
      <ScanBox
        value={address}
        onChange={setAddress}
        kind={kind}
        onKind={setKind}
        busy={running}
        onScan={() => setAt(0)}
      />
      <Stages at={at} />
    </div>
  );
}

const LEVELS = [
  { level: "high", label: "High", count: 4 },
  { level: "medium", label: "Medium", count: 2 },
  { level: "low", label: "Low", count: 1 },
];

function Levels() {
  const [on, setOn] = useState("high");
  return (
    <div className={styles.levels}>
      {LEVELS.map(({ level, label, count }) => (
        <Level
          key={level}
          level={level}
          count={count}
          active={on === level}
          onClick={() => setOn(on === level ? null : level)}
        >
          {label}
        </Level>
      ))}
    </div>
  );
}

const COLOUR = ISSUES.find(({ id }) => id === "colour");

function Fix() {
  const [copied, setCopied] = useMoment(false, 1600);
  return (
    <FixCard
      {...COLOUR}
      copied={copied}
      onCopy={() => {
        navigator.clipboard?.writeText(COLOUR.css).catch(() => {});
        setCopied(true);
      }}
    />
  );
}

const PLACES = [
  { icon: "grid", label: "Scans", count: 11 },
  { icon: "site", label: "Sites", count: 2 },
  { icon: "layers", label: "Design systems", count: 1 },
  { icon: "spark", label: "Claude Code", count: "on" },
];

function Sidebar() {
  const [folded, setFolded] = useState(false);
  const [place, setPlace] = useState("Scans");
  return (
    <div className={styles.sidebar} data-folded={folded || undefined}>
      {PLACES.map(item => (
        <NavItem
          key={item.label}
          {...item}
          folded={folded}
          active={place === item.label}
          onClick={() => setPlace(item.label)}
        />
      ))}
      <hr />
      <NavItem
        icon="fold"
        label={folded ? "Expand sidebar" : "Collapse sidebar"}
        folded={folded}
        onClick={() => setFolded(!folded)}
      />
    </div>
  );
}

const LISTED = ["spacing", "colour", "radius"].map(id => ISSUES.find(issue => issue.id === id));

function Issues() {
  const [selected, setSelected] = useState("colour");
  const [text, setText] = useState("");
  const wanted = text.trim().toLowerCase();
  return (
    <div className={styles.issues}>
      <SearchField
        label="Search issues"
        placeholder="Search issues"
        value={text}
        onChange={setText}
      />
      {LISTED.filter(({ title }) => title.toLowerCase().includes(wanted)).map(issue => (
        <IssueRow
          key={issue.id}
          issue={issue}
          selected={issue.id === selected}
          onClick={() => setSelected(issue.id)}
        />
      ))}
    </div>
  );
}

function Devices() {
  const [device, setDevice] = useState(0);
  return (
    <div className={styles.row}>
      <Segmented
        label="Screen size"
        options={DEVICES}
        active={device}
        onChange={setDevice}
        compact
      />
      <span className={styles.size}>{DEVICES[device].size}</span>
    </div>
  );
}

const RESCAN = [
  { icon: "refresh", label: "Rescan" },
  { icon: "refresh", spin: true, label: "Scanning" },
  { icon: "check", label: "Scanned" },
];

/** Rescan takes a moment, and says when it's done. */
function Buttons() {
  const [face, setFace] = useState(0);
  useEffect(() => {
    if (!face) return;
    const timer = setTimeout(() => setFace((face + 1) % RESCAN.length), 1400);
    return () => clearTimeout(timer);
  }, [face]);
  return (
    <div className={styles.row}>
      <Button
        variant="solid"
        faces={RESCAN}
        face={face}
        busy={face === 1}
        onClick={() => setFace(1)}
      />
      <Button icon="download" end="chevron" {...picture}>
        Export
      </Button>
      <IconButton icon="dots" label="More" {...picture} />
    </div>
  );
}

const COLOURS = [
  ["High", "#e5484d"],
  ["Medium", "#f5a524"],
  ["Low", "#3b82f6"],
  ["Good", "#1fa463"],
];

const Colours = () => <Swatches colours={COLOURS} radius="8px" />;

const ICONS = [
  ...["page", "site", "layers", "spark", "search"],
  ...["spacing", "type", "colour", "radius", "borders"],
  ...["shadows", "components", "sizing", "wand", "target"],
  ...["desktop", "laptop", "tablet", "phone", "globe"],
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

function Marks() {
  const [option, setOption] = useState(5);
  return (
    <div className={styles.marks}>
      {MARKS.map(({ name }, index) => (
        <button
          key={name}
          type="button"
          className={control}
          aria-label={`${index + 1}, ${name}`}
          aria-pressed={index === option}
          data-active={index === option || undefined}
          onClick={() => setOption(index)}
        >
          <Mark option={index} size={30} />
          <span>{index + 1}</span>
        </button>
      ))}
    </div>
  );
}

const Type = () => (
  <div className={styles.type}>
    <span>Aa</span>
    <p>
      <b>Needs work</b> Titles
    </p>
    <p>
      <span>22px spacing is off the grid</span> Text
    </p>
    <p>
      <code>padding: 24px;</code> Values
    </p>
  </div>
);

function Page() {
  const [near, setNear] = useState(true);
  return (
    <div className={styles.page} data-near={near || undefined}>
      <div>
        <PageCard
          title="Pricing"
          path="/pricing"
          score={88}
          counts={[5, 6, 4]}
          far={!near}
          onGo={() => setNear(!near)}
        >
          <Thumb kind="pricing" title="Simple pricing" />
        </PageCard>
      </div>
      <ZoomBar
        zoom={near ? 78 : 41}
        least={!near}
        most={near}
        onIn={() => setNear(true)}
        onOut={() => setNear(false)}
        onFit={() => setNear(!near)}
      />
    </div>
  );
}

/** By keyboard, each takes you to the other, and the message waits for as long as you're on it. */
function Undo() {
  const [marked, setMarked] = useState(false);
  const piece = useRef(null);
  const byKeyboard = useRef(false);

  useEffect(() => {
    if (byKeyboard.current) {
      const [mark, undo] = piece.current.querySelectorAll("button");
      (marked ? undo : mark).focus({ focusVisible: true });
    }
    if (!marked) return;
    const timer = setInterval(() => {
      if (piece.current.contains(document.activeElement)) return;
      byKeyboard.current = false;
      setMarked(false);
    }, 5000);
    return () => clearInterval(timer);
  }, [marked]);

  const change = to => event => {
    byKeyboard.current = event.currentTarget.matches(":focus-visible");
    setMarked(to);
  };
  return (
    <div ref={piece} className={styles.undo} data-marked={marked || undefined}>
      <div inert={marked}>
        <Button onClick={change(true)}>Mark as intentional</Button>
      </div>
      <Toast shown={marked} action="Undo" onAction={change(false)}>
        Marked as intentional
      </Toast>
    </div>
  );
}

/* Halcyon's pricing page, before and after its fixes. */
const RUNS = [{ label: "Before" }, { label: "After" }];
const MEASURED = [
  { icon: "type", label: "Typography", before: 67 },
  { icon: "colour", label: "Colour", before: 67 },
  { icon: "radius", label: "Radius", before: 86 },
  { icon: "sizing", label: "Sizing", before: 86 },
  { icon: "spacing", label: "Spacing", before: 94 },
];

function Meters() {
  const [run, setRun] = useState(0);
  return (
    <div className={styles.meters}>
      {MEASURED.map(({ before, ...meter }) => (
        <Meter key={meter.label} {...meter} value={run ? 100 : before} />
      ))}
      <Segmented label="Scan" options={RUNS} active={run} onChange={setRun} />
    </div>
  );
}

const POINTED = [
  { id: "a", level: "high", text: "Start free", tag: "a.btn.primary · #2463eb" },
  { id: "b", level: "medium", text: "Book a demo", tag: "a.btn · border-radius: 7px" },
];

function Pointing() {
  const [selected, setSelected] = useState("a");
  return (
    <div className={styles.pointing}>
      <h4>
        Plan, ship and
        <br />
        learn together.
      </h4>
      {POINTED.map(({ id, level, text, tag }, index) => (
        <span key={id}>
          {text}
          <Outline
            level={level}
            number={index + 1}
            tag={tag}
            side={index ? "right" : undefined}
            state={selected === id ? "selected" : "marked"}
            aria-label={tag}
            aria-pressed={selected === id}
            onClick={() => setSelected(id)}
          />
        </span>
      ))}
    </div>
  );
}

const FILTERS = [
  { label: "All", count: 7 },
  { label: "Spacing", icon: "spacing", count: 4 },
  { label: "Colour", icon: "colour", count: 2 },
  { label: "Radius", icon: "radius", count: 1 },
];

function Filters() {
  const [filter, setFilter] = useState("All");
  return (
    <div className={styles.filters}>
      {FILTERS.map(({ label, ...chip }) => (
        <Chip key={label} {...chip} active={filter === label} onClick={() => setFilter(label)}>
          {label}
        </Chip>
      ))}
    </div>
  );
}

/** Sizes are columns by rows, as on the homepage. */
const PIECES = [
  ["Theme", "For every piece here", "1x1", Theme],
  ["Scan box", "Press Scan and watch", { 4: "2x2", 1: "1x3" }, Scan],
  ["Score", "Out of 100", "1x2", Score],
  ["Sidebar", "Folds to a rail of icons", "1x2", Sidebar],
  ["Fix", "Points to it, never edits", "1x2", Fix],
  ["Severity", "How much it matters", "1x1", Levels],
  ["Icon", "The six options. I picked 6", { 4: "2x1", 1: "1x1" }, Marks],
  ["Issue", "The value, and the right one", "1x2", Issues],
  ["Outline", "The exact element", "1x2", Pointing],
  ["Colour", "Only for severity and scores", { 4: "2x1", 1: "1x1" }, Colours],
  ["Button", "Black, or white in the dark", "1x1", Buttons],
  ["Page", "From far away, a score", "1x2", Page],
  ["Category", "Where the points went", "1x2", Meters],
  ["Devices", "Lives on the result", "1x1", Devices],
  ["Icons", "One set, one weight", { 4: "1x2", 2: "2x1", 1: "1x2" }, Icons],
  ["Type", "Satoshi and a monospace", "1x2", Type],
  ["Undo", "Never “are you sure?”", "1x1", Undo],
  ["Filter", "One kind of issue at a time", "1x1", Filters],
];

export default function Library() {
  const [theme, setTheme] = useState("light");
  const [turning, setTurning] = useMoment(false, 600);
  const turn = next => {
    setTheme(next);
    setTurning(true);
  };
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece], index) => (
        <div key={name} {...cells[index]}>
          <EvenUI theme={theme} className={styles.piece} data-turning={turning || undefined}>
            <div className={styles.stand}>
              <Piece {...(Piece === Theme ? { theme, setTheme: turn } : null)} />
            </div>
            <h3>
              {name} <span>{use}</span>
            </h3>
          </EvenUI>
        </div>
      ))}
    </Masonry>
  );
}
