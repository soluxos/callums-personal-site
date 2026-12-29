"use client";

import { picture } from "@/components/Stage/picture";
import { fontVariables } from "./fonts";
import { Icon } from "./icons";
import styles from "./ui.module.css";

export { Icon } from "./icons";
export { Logo } from "./Logo";
export { PRODUCTS, ProductMark, ProductNav } from "./ProductFrame";
export { ORGANISATIONS, SECTIONS, findSection, landing, stack } from "./sections";
export { MenuSheet, SideNav } from "./SideNav";

const cx = (...names) => names.filter(Boolean).join(" ");

/** The states every control has, for one a scene needs of its own. It names its colours in CSS. */
export const { control } = styles;

/** For what's straight on one of the site's cards, so that it can be read in the dark. */
export const { loose } = styles;

/** Wraps anything built from this library: supplies its tokens and type. */
export function SourceUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

/** `variant` is "primary", "outline" or "text". One primary button to a view. */
export function Button({
  variant = "primary",
  size,
  icon,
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
      data-pressed={pressed || undefined}
      {...props}
    >
      {icon ? <Icon name={icon} size={15} /> : null}
      {children}
    </button>
  );
}

export function IconButton({ icon, label, size = 18, className, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cx(styles.control, styles.iconButton, className)}
      {...props}
    >
      <Icon name={icon} size={size} />
    </button>
  );
}

/** The usual thing to do, with the others behind an arrow. A picture of itself, for now. */
export function SplitButton({ children, label = "More", size }) {
  return (
    <span className={styles.split}>
      <Button variant="outline" size={size} {...picture}>
        {children}
      </Button>
      <Button variant="outline" size={size} aria-label={label} {...picture}>
        <Icon name="caret" size={12} />
      </Button>
    </span>
  );
}

/**
 * One of a few, with a dark thumb that slides to it. `options` are strings or
 * { label, icon, count }. Works when given `onChange`; otherwise a picture of itself.
 */
export function Choice({ options, active, onChange, label, even, hovered, pressed, ...props }) {
  const all = options.map(option => (typeof option === "string" ? { label: option } : option));
  // Roughly how much room each takes, so the thumb can be placed without measuring anything.
  const share = all.map(({ label, icon, count }) =>
    even ? 1 : label.length * 7 + (icon ? 22 : 0) + (count === undefined ? 0 : 22) + 20
  );
  const total = share.reduce((sum, part) => sum + part, 0);
  const index = Math.max(
    0,
    all.findIndex(({ label }) => label === active)
  );
  const before = share.slice(0, index).reduce((sum, part) => sum + part, 0);

  const onKeyDown = event => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    const next = (index + by + all.length) % all.length;
    onChange(all[next].label);
    event.currentTarget.querySelectorAll("button")[next].focus();
  };

  return (
    <div
      className={styles.choice}
      style={{
        "--from": (before / total) * 100,
        "--to": ((before + share[index]) / total) * 100,
        gridTemplateColumns: share.map(part => `${part.toFixed(1)}fr`).join(" "),
        width: even ? undefined : `calc(${(total + 6).toFixed(1)} * var(--px))`,
      }}
      role={onChange ? "radiogroup" : undefined}
      aria-label={label}
      onKeyDown={onChange && onKeyDown}
      {...props}
    >
      <i className={styles.thumb} />
      {all.map(({ label, icon, count }, at) => {
        const face = (
          <>
            {icon ? <Icon name={icon} size={16} /> : null}
            {label}
            {count === undefined ? null : <small>{count}</small>}
          </>
        );
        return onChange ? (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={at === index}
            tabIndex={at === index ? 0 : -1}
            className={cx(styles.control, styles.option)}
            data-active={at === index || undefined}
            data-hover={hovered === label || undefined}
            data-pressed={(hovered === label && pressed) || undefined}
            data-choice={label}
            onClick={() => onChange(label)}
          >
            {face}
          </button>
        ) : (
          <span key={label} className={styles.option} data-active={at === index || undefined}>
            {face}
          </span>
        );
      })}
    </div>
  );
}

const LEVELS = { Critical: "red", "Needs attention": "amber", Opportunity: "green" };

/** Narrows a list down to one level, or doesn't. */
export function LevelFilter({ active, onChange }) {
  const levels = ["All", ...Object.keys(LEVELS)];

  const onKeyDown = event => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    const next = (levels.indexOf(active) + by + levels.length) % levels.length;
    onChange(levels[next]);
    event.currentTarget.children[next].focus();
  };

  return (
    <div className={styles.levels} role="radiogroup" aria-label="Severity" onKeyDown={onKeyDown}>
      {levels.map(level => (
        <button
          key={level}
          type="button"
          role="radio"
          aria-checked={level === active}
          tabIndex={level === active ? 0 : -1}
          className={cx(styles.control, styles.level)}
          data-tone={LEVELS[level]}
          onClick={() => onChange(level)}
        >
          {level}
        </button>
      ))}
    </div>
  );
}

/** On or off. `count` follows the name; `tone` is a colour to put beside it. */
export function Toggle({ label, on, count, tone, onChange }) {
  const face = (
    <>
      {tone ? <i className={styles.swatch} style={{ "--tone": tone }} /> : null}
      {label}
      {count === undefined ? null : <small>{count}</small>}
      <span className={styles.track}>
        <i>
          <Icon name="check" size={10} />
        </i>
      </span>
    </>
  );
  return onChange ? (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className={styles.toggle}
      onClick={() => onChange(!on)}
    >
      {face}
    </button>
  ) : (
    <div className={styles.toggle} data-on={on || undefined}>
      {face}
    </div>
  );
}

/** Works when given `options` and `onChange`; otherwise it's closed, as it sits in a filter bar. */
export function Select({ label, value, options, onChange }) {
  return (
    <div className={cx(styles.control, styles.field, styles.select)}>
      <span>{label}</span>
      {value}
      <Icon name="caret" size={12} />
      {onChange ? (
        <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>
          {options.map(option => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : null}
    </div>
  );
}

/** `tone` is "blue", "green", "amber", "red" or "purple"; grey without one. */
export function Tag({ tone, children, ...props }) {
  return (
    <span className={styles.tag} data-tone={tone} {...props}>
      {children}
    </span>
  );
}

export function Status({ children = "Published" }) {
  return <span className={styles.status}>{children}</span>;
}

export function Avatar({ name, ...props }) {
  return (
    <span className={styles.avatar} aria-hidden="true" {...props}>
      {name
        .split(" ")
        .map(([first]) => first)
        .join("")}
    </span>
  );
}

/** Anything on a white card. */
export function Card({ className, ...props }) {
  return <article className={cx(styles.card, className)} {...props} />;
}

/**
 * `cover` is a picture of the site's home page. `starred` can be changed when given `onStar`.
 * `label` is its name in words, for when `name` is more than that.
 */
export function SiteCard({ name, label = name, url, kind, cover, starred, onStar, children }) {
  return (
    <Card className={styles.site}>
      <div className={styles.cover}>{cover}</div>
      <IconButton
        icon="star"
        size={14}
        label={`Favourite ${label}`}
        className={styles.star}
        aria-pressed={Boolean(starred)}
        onClick={onStar}
      />
      <div className={styles.siteText}>
        <h4>{name}</h4>
        <Tag tone={kind === "Custom" ? "purple" : "blue"}>{kind}</Tag>
        <p>{url}</p>
        <Status />
      </div>
      <footer className={styles.siteFoot}>
        <SplitButton size="small">Overview</SplitButton>
        <Button variant="text" size="small" {...picture}>
          Edit site
        </Button>
        <IconButton icon="dots" size={16} label={`More for ${label}`} {...picture} />
      </footer>
      {children}
    </Card>
  );
}

export function AssetCard({ name, meta, tag, tone, picture }) {
  return (
    <Card className={styles.asset}>
      <div className={styles.cover}>{picture}</div>
      <div className={styles.assetText}>
        {tag ? <Tag tone={tone}>{tag}</Tag> : null}
        <h4>{name}</h4>
        {meta ? <p>{meta}</p> : null}
      </div>
    </Card>
  );
}

/** A thing with a name. `mark` is an icon name, or a letter for anything with its own logo. */
export function InfoCard({ mark, letter, title, text, facts, tag, tone, action }) {
  return (
    <Card className={styles.info}>
      <header>
        {mark || letter ? (
          <span className={styles.badge}>{mark ? <Icon name={mark} size={17} /> : letter}</span>
        ) : null}
        <h4>{title}</h4>
        {tag ? <Tag tone={tone}>{tag}</Tag> : null}
      </header>
      {text ? <p>{text}</p> : null}
      {facts || action ? (
        <footer>
          {action ? <SplitButton size="small">{action}</SplitButton> : null}
          {facts?.map(fact => (
            <span key={fact}>{fact}</span>
          ))}
        </footer>
      ) : null}
    </Card>
  );
}

/** `metrics` are [label, value, change] rows, with "bad" after any change for the worse. */
export function MetricCard({ title, metrics, note }) {
  return (
    <Card className={styles.metrics}>
      <h4>{title}</h4>
      {metrics.map(([label, value, change, verdict]) => (
        <div key={label} className={styles.metric}>
          <span>{label}</span>
          <b>{value}</b>
          {change ? <small data-bad={verdict === "bad" || undefined}>{change}</small> : <small />}
        </div>
      ))}
      {note ? <footer>{note}</footer> : null}
    </Card>
  );
}

/**
 * Something wrong, or something worth doing, on one of the sites. Its buttons work when given
 * `onFix` and `onDismiss`.
 */
export function InsightCard({ level, title, affects, onFix, onDismiss }) {
  return (
    <Card className={styles.insight}>
      <header>
        <Tag tone={LEVELS[level]}>{level}</Tag>
        {affects ? <Tag>{affects}</Tag> : null}
      </header>
      <h4>{title}</h4>
      <footer inert={!onFix}>
        <Button size="small" icon="ai" onClick={onFix}>
          Fix with AI
        </Button>
        <Button size="small" variant="text" onClick={onDismiss}>
          Dismiss
        </Button>
      </footer>
    </Card>
  );
}

/** `rows` are { title, text, end, person }. */
export function Rows({ rows, className }) {
  return (
    <Card className={cx(styles.rows, className)}>
      {rows.map(({ title, text, end, person }) => (
        <div key={title + text + end} className={styles.rowItem} data-person={person || undefined}>
          {person ? <Avatar name={title.split(" · ")[0]} /> : null}
          <div>
            <b>{title}</b>
            <small>{text}</small>
          </div>
          <span>{end}</span>
        </div>
      ))}
    </Card>
  );
}

/**
 * Where you ask Acquia AI for something. Works when given `onChange`, and the project can be changed
 * when given `projects` and `onProject`.
 */
export function AskBar({
  value = "",
  placeholder = "Ask Acquia AI…",
  project,
  projects,
  onProject,
  focused,
  pressed,
  onChange,
  onSend,
}) {
  return (
    <form
      className={styles.ask}
      onSubmit={event => {
        event.preventDefault();
        onSend?.();
      }}
    >
      {onChange ? (
        <input
          name="ask"
          aria-label="Ask Acquia AI"
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onChange={event => onChange(event.target.value)}
        />
      ) : (
        <span data-empty={!value || undefined}>
          {value || (focused ? "" : placeholder)}
          {focused ? <i className={styles.caret} /> : null}
        </span>
      )}
      <div className={styles.askTools}>
        <IconButton icon="plus" size={17} label="Add" {...picture} />
        {project ? (
          <span className={cx(styles.control, styles.field, styles.project)}>
            <Icon name="work" size={15} />
            {project}
            <Icon name="caret" size={11} />
            {onProject ? (
              <select
                aria-label="Project"
                value={project}
                onChange={event => onProject(event.target.value)}
              >
                {projects.map(name => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            ) : null}
          </span>
        ) : null}
        <button
          type="submit"
          aria-label="Send"
          aria-disabled={!value || undefined}
          tabIndex={onChange ? undefined : -1}
          className={cx(styles.control, styles.send)}
          data-ready={Boolean(value) || undefined}
          data-pressed={pressed || undefined}
        >
          <Icon name="send" size={16} />
        </button>
      </div>
    </form>
  );
}

/** One turn in a conversation. `from` is "you" or "ai". */
export function Message({ from = "ai", time, children, ...props }) {
  return (
    <div className={styles.message} data-from={from} {...props}>
      <div>{children}</div>
      {time ? <time>{time}</time> : null}
    </div>
  );
}

/** What Acquia AI did, and what it read or touched along the way. */
export function Used({ time, icon = "globe", children }) {
  return (
    <p className={styles.used}>
      Completed in {time}
      <i />
      Used
      <span>
        <Icon name={icon} size={14} />
        {children}
      </span>
    </p>
  );
}

/** Command Center's message box. The end of a long message is the part that stays in view. */
export function MessageBox({ value = "", focused, pressed }) {
  return (
    <div className={styles.messageBox}>
      <div data-focused={focused || undefined}>
        <span data-empty={!value || undefined}>
          {value || (focused ? "" : "Type a message…")}
          {focused ? <i className={styles.caret} /> : null}
        </span>
      </div>
      <i data-ready={Boolean(value) || undefined} data-pressed={pressed || undefined}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeLinejoin="round">
          <path d="M17.5 2.5 2.8 8.3l6 2.9 2.9 6zM8.8 11.2l8.7-8.7" strokeWidth="1.4" />
        </svg>
      </i>
    </div>
  );
}

/** Says where you are, and holds what's always to hand. */
export function TopBar({ section, page, person = "S T", className, ...props }) {
  return (
    <header className={cx(styles.topBar, className)} {...props}>
      <div className={styles.crumb} data-crumb="">
        <b>{section}</b>
        {page ? (
          <>
            <i />
            <span>{page}</span>
          </>
        ) : null}
      </div>
      <div className={styles.tools} data-tools="">
        <IconButton icon="globe" size={16} label="Language" data-extra="" {...picture} />
        <IconButton icon="bell" size={16} label="Notifications" {...picture} />
        <IconButton icon="help" size={16} label="Help" data-extra="" {...picture} />
        <Avatar name={person} />
      </div>
    </header>
  );
}

/**
 * What the designer tools draw over a component. `kind` is "system" when it comes from the design
 * system and "custom" when it doesn't.
 */
export function Outline({ kind = "system", name, shown = true }) {
  return (
    <span
      aria-hidden="true"
      className={styles.outline}
      data-kind={kind}
      data-shown={shown || undefined}
    >
      {name ? <span>{name}</span> : null}
    </span>
  );
}

/** The designer tools' own button, in the corner of every page. */
export function DesignPill({ branch = "main", ...props }) {
  const Pill = props.onClick ? "button" : "span";
  return (
    <Pill
      type={props.onClick ? "button" : undefined}
      className={cx(styles.control, styles.pill)}
      {...props}
    >
      <Icon name="palette" size={15} />
      Design / {branch}
    </Pill>
  );
}

/** x and y are any CSS lengths, from the corner of whatever it's in. */
export function Cursor({ x, y, pressed, hidden, children }) {
  return (
    <div className={styles.cursorX} style={{ "--x": x }} data-hidden={hidden || undefined}>
      <div className={styles.cursorY} style={{ "--y": y }}>
        {children}
        <svg viewBox="0 0 28 28" className={styles.cursor} data-pressed={pressed || undefined}>
          <path
            d="M6.2 4.4c-.3-1 .7-1.9 1.6-1.4l15.3 7.7c1 .5.9 2-.2 2.3l-6.5 1.9c-.3.1-.6.3-.7.6l-2.8 6.2c-.5 1-2 .9-2.3-.2L6.2 4.4Z"
            fill="#111113"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
