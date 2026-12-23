import { useEffect, useRef } from "react";

const LAP = 4000;
const REGULAR = 500;
const HEAVIEST = 900;

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const ease = t => t * t * (3 - 2 * t);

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
function measure({ scene, cursor, name, about, letters }) {
  for (const letter of letters) letter.style.fontWeight = "";
  const width = scene.offsetWidth;
  const em = parseFloat(getComputedStyle(letters[0]).fontSize);
  const home = { x: cursor.offsetLeft, y: cursor.offsetTop };
  const middles = letters.map(letter => ({
    x: letter.offsetLeft + letter.offsetWidth / 2,
    y: letter.offsetTop + letter.offsetHeight / 2,
  }));
  const edge = home.x < width / 2 ? home.x : 20;
  const drop = 0.52 * parseFloat(getComputedStyle(name).fontSize);
  return {
    width,
    em,
    home,
    middles,
    // The label stays inside the card, dropping under the arrow rather than going behind it, and the
    // cursor stops before the label reaches the text.
    label: { from: edge, to: width - edge - name.offsetWidth, x: name.offsetLeft, drop },
    lowest: about.offsetTop - 16 - name.offsetTop - drop - name.offsetHeight,
    // Along the bottom of one word, back through the other, and home.
    route: [
      home,
      { x: middles[4].x + 0.1 * em, y: middles[4].y + 0.5 * em },
      { x: middles[6].x + 0.1 * em, y: middles[6].y + 0.16 * em },
      { x: middles[2].x + 0.2 * em, y: middles[2].y + 0.12 * em },
      { x: middles[0].x, y: middles[0].y + 0.1 * em },
    ],
  };
}

/**
 * Flies the cursor in the intro card, and makes the letters nearest its tip heavier. It goes round
 * by itself while `mode` is "play", is yours while you point at it, and otherwise waits at home.
 * Written straight to the elements, so nothing renders.
 */
export function useCursor(ref, mode) {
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
    let ripple = null;
    let lap = 0;
    let size = null;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const x = size.home.x + tip.x.at;
      const y = size.home.y + tip.y.at;
      cursor.style.transform = `translate(${tip.x.at}px, ${tip.y.at}px) scale(${1 - press.at})`;
      const { from, to, x: offset, drop } = size.label;
      const shift = clamp(x + offset, from, to) - x - offset;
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
      const passed = Math.min(time - last, 48);
      last = time;
      const touring = state.mode === "play" && !state.pointer && !state.reading;
      const before = lap;
      lap = touring ? (lap + passed) % LAP : 0;
      // It presses once, on its way back.
      if (touring && before < LAP * 0.56 && lap >= LAP * 0.56) hit();

      const to = aim();
      // However long the last frame took, the springs only ever take small, stable steps.
      for (let left = passed / 1000; left > 0; left -= 1 / 120) {
        const dt = Math.min(left, 1 / 120);
        if (state.caught) {
          for (const axis of ["x", "y"]) {
            tip[axis].speed +=
              ((to[axis] - tip[axis].at) / (passed / 1000) - tip[axis].speed) * 0.5;
          }
        } else {
          spring(tip.x, to.x, dt, state.pointer ? 420 : 150, state.pointer ? 38 : 22);
          spring(tip.y, to.y, dt, state.pointer ? 420 : 150, state.pointer ? 38 : 22);
        }
        spring(swing, clamp(tip.x.speed * -0.028, -26, 26), dt, 190, 15);
        spring(press, state.down ? 0.1 : 0, dt, 620, 26);
      }
      if (state.caught) [tip.x.at, tip.y.at] = [to.x, to.y];

      if (ripple) {
        ripple.age += passed / 1000;
        if (ripple.age > 0.8) ripple = null;
      }

      // Once it reaches yours it stays on it, and yours is hidden, unless yours goes where it can't.
      const gap = Math.hypot(to.x - tip.x.at, to.y - tip.y.at);
      const within = state.pointer && !state.reading && state.pointer.y <= size.lowest;
      state.caught = Boolean(within && state.pointer.mouse && (state.caught || gap < 4));
      scene.toggleAttribute("data-held", state.caught);

      draw();
      const moving =
        touring ||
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
      size = card.offsetWidth ? measure(parts) : null;
      if (size) draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(card);
    document.fonts.ready.then(() => live.current && resize());

    live.current = {
      go: mode => {
        state.mode = mode;
        wake();
      },
    };
    return () => {
      live.current = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(lift);
      for (const [type, listener] of Object.entries(events)) {
        card.removeEventListener(type, listener);
      }
    };
  }, [ref]);

  useEffect(() => live.current.go(mode), [mode]);
}
