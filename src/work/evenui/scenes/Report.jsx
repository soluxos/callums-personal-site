"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Stage from "@/components/Stage/Stage";
import {
  Button,
  Canvas,
  CATEGORIES,
  Cursor,
  DEVICES,
  EvenUI,
  FixCard,
  Frame,
  IconButton,
  IssueRow,
  Mark,
  Meter,
  Outline,
  ScanLine,
  ScoreRing,
  Segmented,
  Severity,
  Stages,
  STAGES,
  Tag,
  Toast,
  Value,
  verdict,
} from "../ui";
import { Home, ISSUES } from "./Halcyon";
import styles from "./Report.module.css";
import { useDemo } from "./useDemo";

const LEVELS = [
  ["high", "High"],
  ["medium", "Medium"],
  ["low", "Low"],
];
const RESCAN = [
  { icon: "refresh", label: "Rescan" },
  { icon: "refresh", spin: true, label: "Scanning" },
];
// What one issue takes off the score.
const WEIGHT = { high: 4, medium: 2, low: 1 };
const LAYOUTS = ["desktop", "laptop", "tablet", "mobile"];
// How many elements the page really has at each size.
const ELEMENTS = [88, 88, 88, 76];
const TABLET = 2;
const MOBILE = 3;

const SCAN_MS = 2300;
const ALL = ISSUES.map(({ id }) => id);

const lost = issues => issues.reduce((sum, { level }) => sum + WEIGHT[level], 0);
const issuesOf = number => `${number} ${number === 1 ? "issue" : "issues"}`;

/** Rows glide up when one above them leaves, and the one leaving fades out behind them. */
function useGlide(list, order, still) {
  const last = useRef(null);
  useLayoutEffect(() => {
    const before = last.current;
    const rows = new Map();
    for (const node of list.current.querySelectorAll("[data-row]")) {
      rows.set(node.dataset.row, { node, x: node.offsetLeft, y: node.offsetTop });
    }
    last.current = { order, rows };
    if (!before || before.order === order || still) return;

    const easing = getComputedStyle(document.documentElement).getPropertyValue("--spring-glide");
    for (const [id, { node, x, y }] of rows) {
      const from = before.rows.get(id);
      if (!from) {
        const arriving = { opacity: [0, 1], transform: ["scale(0.96)", "none"] };
        node.animate(arriving, { duration: 450, easing });
      } else if (from.x !== x || from.y !== y) {
        const gliding = { transform: [`translate(${from.x - x}px, ${from.y - y}px)`, "none"] };
        node.animate(gliding, { duration: 650, easing });
      }
    }
    // React has let go of these, so they are put back just long enough to leave.
    for (const [id, { node, x, y }] of before.rows) {
      if (rows.has(id)) continue;
      delete node.dataset.row;
      node.inert = true;
      node.style.cssText = `position: absolute; left: ${x}px; top: ${y}px; width: ${node.dataset.width}px`;
      list.current.append(node);
      const leaving = { opacity: [1, 0], transform: ["none", "translateX(-14px)"] };
      node.animate(leaving, { duration: 260, easing: "ease-out" }).onfinish = () => node.remove();
    }
  });
}

/** Moves the page so that the chosen element is in view, and back to the top when nothing is. */
function usePan(page, selected, device) {
  useEffect(() => {
    const node = page.current;
    const view = node.parentElement;
    const aim = () => {
      const target = selected && node.querySelector(`[data-issue="${selected}"]`);
      let pan = 0;
      if (target) {
        const frame = node.getBoundingClientRect();
        const box = target.getBoundingClientRect();
        // The stylesheet says how much of the view is covered.
        const covered = parseFloat(getComputedStyle(view).scrollPaddingBottom) || 0;
        const room = view.clientHeight - covered;
        const middle = box.top - frame.top + Math.min(box.height, room * 0.8) / 2;
        const longest = Math.max(0, node.offsetHeight - view.clientHeight);
        pan = Math.min(Math.max(0, middle - room * 0.46), longest);
      }
      node.style.setProperty("--pan", `${-Math.round(pan)}px`);
    };
    aim();
    const observer = new ResizeObserver(aim);
    observer.observe(view);
    return () => observer.disconnect();
  }, [page, selected, device]);
}

/** On a narrow card the issues are a row to swipe through, so the chosen one is brought into view. */
function reveal(list, id, still) {
  const row = list?.querySelector(`[data-row="${id}"]`);
  if (!row || list.scrollWidth <= list.clientWidth) return;
  const left = row.offsetLeft - (list.clientWidth - row.offsetWidth) / 2;
  list.scrollTo({ left, behavior: still ? "instant" : "smooth" });
}

/** Goes back to false a while after it was last set. */
function useMoment(ms) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const timer = setTimeout(() => setOn(false), ms);
    return () => clearTimeout(timer);
  }, [on, ms]);
  return [on, setOn];
}

/* The one that's open when you arrive. */
const FIRST = "colour";

/**
 * A working report. It runs itself until a pointer arrives; from the first click, key press or tap
 * it belongs to whoever is using it.
 */
export default function Report({ mode }) {
  const [selected, setSelected] = useState(FIRST);
  const [intentional, setIntentional] = useState([]);
  const [toast, setToast] = useState(null);
  const [copied, setCopied] = useMoment(1600);
  // While scanning: the stage it has reached, and what it has found so far.
  const [scanning, setScanning] = useState(null);
  const [found, setFound] = useState(ALL);
  // The size of the page being checked, and the ones already scanned. It follows the card at first.
  const [device, setDevice] = useState(null);
  const [fits, setFits] = useState(TABLET);
  const [scanned, setScanned] = useState([]);
  const [news, setNews] = useState("");

  const stage = useRef(null);
  const page = useRef(null);
  const list = useRef(null);
  const undo = useRef(null);
  const still = mode === "still";

  const busy = scanning !== null;
  const size = device ?? fits;
  const layout = device === null ? "auto" : LAYOUTS[device];
  const issues = ISSUES.filter(({ id }) => !intentional.includes(id));
  const issue = issues.find(({ id }) => id === selected);
  const score = 100 - lost(issues);

  // The report is there from the first paint. Only what replaces it fades in.
  const [changed, setChanged] = useState(false);
  if (!changed && (busy || selected !== FIRST)) setChanged(true);

  useGlide(list, issues.map(({ id }) => id).join(), still);
  usePan(page, issue && !busy ? selected : null, layout);
  useEffect(() => reveal(list.current, selected, still), [selected, still, fits]);

  useEffect(() => {
    const node = stage.current;
    const measure = () => setFits(node.offsetWidth < 1240 ? MOBILE : TABLET);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Issues turn up as the line gets to them.
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const scan = useCallback(() => {
    if (!page.current) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setSelected(null);
    setToast(null);
    if (still) {
      setFound(ALL);
      return;
    }
    const later = (run, ms) => timers.current.push(setTimeout(run, ms));
    const view = page.current.parentElement.getBoundingClientRect();
    const top = page.current.getBoundingClientRect().top;
    setFound([]);
    setScanning(0);
    setNews("Scanning");
    STAGES.forEach((_, index) => later(() => setScanning(index), 200 + index * 290));
    let below = 0;
    for (const id of ALL) {
      const box = page.current.querySelector(`[data-issue="${id}"]`).getBoundingClientRect();
      const reach = (box.top - top + Math.min(box.height, 40)) / view.height;
      const at = reach < 0.98 ? 260 + reach * SCAN_MS * 0.86 : SCAN_MS + 90 * below++;
      later(() => setFound(now => [...now, id]), at);
    }
    later(() => {
      setScanning(null);
      setFound(ALL);
      setNews("Scan finished");
    }, SCAN_MS + 420);
  }, [still]);

  const focusRow = id =>
    stage.current?.querySelector(`button[data-demo="${id}"]`)?.focus({ focusVisible: true });
  const choose = id => {
    setSelected(id);
    setCopied(false);
  };
  const markIntentional = () => {
    setIntentional([...intentional, issue.id]);
    setToast(issue.id);
    setSelected(null);
    setNews("Marked as intentional. It no longer counts against the score");
  };
  const restore = () => {
    setIntentional(now => now.filter(id => id !== toast));
    setToast(null);
    setNews("Undone");
    if (demo.keyboard()) requestAnimationFrame(() => focusRow(toast));
  };
  const copy = () => {
    navigator.clipboard?.writeText(issue.css).catch(() => {});
    setCopied(true);
    setNews("CSS copied");
  };
  const switchTo = index => {
    setDevice(index);
    if (!scanned.includes(index)) {
      setScanned([...scanned, size, index]);
      // Waits for the page to be laid out at its new size.
      requestAnimationFrame(() => requestAnimationFrame(scan));
    }
  };

  const demo = useDemo({
    stage,
    mode,
    act: {
      choose,
      markIntentional,
      restore,
      scan,
      setCopied,
      reveal: id => reveal(list.current, id),
    },
  });

  const close = () => {
    setSelected(null);
    if (demo.keyboard()) focusRow(selected);
  };

  // By keyboard, the way back is where you're taken, and it waits for as long as you're on it.
  const { keyboard } = demo;
  useEffect(() => {
    if (!toast) return;
    if (keyboard()) undo.current.querySelector("button").focus({ focusVisible: true });
    const timer = setTimeout(() => {
      if (!undo.current?.contains(document.activeElement)) setToast(null);
    }, 6000);
    return () => clearTimeout(timer);
  }, [toast, keyboard]);

  const mark = id => {
    const { level, tag, side, title } = ISSUES.find(issue => issue.id === id);
    const shown = found.includes(id) && !intentional.includes(id);
    const state = !shown ? undefined : !issue ? "marked" : id === selected ? "selected" : "dimmed";
    return (
      <Outline
        level={level}
        number={1}
        tag={tag}
        side={side}
        state={state}
        title={state === "selected" ? undefined : title}
        data-issue={id}
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => choose(id)}
      />
    );
  };

  return (
    <Stage mode={mode}>
      <EvenUI
        data-legible=""
        ref={stage}
        className={styles.scene}
        data-busy={busy || undefined}
        data-open={(issue && !busy) || undefined}
        data-changed={changed || undefined}
        data-switched={device !== null || undefined}
        {...demo.handlers}
        onKeyDown={event => event.key === "Escape" && issue && close()}
      >
        <header className={styles.header}>
          <Mark size={22} />
          <hr />
          <span className={styles.favicon}>H</span>
          <div>
            <h3>
              Halcyon <span>· Plan, ship and learn together</span>
            </h3>
            <p>
              halcyon.app <i /> {DEVICES[size].size}
            </p>
          </div>
          <Button faces={RESCAN} face={busy ? 1 : 0} busy={busy} onClick={scan} data-demo="scan" />
        </header>

        <div className={styles.sheet}>
          <section className={styles.issues} aria-label="Issues">
            <div className={styles.summary}>
              <ScoreRing value={score} empty={busy} still={still} />
              <div>
                <h4>{busy ? "Scanning" : verdict(score)}</h4>
                <p>
                  {busy
                    ? STAGES[scanning][1]
                    : `${issuesOf(issues.length)} on ${ELEMENTS[size]} elements`}
                </p>
              </div>
            </div>
            <div ref={list} className={styles.list}>
              {LEVELS.flatMap(([level, name]) => {
                const group = issues.filter(issue => issue.level === level);
                if (!group.length) return [];
                const arrived = group.filter(({ id }) => found.includes(id)).length;
                return [
                  <h4 key={level} data-row={level} data-found={arrived > 0 || undefined}>
                    <Severity level={level} size={12} />
                    {name} <span>{arrived || ""}</span>
                  </h4>,
                  ...group.map(issue => (
                    <div
                      key={issue.id}
                      ref={node => {
                        if (node) node.dataset.width = node.offsetWidth;
                      }}
                      data-row={issue.id}
                      data-found={found.includes(issue.id) || undefined}
                    >
                      <IssueRow
                        issue={issue}
                        selected={issue.id === selected}
                        disabled={busy}
                        onClick={() => choose(issue.id === selected ? null : issue.id)}
                        onFocus={event =>
                          event.target.matches(":focus-visible") &&
                          reveal(list.current, issue.id, still)
                        }
                        data-demo={issue.id}
                      />
                    </div>
                  )),
                ];
              })}
            </div>
          </section>

          <Canvas className={styles.canvas}>
            <div className={styles.toolbar}>
              <p>
                {busy
                  ? "Scanning halcyon.app"
                  : issue
                    ? "Showing 1 element for the selected issue"
                    : `Showing ${issuesOf(issues.length)}`}
              </p>
              <Segmented
                compact
                label="Page size"
                options={DEVICES}
                active={size}
                onChange={switchTo}
              />
            </div>
            <Frame
              key={layout}
              address="halcyon.app"
              size={DEVICES[size].size}
              className={styles.frame}
              data-device={layout}
            >
              <div ref={page} className={styles.page} role="img" aria-label="Halcyon’s home page">
                <Home device={layout} mark={mark} />
              </div>
              <ScanLine active={busy} />
            </Frame>
          </Canvas>

          <aside className={styles.inspector} aria-label="Inspector">
            {busy ? (
              <div key="scan" className={styles.panel}>
                <h4>Scanning halcyon.app</h4>
                <Stages at={scanning} />
              </div>
            ) : issue ? (
              <Inspector
                key={issue.id}
                issue={issue}
                copied={copied}
                onCopy={copy}
                onClose={close}
                onIntentional={markIntentional}
              />
            ) : (
              <Overview key="overview" issues={issues} score={score} still={still} />
            )}
          </aside>
        </div>

        <div ref={undo} className={styles.toast} onBlur={() => setToast(null)}>
          <Toast shown={Boolean(toast)} action="Undo" onAction={restore}>
            Marked as intentional
          </Toast>
        </div>

        <div className={styles.cursor}>
          <Cursor {...demo.cursor} hidden={!demo.running} />
        </div>

        <p className="sr-only" role="status">
          {news}
        </p>
      </EvenUI>
    </Stage>
  );
}

function Overview({ issues, score, still }) {
  return (
    <div className={styles.panel}>
      <h4>Overview</h4>
      <div className={styles.overall}>
        <ScoreRing value={score} size={74} still={still} />
        <p>
          <b data-good={score >= 85 || undefined}>{verdict(score)}</b>
          Consistency score out of 100. Each issue lowers it by its severity.
        </p>
      </div>
      <h5>By category</h5>
      <div>
        {Object.entries(CATEGORIES).map(([category, label]) => {
          const own = issues.filter(issue => issue.category === category);
          return (
            <Meter
              key={category}
              icon={category}
              label={label}
              value={100 - 3 * lost(own)}
              count={own.length}
            />
          );
        })}
      </div>
    </div>
  );
}

function Inspector({ issue, copied, onCopy, onClose, onIntentional }) {
  return (
    <div className={styles.panel}>
      <div className={styles.kind}>
        <Tag tone={issue.level} icon="severity">
          {issue.level[0].toUpperCase() + issue.level.slice(1)}
        </Tag>
        <Tag icon={issue.category}>{CATEGORIES[issue.category]}</Tag>
        <IconButton icon="close" label="Close" onClick={onClose} />
      </div>
      <h3>{issue.title}</h3>
      <p className={styles.why}>{issue.text}</p>
      {issue.css ? <FixCard {...issue} copied={copied} onCopy={onCopy} /> : null}
      <p className={styles.meant}>
        Meant to be like this?
        <Button variant="quiet" onClick={onIntentional} data-demo="intentional">
          Mark as intentional
        </Button>
      </p>
      <div className={styles.affected}>
        <h5>Affected elements</h5>
        <div>
          <b data-level={issue.level}>1</b>
          <div>
            <b>{issue.element}</b>
            <p>{issue.path}</p>
            <dl>
              {issue.values.map(([property, value]) => (
                <div key={property}>
                  <dt>{property}</dt>
                  <dd>
                    <Value swatch={issue.swatch}>{value}</Value>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
