"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function useMediaQuery(query, serverValue = false) {
  return useSyncExternalStore(
    onChange => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue
  );
}

function usePageVisible() {
  return useSyncExternalStore(
    onChange => {
      document.addEventListener("visibilitychange", onChange);
      return () => document.removeEventListener("visibilitychange", onChange);
    },
    () => !document.hidden,
    () => true
  );
}

// Touch screens have no hover, so the visible card nearest the middle of the screen plays instead.
// Case studies do the same everywhere.
const centred = {
  cards: new Map(),
  current: null,
  frame: 0,
  schedule: () => {
    if (!centred.frame) centred.frame = requestAnimationFrame(centred.pick);
  },
  pick: () => {
    centred.frame = 0;
    const middle = window.innerHeight / 2;
    let nearest = null;
    let shortest = Infinity;
    for (const node of centred.cards.keys()) {
      const { top, height } = node.getBoundingClientRect();
      const distance = Math.abs(top + height / 2 - middle);
      if (distance < shortest) [nearest, shortest] = [node, distance];
    }
    if (nearest === centred.current) return;
    centred.cards.get(centred.current)?.(false);
    centred.cards.get(nearest)?.(true);
    centred.current = nearest;
  },
  add: (node, notify) => {
    if (!centred.cards.size) {
      window.addEventListener("scroll", centred.schedule, { passive: true });
      window.addEventListener("resize", centred.schedule);
    }
    centred.cards.set(node, notify);
    centred.schedule();
    return () => {
      centred.cards.delete(node);
      notify(false);
      if (centred.current === node) centred.current = null;
      if (centred.cards.size) return centred.schedule();
      window.removeEventListener("scroll", centred.schedule);
      window.removeEventListener("resize", centred.schedule);
    };
  },
};

// On the homepage, cards perform one at a time, in reading order, so there's always something going on
// and never two things at once. It waits while someone is busy with a card of their own.
const TURN = 4400;
const turns = {
  cards: new Map(),
  current: null,
  last: null,
  timer: 0,
  busy: false,
  next: () => {
    turns.cards.get(turns.current)?.(false);
    turns.current = null;
    const waiting = [...turns.cards.keys()]
      .map(node => ({ node, box: node.getBoundingClientRect() }))
      .filter(({ box }) => {
        const seen = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0);
        return seen > Math.min(box.height, window.innerHeight) * 0.55;
      })
      .sort((a, b) => a.box.top - b.box.top || a.box.left - b.box.left)
      .map(({ node }) => node);
    if (!turns.busy && waiting.length) {
      const node = waiting[(waiting.indexOf(turns.last) + 1) % waiting.length];
      turns.current = turns.last = node;
      turns.cards.get(node)(true);
    }
    turns.timer = setTimeout(turns.next, turns.current ? TURN : 600);
  },
  hold: busy => {
    turns.busy = busy;
    if (!busy) return;
    turns.cards.get(turns.current)?.(false);
    turns.current = null;
  },
  add: (node, notify) => {
    turns.cards.set(node, notify);
    // Everything gets to land first.
    if (turns.cards.size === 1) turns.timer = setTimeout(turns.next, 1100);
    return () => {
      turns.cards.delete(node);
      notify(false);
      if (turns.current === node) turns.current = null;
      if (!turns.cards.size) clearTimeout(turns.timer);
    };
  },
};

/**
 * Publishes the pointer as --pointer-x and --pointer-y (-1 to 1 from the centre) on `node`, eased so
 * layers drift after it. Written straight to the element: no renders.
 */
function followPointer(node) {
  const target = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  let frame = 0;

  const tick = () => {
    now.x += (target.x - now.x) * 0.08;
    now.y += (target.y - now.y) * 0.08;
    const settled = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) < 0.002;
    node.style.setProperty("--pointer-x", now.x.toFixed(4));
    node.style.setProperty("--pointer-y", now.y.toFixed(4));
    frame = settled ? 0 : requestAnimationFrame(tick);
  };
  const aim = (x, y) => {
    target.x = x;
    target.y = y;
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const onMove = event => {
    if (event.pointerType !== "mouse") return;
    const box = node.getBoundingClientRect();
    aim(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      ((event.clientY - box.top) / box.height) * 2 - 1
    );
  };
  const onLeave = () => aim(0, 0);

  node.addEventListener("pointermove", onMove);
  node.addEventListener("pointerleave", onLeave);
  return () => {
    cancelAnimationFrame(frame);
    node.removeEventListener("pointermove", onMove);
    node.removeEventListener("pointerleave", onLeave);
  };
}

/**
 * Decides how alive an animation should be right now.
 *
 * mode: "still"  reduced motion: show the composed frame, move nothing
 *       "paused" off screen or in a hidden tab
 *       "rest"   on screen: one slow, quiet loop
 *       "play"   hovered, focused, or centred on a touch screen: the full sequence
 *
 * With `autoplay` it also plays whenever it is centred, whatever the screen. With `turns` it takes
 * turns at playing with everything else on screen that does.
 */
export function useStage({ autoplay = false, turns: takesTurns = false } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [isCentred, setIsCentred] = useState(false);
  const [isItsTurn, setIsItsTurn] = useState(false);
  const pageVisible = usePageVisible();
  const canHover = useMediaQuery("(hover: hover)", true);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if ((canHover && !autoplay) || !inView) return;
    return centred.add(ref.current, setIsCentred);
  }, [canHover, autoplay, inView]);

  useEffect(() => {
    if (!takesTurns || !canHover || !inView || !pageVisible || reduced) return;
    return turns.add(ref.current, setIsItsTurn);
  }, [takesTurns, canHover, inView, pageVisible, reduced]);

  useEffect(() => {
    if (!takesTurns || !engaged) return;
    turns.hold(true);
    return () => turns.hold(false);
  }, [takesTurns, engaged]);

  useEffect(() => {
    if (!reduced) return followPointer(ref.current);
  }, [reduced]);

  const mode = reduced
    ? "still"
    : !inView || !pageVisible
      ? "paused"
      : engaged || isCentred || isItsTurn
        ? "play"
        : "rest";

  const onPointer = event => event.pointerType === "mouse" && setEngaged(true);

  return {
    ref,
    mode,
    handlers: {
      onPointerEnter: onPointer,
      // Covers a pointer that was already here before the page hydrated.
      onPointerMove: onPointer,
      onPointerLeave: () => setEngaged(false),
      onFocus: event => event.target.matches(":focus-visible") && setEngaged(true),
      onBlur: () => setEngaged(false),
    },
  };
}
