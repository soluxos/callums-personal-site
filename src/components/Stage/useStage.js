"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { finish, hold, join } from "./turns";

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
// Case studies do the same everywhere. Two side by side are as near as each other, so they take turns.
const LEVEL = 8;
const centred = {
  cards: new Map(),
  current: null,
  frame: 0,
  schedule: () => {
    if (!centred.frame) centred.frame = requestAnimationFrame(centred.pick);
  },
  /** Whatever is nearest the middle, in the order it's on the page: more than one, if they're level. */
  nearest: () => {
    const middle = window.innerHeight / 2;
    const all = [...centred.cards.keys()].map(node => {
      const { top, left, height } = node.getBoundingClientRect();
      return { node, left, distance: Math.abs(top + height / 2 - middle) };
    });
    const shortest = Math.min(...all.map(({ distance }) => distance));
    return all
      .filter(({ distance }) => distance - shortest < LEVEL)
      .sort((a, b) => a.left - b.left)
      .map(({ node }) => node);
  },
  give: node => {
    if (node === centred.current) return;
    centred.cards.get(centred.current)?.(false);
    centred.cards.get(node)?.(true);
    centred.current = node;
  },
  pick: () => {
    centred.frame = 0;
    const nearest = centred.nearest();
    if (!nearest.includes(centred.current)) centred.give(nearest[0] ?? null);
  },
  /** `node` has come to the end. Returns whether there was anything beside it to hand over to. */
  pass: node => {
    const nearest = centred.nearest();
    if (node !== centred.current || nearest.length < 2) return false;
    centred.give(nearest[(nearest.indexOf(node) + 1) % nearest.length]);
    return true;
  },
  /** Someone has picked `node` themselves, so the one beside it waits. */
  claim: node => {
    if (centred.cards.has(node) && centred.nearest().includes(node)) centred.give(node);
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

/**
 * Publishes the pointer as --pointer-x and --pointer-y (-1 to 1 from the centre) on `node`, eased so
 * layers drift after it. Written straight to the element: no renders. On a touch screen they follow how far up
 * the screen it is, so the layers drift as the page moves.
 */
function followPointer(node, canHover) {
  // From wherever it was left the last time it was on screen.
  const left = axis => parseFloat(node.style.getPropertyValue(`--pointer-${axis}`)) || 0;
  const target = { x: 0, y: 0 };
  const now = { x: left("x"), y: left("y") };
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
    if (event.pointerType !== "mouse" || !canHover) return;
    const box = node.getBoundingClientRect();
    aim(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      ((event.clientY - box.top) / box.height) * 2 - 1
    );
  };
  const onLeave = () => canHover && aim(0, 0);
  const onScroll = () => {
    const { top, height } = node.getBoundingClientRect();
    const middle = window.innerHeight / 2;
    const down = Math.max(-1, Math.min(1, (top + height / 2 - middle) / middle));
    aim(-down, down);
  };

  if (!canHover) {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  node.addEventListener("pointermove", onMove);
  node.addEventListener("pointerleave", onLeave);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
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
 * turns at playing with everything else on screen that does. `onLap` goes in LapContext, so that its
 * loop can say when a turn is over. `near` is for LoadContext, so its pictures know when to load. `lifted` is
 * whether it should look the way it does with a pointer over it, on a screen where there's never going to be one.
 */
export function useStage({ autoplay = false, turns = false } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [near, setNear] = useState(false);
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

  // A screen away in either direction: time enough to load its pictures.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "100% 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if ((canHover && !autoplay) || !inView) return;
    return centred.add(ref.current, setIsCentred);
  }, [canHover, autoplay, inView]);

  useEffect(() => {
    if (!turns || !canHover || !inView || !pageVisible || reduced) return;
    return join(ref.current, setIsItsTurn);
  }, [turns, canHover, inView, pageVisible, reduced]);

  useEffect(() => {
    if (!turns || !engaged) return;
    hold(true);
    return () => hold(false);
  }, [turns, engaged]);

  const isEngaged = useRef(false);
  useEffect(() => {
    isEngaged.current = engaged;
    if (engaged) centred.claim(ref.current);
  }, [engaged]);

  const onLap = useCallback(
    () => finish(ref.current) || (!isEngaged.current && centred.pass(ref.current)),
    []
  );

  useEffect(() => {
    if (!reduced && inView) return followPointer(ref.current, canHover);
  }, [reduced, inView, canHover]);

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
    near,
    onLap,
    lifted: isCentred && !canHover,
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

/**
 * The same `lifted`, for something that isn't a stage: a ref for it, and whether it's across the middle of a
 * touch screen.
 */
export function useLifted() {
  const ref = useRef(null);
  const [isAcross, setIsAcross] = useState(false);
  const canHover = useMediaQuery("(hover: hover)", true);

  useEffect(() => {
    if (canHover) return;
    const observer = new IntersectionObserver(([entry]) => setIsAcross(entry.isIntersecting), {
      rootMargin: "-50% 0px",
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [canHover]);

  return [ref, isAcross && !canHover];
}
