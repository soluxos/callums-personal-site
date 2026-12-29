import { useEffect, useId, useRef } from "react";
import { picture } from "@/components/Stage/picture";
import { fontVariables } from "./fonts";
import { Icon } from "./icons";
import styles from "./ui.module.css";

export { Icon };

const cx = (...names) => names.filter(Boolean).join(" ");

/** Finds the control around whatever a demo's cursor is pointed at. */
export const { control } = styles;

/** For what's straight on one of the site's cards, so that it can be read in the dark. */
export const { loose } = styles;

/** Text with a selection drawn over it. */
export function Selected(props) {
  return <span className={styles.selected} {...props} />;
}

/** Wraps anything built from this library: supplies its tokens and type. */
export function CanvasUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

const Spinner = () => (
  <span className={styles.spinner}>
    {Array.from({ length: 8 }, (_, leaf) => (
      <i key={leaf} style={{ "--leaf": leaf }} />
    ))}
  </span>
);

/** `state` is "busy" while it's working on it and "done" when it has. It keeps its width in both. */
export function Button({ variant = "solid", icon, pressed, state, className, children, ...props }) {
  return (
    <button
      type="button"
      className={cx(styles.control, styles.button, className)}
      data-variant={variant}
      data-pressed={pressed || undefined}
      data-state={state}
      aria-busy={state === "busy" || undefined}
      aria-disabled={state === "busy" || undefined}
      {...props}
    >
      <span>
        {icon ? <Icon name={icon} size={14} /> : null}
        {children}
      </span>
      {state ? (
        <span className={styles.buttonState}>
          {state === "busy" ? <Spinner /> : <Icon name="check" size={16} />}
        </span>
      ) : null}
    </button>
  );
}

/**
 * `variant` is "outline" for one that sits beside a solid button. `off` leaves it where it is, so a
 * keyboard doesn't lose its place, but it does nothing.
 */
export function IconButton({ icon, label, active, off, variant, className, onClick, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={off || undefined}
      className={cx(styles.control, styles.iconButton, className)}
      data-variant={variant}
      data-active={active || undefined}
      onClick={off ? undefined : onClick}
      {...props}
    >
      <Icon name={icon} />
    </button>
  );
}

/** A floating sheet of interface. `action` is an icon, `actions` real buttons. */
export function Panel({ title, icon, action, actions, className, children, ...props }) {
  return (
    <section className={cx(styles.panel, className)} {...props}>
      {title ? (
        <header className={styles.panelHeader}>
          {icon ? <Icon name={icon} size={14} className={styles.panelIcon} /> : null}
          <span>{title}</span>
          {action ? <Icon name={action} size={14} className={styles.panelAction} /> : null}
          {actions ? <div className={styles.panelActions}>{actions}</div> : null}
        </header>
      ) : null}
      <div className={styles.panelBody}>{children}</div>
    </section>
  );
}

/** Eases to the height of whatever is inside it. */
export function AutoHeight({ children }) {
  const outer = useRef(null);
  const inner = useRef(null);
  useEffect(() => {
    const node = outer.current;
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize[0];
      node.style.height = `${box.blockSize}px`;
    });
    observer.observe(inner.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={outer} className={styles.autoHeight}>
      <div ref={inner}>{children}</div>
    </div>
  );
}

/** Works when given `onChange`; otherwise a picture of itself. */
export function Tabs({ tabs, active, onChange, label }) {
  const id = useId();
  const index = Math.max(0, tabs.indexOf(active));
  const move = event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = tabs[(index + step + tabs.length) % tabs.length];
    onChange(next);
    document.getElementById(`${id}${next}`)?.focus({ focusVisible: true });
  };
  return (
    <div
      className={styles.tabs}
      style={{ "--count": tabs.length, "--active": index }}
      role={onChange ? "tablist" : undefined}
      aria-label={label}
      onKeyDown={onChange ? move : undefined}
    >
      {tabs.map(tab =>
        onChange ? (
          <button
            key={tab}
            id={`${id}${tab}`}
            type="button"
            role="tab"
            className={cx(styles.control, styles.clear, styles.tab)}
            data-active={tab === active || undefined}
            aria-selected={tab === active}
            tabIndex={tab === active ? 0 : -1}
            onClick={() => onChange(tab)}
          >
            {tab}
          </button>
        ) : (
          <span
            key={tab}
            className={cx(styles.control, styles.clear, styles.tab)}
            data-active={tab === active || undefined}
          >
            {tab}
          </span>
        )
      )}
      <i />
    </div>
  );
}

/**
 * A row in the layers panel. `tone` follows what it stands for: a component (purple), a region
 * (green) or a folder (grey). `open` is left out for rows with nothing inside.
 */
export function TreeItem({ icon, label, tone = "component", depth = 0, open, state, ...props }) {
  return (
    <button
      type="button"
      className={cx(styles.control, styles.inset, styles.treeItem)}
      style={{ "--depth": depth }}
      data-tone={tone}
      data-state={state}
      aria-expanded={open}
      aria-current={state === "selected" || undefined}
      {...props}
    >
      {open === undefined ? null : (
        <Icon name="caret" size={13} className={styles.treeCaret} data-open={open || undefined} />
      )}
      <Icon name={icon ?? tone} size={13} className={styles.treeIcon} />
      <span>{label}</span>
    </button>
  );
}

/** Floats over the page. `status` shows where the page has got to; `published` folds it all away. */
export function Toolbar({ title, status, published, pressed, preview, onPreview, onPublish }) {
  // It can't keep hold of the keyboard while it's folded away, so it takes it back afterwards.
  const publish = useRef(null);
  const held = useRef(false);
  useEffect(() => {
    if (published || !held.current) return;
    held.current = false;
    if (document.activeElement !== document.body) return;
    publish.current.focus({ focusVisible: true, preventScroll: true });
  }, [published]);

  return (
    <div
      data-px=""
      className={styles.toolbar}
      data-published={published || undefined}
      data-status={status || undefined}
    >
      <div className={styles.editing} inert={published}>
        <Icon name="logo" size={20} />
        <hr />
        <button type="button" className={cx(styles.control, styles.pagePicker)} {...picture}>
          <Icon name="file" size={13} />
          {title}
          <Icon name="chevron" size={12} />
        </button>
        {status ? <StatusBadge status={status} /> : null}
        <IconButton
          icon="eye"
          label="Preview"
          variant="outline"
          active={preview}
          aria-pressed={onPreview ? Boolean(preview) : undefined}
          onClick={onPreview}
        />
        <Button
          ref={publish}
          pressed={pressed}
          data-demo="publish"
          onClick={event => {
            held.current = event.currentTarget.matches(":focus-visible");
            onPublish?.();
          }}
        >
          Publish
        </Button>
      </div>
      <div className={styles.published} aria-hidden={!published}>
        <Icon name="check" size={14} />
        Published
      </div>
    </div>
  );
}

const STATUSES = { draft: "Draft", changed: "Changed", published: "Published" };

/** A label, or a button when given `onClick`. */
export function StatusBadge({ status, ...props }) {
  const Badge = props.onClick ? "button" : "span";
  return (
    <Badge
      type={props.onClick ? "button" : undefined}
      className={cx(props.onClick && styles.control, styles.badge)}
      data-status={status}
      {...props}
    >
      {props.onClick ? <span key={status}>{STATUSES[status]}</span> : STATUSES[status]}
    </Badge>
  );
}

const field = cx(styles.control, styles.holds, styles.input);

/** A closed menu, as it sits in a form. */
export function Select({ label, value, placeholder, focused }) {
  return (
    <Property label={label}>
      <div className={field} data-focused={focused || undefined}>
        <span className={value ? undefined : styles.placeholder}>{value ?? placeholder}</span>
        <Icon name="chevron" size={13} className={styles.inputIcon} />
      </div>
    </Property>
  );
}

/** A labelled row in a panel. Give it `htmlFor` when it labels a real control. */
export function Property({ label, value, htmlFor, children }) {
  const Label = htmlFor ? "label" : "span";
  return (
    <div className={styles.property}>
      <div className={styles.propertyLabel}>
        <Label htmlFor={htmlFor}>{label}</Label>
        {value === undefined ? null : <span>{value}</span>}
      </div>
      {children}
    </div>
  );
}

/**
 * Editable when given `onChange`. Without it the field is a picture of itself for scripted scenes,
 * where `focused` draws the ring and caret.
 */
export function Field(props) {
  return props.onChange ? <LiveField {...props} /> : <StillField {...props} />;
}

function LiveField({ label, onChange, focused, ...props }) {
  const id = useId();
  return (
    <Property label={label} htmlFor={id}>
      <div className={field} data-focused={focused || undefined}>
        <input id={id} onChange={event => onChange(event.target.value)} {...props} />
      </div>
    </Property>
  );
}

function StillField({ label, value, focused }) {
  return (
    <Property label={label}>
      <div className={field} data-focused={focused || undefined}>
        <span>{value}</span>
        {focused ? <i className={styles.caret} /> : null}
      </div>
    </Property>
  );
}

/**
 * A row of options with a thumb that slides to the chosen one. `options` are icon names, or
 * { label, icon, text } when they need to work. Works when given `onChange`.
 */
export function Segmented({ options, active, onChange, label }) {
  const name = useId();
  return (
    <div
      className={styles.segmented}
      style={{ "--count": options.length, "--active": active }}
      role={onChange ? "radiogroup" : undefined}
      aria-label={label}
    >
      <i className={styles.thumb} />
      {options.map((option, index) => {
        const { icon, text, label: hint } = typeof option === "string" ? { icon: option } : option;
        const face = icon ? <Icon name={icon} size={14} /> : text;
        return onChange ? (
          <label
            key={hint}
            title={hint}
            className={cx(styles.control, styles.holds, styles.segment)}
            data-active={index === active || undefined}
          >
            <input
              type="radio"
              name={name}
              aria-label={hint}
              checked={index === active}
              onChange={() => onChange(index)}
            />
            {face}
          </label>
        ) : (
          <span
            key={icon ?? text}
            className={cx(styles.control, styles.segment)}
            data-active={index === active || undefined}
          >
            {face}
          </span>
        );
      })}
    </div>
  );
}

/** 0 to 100. Works when given `onChange`. */
export function Slider({ value, onChange, label }) {
  return (
    <div className={styles.slider} style={{ "--value": value / 100 }}>
      {onChange ? (
        <input
          type="range"
          aria-label={label}
          value={value}
          onChange={event => onChange(Number(event.target.value))}
        />
      ) : null}
      <i className={styles.knob} />
    </div>
  );
}

/** Picture choices with a frame that slides to the chosen one. Works when given `onChange`. */
export function Swatches({ active, pressed, onChange, label, names, children }) {
  const name = useId();
  const Choice = onChange ? "label" : "span";
  return (
    <div
      className={styles.swatches}
      style={{ "--active": active, "--count": children.length }}
      role={onChange ? "radiogroup" : undefined}
      aria-label={label}
    >
      {children.map((child, index) => (
        <Choice
          key={index}
          className={cx(styles.control, styles.clear, styles.holds, styles.over, styles.swatch)}
          data-active={index === active || undefined}
          data-pressed={index === pressed || undefined}
          data-swatch={index}
        >
          {onChange ? (
            <input
              type="radio"
              name={name}
              aria-label={names[index]}
              checked={index === active}
              onChange={() => onChange(index)}
            />
          ) : null}
          {child}
        </Choice>
      ))}
      <i className={styles.chosen} />
    </div>
  );
}

/** One component in the palette, with a picture of what it makes. */
export function PaletteTile({ label, taken, highlighted, children, ...props }) {
  return (
    <button
      type="button"
      className={cx(styles.control, styles.clear, styles.tile)}
      data-taken={taken || undefined}
      data-highlighted={highlighted || undefined}
      {...props}
    >
      <span className={cx(styles.over, styles.tilePicture)} aria-hidden="true">
        <span>{children}</span>
      </span>
      {label}
    </button>
  );
}

const SYNTAX = {
  jsx: /(?<tag><\/?\w+|\/?>)|(?<name>\w+)(?==)|(?<value>"[^"]*")|(?<word>\b(?:export|default|function|return)\b)/g,
  css: /(?<tag>\.[\w-]+|\b\w+(?= \{))|(?<name>[\w-]+)(?=:)|(?<value>#[\da-f]+|\d+px)/g,
};

/** Splits a line into [kind, text] pairs. */
function tokenise(line, language) {
  const tokens = [];
  let from = 0;
  for (const match of line.matchAll(SYNTAX[language])) {
    if (match.index > from) tokens.push([undefined, line.slice(from, match.index)]);
    const [kind] = Object.entries(match.groups).find(([, text]) => text);
    tokens.push([kind, match[0]]);
    from = match.index + match[0].length;
  }
  tokens.push([undefined, line.slice(from)]);
  return tokens;
}

/**
 * Highlighted code. `draft` is { from, count, text, at }: the lines being written, where they go, how
 * much of them has been typed so far, and which one the caret is on if it isn't the last. Lines still
 * to come take up no room.
 */
export function CodeBlock({ code, language = "jsx", draft, typing }) {
  const lines = code.split("\n");
  const written = draft?.text.split("\n") ?? [];
  let number = 0;
  return (
    <div className={styles.code}>
      {lines.map((line, index) => {
        const place = draft ? index - draft.from : -1;
        const drafted = place >= 0 && place < draft.count;
        const shown = drafted ? written[place] : line;
        const hidden = drafted && !shown;
        if (!hidden) number += 1;
        let left = shown?.length ?? 0;
        return (
          <div key={index} data-hidden={hidden || undefined}>
            <span>{number}</span>
            {tokenise(line, language).map(([kind, text], n) => {
              const part = text.slice(0, Math.max(0, left));
              left -= text.length;
              return (
                <span key={n} data-kind={kind}>
                  {part}
                </span>
              );
            })}
            {typing && place === (draft.at ?? written.length - 1) ? (
              <i className={styles.caret} />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/** Where you ask for things. `busy` while it is working on the last one. */
export function PromptBar({ value, placeholder, pressed, busy }) {
  return (
    <div className={styles.prompt} data-busy={busy || undefined}>
      <Icon name="spark" size={18} />
      <span className={styles.promptText}>
        <span data-shown={!value && !busy ? true : undefined}>{placeholder}</span>
        <span data-shown={busy || undefined}>Building it now</span>
        <b>{value}</b>
        {value ? <i className={styles.caret} /> : null}
      </span>
      <span
        className={cx(styles.control, styles.send)}
        data-ready={Boolean(value) || undefined}
        data-pressed={pressed || undefined}
      >
        <Icon name="up" size={15} />
      </span>
    </div>
  );
}

/** The purple frame Canvas draws around whatever is selected. It draws itself on. */
export function SelectionOutline({ label, visible }) {
  return (
    <div data-px="" className={styles.outline} data-visible={visible || undefined}>
      <svg>
        <rect width="100%" height="100%" pathLength="1" />
      </svg>
      <i />
      <i />
      <i />
      <i />
      <span>
        <Icon name="component" size={11} />
        {label}
      </span>
    </div>
  );
}

/**
 * Lies over something on the page so that any part of it can be picked, and frames it once it has
 * been. `framed` can take the frame away while it's still the one selected.
 */
export function Selectable({ label, name = label, selected, framed = selected, ...props }) {
  return (
    <>
      <button
        type="button"
        aria-label={name}
        aria-pressed={selected}
        className={cx(styles.control, styles.selectable)}
        {...props}
      />
      <SelectionOutline label={label} visible={framed} />
    </>
  );
}

/**
 * x and y are design pixels. They ease separately, so the pointer travels in a natural arc.
 * `children` is whatever it is carrying.
 */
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
