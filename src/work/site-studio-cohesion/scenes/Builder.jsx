"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { picture } from "@/components/Stage/picture";
import Stage from "@/components/Stage/Stage";
import {
  Button,
  Cursor,
  Element,
  ElementGroup,
  IconButton,
  LayoutCanvas,
  Menu,
  menuHeight,
  Nothing,
  Search,
  Section,
  Sidebar,
  StudioUI,
  UndoRedo,
} from "../ui";
import {
  change,
  ELEMENTS,
  find,
  insert,
  measure,
  nudge,
  placeFor,
  remove,
  whereIs,
} from "../ui/layout";
import styles from "./Builder.module.css";
import ElementSettings from "./ElementSettings";
import Inspace, { HOME, make } from "./Inspace";
import { useBuilderDemo } from "./useBuilderDemo";
import { useCarry } from "./useCarry";
import { useHistory } from "./useHistory";

const GROUPS = [
  ["Layout elements", ["container", "row", "column"]],
  ["Content elements", ["heading", "paragraph", "link", "quote"]],
  ["Media elements", ["image"]],
  ["Interactive elements", ["button"]],
];
const EVERY = GROUPS.flatMap(([, types]) => types);

/** How wide the canvas is, in design pixels. The last thing in it is a ruler, 100 of them long. */
function useRoom(canvas) {
  const [width, setWidth] = useState(null);
  useLayoutEffect(() => {
    const node = canvas.current;
    const look = () => {
      const { clientWidth, lastElementChild: ruler } = node;
      if (!clientWidth) return;
      setWidth(Math.round((clientWidth / ruler.getBoundingClientRect().width) * 100));
    };
    look();
    const observer = new ResizeObserver(look);
    observer.observe(node);
    return () => observer.disconnect();
  }, [canvas]);
  return width;
}

/**
 * Slides something that's longer than its window, only as far as it takes to see the part in use.
 * Anything hanging off that part gets room too, for as long as it's there. `cover` is something that
 * can lie over the bottom of the window. A part's `stops` are where it's good to stop: with one of
 * those at the top, nothing up there is cut in half. `above` and `below` are how much to show on either
 * side of it, so that there's something there for a finger to go to next.
 */
function usePan(sheet, find, watch, cover) {
  const pan = useRef(0);
  const atTop = useRef(false);
  const again = useRef(null);
  useEffect(() => {
    const node = sheet.current;
    const aim = () => {
      // `find` and `cover` look at other parts of the same scene, which all go when it does.
      if (!sheet.current) return;
      const { offsetTop, clientHeight } = node.parentElement;
      const over = cover?.();
      const covered = over ? Math.max(0, offsetTop + clientHeight - over.offsetTop) : 0;
      const room = clientHeight - node.offsetTop - covered;
      const part = find(node);
      const longest = Math.max(0, node.offsetHeight - room);
      const edge = Math.min(64, room * 0.12);
      const show = (from, height, above = edge, below = edge) => {
        const highest = above - part.top;
        const lowest = Math.max(above, room - below - height) - part.top;
        return Math.min(Math.max(from, highest), Math.max(highest, lowest));
      };
      const within = to => Math.min(0, Math.max(to, -longest));
      if (atTop.current) pan.current = 0;
      else if (part) pan.current = show(pan.current, part.height, part.above, part.below);
      pan.current = within(pan.current);
      const stop = pan.current && part?.stops?.find(top => top >= -pan.current);
      if (stop && stop < longest) pan.current = -stop;
      const hangs = !atTop.current && part?.hangs;
      const to = hangs ? within(show(pan.current, part.height + hangs)) : pan.current;
      node.style.setProperty("--pan", `${Math.round(to)}px`);
    };
    again.current = aim;
    aim();
    const observer = new ResizeObserver(aim);
    observer.observe(node);
    observer.observe(node.parentElement);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheet, ...watch]);

  /**
   * Keeps to the top, or goes back to the part in use. Straight there when it's the keyboard's
   * doing: the browser would scroll the whole page to something that's still on its way.
   */
  return (top, now) => {
    if (atTop.current === top) return;
    atTop.current = top;
    if (!now) return;
    const { style } = sheet.current;
    style.transition = "none";
    again.current();
    sheet.current.getBoundingClientRect();
    style.transition = "";
  };
}

/**
 * A small working version of Site Studio's builder: nested elements on the left, the page they make
 * on the right. It shows itself off until a pointer arrives; from the first click, key press or tap
 * it belongs to whoever is using it.
 */
export default function Builder({ mode }) {
  const [{ layout, selected, past, future }, act] = useHistory(HOME, "d-heading");
  const [panel, setPanel] = useState("elements");
  const [tab, setTab] = useState("Settings");
  const [menu, setMenu] = useState(null);
  const [folded, setFolded] = useState(false);
  const [shut, setShut] = useState({});
  const [search, setSearch] = useState("");
  const [news, setNews] = useState("");

  const stage = useRef(null);
  const canvas = useRef(null);
  const sheet = useRef(null);
  const page = useRef(null);
  const settings = useRef(null);
  const plus = useRef(null);
  const carrier = useRef(null);
  const cursor = useRef(null);
  const count = useRef(0);
  const still = mode === "still";

  const measured = useRoom(canvas);
  const width = measured ?? 372;
  const node = selected && find(layout, selected);
  const nameOf = item => item.name ?? ELEMENTS[item.type].name;

  const fresh = type => {
    count.current += 1;
    const id = `x-${String(count.current).padStart(4, "0")}`;
    const starts = type === "image" ? { photo: count.current % 3 } : undefined;
    const inside =
      type === "row" ? ["1", "2"].map(n => make(`${id}-${n}`, "column", undefined, {}, [])) : [];
    return make(id, type, undefined, starts, ELEMENTS[type].holds ? inside : undefined);
  };
  const add = (type, spot = placeFor(layout, selected, type)) => {
    if (!spot) return setNews("Add a Row for columns first");
    const item = fresh(type);
    act({ do: "put", layout: insert(layout, item, spot), selected: item.id });
    setNews(`${ELEMENTS[type].name} added`);
  };
  const open = id => {
    setMenu(null);
    act({ do: "open", id });
    setPanel("settings");
  };
  const close = () => {
    setPanel("elements");
    act({ do: "select", id: selected });
  };
  // The blue plus brings the elements out, and puts them away again.
  const toggleElements = () => {
    if (panel === "elements") return setPanel(null);
    close();
  };
  const removeOne = id => {
    const { siblings, index, parent } = whereIs(layout, id);
    const next = siblings[index + 1] ?? siblings[index - 1] ?? parent;
    act({ do: "put", layout: remove(layout, id), selected: next?.id ?? null });
    setNews(`${nameOf(find(layout, id))} removed`);
    if (panel === "settings") setPanel("elements");
    return next?.id;
  };
  const duplicate = id => {
    const { siblings, index, parent } = whereIs(layout, id);
    count.current += 1;
    const again = item => ({
      ...item,
      id: `x-${String(count.current).padStart(4, "0")}-${item.id}`,
      children: item.children?.map(again),
    });
    const copy = again(siblings[index]);
    const spot = { parent: parent?.id ?? null, index: index + 1 };
    act({ do: "put", layout: insert(layout, copy, spot), selected: copy.id });
    return copy.id;
  };
  const shift = (id, by) => {
    const next = nudge(layout, id, by);
    if (next === layout) return;
    act({ do: "put", layout: next, selected: id });
    const at = whereIs(next, id);
    setNews(
      `${nameOf(find(next, id))} moved to place ${at.index + 1} in ${at.parent ? nameOf(at.parent) : "the page"}`
    );
  };
  const setColumns = total => {
    const { children } = node;
    const extra = Array.from({ length: Math.max(0, total - children.length) }, () =>
      fresh("column")
    );
    act({
      do: "put",
      layout: change(layout, node.id, () => ({
        children: [...children.slice(0, total), ...extra],
      })),
    });
  };
  const step = way => {
    act({ do: way });
    if (panel === "settings") setPanel("elements");
    setMenu(null);
  };

  const carry = useCarry({
    canvas,
    layout,
    width,
    onDrop: (held, spot) => {
      if (!held.node) return add(held.type, spot);
      act({ do: "put", layout: insert(held.base, held.node, spot), selected: held.node.id });
    },
  });
  const { carried } = carry;

  /** Carries the sidebar's version of a new element to a point on the screen. */
  const placeCarrier = (x, y) => {
    const box = stage.current.getBoundingClientRect();
    carrier.current.style.transform = `translate(${x - box.left}px, ${y - box.top}px)`;
  };

  // A press that hardly moves is a click. A finger has to start on the coloured tile.
  const dragged = useRef(false);
  const grab = (source, event) => {
    dragged.current = false;
    const finger = event.pointerType !== "mouse";
    if (event.button !== 0 || (finger && !event.target.closest("[data-grip]"))) return;
    const from = { x: event.clientX, y: event.clientY };
    const onMove = ({ clientX: x, clientY: y }) => {
      if (!stage.current) return finish(false);
      if (!dragged.current) {
        if (Math.hypot(x - from.x, y - from.y) < 5) return;
        dragged.current = true;
        setMenu(null);
        carry.start(source, from.x, from.y);
      }
      placeCarrier(x, y);
      carry.move(x, y);
    };
    const finish = drop => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      if (!dragged.current) return;
      carry.end(drop);
      // The click that follows isn't one. Anything after that is.
      setTimeout(() => (dragged.current = false));
    };
    const onUp = () => finish(true);
    const onCancel = () => finish(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
  };

  const demo = useBuilderDemo({
    stage,
    canvas,
    cursor,
    mode,
    tools: { act, carry, open, close, step, setTab, placeCarrier },
    now: { layout, width, past },
  });

  /* The keyboard. Arrows move between rows; with Alt they move the row itself. */
  const focusRow = useRef(null);
  useEffect(() => {
    if (!focusRow.current) return;
    canvas.current
      .querySelector(`[data-face="${focusRow.current}"]`)
      ?.focus({ preventScroll: true });
    focusRow.current = null;
  });
  const onKey = event => {
    const id = event.target.dataset.face;
    if (!id) return;
    const { rows } = measure(layout, width);
    const at = rows.findIndex(row => row.id === id);
    const { node: here, parent } = rows[at];
    const go = next => {
      if (!next) return;
      focusRow.current = next;
      act({ do: "select", id: next });
    };
    const keys = {
      ArrowDown: () =>
        event.altKey ? (shift(id, 1), (focusRow.current = id)) : go(rows[at + 1]?.id),
      ArrowUp: () =>
        event.altKey ? (shift(id, -1), (focusRow.current = id)) : go(rows[at - 1]?.id),
      ArrowRight: () =>
        here.closed ? act({ do: "fold", id }) : here.children && go(here.children[0]?.id),
      ArrowLeft: () => (here.children && !here.closed ? act({ do: "fold", id }) : go(parent)),
      Home: () => go(rows[0].id),
      End: () => go(rows.at(-1).id),
      Delete: () => (focusRow.current = removeOne(id)),
      Backspace: () => (focusRow.current = removeOne(id)),
    };
    if (!keys[event.key]) return;
    event.preventDefault();
    keys[event.key]();
  };
  // Opened with the keyboard, the settings take over the focus, and give it back when they close.
  const byKey = useRef(false);
  useEffect(() => {
    if (panel !== "settings" || !byKey.current) return;
    settings.current
      .querySelector("[role='tab'], input, textarea, select")
      ?.focus({ preventScroll: true });
  }, [panel, selected]);
  const leave = () => {
    if (byKey.current || settings.current.contains(document.activeElement)) {
      focusRow.current = selected;
    }
    byKey.current = false;
  };
  const cancel = () => {
    act({ do: "cancel" });
    setPanel("elements");
    leave();
  };

  const shown = carried?.layout ?? layout;
  const { rows, height } = measure(shown, width);
  const menuRow = menu && rows.find(({ id }) => id === menu);
  const at = menu && whereIs(layout, menu);
  // Chosen from the menu, whatever happened to the row, the keyboard is still on it.
  const choose = action => () => {
    setMenu(null);
    focusRow.current = action() ?? menu;
  };
  const menuItems = menuRow && [
    [
      "Settings",
      event => {
        byKey.current = !event.detail;
        open(menu);
      },
    ],
    ["Duplicate", choose(() => duplicate(menu))],
    ["Move up", choose(() => shift(menu, -1)), !at?.index && !at?.parent],
    [
      "Move down",
      choose(() => shift(menu, 1)),
      at?.index === at?.siblings.length - 1 && !at?.parent,
    ],
    ["Delete", choose(() => removeOne(menu))],
  ];

  // One above the other, as they are on a phone, there's much less room for each.
  const stacked = () => stage.current.clientWidth < 640;
  const keepToTop = usePan(sheet, () => {
    const row = rows.find(({ id }) => id === selected);
    if (!row) return null;
    const px = canvas.current.clientWidth / width;
    const topOf = ({ y }) => canvas.current.offsetTop + y * px;
    const top = topOf(row);
    const hangs = menuRow ? menuHeight(menuItems) * px : 0;
    const at = rows.indexOf(row);
    const next = rows[at + 1];
    // The last row brings the buttons below it.
    const below = stacked()
      ? (next ? topOf(next) + 48 * px : sheet.current.offsetHeight) - top - 40 * px
      : undefined;
    // The first row brings the buttons above it back too.
    if (!at) return { top: 0, height: top + 40 * px, hangs, below };
    if (!stacked()) return { top, height: 40 * px, hangs };
    const stops = rows.map(other => topOf(other) - 8 * px);
    return { top, height: 40 * px, hangs, stops, above: top - topOf(rows[at - 1]) + 9 * px, below };
  }, [selected, height, width, panel, menu, Boolean(carried)]);
  usePan(
    page,
    root => {
      const part = root.querySelector(`[data-part="${selected}"]`);
      if (!part) return null;
      const scale = root.getBoundingClientRect().width / root.offsetWidth;
      const top = (part.getBoundingClientRect().top - root.getBoundingClientRect().top) / scale;
      return { top, height: part.offsetHeight };
    },
    [selected, layout, panel, tab],
    () => panel === "settings" && stacked() && settings.current
  );

  const wanted = search.trim().toLowerCase();
  const found = GROUPS.map(([title, types]) => [
    title,
    types.filter(type => ELEMENTS[type].name.toLowerCase().includes(wanted)),
  ]).filter(([, types]) => types.length);

  const elements = (chip, type) => (
    <Element
      key={type}
      type={type}
      chip={chip}
      taken={carried?.type === type && !chip}
      data-demo={`add-${type}`}
      onPointerDown={event => grab({ type }, event)}
      onClick={() => dragged.current || add(type)}
    />
  );

  return (
    <Stage mode={mode}>
      <StudioUI
        className={styles.scene}
        ref={stage}
        data-panel={panel ?? "none"}
        data-carrying={carried ? true : undefined}
        // From anywhere in here, so it works from the row that opened them too. A menu closes itself.
        onKeyDown={({ key }) => key === "Escape" && panel === "settings" && !menu && cancel()}
        {...demo.handlers}
      >
        <div className={styles.pageWindow}>
          <div ref={page} className={styles.page}>
            <Inspace
              layout={layout}
              selected={selected}
              still={still}
              onPick={id => {
                byKey.current = false;
                open(id);
              }}
            />
          </div>
        </div>

        <div className={styles.elements} inert={panel !== "elements"}>
          <Sidebar
            onClose={() => {
              setPanel(null);
              plus.current.focus({ preventScroll: true });
            }}
          >
            <Search value={search} onChange={setSearch} />
            {found.map(([title, types]) => (
              <ElementGroup
                key={title}
                title={title}
                open={Boolean(wanted) || !shut[title]}
                onToggle={() => setShut({ ...shut, [title]: !shut[title] })}
              >
                {types.map(type => elements(false, type))}
              </ElementGroup>
            ))}
            {found.length ? null : <Nothing />}
          </Sidebar>
        </div>

        <div ref={settings} className={styles.settings} inert={panel !== "settings"}>
          <ElementSettings
            node={node}
            tab={tab}
            onTab={setTab}
            set={update => act({ do: "set", id: selected, update })}
            setColumns={setColumns}
            onCancel={cancel}
            onApply={() => {
              close();
              leave();
            }}
          />
        </div>

        <div className={styles.canvasWindow}>
          <div
            ref={sheet}
            className={styles.sheet}
            onFocus={({ target }) => {
              // While the keyboard is on the title or the buttons under it, they're what's in view.
              const keyboard = target.matches(":focus-visible");
              keepToTop(keyboard && !canvas.current.contains(target), keyboard);
            }}
            onKeyDown={({ key, shiftKey, target, currentTarget }) => {
              // The browser scrolls to the next stop before it says so, so it's put in place first.
              if (key !== "Tab") return;
              const stops = [...currentTarget.querySelectorAll("button:enabled")].filter(
                stop => stop.tabIndex === 0
              );
              const here = stops.indexOf(target);
              const next = here >= 0 && stops[here + (shiftKey ? -1 : 1)];
              if (next) keepToTop(!canvas.current.contains(next), true);
            }}
            onBlur={({ currentTarget, relatedTarget }) => {
              if (!currentTarget.contains(relatedTarget)) keepToTop(false);
            }}
          >
            <Section
              title="Layout canvas"
              open={!folded}
              onToggle={() => {
                setMenu(null);
                setFolded(!folded);
              }}
            >
              <div className={styles.tools}>
                <IconButton
                  ref={plus}
                  icon="plus"
                  label="Elements"
                  kind="primary"
                  aria-expanded={panel === "elements"}
                  onClick={toggleElements}
                />
                <UndoRedo
                  onUndo={past.length ? () => step("undo") : undefined}
                  onRedo={future.length ? () => step("redo") : undefined}
                />
              </div>
              <div ref={canvas} className={styles.canvas} data-first={measured ? undefined : true}>
                <LayoutCanvas
                  layout={shown}
                  width={width}
                  selected={selected}
                  lifted={carried?.lifted}
                  menu={menu}
                  still={still}
                  label="Layout. Arrow keys move between elements, Alt and an arrow moves one"
                  on={{
                    select: id => {
                      if (dragged.current) return;
                      open(id);
                    },
                    toggle: id => act({ do: "fold", id }),
                    grab: (id, event) => {
                      byKey.current = false;
                      grab({ id }, event);
                    },
                    menu: id => {
                      act({ do: "select", id });
                      setMenu(menu === id ? null : id);
                    },
                    key: event => {
                      if (event.key === "Enter" || event.key === " ") byKey.current = true;
                      onKey(event);
                    },
                  }}
                />
                {menuRow ? (
                  <Menu
                    key={menu}
                    style={{
                      top: `calc(${menuRow.y + 38} * var(--px))`,
                      right: `calc(${width - menuRow.x - menuRow.w + 4} * var(--px))`,
                    }}
                    onClose={back => {
                      if (back) focusRow.current = menu;
                      setMenu(null);
                    }}
                    items={menuItems}
                  />
                ) : null}
                <i className={styles.ruler} />
              </div>
              <div
                className={styles.foot}
                style={{ transform: `translateY(calc(${height + 12} * var(--px)))` }}
              >
                <IconButton
                  icon="plus"
                  label="Elements"
                  kind="primary"
                  tabIndex={-1}
                  onClick={toggleElements}
                />
                <Button kind="outline" icon="caret" {...picture}>
                  Options
                </Button>
              </div>
            </Section>
          </div>
        </div>

        <div className={styles.strip} inert={panel !== "elements"}>
          {EVERY.map(type => elements(true, type))}
        </div>

        <div ref={carrier} className={styles.carrier}>
          {carried?.type ? <Element type={carried.type} lifted nowhere={!carried.over} /> : null}
        </div>
        <div className={styles.cursor}>
          <Cursor ref={cursor} pressed={demo.pressed} hidden={!demo.running} />
        </div>

        <p className="sr-only" role="status">
          {news}
        </p>
      </StudioUI>
    </Stage>
  );
}
