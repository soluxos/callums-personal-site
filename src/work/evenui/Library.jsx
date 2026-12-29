"use client";

import { useEffect, useRef, useState } from "react";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import { useDark } from "@/components/Theme/useDark";
import styles from "./Library.module.css";
import Photo from "./scenes/Photo";
import {
  Button,
  EvenUI,
  FixCard,
  IssueRow,
  Level,
  Meter,
  Outline,
  PageCard,
  ScanBox,
  ScoreRing,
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

/** Works like the real one: press Scan page and it goes through everything a scan does. */
function Scan() {
  const [address, setAddress] = useState("localhost:3000");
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
      <Stages at={at} page={address.trim()} />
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

const COLOUR = {
  from: "#d4342f",
  to: "#d5342f",
  swatches: ["#d4342f", "#d5342f"],
  token: "var(--tomato)",
  note: "used 12×",
  css: "background-color: var(--tomato);",
};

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

function Page() {
  const [near, setNear] = useState(true);
  return (
    <div className={styles.page} data-near={near || undefined}>
      <div>
        <PageCard
          title="Big skies"
          path="skies.html"
          score={88}
          counts={[1, 3, 2]}
          far={!near}
          onGo={() => setNear(!near)}
        >
          <Photo name="sky" width={180} position="62% 60%" />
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

const ROUND = {
  level: "medium",
  category: "radius",
  title: "Radius 50% is used only once",
};

/** By keyboard, each takes you to the other, and the message waits for as long as you're on it. */
function Undo() {
  const [marked, setMarked] = useState(false);
  const piece = useRef(null);
  const byKeyboard = useRef(false);

  useEffect(() => {
    const node = piece.current;
    if (byKeyboard.current) {
      const [mark, undo] = node.querySelectorAll("button");
      (marked ? undo : mark).focus({ focusVisible: true });
    }
    if (!marked) return;
    const timer = setInterval(() => {
      if (node.contains(document.activeElement)) return;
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
      <IssueRow issue={ROUND} />
      <div>
        <div inert={marked}>
          <Button onClick={change(true)}>Mark as intentional</Button>
        </div>
        <Toast shown={marked} action="Undo" onAction={change(false)}>
          Marked as intentional
        </Toast>
      </div>
    </div>
  );
}

/* One page, before and after its fixes. */
const RUNS = [
  { label: "Before", score: 86 },
  { label: "After", score: 100 },
];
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
      <div>
        <ScoreRing value={RUNS[run].score} size={56} />
        <b>{verdict(RUNS[run].score)}</b>
        <Segmented label="Scan" options={RUNS} active={run} onChange={setRun} />
      </div>
      {MEASURED.map(({ before, ...meter }) => (
        <Meter key={meter.label} {...meter} value={run ? 100 : before} />
      ))}
    </div>
  );
}

const POINTED = [
  { id: "a", level: "high", text: "Book a hide", tag: "a.book · height: 37px" },
  { id: "b", level: "medium", text: "What’s about", tag: "a.birds · border-radius: 7px" },
];

function Pointing() {
  const [selected, setSelected] = useState("a");
  return (
    <div className={styles.pointing}>
      <div>
        <Photo name="marsh" width={280} />
      </div>
      <h4>Up before the herons</h4>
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

/** Sizes are columns by rows, as on the homepage. `half` ones sit next to each other on a phone. */
const PIECES = [
  ["Scan box", "Press Scan and watch", { 4: "2x2", 1: "1x3" }, Scan],
  ["Theme", "It changes every piece here", "1x1@3", Theme, "half"],
  ["Severity", "It says how bad it is", "1x1@3", Levels, "half"],
  ["Fix", "It never edits your code itself", "1x2", Fix],
  ["Outline", "It shows the exact element", "1x2", Pointing],
  ["Page", "It zooms out to a score", "1x2", Page],
  ["Category", "This is where points went", "1x2", Meters],
  ["Undo", "I prefer it to “are you sure?”", { 4: "1x2", 2: "2x1", 1: "1x1" }, Undo],
];

export default function Library() {
  // Whichever the site is, until it's changed here.
  const site = useDark() ? "dark" : "light";
  const [chosen, setChosen] = useState(null);
  const theme = chosen ?? site;
  const [turning, setTurning] = useMoment(false, 600);
  const turn = next => {
    setChosen(next);
    setTurning(true);
  };
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece, half], index) => (
        <div key={name} {...cells[index]} data-half={half && ""}>
          <EvenUI
            theme={theme === site ? undefined : theme}
            className={styles.piece}
            data-turning={turning || undefined}
          >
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
