import { useEffect, useRef } from "react";
import { beGuest, findHost } from "@/components/Stage/host";
import { sitOut } from "@/components/Stage/turns";

const LAP = 4000;
// How long it takes to get anywhere: across to the other card or back, and about on it.
const FLIGHT = { corner: 560, home: 620, words: 420 };
// How large it is once it gets there, and while it goes round the letters.
const AWAY = 0.74;
const ROAMING = 0.88;
// How far inside the other card it lets go of what it's dragging, and how long it stays home after.
const SHORT = 58;
const HOME = 1600;
const REGULAR = 500;
const HEAVIEST = 820;

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const ease = t => t * t * (3 - 2 * t);
const mix = (from, to, t) => from + (to - from) * t;

/** Moves `body` towards `to` as a spring would. `body` is { at, speed }. */
function spring(body, to, dt, stiffness, damping) {
  body.speed += ((to - body.at) * stiffness - body.speed * damping) * dt;
  body.at += body.speed * dt;
}

/** A point on a smooth loop through `points`, for t from 0 to 1. */
function along(points, t) {
  const count = points.length;
  const from = Math.floor(t * count);
  const [a, b, c, d] = [-1, 0, 1, 2].map(step => points[(from + step + count) % count]);
  const u = t * count - from;
  const blend = axis =>
    b[axis] +
    0.5 *
      u *
      (c[axis] -
        a[axis] +
        u *
          (2 * a[axis] -
            5 * b[axis] +
            4 * c[axis] -
            d[axis] +
            u * (3 * (b[axis] - c[axis]) + d[axis] - a[axis])));
  return { x: blend("x"), y: blend("y") };
}

/** Where everything is while the cursor is at home. All of it is from the card's top left. */
function measure({ scene, cursor, name, about, letters }, route) {
  for (const { style } of letters) style.fontWeight = style.width = "";
  const widths = letters.map(letter => letter.getBoundingClientRect().width);
  letters.forEach((letter, index) => (letter.style.width = `${widths[index]}px`));
  const width = scene.offsetWidth;
  const em = parseFloat(getComputedStyle(letters[0]).fontSize);
  const home = { x: cursor.offsetLeft, y: cursor.offsetTop };
  const middles = letters.map(letter => ({
    x: letter.offsetLeft + letter.offsetWidth / 2,
    y: letter.offsetTop + letter.offsetHeight / 2,
  }));
  // The same distance in as the text.
  const edge = about.offsetLeft;
  const drop = 0.52 * parseFloat(getComputedStyle(name).fontSize);
  return {
    width,
    height: scene.offsetHeight,
    // How far across the page it can go, from here.
    page: document.documentElement.clientWidth - scene.getBoundingClientRect().left - 16,
    em,
    home,
    middles,
    // The label stays inside the card, dropping under the arrow rather than going behind it, and the
    // cursor stops before the label reaches the text.
    label: {
      from: edge,
      to: width - edge - name.offsetWidth,
      x: name.offsetLeft,
      width: name.offsetWidth,
      drop,
    },
    lowest: about.offsetTop - 16 - name.offsetTop - drop - name.offsetHeight,
    route: [
      home,
      ...route.map(([letter, x, y]) => ({
        x: middles[letter].x + x * em,
        y: middles[letter].y + y * em,
      })),
    ],
  };
}

/**
 * Flies the cursor in the intro card, and makes the letters nearest its tip heavier. While `mode` is
 * "play" it visits another card, or goes round the letters if it can't, and then calls `onLap`. It's
 * yours while you point at it, and otherwise waits at home. Written straight to the elements, so
 * nothing renders.
 *
 * `route` is the way round the letters: [which letter, how far from its middle, in ems]. Define it
 * outside the component.
 */
export function useCursor(ref, { mode, route, onLap }) {
  const live = useRef(null);

  useEffect(() => {
    const card = ref.current;
    const part = name => card.querySelector(`[data-part="${name}"]`);
    const parts = {
      scene: part("scene"),
      cursor: part("cursor"),
      name: part("name"),
      about: part("about"),
      letters: [...card.querySelectorAll('[data-part="letter"]')],
    };
    const { scene, cursor, name, letters } = parts;

    const still = () => ({ at: 0, speed: 0 });
    // From home, so that a change of size doesn't send it flying.
    const tip = { x: still(), y: still() };
    const swing = still();
    const press = still();
    const state = { mode: "rest", pointer: null, reading: false, caught: false, down: false };
    let visit = null;
    let back = -Infinity;
    let ripple = null;
    let lap = 0;
    let size = null;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const x = size.home.x + tip.x.at;
      const y = size.home.y + tip.y.at;
      // It gets smaller as it leaves, to the size of a cursor someone is working with.
      const beyond = Math.max(-x, x - size.width, -y, y - size.height) / (0.6 * size.width);
      const out = ease(clamp(beyond, 0, 1));
      // And a little smaller about the letters, so that they can still be read.
      const roam = ease(clamp(Math.hypot(tip.x.at, tip.y.at) / (0.8 * size.em), 0, 1));
      const scale = mix(mix(1, ROAMING, roam), AWAY, out);
      card.toggleAttribute("data-out", out > 0 || Boolean(visit));
      cursor.style.transform = `translate(${tip.x.at}px, ${tip.y.at}px) scale(${scale * (1 - press.at)})`;
      const { from, to, x: offset, width, drop } = size.label;
      const left = x + offset * scale;
      const room = visit?.target === "home" ? size.page : (visit?.room ?? size.page);
      const end = mix(to, Math.min(size.page, room) - width * scale, out);
      const shift = (clamp(left, Math.min(from, end), end) - left) / scale;
      const under = drop * ease(clamp(-shift / drop, 0, 1));
      name.style.transform = `translate(${shift + swing.at}px, ${under}px) rotate(${swing.at * 0.16}deg)`;
      letters.forEach((letter, index) => {
        const { x: left, y: top } = size.middles[index];
        const away = Math.hypot(left - x, top - y) / size.em;
        const near = Math.max(0, Math.exp(-((away / 0.62) ** 2)) - 0.1) / 0.9;
        const wave = ripple
          ? Math.exp(-(((away - ripple.age * 3.4) / 0.4) ** 2)) * Math.max(0, 1 - ripple.age * 1.3)
          : 0;
        const weight = REGULAR + (HEAVIEST - REGULAR) * Math.min(1, near + wave);
        letter.style.fontWeight = Math.round(weight);
      });
    };

    /** Where something on the other card is, from home. */
    const placeOf = {
      home: () => ({ x: 0, y: 0 }),
      // It stays on the card, and lets the last of the page open without it.
      corner: () => {
        const edge = findHost().card.getBoundingClientRect();
        visit.room = edge.right - card.getBoundingClientRect().left - 16;
        return offset(findHost().corner, ({ right, bottom }) => [
          Math.min(right, edge.right - SHORT),
          Math.min(bottom, edge.bottom - SHORT),
        ]);
      },
      // Just past the last of them, where someone typing would leave it.
      words: () =>
        offset(findHost().words, ({ right, bottom, height }) => [right + 6, bottom - 0.3 * height]),
    };
    const offset = (node, pick) => {
      const own = card.getBoundingClientRect();
      const [x, y] = pick(node.getBoundingClientRect());
      return { x: x - own.left - size.home.x, y: y - own.top - size.home.y };
    };

    /** Whether there's another card to go to, all of it in view and not busy. */
    const canVisit = () => {
      const host = findHost();
      if (!host?.corner || !host.resting) return false;
      const box = host.corner.getBoundingClientRect();
      const top = Math.min(box.top, card.getBoundingClientRect().top + size.home.y);
      const deepest = host.card.getBoundingClientRect().bottom;
      return top > 0 && box.bottom < innerHeight - 24 && deepest < innerHeight + 160;
    };

    const setOff = (target, time, more) => {
      const from = { x: tip.x.at, y: tip.y.at };
      visit = { ...visit, ...more, target, takes: FLIGHT[target], since: time, from };
    };

    /** Someone is pointing at the other card. Returns whether it's going to come. */
    const come = () => {
      const now = performance.now();
      if (!size || state.pointer || state.mode === "still" || state.mode === "paused") return false;
      if (visit || now - back < HOME) return true;
      if (!canVisit()) return false;
      setOff("corner", now, { invited: true });
      wake();
      return true;
    };

    /** Moves the visit on, and returns where that puts the cursor. */
    const follow = time => {
      const host = findHost();
      const changed = visit.invited && !visit.started && !host?.wanted;
      if ((!host?.corner || changed) && visit.target !== "home") setOff("home", time);
      const there = time - visit.since > visit.takes && visit.gap < 3;

      if (visit.target !== "home") {
        if (!visit.started && there) {
          // A moment to be seen to take hold of it.
          state.down = true;
          visit.holding ??= time;
          if (time - visit.holding > 90) {
            host.start();
            sitOut(host.card);
            visit.started = true;
          }
        } else if (visit.started && !host.resting && host.step !== visit.step) {
          visit.step = host.step;
          state.down = host.during("drags");
          if (host.during("clicks")) hit();
          const next = host.during("leaves") ? "home" : host.during("writes") ? "words" : "corner";
          if (next !== visit.target) setOff(next, time);
        }
      } else if (there) {
        visit = null;
        back = time;
        onLap();
        return placeOf.home();
      }

      const to = placeOf[visit.target]();
      const t = clamp((time - visit.since) / visit.takes, 0, 1);
      // In an arc, as a hand would.
      const far = Math.hypot(to.x - visit.from.x, to.y - visit.from.y);
      const rise = Math.sin(Math.PI * t) * -0.05 * far;
      return {
        x: mix(visit.from.x, to.x, ease(t)),
        y: mix(visit.from.y, to.y, ease(t)) + rise,
      };
    };

    /** Where it's going, from home. */
    const aim = () => {
      const { pointer, reading } = state;
      if (pointer && !reading) {
        return {
          x: clamp(pointer.x, 0, size.width) - size.home.x,
          y: Math.min(pointer.y, size.lowest) - size.home.y,
        };
      }
      if (state.mode !== "play" || reading) return { x: 0, y: 0 };
      const { x, y } = along(size.route, ease(lap / LAP) % 1);
      return { x: x - size.home.x, y: y - size.home.y };
    };

    const tick = time => {
      frame = 0;
      // There's no card to be on, because the page has gone. It starts again if there's ever one to measure.
      if (!size) return;
      const passed = Math.min(time - last, 48);
      last = time;
      if (state.pointer) visit = null;
      const touring = state.mode === "play" && !state.pointer && !state.reading && !visit;
      const before = lap;
      lap = touring ? (lap + passed) % LAP : 0;
      if (lap < before && touring) onLap();
      // It presses once, on its way back.
      if (touring && before < LAP * 0.56 && lap >= LAP * 0.56) hit();

      const to = visit ? follow(time) : aim();
      const held = visit?.target === "corner" && visit.started && findHost()?.during("drags");
      const glued = state.caught || held;
      const stiffness = state.pointer ? [420, 38] : visit ? [520, 44] : [150, 22];
      // However long the last frame took, the springs only ever take small, stable steps.
      for (let left = passed / 1000; left > 0; left -= 1 / 120) {
        const dt = Math.min(left, 1 / 120);
        if (glued) {
          for (const axis of ["x", "y"]) {
            tip[axis].speed +=
              ((to[axis] - tip[axis].at) / (passed / 1000) - tip[axis].speed) * 0.5;
          }
        } else {
          for (const axis of ["x", "y"]) spring(tip[axis], to[axis], dt, ...stiffness);
        }
        spring(swing, clamp(tip.x.speed * -0.028, -26, 26), dt, 190, 15);
        spring(press, state.down ? 0.1 : 0, dt, 620, 26);
      }
      if (glued) [tip.x.at, tip.y.at] = [to.x, to.y];

      if (ripple) {
        ripple.age += passed / 1000;
        if (ripple.age > 0.8) ripple = null;
      }

      // Once it reaches yours it stays on it, and yours is hidden, unless yours goes where it can't.
      const gap = Math.hypot(to.x - tip.x.at, to.y - tip.y.at);
      if (visit) visit.gap = gap;
      const within = state.pointer && !state.reading && state.pointer.y <= size.lowest;
      state.caught = Boolean(within && state.pointer.mouse && (state.caught || gap < 4));
      scene.toggleAttribute("data-held", state.caught);

      draw();
      const moving =
        touring ||
        visit ||
        ripple ||
        gap > 0.1 ||
        [tip.x, tip.y, swing].some(({ speed }) => Math.abs(speed) > 0.5) ||
        Math.abs(press.speed) > 0.01 ||
        Math.abs(swing.at) > 0.05;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (frame || !size || state.mode === "still") return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    let lift = 0;
    const hit = () => {
      state.down = true;
      ripple = { age: 0 };
      clearTimeout(lift);
      lift = setTimeout(() => {
        state.down = false;
        wake();
      }, 130);
    };

    const point = event => {
      const box = card.getBoundingClientRect();
      const mouse = event.pointerType === "mouse";
      state.pointer = { x: event.clientX - box.left, y: event.clientY - box.top, mouse };
      state.reading = parts.about.contains(event.target);
      if (event.type === "pointerdown" && !state.reading) hit();
      wake();
    };
    const letGo = event => {
      if (event.type === "pointerup" && event.pointerType === "mouse") return;
      state.pointer = null;
      state.reading = false;
      wake();
    };
    const events = {
      pointerdown: point,
      pointermove: point,
      pointerup: letGo,
      pointercancel: letGo,
      pointerleave: letGo,
    };
    for (const [type, listener] of Object.entries(events)) card.addEventListener(type, listener);

    const resize = () => {
      size = card.offsetWidth ? measure(parts, route) : null;
      if (!size) return;
      // The other card may have gone somewhere else, or out of view.
      if (visit && visit.target !== "home") {
        state.down = false;
        setOff("home", performance.now());
      }
      draw();
      wake();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(card);
    document.fonts.ready.then(() => live.current && resize());

    live.current = {
      go: mode => {
        state.mode = mode;
        if (mode === "play" && !visit && !state.pointer && size && canVisit()) {
          setOff("corner", performance.now());
        }
        // It finishes what it has started, unless there's nobody to see it.
        const busy = visit && (visit.started || findHost()?.wanted);
        if (visit && visit.target !== "home" && mode !== "play" && !(mode === "rest" && busy)) {
          state.down = false;
          setOff("home", performance.now());
        }
        wake();
      },
    };
    const isInView = () => {
      const { top, bottom } = cursor.getBoundingClientRect();
      return bottom > 64 && top < innerHeight;
    };
    const leave = beGuest({ come, isInView });
    return () => {
      leave();
      live.current = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(lift);
      for (const [type, listener] of Object.entries(events)) {
        card.removeEventListener(type, listener);
      }
    };
  }, [ref, route, onLap]);

  useEffect(() => live.current.go(mode), [mode]);
}
