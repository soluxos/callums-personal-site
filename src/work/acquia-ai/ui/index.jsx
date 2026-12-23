"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { picture } from "@/components/Stage/picture";
import { fontVariables } from "./fonts";
import { Icon } from "./icons";
import styles from "./ui.module.css";

export { Icon };

const cx = (...names) => names.filter(Boolean).join(" ");
const on = value => value || undefined;

/** Wraps anything built from this library: supplies its tokens and type. */
export function AcquiaUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

/** How long an answer takes to go through, and how long it says so for, in ms. */
export const ANSWERING = { working: 700, done: 460 };

const MARKS = { check: "M5 12.5 10 17.5 19.5 7", close: "M7 7 17 17M17 7 7 17" };

/** Nine squares passing a light between them: the agent at work. */
const Squares = () => (
  <span className={styles.squares} aria-hidden="true">
    {Array.from({ length: 9 }, (_, index) => (
      <i key={index} style={{ "--turn": (index % 3) + Math.floor(index / 3) }} />
    ))}
  </span>
);

/**
 * `variant` is primary, outline, neutral, danger or dangerOutline.
 *
 * One that takes a moment has a `state`: null at rest, then "working", then "done", when it shows its
 * `mark`, "check" or "close". It answers to nothing until it's back at rest.
 */
export function Button({
  variant = "primary",
  icon,
  state,
  mark = "check",
  hovered,
  pressed,
  className,
  children,
  onClick,
  ...props
}) {
  const face = (
    <>
      {icon ? <Icon name={icon} size={14} /> : null}
      {children}
    </>
  );
  return (
    <button
      type="button"
      className={cx(
        styles.control,
        styles.button,
        variant === "neutral" && styles.outlined,
        className
      )}
      data-variant={variant}
      data-hover={on(hovered)}
      data-pressed={on(pressed)}
      data-state={on(state)}
      aria-busy={on(state === "working")}
      onClick={state ? undefined : onClick}
      {...props}
    >
      {state === undefined ? (
        face
      ) : (
        <>
          <span className={styles.says}>{face}</span>
          <span className={styles.mark} aria-hidden="true">
            <Squares />
            <svg viewBox="0 0 24 24">
              <path d={MARKS[mark]} pathLength="1" />
            </svg>
          </span>
        </>
      )}
    </button>
  );
}

/* People and the agent ---------------------------------------------------- */

// Everyone keeps one colour wherever they turn up.
const PEOPLE = {
  "Wendy Cho": "#ef6d0c",
  "Dana Okoro": "#1a89c9",
  "Priya Nair": "#036bb5",
  "Adrian Kohl": "#398623",
  "Victor Lindqvist": "#68747e",
};

export function Avatar({ name, size = 22, className }) {
  return (
    <span
      className={cx(styles.avatar, className)}
      style={{ "--size": size, "--colour": PEOPLE[name] ?? "#5392ef" }}
      title={name}
    >
      {name[0]}
    </span>
  );
}

export function Members({ names, more, size = 22 }) {
  return (
    <span className={styles.members}>
      {names.map(name => (
        <Avatar key={name} name={name} size={size} />
      ))}
      {more ? (
        <span className={styles.avatar} data-more style={{ "--size": size }}>
          +{more}
        </span>
      ) : null}
    </span>
  );
}

/* Labels ------------------------------------------------------------------ */

const STATUSES = {
  executed: "Done",
  waiting: "Awaiting confirmation",
  declined: "Declined",
  cancelled: "Cancelled",
};

/** How far an action has got. A button when given `onClick`. */
export function StatusTag({ status, ...props }) {
  const Tag = props.onClick ? "button" : "span";
  return (
    <Tag
      type={props.onClick ? "button" : undefined}
      className={cx(props.onClick && styles.control, styles.status)}
      data-status={status}
      {...props}
    >
      {STATUSES[status]}
    </Tag>
  );
}

/** An action the agent can take, named inside a sentence. `danger` for the ones that delete. */
export function ActionTag({ danger, children }) {
  return (
    <span className={styles.actionTag} data-danger={on(danger)}>
      {children}
    </span>
  );
}

export function Count({ children }) {
  return <span className={styles.count}>{children}</span>;
}

/** A line of news across the top of something. */
export function Notice({ icon = "people", children }) {
  return (
    <p className={styles.notice}>
      <Icon name={icon} size={16} />
      <span>{children}</span>
    </p>
  );
}

/* Conversation ------------------------------------------------------------ */

/** What a person said. */
export function Bubble({ children, className, ...props }) {
  return (
    <p className={cx(styles.bubble, className)} {...props}>
      {children}
    </p>
  );
}

const SOURCE_ICONS = { file: "file", link: "link", site: "globe", image: "image" };

/** Something an answer used. It answers to the pointer when it's `live`. */
export function SourceChip({ kind = "file", lit, live, children, ...props }) {
  const Chip = live ? "button" : "span";
  return (
    <Chip
      type={live ? "button" : undefined}
      className={cx(styles.control, styles.source)}
      data-lit={on(lit)}
      {...(live ? picture : null)}
      {...props}
    >
      <Icon name={SOURCE_ICONS[kind]} size={14} />
      <span>{children}</span>
    </Chip>
  );
}

/**
 * How long an answer took and everything it was based on. `sources` are [name, kind] pairs. Past
 * two of them the rest fold away behind a count, which opens when it's `live`.
 */
export function Provenance({ seconds, sources = [], live }) {
  const [open, setOpen] = useState(false);
  const extra = sources.length - 2;
  const shown = open ? sources : sources.slice(0, 2);
  const More = live ? "button" : "span";
  return (
    <div className={styles.provenance}>
      <span>Completed in {seconds}s</span>
      {sources.length ? (
        <>
          <i>·</i>
          <span>Used</span>
          {shown.map(([name, kind], index) => (
            <SourceChip key={name} kind={kind} live={live} data-unfolded={on(index > 1)}>
              {name}
            </SourceChip>
          ))}
          {extra > 0 ? (
            <More
              className={cx(styles.control, styles.source)}
              data-more
              {...(live
                ? { type: "button", "aria-expanded": open, onClick: () => setOpen(!open) }
                : null)}
            >
              {open ? "Show less" : `+${extra} more`}
            </More>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/**
 * Text that arrives a word at a time, each word already in its final place so nothing reflows.
 * It starts when `shown` turns true; without `shown` it starts as soon as it is on the page.
 */
export function Stream({ text, shown, pace = 26, className }) {
  return (
    <p
      className={cx(styles.stream, className)}
      data-shown={shown === undefined ? "arriving" : on(shown)}
    >
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          <span style={{ "--delay": `${index * pace}ms` }}>{word}</span>{" "}
        </Fragment>
      ))}
    </p>
  );
}

/** For as long as the agent is working. */
export function Processing({ label = "Processing" }) {
  return (
    <span className={styles.processing}>
      <Squares />
      {label}
    </span>
  );
}

const VERB_ICONS = { publish: "publish", delete: "trash", deploy: "send", edit: "edit" };

/** The record an action leaves in the conversation. */
export function ActionCard({ verb, target, project, status, children, className, ...props }) {
  return (
    <div className={cx(styles.actionCard, className)} data-status={status} {...props}>
      <span className={styles.actionIcon}>
        <Icon name={VERB_ICONS[verb]} size={16} />
      </span>
      <div>
        <b>
          {verb} · {target}
        </b>
        <small>via {project}</small>
      </div>
      {status ? <StatusTag status={status} /> : null}
      {children ? <p>{children}</p> : null}
    </div>
  );
}

/* Approval ---------------------------------------------------------------- */

function Resource({ label, value, icon }) {
  return (
    <div className={styles.resource}>
      <span>{label}</span>
      <span>
        <Icon name={icon} size={16} />
        <b>{value}</b>
      </span>
    </div>
  );
}

/**
 * Rises above the composer before anything destructive. It names what will change and what that
 * means, and nothing happens until someone answers it.
 *
 * request  { title, icon, danger, body, resource, note, confirm, reject }
 * hovered  "approve" or "reject", to draw a pointer over it
 * pressed  "approve" or "reject", to draw a press
 * answer   "approve" or "reject" once someone has chosen. It's working until it's `done`, and the
 *          other choice is off from then on
 */
export function Approval({
  request,
  hovered,
  pressed,
  answer,
  done,
  onApprove,
  onReject,
  className,
  ...props
}) {
  const { title, icon, danger, body, resource, note, confirm, reject } = request;
  const choice = (name, onClick) => ({
    hovered: hovered === name,
    pressed: pressed === name,
    state: answer === name ? (done ? "done" : "working") : null,
    "aria-disabled": on(answer && answer !== name),
    "data-demo": name,
    onClick: answer ? undefined : onClick,
  });
  return (
    <section
      className={cx(styles.approval, className)}
      data-danger={on(danger)}
      aria-label={title}
      {...props}
    >
      <header>
        <Icon name={icon} size={18} />
        {title}
      </header>
      <div className={styles.approvalBody}>
        <p>{body}</p>
        <Resource {...resource} />
        <footer>
          {note ? (
            <small>
              <Icon name="info" size={16} />
              <span>{note}</span>
            </small>
          ) : null}
          <span>
            <Button
              variant={danger ? "dangerOutline" : "outline"}
              mark="close"
              {...choice("reject", onReject)}
            >
              {reject}
            </Button>
            <Button variant={danger ? "danger" : "primary"} {...choice("approve", onApprove)}>
              {confirm}
            </Button>
          </span>
        </footer>
      </div>
    </section>
  );
}

/** What an approval leaves behind once it has been answered. */
export function Resolved({ title, approved, time, resource, className, ...props }) {
  return (
    <div className={cx(styles.resolved, className)} data-approved={on(approved)} {...props}>
      <div>
        <Icon name={approved ? "done" : "stopped"} size={18} />
        <b>{title}</b>
        <small>{time}</small>
      </div>
      <Resource {...resource} />
    </div>
  );
}

/* Asking ------------------------------------------------------------------ */

/**
 * Where you ask for things. A real text box when given `onChange`; otherwise a picture of one, with
 * a caret while `typing`. `children` sit beside the attach buttons. While it's `busy` there's no
 * sending anything else.
 */
export function Composer({
  value = "",
  placeholder = "Ask Acquia AI…",
  typing,
  busy,
  pressed,
  onChange,
  onSubmit,
  children,
  className,
}) {
  const Box = onChange ? "form" : "div";
  const submit = event => {
    event.preventDefault();
    onSubmit?.();
  };
  return (
    <Box
      className={cx(styles.field, styles.composer, className)}
      onSubmit={onChange ? submit : undefined}
    >
      <div className={styles.composerText}>
        <Icon name="spark" size={18} />
        {onChange ? (
          <input
            value={value}
            placeholder={placeholder}
            aria-label="Ask Acquia AI"
            autoComplete="off"
            enterKeyHint="send"
            maxLength={120}
            onChange={event => onChange(event.target.value)}
          />
        ) : (
          <span data-empty={on(!value)}>
            {value || placeholder}
            {typing ? <i className={styles.caret} /> : null}
          </span>
        )}
      </div>
      <footer>
        {["plus", "work"].map(icon => (
          <button
            key={icon}
            type="button"
            className={cx(styles.control, styles.outlined, styles.tool)}
            {...picture}
          >
            <Icon name={icon} size={18} />
          </button>
        ))}
        {children}
        <button
          type={onChange ? "submit" : "button"}
          aria-label="Send"
          aria-disabled={on(!value.trim() || busy)}
          className={cx(styles.control, styles.send)}
          data-pressed={on(pressed)}
        >
          <Icon name="send" size={20} />
        </button>
      </footer>
    </Box>
  );
}

/** Something to ask, ready to send. */
export function Suggestion({ children, ...props }) {
  return (
    <button
      type="button"
      className={cx(styles.control, styles.outlined, styles.suggestion)}
      {...props}
    >
      {children}
    </button>
  );
}

/** A filter, set to something. A picture of one. */
export const Select = ({ children }) => (
  <span className={cx(styles.control, styles.outlined, styles.select)}>
    {children}
    <Icon name="chevron-down" size={16} />
  </span>
);

/** Which project is being asked. A menu when given `onChange`. */
export function ProjectPicker({ projects, active, open, onOpen, onChange }) {
  const root = useRef(null);
  const button = useRef(null);
  const byKeyboard = useRef(false);
  const id = useId();
  const index = projects.indexOf(active);

  useEffect(() => {
    if (!open || !onOpen) return;
    const away = event => root.current.contains(event.target) || onOpen(false);
    window.addEventListener("pointerdown", away);
    return () => window.removeEventListener("pointerdown", away);
  }, [open, onOpen]);

  // Opened from the keyboard, it goes straight to the one that's chosen.
  useEffect(() => {
    if (open && byKeyboard.current) root.current.querySelector("[aria-checked=true]").focus();
    byKeyboard.current = false;
  }, [open]);

  const close = () => {
    if (root.current.contains(document.activeElement)) button.current.focus();
    onOpen(false);
  };
  const move = event => {
    if (event.key === "Escape" && open) return close();
    const by = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    if (!open) {
      byKeyboard.current = true;
      return onOpen(true);
    }
    const items = [...root.current.querySelectorAll("[role=menuitemradio]")];
    const next = items.indexOf(document.activeElement) + by;
    items[(next + items.length) % items.length].focus();
  };

  const face = (
    <>
      <Icon name="folder-open" size={18} />
      <span className={styles.pickerName} style={{ "--active": index }}>
        <span>
          {projects.map(name => (
            <span key={name} data-active={on(name === active)}>
              {name}
            </span>
          ))}
        </span>
      </span>
      <Icon name="chevron-down" size={16} />
    </>
  );
  const look = cx(styles.control, styles.outlined, styles.select);
  if (!onChange) return <span className={look}>{face}</span>;
  return (
    <div
      ref={root}
      className={styles.pickerRoot}
      onKeyDown={move}
      onBlur={event => {
        const to = event.relatedTarget;
        if (open && to && !root.current.contains(to)) onOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className={look}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Project: ${active}`}
        data-demo="picker"
        onClick={event => {
          byKeyboard.current = event.detail === 0;
          onOpen(!open);
        }}
      >
        {face}
      </button>
      <div id={id} role="menu" className={styles.menu} data-open={on(open)} inert={!open}>
        {projects.map(name => (
          <button
            key={name}
            type="button"
            role="menuitemradio"
            aria-checked={name === active}
            tabIndex={-1}
            className={cx(styles.control, styles.inset, styles.item)}
            data-demo={`menu ${name}`}
            onClick={() => {
              onChange(name);
              close();
            }}
          >
            <Icon name="folder" size={16} />
            {name}
            <Icon name="check" size={14} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** How much of the month's AI credit is gone, 0 to 100. */
export function Usage({ percent, ...props }) {
  const Meter = props.onClick ? "button" : "span";
  return (
    <Meter
      type={props.onClick ? "button" : undefined}
      className={cx(styles.control, styles.usage)}
      data-tone={percent >= 100 ? "danger" : percent >= 80 ? "warning" : undefined}
      {...props}
    >
      <svg viewBox="0 0 13 13" aria-hidden="true">
        <circle cx="6.5" cy="6.5" r="5.5" />
        <circle cx="6.5" cy="6.5" r="5.5" pathLength="100" strokeDasharray={`${percent} 100`} />
      </svg>
      Usage
    </Meter>
  );
}

/* Projects, context and access --------------------------------------------- */

/** A project: the agent, and everything it holds. A radio button when given `onSelect`. */
export function ProjectCard({ project, selected, hinted, group, onSelect, className, ...props }) {
  const { name, about, counts, members, more } = project;
  const Card = onSelect ? "label" : "div";
  return (
    <Card
      className={cx(styles.control, styles.project, className)}
      data-selected={on(selected)}
      data-hinted={on(hinted)}
      {...props}
    >
      {onSelect ? (
        <input type="radio" name={group} aria-label={name} checked={selected} onChange={onSelect} />
      ) : null}
      <span className={styles.projectName}>
        <Icon name="folder" size={18} />
        <b>{name}</b>
        <button type="button" className={cx(styles.control, styles.more)} {...picture}>
          <Icon name="more" size={16} />
        </button>
      </span>
      <span className={styles.projectAbout}>{about}</span>
      <span className={styles.counts}>
        {counts.map(count => (
          <Count key={count}>{count}</Count>
        ))}
      </span>
      <Members names={members} more={more} />
    </Card>
  );
}

/** One permission. A checkbox when given `onChange`. */
export function Permission({ checked, locked, onChange, children, className, ...props }) {
  const Row = onChange ? "label" : "span";
  return (
    <Row
      className={cx(styles.control, styles.permission, className)}
      data-checked={on(checked)}
      data-locked={on(locked)}
      {...props}
    >
      {onChange ? (
        <input type="checkbox" checked={checked} onChange={() => onChange(!checked)} />
      ) : null}
      <i>
        <Icon name={locked ? "lock" : "check"} size={locked ? 10 : 11} />
      </i>
      <span>{children}</span>
    </Row>
  );
}

/** One thing that happened, who asked for it, and through which project. */
export function ActivityRow({ entry, hovered, pressed, onOpen, compact, className, ...props }) {
  const { person, action, target, project, mechanism = "AI action", time } = entry;
  return (
    <div className={cx(styles.activity, className)} {...props}>
      <div>
        <p>
          <b>{person}</b> · {action}
          {target ? ` · ${target}` : null}
        </p>
        <small>
          {time} · {project} · {mechanism}
        </small>
      </div>
      {compact ? null : (
        <Button variant="neutral" icon="eye" hovered={hovered} pressed={pressed} onClick={onOpen}>
          View transcript
        </Button>
      )}
    </div>
  );
}

/** The arrow a scene moves about. `at` is where, in real pixels; leave it out to place it in CSS. */
export function Pointer({ at, pressed, hidden, className }) {
  return (
    <span
      className={cx(styles.pointer, className)}
      style={at ? { transform: `translate(${at.x}px, ${at.y}px)` } : undefined}
      data-pressed={on(pressed)}
      data-hidden={on(hidden)}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24">
        <path d="M3 2v16.6l4.6-4 2.9 6.8 2.9-1.3-2.8-6.6 6-.3z" />
      </svg>
    </span>
  );
}
