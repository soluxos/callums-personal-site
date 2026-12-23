import { useEffect, useRef } from "react";

// Pixels a second, by itself.
const DRIFT = -26;
// How quickly a throw settles back to drifting.
const DRAG = 2.4;
// How far an arrow key goes.
const STEP = 420;

/**
 * Moves a strip made of two identical halves along for ever. It can be dragged and thrown, and waits
 * while it's held, pointed at or focused. The arrow keys move it too. With reduced motion, that and
 * dragging are all that does.
 */
export function useDrift(strip) {
  const state = useRef({ at: 0, speed: DRIFT, held: null, over: false });

  useEffect(() => {
    const node = strip.current;
    const live = state.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let seen = false;
    let half = node.scrollWidth / 2;

    const draw = () => {
      if (half) live.at = ((live.at % half) - half) % half;
      node.style.transform = `translate3d(${live.at}px, 0, 0)`;
    };

    const tick = now => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      frame = seen ? requestAnimationFrame(tick) : 0;
      if (live.held) return draw();
      const wanted = live.over || calm.matches ? 0 : DRIFT;
      live.speed += (wanted - live.speed) * (1 - Math.exp(-seconds * DRAG));
      live.at += live.speed * seconds;
      draw();
    };

    const wake = () => {
      if (frame || !seen) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      wake();
    });
    const resize = new ResizeObserver(() => {
      // Stays on the same photo.
      const next = node.scrollWidth / 2;
      if (half) live.at *= next / half;
      half = next;
      draw();
    });
    watch.observe(node.parentElement);
    resize.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      resize.disconnect();
    };
  }, [strip]);

  const release = event => {
    const live = state.current;
    if (!live.held) return;
    // A finger that stopped before it let go isn't throwing.
    if (event.timeStamp - live.held.time > 80) live.speed = 0;
    live.held = null;
    delete event.currentTarget.dataset.held;
  };

  return {
    onPointerEnter: event => {
      if (event.pointerType === "mouse") state.current.over = true;
    },
    onPointerLeave: () => {
      state.current.over = false;
    },
    onPointerDown: event => {
      if (event.button) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.held = "";
      state.current.held = { x: event.clientX, time: event.timeStamp };
      state.current.speed = 0;
    },
    onPointerMove: event => {
      const live = state.current;
      if (!live.held) return;
      const moved = event.clientX - live.held.x;
      const seconds = Math.max(event.timeStamp - live.held.time, 1) / 1000;
      live.at += moved;
      live.speed += (moved / seconds - live.speed) * 0.35;
      live.held = { x: event.clientX, time: event.timeStamp };
    },
    onKeyDown: event => {
      const way = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
      if (!way || event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      const live = state.current;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) live.at += way * STEP;
      // Slows down as a throw does, so this is how fast it has to start to go that far.
      else live.speed = way * STEP * DRAG;
    },
    onFocus: event => {
      if (event.currentTarget.matches(":focus-visible")) state.current.over = true;
    },
    onBlur: () => {
      state.current.over = false;
    },
    onPointerUp: release,
    onPointerCancel: release,
  };
}
