"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Swatches from "@/components/CaseStudy/Swatches";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import styles from "./Library.module.css";
import { COLOURS, HOME, PHOTOS } from "./scenes/Inspace";
import Photo from "./scenes/Photo";
import { inspaceFont } from "./scenes/siteFonts";
import {
  Bar,
  Button,
  Choices,
  charcoal,
  control,
  Element,
  ElementGroup,
  Field,
  Icon,
  IconButton,
  LayoutCanvas,
  Menu,
  menuHeight,
  NumberField,
  Panel,
  PublishSwitch,
  scaled,
  ScreenRow,
  Select,
  Settings,
  StudioUI,
  Tile,
  UndoRedo,
} from "./ui";
import { change, find, measure, nudge, remove, whereIs } from "./ui/layout";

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

/* Style editor ------------------------------------------------------------- */

// Each screen, how much of the preview it takes up, and the size and line height it starts with.
const SCREENS = [
  ["xl", "Extra large screens", 1, 48, 1.1],
  ["lg", "Large screens", 0.82, 40, 1.15],
  ["sm", "Small screens", 0.64, 32, 1.2],
  ["xs", "Phones", 0.46, 24, 1.25],
];

/** Text that has been set at a new size grows into it, or shrinks. */
function useGrowth(size) {
  const heading = useRef(null);
  const last = useRef(size);
  useLayoutEffect(() => {
    const from = last.current / size;
    last.current = size;
    if (from === 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heading.current.animate(
      { transform: [`scale(${from})`, "none"] },
      { duration: 420, easing: "cubic-bezier(0.2, 1.3, 0.4, 1)" }
    );
  }, [size]);
  return heading;
}

function StyleEditor() {
  const [active, setActive] = useState(0);
  const [sizes, setSizes] = useState(SCREENS.map(([, , , size, line]) => ({ size, line })));
  const { size, line } = sizes[active];
  const heading = useGrowth(size);
  const set = (index, update) => {
    setActive(index);
    setSizes(sizes.map((one, i) => (i === index ? { ...one, ...update } : one)));
  };
  return (
    <div className={styles.styleEditor}>
      <div
        className={`${styles.preview} ${inspaceFont}`}
        style={{ "--screen": SCREENS[active][2] }}
      >
        <i />
        <div>
          <h4 ref={heading} style={{ "--size": size, "--line": line }}>
            Hot desks and private offices
          </h4>
        </div>
      </div>
      <section className={`${charcoal} ${styles.styles}`}>
        <Bar folds title="Font">
          <Settings title="Font sizing and alignment">
            {SCREENS.map(([screen, name], index) => (
              <ScreenRow
                key={screen}
                screen={screen}
                label={name}
                active={index === active}
                onPick={() => setActive(index)}
              >
                <NumberField
                  label="Font size"
                  value={sizes[index].size}
                  min={12}
                  max={64}
                  step={2}
                  onChange={value => set(index, { size: value })}
                />
                <NumberField
                  label="Line height"
                  value={sizes[index].line}
                  min={0.8}
                  max={2}
                  step={0.05}
                  onChange={value => set(index, { line: value })}
                />
              </ScreenRow>
            ))}
          </Settings>
        </Bar>
      </section>
    </div>
  );
}

/* Layout canvas ------------------------------------------------------------ */

const LAYOUT = change(HOME, "f-row", () => ({ closed: true }));
const WIDTH = 288;

function Layout() {
  const [layout, setLayout] = useState(LAYOUT);
  const [selected, setSelected] = useState("d-heading");
  const [menu, setMenu] = useState(null);
  const root = useRef(null);
  const focus = useRef(null);
  useEffect(() => {
    if (focus.current)
      root.current.querySelector(`[data-face="${focus.current}"]`)?.focus({ preventScroll: true });
    focus.current = null;
  });

  const { rows } = measure(layout, WIDTH);
  const go = id => {
    if (!id) return;
    focus.current = id;
    setSelected(id);
  };
  const toggle = id => setLayout(change(layout, id, node => ({ closed: !node.closed })));
  const act = (id, next) => {
    setMenu(null);
    setLayout(next);
    go(id);
  };
  const removeOne = id => {
    const { siblings, index, parent } = whereIs(layout, id);
    const next = siblings[index + 1] ?? siblings[index - 1] ?? parent;
    // With nothing left, it starts again.
    if (!next) return act("d-heading", LAYOUT);
    act(next.id, remove(layout, id));
  };
  const key = event => {
    const id = event.target.dataset.face;
    if (!id) return;
    const at = rows.findIndex(row => row.id === id);
    const { node, parent } = rows[at];
    const keys = {
      ArrowDown: () => go(rows[at + 1]?.id),
      ArrowUp: () => go(rows[at - 1]?.id),
      ArrowRight: () => (node.closed ? toggle(id) : go(node.children?.[0]?.id)),
      ArrowLeft: () => (node.children && !node.closed ? toggle(id) : go(parent)),
      Home: () => go(rows[0].id),
      End: () => go(rows.at(-1).id),
      Delete: () => removeOne(id),
      Backspace: () => removeOne(id),
    };
    if (!keys[event.key]) return;
    event.preventDefault();
    keys[event.key]();
  };
  const open = id => {
    setSelected(id);
    setMenu(id === menu ? null : id);
  };
  const row = menu && rows.find(({ id }) => id === menu);
  const place = menu && whereIs(layout, menu);
  const items = menu && [
    ["Move up", () => act(menu, nudge(layout, menu, -1)), place.index === 0],
    [
      "Move down",
      () => act(menu, nudge(layout, menu, 1)),
      place.index === place.siblings.length - 1,
    ],
    ["Delete", () => removeOne(menu)],
  ];
  // It opens upwards from the last few rows, where there's no room under them.
  const down = row && row.y + 34 + menuHeight(items) < 420;

  return (
    <div ref={root} className={styles.layout}>
      <LayoutCanvas
        layout={layout}
        width={WIDTH}
        selected={selected}
        menu={menu}
        on={{ select: setSelected, toggle, key, menu: open }}
      />
      {menu ? (
        <Menu
          key={menu}
          aria-label={`More for ${find(layout, menu).name ?? "this"}`}
          style={{
            top: `calc(${down ? row.y + 34 : row.y + 6 - menuHeight(items)} * var(--px))`,
            left: `calc(${row.x + row.w - 156} * var(--px))`,
          }}
          items={items}
          onClose={back => {
            setMenu(null);
            if (back) go(menu);
          }}
        />
      ) : null}
    </div>
  );
}

/* Settings ----------------------------------------------------------------- */

const ALIGN = ["Left", "Center", "Right"];

function HeadingSettings() {
  const [tab, setTab] = useState("Styles");
  const [text, setText] = useState("Hot desks");
  const [colour, setColour] = useState(1);
  const [align, setAlign] = useState("Left");
  return (
    <div className={styles.settings}>
      <h4
        className={inspaceFont}
        style={{ color: COLOURS[colour].value, textAlign: align.toLowerCase() }}
      >
        {text || "\u00a0"}
      </h4>
      <Panel title="Heading" tabs={["Settings", "Styles"]} active={tab} onTab={setTab}>
        {tab === "Settings" ? (
          <Settings title="Heading">
            <Field label="Text" value={text} onChange={setText} maxLength={18} />
          </Settings>
        ) : (
          <Bar folds title="Font">
            <Settings title="Font and color">
              <Choices
                label="Color"
                names={COLOURS.map(({ name }) => name)}
                active={colour}
                onChange={setColour}
              >
                {COLOURS.map(({ name, value }) => (
                  <i key={name} style={{ background: value }} />
                ))}
              </Choices>
            </Settings>
            <Settings title="Font sizing and alignment">
              <Select label="Text align" options={ALIGN} value={align} onChange={setAlign} />
            </Settings>
          </Bar>
        )}
      </Panel>
    </div>
  );
}

/* Smaller pieces ----------------------------------------------------------- */

function Buttons() {
  const [state, setState] = useState(null);
  useEffect(() => {
    if (!state) return;
    const busy = state === "busy";
    const timer = setTimeout(() => setState(busy ? "done" : null), busy ? 900 : 1300);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <div className={styles.row}>
      <Button state={state} onClick={() => state || setState("busy")}>
        Save
      </Button>
      <Button kind="outline" onClick={() => setState(null)}>
        Cancel
      </Button>
      <p className="sr-only" role="status">
        {state === "done" ? "Saved" : ""}
      </p>
    </div>
  );
}

function Publish() {
  const [on, setOn] = useState(true);
  return (
    <div className={`${scaled} ${styles.publish}`}>
      <PublishSwitch on={on} onChange={setOn} />
    </div>
  );
}

const GROUPS = [
  ["Layout elements", ["container", "row"]],
  ["Content elements", ["heading", "paragraph"]],
];

function Elements() {
  const [added, setAdded] = useMoment(null, 1200);
  const [shut, setShut] = useState({});
  return (
    <div className={`${charcoal} ${styles.elements}`}>
      {GROUPS.map(([title, types]) => (
        <ElementGroup
          key={title}
          title={title}
          open={!shut[title]}
          onToggle={() => setShut({ ...shut, [title]: !shut[title] })}
        >
          {types.map(type => (
            <Element key={type} type={type} added={added === type} onClick={() => setAdded(type)} />
          ))}
        </ElementGroup>
      ))}
    </div>
  );
}

const ADDED = ["container", "heading", "paragraph", "image", "row", "column", "quote", "button"];

function History() {
  const [{ count, most }, setCount] = useState({ count: 4, most: 5 });
  return (
    <div className={styles.history}>
      <div className={styles.row}>
        <IconButton
          icon="plus"
          label="Add an element"
          kind="primary"
          disabled={count === ADDED.length}
          onClick={() => setCount({ count: count + 1, most: count + 1 })}
        />
        <UndoRedo
          onUndo={count ? () => setCount({ count: count - 1, most }) : undefined}
          onRedo={count < most ? () => setCount({ count: count + 1, most }) : undefined}
        />
      </div>
      <div>
        {ADDED.map((type, index) => (
          <span key={type} data-there={index < count || undefined}>
            <Tile type={type} />
          </span>
        ))}
      </div>
    </div>
  );
}

const PALETTE = [
  ["Action", "#0e68a7"],
  ["Holds others", "#fec231"],
  ["Published", "#6cb400"],
  ["Panel", "#333333"],
  ["Heading", "#212121"],
  ["Border", "#b5b6ba"],
];

const Colours = () => <Swatches colours={PALETTE} radius="0px" />;

function TextField() {
  const [value, setValue] = useState("Container - Hero");
  return <Field label="Name" value={value} onChange={setValue} maxLength={40} />;
}

const PHOTO_NAMES = ["Lounge", "Desks", "Terrace"];

function Pictures() {
  const [active, setActive] = useState(0);
  return (
    <div className={`${scaled} ${styles.pictures}`}>
      <Choices label="Image" names={PHOTO_NAMES} active={active} onChange={setActive}>
        {PHOTOS.map(name => (
          <span key={name}>
            <Photo name={name} width={140} />
          </span>
        ))}
      </Choices>
    </div>
  );
}

function Bars() {
  const [open, setOpen] = useState("Font");
  const [size, setSize] = useState(30);
  const [ground, setGround] = useState(1);
  const toggle = title => () => setOpen(open === title ? null : title);
  return (
    <div className={`${charcoal} ${styles.styles}`}>
      <Bar title="Font" open={open === "Font"} onToggle={toggle("Font")}>
        <Settings title="Font sizing and alignment">
          <NumberField label="Font size" value={size} min={12} max={120} onChange={setSize} />
        </Settings>
      </Bar>
      <Bar title="Background" open={open === "Background"} onToggle={toggle("Background")}>
        <Settings title="Background color">
          <Choices
            label="Color"
            names={["White", "Yellow", "Plum"]}
            active={ground}
            onChange={setGround}
          >
            {["#ffffff", "#f3c623", "#6b1f49"].map(value => (
              <i key={value} style={{ background: value }} />
            ))}
          </Choices>
        </Settings>
      </Bar>
    </div>
  );
}

const ICONS = [
  ...["plus", "undo", "redo", "search", "eye"],
  ...["edit", "pencil", "cog", "bin", "check"],
  ...["collapse", "expand", "dots", "grip", "popout"],
  ...["xl", "lg", "sm", "xs", "resize"],
  ...["list", "tree", "home", "reload", "close"],
];

const Icons = () => (
  <div className={styles.icons}>
    {ICONS.map(name => (
      <span key={name} className={control}>
        <Icon name={name} size={20} />
      </span>
    ))}
  </div>
);

const Type = () => (
  <div className={styles.type}>
    <span>Aa</span>
    <p>
      <b>Panel title</b> 17 bold
    </p>
    <p>
      <strong>Setting</strong> 14 bold
    </p>
    <p>
      <span>Element</span> 13 regular
    </p>
  </div>
);

/**
 * Sizes are columns by rows, as on the homepage, and the last number is how tall a piece is in
 * design pixels, so it can shrink to fit. Every one of these can be used.
 */
const PIECES = [
  ["Style editor", "A size for every screen", { 4: "2x3", 1: "1x4" }, StyleEditor, 420],
  ["Layout canvas", "Boxes inside boxes", "1x3", Layout, 430],
  ["Settings", "All about one element", "1x3", HeadingSettings, 450],
  ["Button", "Blue for the main one", "1x1", Buttons, 80],
  ["Switch", "Green means live", "1x1", Publish, 80],
  ["Element", "Click one to add it", "1x2", Elements, 262],
  ["Icon", "One set, everywhere", "1x2", Icons, 230],
  ["Colour", "Click one to copy it", { 4: "2x1", 1: "1x1" }, Colours, 80],
  ["Type", "Roboto, throughout", "1x2", Type, 230],
  ["Undo", "One step at a time", { 4: "2x1", 1: "1x1" }, History, 80],
  ["Bar", "Folds out of the way", "1x2", Bars, 230],
  ["Field", "Yellow while you type", "1x1", TextField, 80],
  ["Picture", "Chosen by looking", "1x1", Pictures, 80],
];

export default function Library() {
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece, tall], index) => (
        <div key={name} {...cells[index]}>
          <article className={styles.piece}>
            <StudioUI className={styles.stand} style={{ "--tall": tall }}>
              <Piece />
            </StudioUI>
            <h3>
              {name} <span>{use}</span>
            </h3>
          </article>
        </div>
      ))}
    </Masonry>
  );
}
