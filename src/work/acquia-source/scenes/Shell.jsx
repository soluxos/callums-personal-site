"use client";

import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import Stage from "@/components/Stage/Stage";
import {
  Choice,
  Cursor,
  Icon,
  Logo,
  MenuSheet,
  SideNav,
  SourceUI,
  TopBar,
  control,
  findSection,
  landing,
} from "../ui";
import { Page } from "./pages";
import styles from "./Shell.module.css";
import { useDemo } from "./useDemo";

const DEVICES = [
  { label: "Desktop", icon: "desktop" },
  { label: "Tablet", icon: "tablet" },
  { label: "Mobile", icon: "mobile" },
];

const START = {
  device: "Desktop",
  section: "sites",
  page: null,
  collapsed: false,
  // On a tablet the navigation is folded away until it's asked for, whatever it was on a desktop.
  over: false,
  sheet: false,
  opened: null,
  menu: false,
  peek: null,
  organisation: "The Signal",
};

function reduce(state, action) {
  switch (action.do) {
    case "go":
      return {
        ...state,
        section: action.section,
        page: action.page ?? landing(action.section),
        over: false,
        sheet: false,
        menu: false,
        peek: null,
      };
    case "device":
      return {
        ...state,
        device: action.device,
        over: false,
        sheet: false,
        menu: false,
        peek: null,
        opened: findSection(state.section).pages ? state.section : null,
      };
    case "collapse":
      return state.device === "Tablet"
        ? { ...state, over: !action.to, menu: false, peek: null }
        : { ...state, collapsed: action.to, menu: false, peek: null };
    case "organisation":
      return { ...state, organisation: action.name, menu: false };
    default:
      return { ...state, ...action.with };
  }
}

/** Where the window doesn't fit beside the others, on a phone, it starts as a phone. */
function useNarrow(stage) {
  const [narrow, setNarrow] = useState(null);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setNarrow(entry.contentRect.width < 640));
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [stage]);
  return narrow;
}

/**
 * Tiles glide to where they belong when the window changes size, and arrive one after another when
 * the page changes.
 */
function useArrange(area, layout, place, still) {
  const last = useRef(null);
  useLayoutEffect(() => {
    const found = new Map();
    for (const node of area.current.querySelectorAll(":not([inert]) > div > [data-flip]")) {
      const box = node.getBoundingClientRect();
      found.set(node.dataset.flip, { node, x: box.left, y: box.top, w: box.width });
    }
    const before = last.current;
    last.current = { layout, place, found };
    if (!before || still || before.place !== place || before.layout === layout) return;

    const easing = getComputedStyle(document.documentElement).getPropertyValue("--spring-glide");
    let order = 0;
    for (const [id, { node, x, y, w }] of found) {
      const from = before.found.get(id);
      if (!from) continue;
      const moved = Math.abs(from.x - x) + Math.abs(from.y - y);
      const timing = { duration: 760 + order * 14, easing };
      if (moved > 1) {
        const path = [`translate(${from.x - x}px, ${from.y - y}px)`, "none"];
        node.animate({ transform: path }, timing);
      }
      // Something that changes width as well can only be swapped, so it's done softly.
      if (Math.abs(from.w - w) > 2) node.animate({ opacity: [0, 1] }, { duration: 420 });
      order += 1;
    }
  }, [area, layout, place, still]);

  // Positions are read before the next change, from wherever things have got to.
  return () => {
    if (!last.current) return;
    for (const entry of last.current.found.values()) {
      const box = entry.node.getBoundingClientRect();
      if (box.width) Object.assign(entry, { x: box.left, y: box.top, w: box.width });
    }
  };
}

/**
 * The page you're on. The one you've left stays just long enough to fade. The first one doesn't
 * arrive, it's there: nothing moves until the scene plays, so anything hidden would stay hidden.
 */
function Pages({ section, page, still, onGo, onMove }) {
  const place = `${section}/${page}`;
  const [shown, setShown] = useState({ place, section, page, left: null, first: true });
  if (shown.place !== place) {
    setShown({ place, section, page, left: still ? null : { ...shown, left: null } });
  }
  const { left, first } = shown;

  // It has to stay where it had been scrolled to, while the new one starts from the top.
  const ghost = useRef(null);
  const current = useRef(null);
  useLayoutEffect(() => {
    const area = current.current.parentElement;
    if (ghost.current) ghost.current.style.top = `${-area.scrollTop}px`;
    area.scrollTop = 0;
  }, [place]);

  return (
    <>
      {left ? (
        <div
          key={left.place}
          ref={ghost}
          inert
          className={styles.ghost}
          onAnimationEnd={event => {
            if (event.target !== event.currentTarget) return;
            setShown(now => (now.left === left ? { ...now, left: null } : now));
          }}
        >
          <Page section={left.section} page={left.page} />
        </div>
      ) : null}
      <div
        key={place}
        ref={current}
        className={styles.page}
        data-still={still || first || undefined}
      >
        <Page section={section} page={page} onGo={onGo} onMove={onMove} />
      </div>
    </>
  );
}

/**
 * The navigation every product sits in, working. It shows itself off until a pointer arrives; from
 * the first click, key press or tap it belongs to whoever is using it.
 */
export default function Shell({ mode }) {
  const [state, act] = useReducer(reduce, START);
  const stage = useRef(null);
  const area = useRef(null);
  const narrow = useNarrow(stage);
  const still = mode === "still";

  // Nothing has been chosen yet, so the device follows the room there is.
  const [chosen, setChosen] = useState(false);
  const device = chosen ? state.device : narrow ? "Mobile" : "Desktop";
  const { section, page, collapsed, over, sheet, opened, menu, peek, organisation } = state;
  const folded = device === "Tablet" ? !over : collapsed;

  const place = `${section}/${page}`;
  // Goes up whenever a page rearranges itself.
  const [moves, setMoves] = useState(0);
  const layout = `${device}/${device === "Desktop" && collapsed}/${narrow}/${moves}`;
  const remember = useArrange(area, layout, place, still);

  const go = (section, page) => act({ do: "go", section, page });
  const show = change => act({ do: "show", with: change });
  const setDevice = device => {
    remember();
    setChosen(true);
    act({ do: "device", device });
  };
  const shuffle = () => {
    remember();
    setMoves(moves + 1);
  };
  const collapse = to => {
    remember();
    act({ do: "collapse", to });
  };

  /** The menu folds away once you've chosen from it, and its button is the way back in. */
  const goFromSheet = (section, page, event) => {
    go(section, page);
    const focusVisible = event?.detail === 0;
    stage.current.querySelector("[data-demo='menu']").focus({ preventScroll: true, focusVisible });
  };

  const demo = useDemo({ stage, mode, narrow, act: { go, show, setDevice, collapse, act } });
  const hovered = demo.hovered;

  // Reduced motion gets one composed frame of it: a sub-menu out, ready to be picked from.
  const resting = still && !chosen && !demo.taken && !narrow && peek === null;
  const shownPeek = resting ? "assets" : peek;

  useEffect(() => {
    if (!sheet && !over && !menu) return;
    const node = stage.current;
    const onKeyDown = event => {
      if (event.key !== "Escape") return;
      show({ sheet: false, over: false, menu: false });
      if (sheet) node.querySelector("[data-demo='menu']").focus({ focusVisible: true });
    };
    node.addEventListener("keydown", onKeyDown);
    return () => node.removeEventListener("keydown", onKeyDown);
  }, [sheet, over, menu]);

  const { label } = findSection(section);

  return (
    <Stage mode={mode}>
      <SourceUI
        ref={stage}
        className={styles.scene}
        data-device={device.toLowerCase()}
        data-folded={folded || undefined}
        {...demo.handlers}
      >
        <div className={styles.switch}>
          <Choice even label="Device" options={DEVICES} active={device} onChange={setDevice} />
        </div>

        <div className={styles.shadows}>
          {DEVICES.map(({ label }) => (
            <i key={label} data-shown={label === device || undefined} data-is={label} />
          ))}
        </div>

        <div className={styles.window}>
          <div>
            <div>
              <div className={styles.side} inert={device === "Mobile"}>
                <SideNav
                  mark={false}
                  section={section}
                  page={page}
                  collapsed={folded}
                  over={device === "Tablet"}
                  peek={shownPeek}
                  hovered={hovered}
                  organisation={organisation}
                  menuShown={menu && device !== "Mobile"}
                  onGo={go}
                  onPeek={peek => show({ peek })}
                  onCollapse={collapse}
                  onMenu={menu => show({ menu, peek: null })}
                  onOrganisation={name => act({ do: "organisation", name })}
                />
              </div>

              <button
                type="button"
                className={`${control} ${styles.menuButton}`}
                aria-label="Menu"
                inert={device !== "Mobile"}
                aria-expanded={sheet}
                data-demo="menu"
                onClick={() =>
                  show({
                    sheet: !sheet,
                    menu: false,
                    opened: findSection(section).pages ? section : null,
                  })
                }
              >
                <Logo drop />
                <Icon name="caret" size={12} />
              </button>
              <div className={styles.phone} inert={device !== "Mobile"}>
                <div className={styles.sheet} inert={!sheet}>
                  <MenuSheet
                    shown={sheet}
                    section={section}
                    page={page}
                    opened={opened}
                    organisation={organisation}
                    menuShown={menu && device === "Mobile"}
                    onGo={goFromSheet}
                    onOpen={opened => show({ opened, menu: false })}
                    onMenu={menu => show({ menu })}
                    onOrganisation={name => act({ do: "organisation", name })}
                  />
                </div>
              </div>

              <div className={styles.top}>
                <TopBar section={label} page={page} />
              </div>

              <div
                ref={area}
                className={styles.area}
                onPointerDown={() => (menu || over) && show({ menu: false, over: false })}
              >
                <Pages section={section} page={page} still={still} onGo={go} onMove={shuffle} />
              </div>
            </div>
          </div>
        </div>

        <Cursor {...demo.cursor} hidden={!demo.running} />
        <p className={styles.news} aria-live="polite">
          {demo.taken ? [label, page].filter(Boolean).join(", ") : ""}
        </p>
      </SourceUI>
    </Stage>
  );
}
