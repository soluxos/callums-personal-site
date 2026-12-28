"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The navigation's demonstration of itself. Each beat is a small, complete action on the same
 * controls a visitor would use, found by what they are so it works at any size. The last beat leaves
 * everything as the first one found it, so it can go round for ever.
 */
const WIDE = [
  // Pop a sub-menu out beside the section you're in, and go straight to a page in it.
  async ({ point, press, wait, act, hover, done }) => {
    await point("[data-section='assets']", { x: 0.42 }, () => act.show({ peek: "assets" }));
    await wait(650);
    await point("[data-popout='assets'] [data-page='assets/Assets']", { x: 0.4 }, () =>
      hover("Assets")
    );
    await wait(160);
    await press();
    act.go("assets", "Assets");
    hover(null);
    done();
    await wait(2300);
  },
  // Move inside the nested list.
  async ({ point, press, wait, act, hover, done }) => {
    await point("li [data-page='assets/Workflow']", { x: 0.5 }, () => hover("Workflow"));
    await press();
    act.go("assets", "Workflow");
    hover(null);
    done();
    await wait(1500);
  },
  // Fold it down to icons. The page takes the room.
  async ({ point, press, wait, act, hover, done }) => {
    await point("[data-demo='collapse']", { x: 0.16 }, () => hover("collapse"));
    await press();
    act.collapse(true);
    hover(null);
    done();
    await wait(1000);
  },
  // A name for anything without a sub-menu, and a sub-menu for anything with one.
  async ({ point, press, wait, act, hover, done }) => {
    await point("[data-section='codebases']", { x: 0.1 }, () => act.show({ peek: "codebases" }));
    await wait(750);
    await point("[data-section='dashboard']", { x: 0.1 }, () => act.show({ peek: "dashboard" }));
    await wait(420);
    await point("[data-popout='dashboard'] [data-page='dashboard/General']", { x: 0.4 }, () =>
      hover("General")
    );
    await press();
    act.go("dashboard", "General");
    hover(null);
    done();
    await wait(1900);
  },
  async ({ point, press, wait, act, hover, done }) => {
    await point("[data-demo='collapse']", { x: 0.1 }, () => hover("collapse"));
    await press();
    act.collapse(false);
    hover(null);
    done();
    await wait(900);
  },
  // Another brand, from the same account.
  async ({ point, press, wait, act, hover, done }) => {
    await point("[data-demo='organisation']", { x: 0.5 }, () => hover("organisation"));
    await press();
    act.show({ menu: true });
    hover(null);
    await wait(500);
    await point("[data-org='Technology Publications']", { x: 0.6 }, () =>
      hover("Technology Publications")
    );
    await press();
    act.act({ do: "organisation", name: "Technology Publications" });
    hover(null);
    done();
    await wait(1200);
  },
  async ({ point, press, wait, act, hover, done }) => {
    await press();
    act.show({ menu: true });
    await wait(400);
    await point("[data-org='The Signal']", { x: 0.5 }, () => hover("The Signal"));
    await press();
    act.act({ do: "organisation", name: "The Signal" });
    hover(null);
    done();
    await wait(500);
  },
  async ({ point, press, wait, act, done }) => {
    await point("[data-section='sites']", { x: 0.4 }, () => act.show({ peek: "sites" }));
    await press();
    act.go("sites");
    done();
    await wait(1200);
  },
  // The same navigation on a tablet: folded away, and over the page when it's wanted.
  async ({ point, press, wait, act, done }) => {
    await point("[data-choice='Tablet']");
    await press();
    act.setDevice("Tablet");
    done();
    await wait(1600);
  },
  async ({ point, press, wait, act, hover, done }) => {
    await point("[data-demo='collapse']", { x: 0.1 });
    await press();
    act.collapse(false);
    await wait(900);
    await point("[data-section='insights']", { x: 0.4 }, () => act.show({ peek: "insights" }));
    await press();
    act.go("insights");
    hover(null);
    done();
    await wait(1700);
  },
  // And on a phone, behind a menu button.
  async ({ point, press, wait, act, done }) => {
    await point("[data-choice='Mobile']");
    await press();
    act.setDevice("Mobile");
    done();
    await wait(1500);
  },
  ({ browse }) => browse("assets", "Assets"),
  ({ browse }) => browse("sites"),
  async ({ point, press, wait, act, done }) => {
    await point("[data-choice='Desktop']");
    await press();
    act.setDevice("Desktop");
    done();
    await wait(1700);
  },
];

const NARROW = [
  ({ browse }) => browse("assets", "Assets"),
  ({ browse }) => browse("dashboard", "General"),
  ({ browse }) => browse("insights"),
  ({ browse }) => browse("sites"),
];

export function useDemo({ stage, mode, narrow, act }) {
  const [cursor, setCursor] = useState(null);
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(null);
  // A visiting pointer pauses it. Using anything ends it for good.
  const [visited, setVisited] = useState(false);
  const [taken, setTaken] = useState(false);
  const running = mode === "play" && !visited && !taken && narrow !== null;

  const beat = useRef(0);
  const actions = useRef(act);
  useEffect(() => {
    actions.current = act;
  });

  useEffect(() => {
    if (!running) return;
    const beats = narrow ? NARROW : WIDE;
    const stop = new AbortController();
    const live = name => value => actions.current[name](value);
    const act = {
      go: (section, page) => actions.current.go(section, page),
      show: live("show"),
      setDevice: live("setDevice"),
      collapse: live("collapse"),
      act: live("act"),
    };
    const done = () => {
      beat.current += 1;
    };

    const wait = ms =>
      new Promise((resolve, reject) => {
        if (stop.signal.aborted) return reject(stop.signal.reason);
        const timer = setTimeout(resolve, ms);
        stop.signal.addEventListener("abort", () => {
          clearTimeout(timer);
          reject(stop.signal.reason);
        });
      });

    // What the cursor is on answers it, just as it would a real one.
    let under = null;
    const leave = () => {
      under?.removeAttribute("data-hover");
      under?.removeAttribute("data-pressed");
      under = null;
    };

    const point = async (selector, { x = 0.5, y = 0.5 } = {}, onNear) => {
      const shown = [...stage.current.querySelectorAll(selector)].find(
        node => !node.closest("[inert]") && getComputedStyle(node).visibility !== "hidden"
      );
      const frame = stage.current.getBoundingClientRect();
      const box = shown?.getBoundingClientRect();
      if (!box) return;
      setCursor({
        x: `${box.left - frame.left + box.width * x}px`,
        y: `${box.top - frame.top + box.height * y}px`,
      });
      leave();
      await wait(560);
      under = shown;
      // Rows show for themselves that they're being pointed at.
      if (onNear) onNear();
      else shown.setAttribute("data-hover", "");
      await wait(280);
    };

    const press = async () => {
      setPressed(true);
      under?.setAttribute("data-pressed", "");
      await wait(140);
      under?.removeAttribute("data-pressed");
      setPressed(false);
    };

    /** On a phone: open the menu, open a section, choose a page. */
    const browse = async (section, page) => {
      await point("[data-demo='menu']");
      await press();
      act.show({ sheet: true, menu: false, opened: null });
      await wait(800);
      await point(`[data-sheet] [data-section='${section}']`, { x: 0.4 });
      await press();
      if (page) {
        act.show({ opened: section });
        await wait(700);
        await point(`[data-sheet] [data-page='${section}/${page}']`, { x: 0.35 });
        await press();
      }
      act.go(section, page);
      done();
      await wait(1900);
    };

    const run = async () => {
      await wait(1000);
      const tools = { point, press, browse, wait, act, done, hover: setHovered };
      for (;;) await beats[beat.current % beats.length](tools);
    };
    // Interrupted: let go of everything, and pick up from the start of this beat next time.
    run().catch(() => {
      leave();
      setPressed(false);
      setHovered(null);
      actions.current.show({ peek: null, menu: false });
    });
    return () => stop.abort();
  }, [running, narrow, stage]);

  return {
    running,
    taken,
    hovered,
    cursor: { ...(cursor ?? { x: "62cqi", y: "62cqb" }), pressed },
    handlers: {
      onPointerMove: event => event.pointerType === "mouse" && setVisited(true),
      onPointerLeave: () => setVisited(false),
      onPointerDownCapture: () => setTaken(true),
      onKeyDownCapture: () => setTaken(true),
      onFocusCapture: event => event.target.matches(":focus-visible") && setTaken(true),
    },
  };
}
