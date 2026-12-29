import { useId, useLayoutEffect, useRef, useState } from "react";
import { picture } from "@/components/Stage/picture";
import { fontVariables } from "./fonts";
import { Glyph, Icon } from "./icons";
import { ELEMENTS, measure } from "./layout";
import styles from "./ui.module.css";

export { Glyph, Icon };

const cx = (...names) => names.filter(Boolean).join(" ");

/**
 * control   the states every control has, for one that's needed elsewhere. It names its own colours
 * charcoal  a dark panel to put settings on
 * scaled    goes with any change to --px, so everything inside follows it
 */
export const { control, charcoal, scaled } = styles;

/** For what's straight on one of the site's cards, so that it can be read in the dark. */
export const { loose } = styles;

/** Wraps anything built from this library: supplies its tokens and type. */
export function StudioUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

/* Buttons ------------------------------------------------------------------ */

/**
 * `kind` is "primary" (blue), "outline" (on white) or "light" (on charcoal). `state` is "busy" while
 * whatever it did is happening, and "done" once it has.
 */
export function Button({ kind = "primary", icon, state, pressed, className, children, ...props }) {
  return (
    <button
      type="button"
      className={cx(control, styles.button, className)}
      aria-busy={state === "busy" || undefined}
      data-kind={kind}
      data-state={state || undefined}
      data-pressed={pressed || undefined}
      {...props}
    >
      <span className={styles.words}>
        {children}
        {icon ? <Icon name={icon} /> : null}
      </span>
      {state ? (
        <span className={styles.progress}>
          {state === "busy" ? <i /> : <Icon name="check" size={16} />}
        </span>
      ) : null}
    </button>
  );
}

/** Only an icon. The blue plus is how anything gets added; "dark" is for charcoal. */
export function IconButton({
  icon,
  label,
  kind = "outline",
  hovered,
  pressed,
  className,
  ...props
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cx(control, styles.iconButton, className)}
      data-kind={kind}
      data-hover={hovered || undefined}
      data-pressed={pressed || undefined}
      {...props}
    >
      <Icon name={icon} />
    </button>
  );
}

/** Each is off without something to do. When one runs out, the keyboard moves on to the other. */
export function UndoRedo({ onUndo, onRedo }) {
  const used = useRef(null);
  useLayoutEffect(() => {
    if (used.current?.disabled) {
      const { previousElementSibling: before, nextElementSibling: after } = used.current;
      [before, after].find(one => one?.dataset.step)?.focus({ preventScroll: true });
    }
    used.current = null;
  });
  const step = act => event => {
    used.current = event.currentTarget;
    act();
  };
  return (
    <>
      <IconButton
        icon="undo"
        label="Undo"
        data-step="undo"
        disabled={!onUndo}
        onClick={onUndo && step(onUndo)}
      />
      <IconButton
        icon="redo"
        label="Redo"
        data-step="redo"
        disabled={!onRedo}
        onClick={onRedo && step(onRedo)}
      />
    </>
  );
}

/** A picture of the product's help, which has nothing to say here. */
const Help = () => (
  <button type="button" className={cx(control, styles.help)} {...picture}>
    <i />
  </button>
);

/** Says whether the page is live. Works when given `onChange`. */
export function PublishSwitch({ on, hovered, pressed, onChange }) {
  const Switch = onChange ? "button" : "span";
  return (
    <Switch
      type={onChange ? "button" : undefined}
      role={onChange ? "switch" : undefined}
      aria-checked={onChange ? on : undefined}
      aria-label={onChange ? "Published" : undefined}
      className={cx(control, styles.publish)}
      data-on={on || undefined}
      data-hover={hovered || undefined}
      data-pressed={pressed || undefined}
      onClick={onChange ? () => onChange(!on) : undefined}
    >
      <span className={styles.publishWords}>
        <span>Unpublished</span>
        <span>Published</span>
      </span>
      <span className={styles.publishTrack}>
        <Icon name="check" size={11} />
        <i />
      </span>
    </Switch>
  );
}

/* Elements ----------------------------------------------------------------- */

/** An element's coloured tile: yellow for anything that holds others, blue for content. */
export function Tile({ type }) {
  return (
    <span className={styles.tile} data-holds={ELEMENTS[type].holds || undefined} data-grip>
      <Glyph type={type} />
    </span>
  );
}

/**
 * An element in the sidebar. A button when given `onClick`, and it can be picked up when given
 * `onPointerDown`. A `chip` stands upright, for a row, and one that's just been `added` says so.
 *
 * taken    it's out being carried, so only its place is left
 * lifted   this is the one being carried
 * nowhere  and there's nowhere here to put it down
 */
export function Element({
  type,
  taken,
  lifted,
  nowhere,
  hovered,
  pressed,
  chip,
  added,
  className,
  ...props
}) {
  const Item = props.onClick ? "button" : "div";
  return (
    <Item
      type={props.onClick ? "button" : undefined}
      className={cx(control, styles.element, className)}
      data-taken={taken || undefined}
      data-lifted={lifted || undefined}
      data-nowhere={nowhere || undefined}
      data-hover={hovered || undefined}
      data-pressed={pressed || undefined}
      data-chip={chip || undefined}
      data-added={added || undefined}
      data-grab={props.onPointerDown ? "" : undefined}
      {...props}
    >
      <Tile type={type} />
      <span>{ELEMENTS[type].name}</span>
      {chip ? null : <Icon name={added ? "check" : "add"} />}
    </Item>
  );
}

/** Folds away whatever is inside it, and out of reach. */
const Fold = ({ open, className, children }) => (
  <div className={styles.fold} data-shut={!open || undefined} inert={!open}>
    <div>
      <div className={className}>{children}</div>
    </div>
  </div>
);

/** A few elements of one kind. Folds when given `onToggle`. */
export function ElementGroup({ title, open = true, onToggle, children }) {
  const Heading = onToggle ? "button" : "div";
  return (
    <section className={styles.group} data-open={open || undefined}>
      <Heading
        type={onToggle ? "button" : undefined}
        className={cx(control, styles.inset)}
        aria-expanded={onToggle ? open : undefined}
        onClick={onToggle}
      >
        {title}
        <Icon name="caret" size={9} />
      </Heading>
      <Fold open={open} className={styles.groupItems}>
        {children}
      </Fold>
    </section>
  );
}

/* Charcoal panels ---------------------------------------------------------- */

/** The sidebar everything is added from. Works when given `onClose`. */
export function Sidebar({ title = "Elements", onClose, className, children, ...props }) {
  const Title = onClose ? "button" : "div";
  return (
    <section
      className={cx(styles.sidebar, className)}
      aria-label={title}
      data-scrolls={onClose ? "" : undefined}
      {...props}
    >
      <header>
        <Title
          type={onClose ? "button" : undefined}
          className={cx(control, styles.sidebarTitle)}
          {...(onClose ? picture : null)}
        >
          {title}
          <Icon name="caret" />
        </Title>
        {onClose ? (
          <button
            type="button"
            className={cx(control, styles.inset, styles.closer)}
            aria-label={`Close ${title}`}
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        ) : (
          <span className={cx(control, styles.closer)}>
            <Icon name="close" />
          </span>
        )}
      </header>
      <div>{children}</div>
    </section>
  );
}

/** The search box above the elements. Works when given `onChange`. */
export function Search({ label = "Search for Elements", value, onChange }) {
  return (
    <div className={styles.search}>
      <div className={cx(control, styles.input)} data-search>
        <Icon name="search" />
        {onChange ? (
          <input
            type="text"
            aria-label={label}
            placeholder={label}
            value={value}
            autoComplete="off"
            spellCheck={false}
            onChange={event => onChange(event.target.value)}
            onKeyDown={event => event.key === "Escape" && onChange("")}
          />
        ) : (
          <span>{label}</span>
        )}
      </div>
      <IconButton icon="eye" kind="dark" {...picture} />
    </div>
  );
}

/** What the sidebar says when a search finds nothing. */
export const Nothing = () => <p className={styles.nothing}>No results</p>;

/** Everything about one element. `footer` holds its buttons. */
export function Panel({ title, tabs, active, onTab, footer, className, children, ...props }) {
  return (
    <section className={cx(styles.panel, className)} {...props}>
      <header>
        <h4>{title}</h4>
        {tabs ? <Tabs label={title} tabs={tabs} active={active} onChange={onTab} /> : null}
      </header>
      <div className={styles.panelBody}>{children}</div>
      {footer ? <footer>{footer}</footer> : null}
    </section>
  );
}

/** Works when given `onChange`; otherwise a picture of itself. */
export function Tabs({ tabs, active, onChange, label }) {
  const id = useId();
  const move = event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = tabs[(tabs.indexOf(active) + step + tabs.length) % tabs.length];
    onChange(next);
    document.getElementById(`${id}${next}`)?.focus();
  };
  const face = cx(control, styles.inset);
  return (
    <div
      className={styles.tabs}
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
            className={face}
            aria-selected={tab === active}
            tabIndex={tab === active ? 0 : -1}
            data-active={tab === active || undefined}
            data-demo={`tab-${tab}`}
            onClick={() => onChange(tab)}
          >
            {tab}
          </button>
        ) : (
          <span key={tab} className={face} data-active={tab === active || undefined}>
            {tab}
          </span>
        )
      )}
    </div>
  );
}

/**
 * A blue bar with settings under it. `folds` lets it be opened and closed; to do that from outside,
 * give it `open` and `onToggle`.
 */
export function Bar({ title, folds, open = true, onToggle, children }) {
  const [shut, setShut] = useState(false);
  const shown = folds ? !shut : open;
  const toggle = folds ? () => setShut(!shut) : onToggle;
  const Heading = toggle ? "button" : "div";
  return (
    <section className={styles.bar} data-open={shown || undefined}>
      <Heading
        type={toggle ? "button" : undefined}
        className={cx(control, styles.inset)}
        aria-expanded={toggle ? shown : undefined}
        onClick={toggle}
      >
        <Icon name="caret" size={9} />
        {title}
      </Heading>
      <Fold open={shown}>{children}</Fold>
    </section>
  );
}

/** A few settings that belong together, under a black heading. */
export function Settings({ title, children }) {
  return (
    <div className={styles.settings}>
      <h5>
        {title}
        <Help />
      </h5>
      <div>{children}</div>
    </div>
  );
}

/** One screen size and the settings that apply to it. Its icon chooses it when given `onPick`. */
export function ScreenRow({ screen, label, active, onPick, children }) {
  const face = cx(control, styles.screen);
  return (
    <div
      className={styles.screenRow}
      role={onPick ? "group" : undefined}
      aria-label={onPick ? label : undefined}
      data-active={active || undefined}
      onFocus={onPick}
    >
      {onPick ? (
        <button
          type="button"
          className={face}
          title={label}
          aria-label={`Show ${label.toLowerCase()}`}
          aria-pressed={active}
          onClick={onPick}
        >
          <Icon name={screen} size={28} />
        </button>
      ) : (
        <span className={face}>
          <Icon name={screen} size={28} />
        </span>
      )}
      {children}
    </div>
  );
}

/* Fields ------------------------------------------------------------------- */

function Labelled({ label, id, children }) {
  const Label = id ? "label" : "span";
  return (
    <div className={styles.field}>
      {label ? <Label htmlFor={id}>{label}</Label> : null}
      {children}
    </div>
  );
}

/**
 * Editable when given `onChange`. Without it the field is a picture of itself for scripted scenes,
 * where `focused` draws the yellow ring and the caret.
 */
export function Field({ label, value, onChange, hovered, focused, lines, ...props }) {
  const id = useId();
  if (!onChange) {
    return (
      <Labelled label={label}>
        <div
          className={cx(control, styles.input)}
          data-hover={hovered || undefined}
          data-focused={focused || undefined}
        >
          <span>{value}</span>
          {focused ? <i className={styles.caret} /> : null}
        </div>
      </Labelled>
    );
  }
  const Input = lines ? "textarea" : "input";
  return (
    <Labelled label={label} id={id}>
      <div className={cx(control, styles.input)} data-lines={lines || undefined}>
        <Input
          id={id}
          rows={lines}
          value={value}
          autoComplete="off"
          spellCheck={false}
          onChange={event => onChange(event.target.value)}
          {...props}
        />
      </div>
    </Labelled>
  );
}

/** A size. The arrow keys step it, and `onChange` always gets a number that's in range. */
export function NumberField({ value, onChange, step = 1, min = 0, max = 200, ...props }) {
  // What's been typed so far, which might not be a number yet.
  const [draft, setDraft] = useState(null);
  if (!onChange) return <Field value={value} {...props} />;
  const settle = number => {
    const stepped = Math.round(number / step) * step;
    setDraft(null);
    onChange(Math.min(max, Math.max(min, Number(stepped.toFixed(2)))));
  };
  return (
    <Field
      {...props}
      inputMode="decimal"
      value={draft ?? value}
      onChange={text => {
        const typed = text.replace(/[^\d.]/g, "");
        setDraft(typed);
        if (Number(typed) >= min && Number(typed) <= max) onChange(Number(typed));
      }}
      onBlur={() => draft !== null && settle(Number(draft) || value)}
      onKeyDown={event => {
        const by = { ArrowUp: step, ArrowDown: -step }[event.key];
        if (!by) return;
        event.preventDefault();
        settle(value + by * (event.shiftKey ? 10 : 1));
      }}
    />
  );
}

/** `options` are plain strings. Works when given `onChange`. */
export function Select({ label, value, options, onChange }) {
  const id = useId();
  return (
    <Labelled label={label} id={onChange ? id : undefined}>
      <div className={cx(control, styles.input)} data-select>
        {onChange ? (
          <select id={id} value={value} onChange={event => onChange(event.target.value)}>
            {options.map(option => (
              <option key={option}>{option}</option>
            ))}
          </select>
        ) : (
          <span>{value}</span>
        )}
        <Icon name="caret" />
      </div>
    </Labelled>
  );
}

/** Squares to pick from: colours or pictures. Works when given `onChange`. */
export function Choices({ label, names, active, onChange, children }) {
  const name = useId();
  const Choice = onChange ? "label" : "span";
  return (
    <Labelled label={label}>
      <div
        className={styles.choices}
        style={{ "--count": children.length }}
        role={onChange ? "radiogroup" : undefined}
        aria-label={label}
      >
        {children.map((child, index) => (
          <Choice
            key={names?.[index] ?? index}
            className={cx(control, styles.choice)}
            title={names?.[index]}
            data-active={index === active || undefined}
            data-choice={index}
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
      </div>
    </Labelled>
  );
}

/* White surfaces ----------------------------------------------------------- */

/** One section of the form. Folds when given `onToggle`. */
export function Section({ title, open, onToggle, className, children }) {
  const Heading = onToggle ? "button" : "div";
  return (
    <section className={cx(styles.section, className)} data-open={open || undefined}>
      <header>
        <Heading
          type={onToggle ? "button" : undefined}
          className={cx(control, styles.inset, styles.sectionTitle)}
          aria-expanded={onToggle ? Boolean(open) : undefined}
          onClick={onToggle}
        >
          <Icon name="chevron" />
          {title}
        </Heading>
        <Help />
      </header>
      <div>{children}</div>
    </section>
  );
}

/** What the three dots open. `items` are [label, action, disabled]. */
export function Menu({ items, onClose, ...props }) {
  const menu = useRef(null);
  useLayoutEffect(() => {
    menu.current.querySelector("button:enabled")?.focus({ preventScroll: true });
  }, []);
  return (
    <div
      ref={menu}
      role="menu"
      className={styles.menu}
      onBlur={({ currentTarget, relatedTarget: next }) => {
        // The dots that opened it close it themselves.
        if (!currentTarget.contains(next) && !next?.hasAttribute("aria-haspopup")) onClose();
      }}
      onKeyDown={event => {
        event.stopPropagation();
        if (event.key === "Escape") return onClose(true);
        const all = [...menu.current.querySelectorAll("button:enabled")];
        const at = all.indexOf(document.activeElement);
        const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: -1 }[event.key];
        if (to === undefined) return;
        event.preventDefault();
        all.at(to % all.length)?.focus();
      }}
      {...props}
    >
      {items.map(([label, action, disabled]) => (
        <button
          key={label}
          type="button"
          role="menuitem"
          tabIndex={-1}
          className={cx(control, styles.inset)}
          disabled={disabled}
          onClick={action}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/** How tall a menu is, in design pixels, for finding somewhere it fits. */
export const menuHeight = items => items.length * 32 + 10;

/** New rows fade in, and rows React has let go of are put back just long enough to fade out. */
function useComings(tree, ids, still) {
  const last = useRef(null);
  useLayoutEffect(() => {
    const now = new Map();
    for (const node of tree.current.querySelectorAll("[data-row]")) {
      now.set(node.dataset.row, node);
      if (last.current && !last.current.has(node.dataset.row) && !still) {
        node.animate({ opacity: [0, 1] }, 260);
      }
    }
    for (const [id, node] of last.current ?? []) {
      if (now.has(id) || still || id === "slot") continue;
      const ghost = node.cloneNode(true);
      ghost.removeAttribute("data-row");
      ghost.removeAttribute("id");
      ghost.inert = true;
      tree.current.prepend(ghost);
      ghost.animate(
        { opacity: [1, 0] },
        { duration: 200, easing: "ease-out", fill: "forwards" }
      ).onfinish = () => ghost.remove();
    }
    last.current = now;
  }, [tree, ids, still]);
}

/** One of the two at the end of a row. A picture of itself without `onClick`. */
const RowControl = ({ icon, onClick, ...props }) =>
  onClick ? (
    <button type="button" className={control} onClick={onClick} {...props}>
      <Icon name={icon} />
    </button>
  ) : (
    <span className={control} data-hover={props["data-hover"]} data-pressed={props["data-pressed"]}>
      <Icon name={icon} />
    </span>
  );

/** Whatever has just been put down is a deeper blue for a moment, so it's clear where it went. */
function useLanding(tree, rows, lifted, still) {
  const last = useRef(null);
  useLayoutEffect(() => {
    const ids = rows.map(({ id }) => id);
    const carrying = Boolean(lifted) || ids.includes("slot");
    const before = last.current;
    last.current = { ids, carrying, held: lifted?.rows[0].id };
    if (!before?.carrying || carrying || still) return;
    const id = before.held ?? ids.find(one => !before.ids.includes(one));
    tree.current
      .querySelector(`[data-row="${id}"] > [data-fill]`)
      ?.animate({ backgroundColor: ["#9cc7e6", "#9cc7e6", "#f6fafd"] }, 700);
  });
}

/**
 * The layout canvas: boxes inside boxes. Every box is drawn from its own four edges, so it can grow,
 * nest and move without anything being laid out again.
 *
 * lifted   { rows, dx, dy } is whatever is being carried: rows from before it was picked up, and how
 *          far it has come. The space it would go into is an element of type "slot" in the layout.
 * on       { select, toggle, key, grab, menu } makes it work; without it, it's a picture of itself.
 *          Leave out grab or menu, and rows can't be carried or have no menu.
 * menu     the id of the row whose menu is open.
 * reached  the id of a row whose arrows a demo's cursor is on, which are `pressed` when it clicks.
 * children go underneath, and move as the layout grows.
 */
export function LayoutCanvas({
  layout,
  width = 380,
  selected,
  lifted,
  on,
  menu,
  reached,
  pressed,
  still,
  label = "Layout",
  children,
}) {
  const tree = useRef(null);
  const prefix = useId();
  const { rows, height } = measure(layout, width);
  const all = [
    ...rows,
    ...(lifted?.rows.map((row, i) => ({ ...row, lifted: i ? "within" : "root" })) ?? []),
  ];
  const seen = all.map(({ id }) => id);
  // In a fixed order: a box that moved in the DOM couldn't glide to its new place.
  const drawn = all.toSorted((a, b) => (a.id < b.id ? -1 : 1));
  useComings(tree, seen.toSorted().join(), still);
  useLanding(tree, rows, lifted, still);
  const into = rows.find(({ id }) => id === "slot")?.parent;
  // Given more or less room, it changes at once.
  useLayoutEffect(() => {
    tree.current.dataset.still = "";
    void tree.current.offsetWidth;
    delete tree.current.dataset.still;
  }, [width]);
  const entry = seen.includes(selected) ? selected : rows[0]?.id;

  return (
    <div
      ref={tree}
      className={styles.canvas}
      style={{
        "--width": width,
        "--height": height,
        // Left out when whoever is doing the carrying sets them itself.
        "--dx": lifted?.dx,
        "--dy": lifted?.dy,
      }}
      role={on ? "tree" : undefined}
      aria-label={on ? label : undefined}
      aria-owns={
        on ? rows.map(({ id }) => (id === "slot" ? "" : `${prefix}${id}`)).join(" ") : undefined
      }
      data-carrying={lifted ? true : undefined}
      onKeyDown={on?.key}
    >
      {drawn.map(({ id, node, x, y, w, h, depth, lifted: up }) => {
        const place = { "--x": x, "--y": y, "--w": w, "--h": h, "--z": depth };
        if (node.type === "slot") {
          return <div key={id} data-row={id} className={styles.slot} style={place} />;
        }
        const Face = on ? "button" : "div";
        const holds = Boolean(node.children);
        const name = node.name ?? ELEMENTS[node.type].name;
        return (
          <div
            key={id}
            data-row={id}
            className={styles.box}
            style={place}
            data-selected={id === selected || undefined}
            data-over={id === into || undefined}
            data-lifted={up}
          >
            <i data-fill />
            <i data-edge="top" />
            <i data-edge="bottom" />
            <i data-edge="left" />
            <i data-edge="right" />
            <Face
              type={on ? "button" : undefined}
              className={cx(control, styles.face)}
              id={on ? `${prefix}${id}` : undefined}
              role={on ? "treeitem" : undefined}
              aria-level={on ? depth + 1 : undefined}
              aria-expanded={on && holds ? !node.closed : undefined}
              aria-selected={on ? id === selected : undefined}
              tabIndex={on ? (id === entry ? 0 : -1) : undefined}
              data-face={id}
              data-grab={on?.grab ? "" : undefined}
              onPointerDown={on?.grab ? event => on.grab(id, event) : undefined}
              onClick={on ? () => on.select(id) : undefined}
            >
              <Tile type={node.type} />
              <span>{name}</span>
            </Face>
            <span className={styles.controls}>
              {holds ? (
                <RowControl
                  icon={node.closed ? "expand" : "collapse"}
                  tabIndex={-1}
                  aria-label={`${node.closed ? "Open" : "Close"} ${name}`}
                  data-hover={id === reached || undefined}
                  data-pressed={(pressed && id === reached) || undefined}
                  onClick={on ? () => on.toggle(id) : undefined}
                />
              ) : null}
              <RowControl
                icon="dots"
                tabIndex={id === entry ? 0 : -1}
                aria-label={`More for ${name}`}
                aria-haspopup="menu"
                aria-expanded={id === menu}
                onClick={on?.menu ? () => on.menu(id) : undefined}
              />
            </span>
          </div>
        );
      })}
      {children ? <div className={styles.after}>{children}</div> : null}
    </div>
  );
}

/** The frame round whatever is selected on the page, or could be if it's `live`. */
export const Outline = ({ visible, live }) => (
  <span
    className={styles.outline}
    data-visible={visible || undefined}
    data-live={live || undefined}
  />
);

/** x and y are design pixels, unless something else moves it. */
export function Cursor({ x, y, pressed, hidden, ref }) {
  return (
    <div
      ref={ref}
      className={styles.cursor}
      style={x === undefined ? undefined : { "--x": x, "--y": y }}
      data-hidden={hidden || undefined}
      data-pressed={pressed || undefined}
    >
      <svg viewBox="0 0 24 30">
        <path
          d="M3 2.5v20.700l4.900-4.500 3.300 7.700 4-1.700-3.300-7.600h6.800Z"
          fill="#111111"
          stroke="#ffffff"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
