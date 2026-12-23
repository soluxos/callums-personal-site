"use client";

import { useEffect, useId, useRef, useState } from "react";
import { picture } from "@/components/Stage/picture";
import { fontVariables } from "./fonts";
import { Icon, ICON_NAMES, Mark, MARKS } from "./icons";
import styles from "./ui.module.css";

export { Icon, ICON_NAMES, Mark, MARKS };

const cx = (...names) => names.filter(Boolean).join(" ");
const flag = value => value || undefined;

/** The states every control has, for one a scene needs of its own. It names its colours in CSS. */
export const { control } = styles;

/**
 * For a control that can't be used at the moment. It keeps its place in the tab order, because taking
 * it away would leave whoever just pressed it with nothing.
 */
const holding = off =>
  off ? { "aria-disabled": true, onClick: event => event.preventDefault() } : null;

/** Wraps anything built from this library: supplies its tokens and type, light or dark. */
export function EvenUI({ theme = "light", className, ...props }) {
  return (
    <div className={cx(styles.root, fontVariables, className)} data-theme={theme} {...props} />
  );
}

/* Scores and severity ------------------------------------------------------- */

/** Colour only ever means a score or a severity. This is where every score gets its colour. */
export const grade = score => (score >= 85 ? "good" : score >= 70 ? "medium" : "high");
export const verdict = score => (score >= 85 ? "Good" : "Needs work");

/** Three bars, filled by how much an issue matters. */
export function Severity({ level, size = 14 }) {
  return (
    <svg
      viewBox="0 0 14 14"
      aria-hidden="true"
      className={styles.severity}
      data-level={level}
      style={{ "--size": size }}
    >
      <rect x="1" y="9" width="3" height="4" rx="0.8" />
      <rect x="5.5" y="5.5" width="3" height="7.5" rx="0.8" />
      <rect x="10" y="2" width="3" height="11" rx="0.8" />
    </svg>
  );
}

/** How many of each. `counts` are [high, medium, low]. */
export function Counts({ counts }) {
  return (
    <span className={styles.counts}>
      {["high", "medium", "low"].map((level, index) => (
        <span key={level} data-none={flag(!counts[index])}>
          <Severity level={level} size={12} />
          {counts[index]}
        </span>
      ))}
    </span>
  );
}

/** One level, and how many issues are at it. Keeps only those while it's `active`. */
export function Level({ level, count, active, children, ...props }) {
  return (
    <button
      type="button"
      className={cx(styles.control, styles.level)}
      aria-pressed={Boolean(active)}
      data-active={flag(active)}
      {...props}
    >
      <Severity level={level} />
      {children}
      <b>{count}</b>
    </button>
  );
}

/** Counts from wherever it is to `value`. Shows it at once when `still`. */
export function useCount(value, { ms = 700, still = false } = {}) {
  const [shown, setShown] = useState(value);
  const now = useRef(value);
  useEffect(() => {
    if (still || now.current === value) {
      now.current = value;
      return;
    }
    const from = now.current;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(time) {
      const t = Math.min(1, Math.max(0, (time - start) / ms));
      now.current = from + (value - from) * (1 - (1 - t) ** 3);
      setShown(Math.round(now.current));
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value, ms, still]);
  return still ? value : shown;
}

/** The score out of 100. `empty` while there isn't one yet. */
export function ScoreRing({ value, size = 52, empty, still }) {
  const shown = useCount(empty ? 0 : value, { still });
  return (
    <span
      className={styles.ring}
      data-grade={grade(value)}
      data-empty={flag(empty)}
      style={{ "--size": size }}
    >
      <svg viewBox="0 0 52 52" fill="none" aria-hidden="true">
        <circle cx="26" cy="26" r="23.5" />
        <circle
          cx="26"
          cy="26"
          r="23.5"
          pathLength="100"
          style={{ strokeDashoffset: empty ? 100 : 100 - value }}
        />
      </svg>
      <b>{shown}</b>
    </span>
  );
}

/** A score as it sits on a page's picture. `change` is how far it has moved since the last scan. */
export function ScoreBadge({ value, change }) {
  return (
    <span className={styles.badges}>
      {change ? (
        <span className={styles.badge} data-grade="good">
          <Icon name="trend" size={12} />
          {change}
        </span>
      ) : null}
      <span className={styles.badge} data-grade={grade(value)}>
        {value}
      </span>
    </span>
  );
}

/** One category's score as a bar. `count` is how many issues are behind it. */
export function Meter({ icon, label, value, count }) {
  return (
    <div className={styles.meter} data-grade={grade(value)} data-clear={flag(count === 0)}>
      <Icon name={icon} size={14} />
      <span>{label}</span>
      <i style={{ "--value": value / 100 }} />
      <b>{value}</b>
      <span>{count || "–"}</span>
    </div>
  );
}

/* Buttons and small pieces --------------------------------------------------- */

const Face = ({ icon, end, spin, children }) => (
  <>
    {icon ? <Icon name={icon} className={spin ? styles.spin : undefined} /> : null}
    {children}
    {end ? <Icon name={end} className={end === "loading" ? styles.spin : undefined} /> : null}
  </>
);

/**
 * `variant` is "outline", "solid" or "quiet". For one that takes a moment, or says when it's done,
 * `faces` is everything it can say, as { icon, end, spin, label }, and `face` is which it's saying.
 * `busy` while it can't be pressed again.
 */
export function Button({
  variant = "outline",
  size,
  icon,
  end,
  faces,
  face = 0,
  busy,
  pressed,
  className,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={cx(styles.control, styles.button, className)}
      data-variant={variant}
      data-size={size}
      data-pressed={flag(pressed)}
      aria-busy={flag(busy)}
      {...props}
      {...holding(busy)}
    >
      {faces ? (
        <span className={styles.faces}>
          {faces.map(({ label, ...look }, index) => (
            <span key={label} data-shown={flag(index === face)}>
              <Face {...look}>{label}</Face>
            </span>
          ))}
        </span>
      ) : (
        <Face icon={icon} end={end}>
          {children}
        </Face>
      )}
    </button>
  );
}

export function IconButton({ icon, label, size = 16, off, pressed, className, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cx(styles.control, styles.iconButton, className)}
      data-pressed={flag(pressed)}
      {...props}
      {...holding(off)}
    >
      <Icon name={icon} size={size} />
    </button>
  );
}

/** A small label. `tone` is a severity, "good", or left out for grey. `dot` marks a status. */
export function Tag({ tone, icon, dot, children }) {
  return (
    <span className={styles.tag} data-tone={tone}>
      {dot ? <i /> : null}
      {icon === "severity" ? (
        <Severity level={tone} size={12} />
      ) : icon ? (
        <Icon name={icon} size={12} />
      ) : null}
      {children}
    </span>
  );
}

/** A filter. A button when given `onClick`. */
export function Chip({ icon, count, active, children, ...props }) {
  const Shape = props.onClick ? "button" : "span";
  return (
    <Shape
      type={props.onClick ? "button" : undefined}
      aria-pressed={props.onClick ? Boolean(active) : undefined}
      className={cx(styles.control, styles.chip)}
      data-active={flag(active)}
      {...props}
    >
      {icon ? <Icon name={icon} size={14} /> : null}
      {children}
      {count === undefined ? null : <span>{count}</span>}
    </Shape>
  );
}

export const Key = props => <kbd className={styles.key} {...props} />;

/** A value read off the page. `old` is what it is now, `strong` what it should be. */
export function Value({ swatch, old, strong, children }) {
  return (
    <span className={styles.value} data-old={flag(old)} data-strong={flag(strong)}>
      {swatch ? <i style={{ background: swatch }} /> : null}
      <span>{children}</span>
    </span>
  );
}

/**
 * One of a few, with a thumb that slides to it. `options` are { label, icon }; `compact` shows only
 * the icons. Works when given `onChange`; otherwise it's a picture of itself.
 */
export function Segmented({ options, active, onChange, label, compact, className }) {
  const name = useId();
  const root = useRef(null);

  // The options are as wide as their labels, so the thumb has to be told where to go.
  useEffect(() => {
    const node = root.current;
    const place = () => {
      const option = node.querySelectorAll("[data-option]")[active];
      if (!option) return;
      node.style.setProperty("--thumb-x", `${option.offsetLeft}px`);
      node.style.setProperty("--thumb-w", option.offsetWidth);
      node.dataset.ready = "";
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(node);
    return () => observer.disconnect();
  }, [active, compact, options]);

  return (
    <div
      ref={root}
      className={cx(styles.segmented, className)}
      data-compact={flag(compact)}
      role={onChange ? "radiogroup" : undefined}
      aria-label={label}
    >
      <i />
      {options.map((option, index) => {
        const face = (
          <>
            {option.icon ? <Icon name={option.icon} /> : null}
            {compact ? null : option.label}
          </>
        );
        const shared = {
          className: cx(styles.control, styles.option),
          "data-option": index,
          "data-active": flag(index === active),
        };
        return onChange ? (
          <label key={option.label} title={compact ? option.label : undefined} {...shared}>
            <input
              type="radio"
              name={name}
              aria-label={option.label}
              checked={index === active}
              onChange={() => onChange(index)}
            />
            {face}
          </label>
        ) : (
          <span key={option.label} {...shared}>
            {face}
          </span>
        );
      })}
    </div>
  );
}

export const DEVICES = [
  { label: "Desktop", icon: "desktop", size: "1440 × 900" },
  { label: "Laptop", icon: "laptop", size: "1280 × 800" },
  { label: "Tablet", icon: "tablet", size: "768 × 1024" },
  { label: "Mobile", icon: "phone", size: "390 × 844" },
];

export function Caret() {
  return <i className={styles.caret} />;
}

/** A search field. Editable when given `onChange`. `hint` is the key that jumps to it. */
export function SearchField({ label, value, placeholder, hint, onChange }) {
  return (
    <label className={cx(styles.control, styles.field, styles.search)}>
      <Icon name="search" />
      {onChange ? (
        <input
          type="text"
          aria-label={label}
          value={value}
          placeholder={placeholder}
          onChange={event => onChange(event.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
      ) : (
        <span>{value || placeholder}</span>
      )}
      {hint ? <Key>{hint}</Key> : null}
    </label>
  );
}

/* Issues --------------------------------------------------------------------- */

export const CATEGORIES = {
  spacing: "Spacing",
  type: "Typography",
  colour: "Colour",
  radius: "Radius",
  borders: "Borders",
  shadows: "Shadows",
  components: "Components",
  sizing: "Sizing",
};

/**
 * An issue as { level, category, title, count, to, swatch }. A button when given `onClick`.
 */
export function IssueRow({ issue, selected, fixed, className, ...props }) {
  const Row = props.onClick ? "button" : "div";
  const { level, category, title, count = 1, to, swatch } = issue;
  return (
    <Row
      type={props.onClick ? "button" : undefined}
      aria-pressed={props.onClick ? Boolean(selected) : undefined}
      className={cx(styles.control, styles.inset, styles.issue, className)}
      data-level={fixed ? "good" : level}
      data-selected={flag(selected)}
      data-fixed={flag(fixed)}
      {...props}
    >
      <span className={styles.issueIcon}>
        <Icon name={category} />
      </span>
      <span className={styles.issueText}>
        <span>{title}</span>
        <span>
          {CATEGORIES[category]}
          <i />
          {count} {count === 1 ? "element" : "elements"}
          {to ? (
            <>
              <i />
              <code>
                <Icon name="arrow" size={12} />
                {to}
              </code>
            </>
          ) : null}
        </span>
      </span>
      {swatch ? <span className={styles.issueSwatch} style={{ background: swatch }} /> : null}
    </Row>
  );
}

const COPY = [
  { icon: "copy", label: "Copy CSS" },
  { icon: "check", label: "Copied" },
];

/** What to change, as a value, a token and CSS to paste. EvenUI points to it; you make the change. */
export function FixCard({
  from,
  to,
  swatches = [],
  token,
  note,
  css,
  copied,
  pressed,
  onCopy,
  children,
}) {
  return (
    <section className={styles.fix}>
      <h4>
        <Icon name="wand" size={14} />
        Suggested fix
      </h4>
      <div className={styles.fixValues}>
        <Value old swatch={swatches[0]}>
          {from}
        </Value>
        <Icon name="arrow" />
        <Value strong swatch={swatches[1]}>
          {to}
        </Value>
      </div>
      {token || note ? (
        <p>
          {token ? (
            <>
              Use <code>{token}</code>
              {note ? " · " : null}
            </>
          ) : null}
          {note}
        </p>
      ) : null}
      {css ? <pre>{css}</pre> : null}
      {children ?? (
        <Button
          variant="solid"
          faces={COPY}
          face={copied ? 1 : 0}
          pressed={pressed}
          onClick={onCopy}
          data-demo="copy"
        />
      )}
    </section>
  );
}

/**
 * Drawn over an element on the page, which has to be positioned. `state` is "marked" when every
 * issue is showing, "selected" for the chosen one, "dimmed" for the rest, "fixed" as it's dealt with,
 * or left out to hide it.
 * `side` is where its tag goes: "right", "middle", or "across" for something as wide as the page.
 */
export function Outline({ level, number, tag, state, side, index = 0, ...props }) {
  const Shape = props.onClick ? "button" : "div";
  return (
    <Shape
      type={props.onClick ? "button" : undefined}
      className={styles.outline}
      data-level={level}
      data-state={state}
      data-side={side}
      style={{ "--index": index }}
      {...props}
    >
      <i />
      {number ? <b>{state === "fixed" ? <Icon name="check" size={12} /> : number}</b> : null}
      {tag ? (
        <span>
          <span>{tag}</span>
        </span>
      ) : null}
    </Shape>
  );
}

/* The page being checked ------------------------------------------------------ */

export function Frame({ address, size, className, children, ...props }) {
  return (
    <div className={cx(styles.frame, className)} {...props}>
      <header>
        <i />
        <i />
        <i />
        <span>
          <Icon name="globe" size={12} />
          {address}
        </span>
        <span>{size}</span>
      </header>
      <div className={styles.frameBody}>{children}</div>
    </div>
  );
}

/** Passes over whatever it's in while `active`. Set how long it takes with --scan. */
export function ScanLine({ active }) {
  return <div className={styles.scanLine} data-active={flag(active)} />;
}

/** The dotted canvas everything is laid out on. */
export const Canvas = ({ className, ...props }) => (
  <div className={cx(styles.canvas, className)} {...props} />
);

/* Scanning -------------------------------------------------------------------- */

const SCANS = [
  { end: "arrow", label: "Scan page" },
  { end: "arrow", label: "Scan site" },
  { end: "loading", label: "Scanning" },
];
const SCAN_KINDS = [
  { label: "Page", icon: "page" },
  { label: "Whole site", icon: "site" },
];

/**
 * The scan box: an address, and one quiet row underneath. Usable when given `onScan`, which isn't
 * called without an address: asked to scan nothing, it puts you where the address goes.
 */
export function ScanBox({
  value,
  kind = 0,
  focused,
  pressed,
  busy,
  system = "Halcyon",
  onKind,
  onChange,
  onScan,
}) {
  const placeholder = "https://example.com, localhost:3000 or ./page.html";
  const address = useRef(null);
  return (
    <form
      className={cx(styles.field, styles.scanBox)}
      data-focused={flag(focused)}
      onSubmit={event => {
        event.preventDefault();
        if (busy) return;
        if (value?.trim()) onScan?.();
        else address.current?.focus();
      }}
    >
      <label>
        <Icon name="globe" size={18} />
        {onChange ? (
          <input
            ref={address}
            type="text"
            aria-label="Address"
            value={value}
            placeholder={placeholder}
            onChange={event => onChange(event.target.value)}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
          />
        ) : (
          <span>
            {value || <span className={styles.placeholder}>{placeholder}</span>}
            {focused ? <Caret /> : null}
          </span>
        )}
      </label>
      <div>
        <Segmented options={SCAN_KINDS} active={kind} onChange={onKind} label="What to scan" />
        <button
          type="button"
          className={cx(styles.control, styles.scanOption)}
          data-extra=""
          {...picture}
        >
          <Icon name="layers" />
          {system}
          <Icon name="chevron" size={14} />
        </button>
        <button
          type="button"
          className={cx(styles.control, styles.scanOption)}
          data-extra=""
          {...picture}
        >
          <Icon name="options" />
          Options
        </button>
        <Button
          type="submit"
          variant="solid"
          faces={SCANS}
          face={busy ? 2 : kind}
          busy={busy}
          pressed={pressed}
          data-demo="scan"
        />
      </div>
    </form>
  );
}

/** What a scan does, in order: its name while it waits, and what it says while it runs. */
export const STAGES = [
  ["Start browser", "Starting browser"],
  ["Load the page", "Loading the page"],
  ["Wait for content and lazy loading", "Waiting for the page to settle"],
  ["Read every element’s computed styles", "Reading computed styles"],
  ["Hover, focus and press every control", "Reading how controls look hovered"],
  ["Analyse consistency", "Analysing every element"],
  ["Trace values back to CSS sources", "Locating the CSS rules"],
  ["Capture the page", "Capturing full-page screenshot"],
];

/** `at` is the stage running now; past the end, everything is done. `page` is the address it loads. */
export function Stages({ at, page }) {
  return (
    <ol className={styles.stages}>
      {STAGES.map(([label, message], index) => (
        <li key={label} data-state={index < at ? "done" : index === at ? "active" : "waiting"}>
          <i>
            <Icon name="check" size={10} />
          </i>
          {index !== at ? label : index === 1 && page ? `Loading ${page}` : message}
        </li>
      ))}
    </ol>
  );
}

/* Navigation ------------------------------------------------------------------ */

/** A row in the sidebar. A button when given `onClick`. `count` can be a number or "on". */
export function NavItem({ icon, label, count, active, folded, solid, className, ...props }) {
  const Row = props.onClick ? "button" : "div";
  return (
    <Row
      type={props.onClick ? "button" : undefined}
      className={cx(styles.control, styles.inset, styles.navItem, className)}
      title={props.onClick && folded ? label : undefined}
      aria-label={props.onClick ? label : undefined}
      aria-current={props.onClick && active ? "page" : undefined}
      data-active={flag(active)}
      data-folded={flag(folded)}
      data-solid={flag(solid)}
      {...props}
    >
      <Icon name={icon} size={16} />
      <span>{label}</span>
      {count === "on" ? <i /> : count === undefined ? null : <small>{count}</small>}
    </Row>
  );
}

/* Sites ----------------------------------------------------------------------- */

/**
 * A page on the sitemap. Its picture is whatever is passed in. From `far` away it's only its score,
 * in the colour of it. Given `onGo`, all of it can be pressed; there has to be another way to do the
 * same by keyboard.
 */
export function PageCard({
  title,
  path,
  score,
  counts,
  note,
  far,
  onGo,
  className,
  children,
  ...props
}) {
  return (
    <article
      className={cx(styles.pageCard, className)}
      data-grade={grade(score)}
      data-far={flag(far)}
      {...props}
    >
      <div>{children}</div>
      <h4>{title}</h4>
      <code>{path}</code>
      {note ? <p>{note}</p> : <Counts counts={counts} />}
      <ScoreBadge value={score} />
      <b aria-hidden="true">{score}</b>
      {onGo ? (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={styles.control}
          onClick={onGo}
        />
      ) : null}
    </article>
  );
}

/** A page under a section. */
export function PageRow({ title, path, score, far, className, ...props }) {
  return (
    <article
      className={cx(styles.pageRow, className)}
      data-grade={grade(score)}
      data-far={flag(far)}
      {...props}
    >
      <i />
      <h4>{title}</h4>
      <code>{path}</code>
      <ScoreBadge value={score} />
      <b aria-hidden="true">{score}</b>
    </article>
  );
}

/** `least` and `most` are whether it's as far out, or in, as it goes. */
export function ZoomBar({ zoom, least, most, onOut, onIn, onFit }) {
  return (
    <div className={styles.zoomBar}>
      <IconButton icon="minus" label="Zoom out" off={least} onClick={onOut} />
      <span>{zoom}%</span>
      <IconButton icon="plus" label="Zoom in" off={most} onClick={onIn} />
      <hr />
      <Button variant="quiet" icon="fit" onClick={onFit}>
        Fit
      </Button>
    </div>
  );
}

/* Messages -------------------------------------------------------------------- */

/** Things are undone, never confirmed first. */
export function Toast({ icon = "check", shown = true, action, onAction, children }) {
  return (
    <div className={styles.toast} data-shown={flag(shown)} inert={!shown}>
      <Icon name={icon} />
      <span>{children}</span>
      {action ? (
        <button type="button" className={styles.control} onClick={onAction} data-demo="undo">
          {action}
        </button>
      ) : null}
    </div>
  );
}

/** The pointer in a demonstration. Each axis eases on its own, so it travels in an arc. */
export function Cursor({ x, y, pressed, hidden }) {
  return (
    <div className={styles.cursorX} style={{ "--x": x }} data-hidden={flag(hidden)}>
      <div className={styles.cursorY} style={{ "--y": y }}>
        <svg viewBox="0 0 28 28" data-pressed={flag(pressed)} aria-hidden="true">
          <path
            d="M7 4.2v17.3c0 .9 1.1 1.3 1.7.7l3.8-4 2.5 5.7c.2.5.8.7 1.3.5l1.9-.8c.5-.2.7-.8.5-1.3l-2.5-5.6h5.4c.9 0 1.3-1 .7-1.7L8.7 3.5C8.1 2.9 7 3.3 7 4.2z"
            fill="#09090b"
            stroke="#fff"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
