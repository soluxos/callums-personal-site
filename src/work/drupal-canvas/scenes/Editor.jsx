"use client";

import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import { picture } from "@/components/Stage/picture";
import Stage from "@/components/Stage/Stage";
import {
  AutoHeight,
  CanvasUI,
  Cursor,
  Field,
  IconButton,
  PaletteTile,
  Panel,
  Property,
  Segmented,
  Selectable,
  Slider,
  Swatches,
  Tabs,
  Toolbar,
  TreeItem,
} from "../ui";
import styles from "./Editor.module.css";
import Photo from "./Photo";
import { COLOURS, COMPONENTS, HERO_PHOTOS, PLACE_PHOTOS } from "./sections";
import { MINIATURES, SiteHeader } from "./TravelSite";
import { useDemo } from "./useDemo";

const make = (id, type, props) => ({ id, type, props: { ...COMPONENTS[type].starts, ...props } });

const START = {
  sections: [
    make("hero", "Hero", { heading: "Stay for the sunset", photo: 0 }),
    make("cards", "Cards"),
    make("split", "Image + text"),
    make("callout", "Callout"),
  ],
  selected: "hero",
  status: "changed",
};

function reduce(state, action) {
  const { sections, selected } = state;
  const at = sections.findIndex(({ id }) => id === (action.id ?? selected));
  const edited = next => ({ ...state, status: "changed", ...next });

  switch (action.do) {
    case "select":
      return { ...state, selected: action.id };
    case "set":
      return edited({
        sections: sections.map((section, i) =>
          i === at ? { ...section, props: { ...section.props, ...action.props } } : section
        ),
      });
    case "insert":
      return edited({
        sections: sections.toSpliced(action.index ?? at + 1, 0, make(action.id, action.type)),
        selected: action.id,
      });
    case "remove": {
      const left = sections.toSpliced(at, 1);
      return edited({ sections: left, selected: left[Math.max(0, at - 1)]?.id ?? null });
    }
    case "move": {
      const next = sections.toSpliced(at, 1);
      next.splice(at + action.by, 0, sections[at]);
      return edited({ sections: next });
    }
    case "publish":
      return { ...state, status: "published" };
  }
}

const ALIGN = [
  { icon: "left", label: "Left" },
  { icon: "center", label: "Centre" },
  { icon: "right", label: "Right" },
];
const SIDES = [
  { text: "Left", label: "Left" },
  { text: "Right", label: "Right" },
];
const COLUMNS = [
  { text: "Two", label: "Two" },
  { text: "Three", label: "Three" },
];

function Control({ kind, label, max, value, focused, onChange }) {
  const shared = { label, active: value, onChange };
  const photos = names => (
    <Swatches {...shared} names={names}>
      {names.map(name => (
        <Photo key={name} name={name} />
      ))}
    </Swatches>
  );
  switch (kind) {
    case "text":
      return (
        <div data-demo="text">
          <Field
            label={label}
            value={value}
            onChange={onChange}
            focused={focused}
            maxLength={max}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      );
    case "heroPhoto":
      return <Property label={label}>{photos(HERO_PHOTOS)}</Property>;
    case "placePhoto":
      return <Property label={label}>{photos(PLACE_PHOTOS)}</Property>;
    case "colour":
      return (
        <Property label={label}>
          <Swatches {...shared} names={COLOURS.map(({ name }) => name)}>
            {COLOURS.map(colour => (
              <i key={colour.name} style={{ background: colour.value }} />
            ))}
          </Swatches>
        </Property>
      );
    case "percent":
      return (
        <Property label={label} value={`${value}%`}>
          <Slider label={label} value={value} onChange={onChange} />
        </Property>
      );
    default: {
      const options = { align: ALIGN, side: SIDES, columns: COLUMNS }[kind];
      return (
        <Property label={label}>
          <Segmented {...shared} options={options} />
        </Property>
      );
    }
  }
}

/** Sections glide to wherever they end up, new ones grow in and removed ones fade out behind. */
function useGlide(list, order, still) {
  const last = useRef(null);
  useLayoutEffect(() => {
    const before = last.current;
    const blocks = new Map();
    for (const node of list.current.querySelectorAll("[data-id]")) {
      blocks.set(node.dataset.id, { node, top: node.offsetTop });
    }
    last.current = { order, blocks };
    if (!before || before.order === order || still) return;

    const easing = getComputedStyle(document.documentElement).getPropertyValue("--spring-glide");
    for (const [id, { node, top }] of blocks) {
      const from = before.blocks.get(id)?.top;
      if (from === undefined) {
        const arriving = { opacity: [0, 1], transform: ["scale(0.92)", "none"] };
        node.animate(arriving, { duration: 700, easing });
      } else if (from !== top) {
        const gliding = { transform: [`translateY(${from - top}px)`, "none"] };
        node.animate(gliding, { duration: 750, easing, composite: "add" });
      }
    }
    // React has let go of these, so they are put back just long enough to leave.
    for (const [id, { node, top }] of before.blocks) {
      if (blocks.has(id)) continue;
      delete node.dataset.id;
      node.inert = true;
      node.style.cssText = `position: absolute; top: ${top}px; width: 100%`;
      list.current.prepend(node);
      const leaving = { opacity: [1, 0], transform: ["none", "scale(0.94)"] };
      node.animate(leaving, { duration: 320, easing: "ease-out" }).onfinish = () => node.remove();
    }
  });
}

/** Moves the page so that the selected section is in view. */
function usePan(stage, page, selected, order) {
  useEffect(() => {
    const aim = () => {
      const block = page.current.querySelector(`[data-id="${selected}"]`);
      if (!block) return;
      const room = page.current.parentElement.clientHeight - page.current.offsetTop;
      const middle = block.offsetTop + block.offsetHeight / 2;
      const longest = Math.max(0, page.current.offsetHeight - room);
      const pan = Math.min(Math.max(0, middle - room * 0.48), longest);
      page.current.style.setProperty("--pan", `${-Math.round(pan)}px`);
    };
    aim();
    const observer = new ResizeObserver(aim);
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [stage, page, selected, order]);
}

/**
 * A small working version of Canvas. It shows itself off until a pointer arrives; from the first
 * click, key press or tap it belongs to whoever is using it.
 */
export default function Editor({ mode }) {
  const [{ sections, selected, status }, act] = useReducer(reduce, START);
  const [tab, setTab] = useState("Components");
  const [preview, setPreview] = useState(false);
  const [live, setLive] = useState(false);
  const [folded, setFolded] = useState(false);
  const [news, setNews] = useState("");
  // What is being carried in from the palette, and the place it would land.
  const [carried, setCarried] = useState(null);
  const [gap, setGap] = useState(null);

  const stage = useRef(null);
  const page = useRef(null);
  const carrier = useRef(null);
  const count = useRef(0);

  const section = sections.find(({ id }) => id === selected);
  const order = sections.map(({ id }) => id).join();
  const away = live || preview;
  const still = mode === "still";

  // The arrow keys and removing a section both move the keyboard on to another one. The page brings
  // it into view, so the browser doesn't need to.
  const keepFocus = useRef(false);
  useEffect(() => {
    if (!keepFocus.current) return;
    keepFocus.current = false;
    page.current
      .querySelector(`[data-id="${selected}"] > button`)
      ?.focus({ focusVisible: true, preventScroll: true });
  }, [order, selected]);

  useGlide(page, order, still);
  usePan(stage, page, selected, order);

  const onSectionKey = (event, index) => {
    const { id, type } = sections[index];
    if (event.key === "Delete" || event.key === "Backspace") {
      act({ do: "remove", id });
      setNews(`${type} removed`);
    } else {
      const next = sections[index + { ArrowDown: 1, ArrowUp: -1 }[event.key]];
      if (!next) return;
      act({ do: "select", id: next.id });
    }
    event.preventDefault();
    keepFocus.current = true;
  };

  const insert = (type, index) => {
    count.current += 1;
    act({ do: "insert", type, index, id: `added-${count.current}` });
    setNews(`${type} added`);
  };
  const publish = () => {
    act({ do: "publish" });
    setPreview(false);
    setLive(true);
    setNews("Published");
  };
  useEffect(() => {
    if (!live) return;
    const timer = setTimeout(() => setLive(false), 2800);
    return () => clearTimeout(timer);
  }, [live]);

  // The way out of anything that covers what you were doing.
  useEffect(() => {
    if (!preview) return;
    const leave = event => {
      if (event.key !== "Escape") return;
      setPreview(false);
      setNews("Preview closed");
    };
    window.addEventListener("keydown", leave);
    return () => window.removeEventListener("keydown", leave);
  }, [preview]);

  /** The place in the page a point on screen would drop into, or null when it isn't over it. */
  const placeAt = (x, y) => {
    const box = page.current.getBoundingClientRect();
    if (x < box.left - 30 || x > box.right + 30 || y > box.bottom) return null;
    const blocks = [...page.current.querySelectorAll("[data-id]")];
    const after = blocks.filter(node => {
      const { top, height } = node.getBoundingClientRect();
      return y > top + height / 2;
    });
    return after.length;
  };

  const demo = useDemo({
    stage,
    mode,
    act: { ...bindDemo(act), insert, publish, setCarried, setGap, setTab },
  });

  // Dragging with a mouse. A click, a tap or the keyboard adds the component after the selection.
  const dragged = useRef(false);
  const startDrag = (type, event) => {
    dragged.current = false;
    if (event.pointerType === "touch" || event.button !== 0) return;
    const from = { x: event.clientX, y: event.clientY };
    let place = null;

    const onMove = ({ clientX: x, clientY: y }) => {
      if (!dragged.current && Math.hypot(x - from.x, y - from.y) < 5) return;
      dragged.current = true;
      const box = stage.current.getBoundingClientRect();
      carrier.current.style.transform = `translate(${x - box.left}px, ${y - box.top}px)`;
      place = placeAt(x, y);
      setCarried(type);
      setGap(place);
    };
    const finish = drop => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      setCarried(null);
      setGap(null);
      if (drop && dragged.current && place !== null) insert(type, place);
    };
    const onUp = () => finish(true);
    const onCancel = () => finish(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
  };

  const heroPhoto = sections.find(({ type }) => type === "Hero")?.props.photo;

  return (
    <Stage mode={mode} data-away={away || undefined}>
      <CanvasUI
        className={styles.scene}
        data-carrying={(carried && !demo.running) || undefined}
        ref={stage}
        {...demo.handlers}
      >
        <div className={styles.glow}>
          {HERO_PHOTOS.map((name, index) => (
            <div key={name} data-photo={name} data-shown={index === heroPhoto || undefined} />
          ))}
        </div>

        <div className={styles.toolbar}>
          <Toolbar
            title="Homepage"
            status={status}
            published={live}
            preview={preview}
            onPreview={() => setPreview(!preview)}
            onPublish={publish}
          />
        </div>

        <div className={styles.window}>
          <div ref={page} className={styles.page} inert={away}>
            <div className={styles.site}>
              <SiteHeader />
            </div>
            {sections.map(({ id, type, props }, index) => (
              <div
                key={id}
                data-id={id}
                className={styles.block}
                data-shifted={(gap !== null && index >= gap) || undefined}
                data-gap={gap === index || undefined}
              >
                <div className={styles.site}>{COMPONENTS[type].draw(props)}</div>
                {/* One stop for the keyboard, and the arrow keys from there. */}
                <Selectable
                  label={type}
                  name={`${type}, section ${index + 1}`}
                  selected={id === selected}
                  framed={id === selected && !away}
                  tabIndex={id === selected ? 0 : -1}
                  aria-keyshortcuts="ArrowUp ArrowDown Delete"
                  onClick={() => act({ do: "select", id })}
                  onKeyDown={event => onSectionKey(event, index)}
                />
              </div>
            ))}
            <div className={styles.end} data-gap={gap === sections.length || undefined} />
          </div>
        </div>

        <div className={styles.palette} inert={away}>
          <Panel>
            <div className={styles.paletteTabs}>
              <Tabs
                label="Left panel"
                tabs={["Components", "Layers"]}
                active={tab}
                onChange={setTab}
              />
            </div>
            <AutoHeight>
              {tab === "Components" ? (
                <div className={styles.tiles} onFocus={showWhole}>
                  {Object.keys(COMPONENTS).map(type => (
                    <PaletteTile
                      key={type}
                      label={type}
                      taken={carried === type}
                      data-demo={type}
                      onPointerDown={event => startDrag(type, event)}
                      onClick={() => dragged.current || insert(type)}
                    >
                      {MINIATURES[type]}
                    </PaletteTile>
                  ))}
                </div>
              ) : (
                <div className={styles.layers}>
                  <TreeItem label="Header" tone="region" {...picture} />
                  <TreeItem
                    label="Content"
                    tone="region"
                    open={!folded}
                    onClick={() => setFolded(!folded)}
                  />
                  {folded
                    ? null
                    : sections.map(({ id, type }) => (
                        <TreeItem
                          key={id}
                          label={type}
                          depth={1}
                          state={id === selected ? "selected" : undefined}
                          onClick={() => act({ do: "select", id })}
                        />
                      ))}
                  <TreeItem label="Footer" tone="region" {...picture} />
                </div>
              )}
            </AutoHeight>
          </Panel>
        </div>

        <div
          className={styles.settings}
          data-empty={!section || undefined}
          inert={away || !section}
        >
          {section ? (
            <Panel
              title={section.type}
              icon="component"
              actions={
                <>
                  <IconButton
                    icon="up"
                    label="Move up"
                    off={sections[0] === section}
                    onClick={() => act({ do: "move", by: -1 })}
                  />
                  <IconButton
                    icon="down"
                    label="Move down"
                    off={sections.at(-1) === section}
                    onClick={() => act({ do: "move", by: 1 })}
                  />
                  <IconButton
                    icon="trash"
                    label={`Remove ${section.type}`}
                    data-demo="remove"
                    onClick={() => {
                      act({ do: "remove" });
                      setNews(`${section.type} removed`);
                    }}
                  />
                </>
              }
            >
              <AutoHeight>
                <div key={section.id} className={styles.fields}>
                  {COMPONENTS[section.type].fields.map(([name, kind, label, max]) => (
                    <Control
                      key={name}
                      kind={kind}
                      label={label}
                      max={max}
                      value={section.props[name]}
                      focused={demo.typing}
                      onChange={value => act({ do: "set", props: { [name]: value } })}
                    />
                  ))}
                </div>
              </AutoHeight>
            </Panel>
          ) : null}
        </div>

        <div ref={carrier} className={styles.carrier}>
          {carried && !demo.running ? <Carried type={carried} /> : null}
        </div>
        <div className={styles.demoCursor}>
          <Cursor {...demo.cursor} hidden={!demo.running || live}>
            {carried && demo.running ? <Carried type={carried} /> : null}
          </Cursor>
        </div>

        <p className="sr-only" role="status">
          {news}
        </p>
      </CanvasUI>
    </Stage>
  );
}

/** On a phone the components scroll sideways, and the browser leaves one that's half in view. */
const showWhole = ({ target }) => {
  if (target.matches(":focus-visible")) {
    target.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
};

const Carried = ({ type }) => <div className={styles.carried}>{MINIATURES[type]}</div>;

const bindDemo = act => ({
  select: id => act({ do: "select", id }),
  set: props => act({ do: "set", id: "hero", props }),
  remove: () => act({ do: "remove" }),
});
