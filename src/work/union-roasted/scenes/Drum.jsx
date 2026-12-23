"use client";

import { useEffect, useRef } from "react";
import { FRAMES, plan, Roaster } from "./roaster";

const CELL = 104;

/** One soft, dark spot, for where each bean meets what's under it. */
function shade() {
  const spot = document.createElement("canvas");
  spot.width = spot.height = 64;
  const soft = spot.getContext("2d");
  const blur = soft.createRadialGradient(32, 32, 6, 32, 32, 32);
  blur.addColorStop(0, "rgb(20 8 2 / 1)");
  blur.addColorStop(1, "rgb(20 8 2 / 0)");
  soft.fillStyle = blur;
  soft.fillRect(0, 0, 64, 64);
  return spot;
}

/**
 * The beans, over the whole scene, and the drum that carries them round, which is its `children`.
 *
 * beat    what the roastery is doing: see roaster.js
 * onPlan  hears where everything stands, whenever the scene changes size
 */
export default function Drum({ mode, beat, onPlan, children }) {
  const drum = useRef(null);
  const canvas = useRef(null);
  const now = useRef({ mode, beat });

  useEffect(() => {
    const before = now.current.beat;
    now.current.mode = mode;
    now.current.beat = beat;
    if (beat !== before) now.current.roaster?.start(beat);
    now.current.wake?.();
  }, [mode, beat]);

  useEffect(() => {
    const node = canvas.current;
    const paint = node.getContext("2d");
    const spot = shade();
    const sheet = new window.Image();
    const state = now.current;
    let request = 0;
    let last;
    let density = 1;
    let still = false;

    const lay = () => {
      const [width, height] = [node.clientWidth, node.clientHeight];
      if (!width || !height) return;
      density = Math.min(2, window.devicePixelRatio);
      node.width = Math.round(width * density);
      node.height = Math.round(height * density);
      const place = plan(width, height);
      onPlan(place);
      state.roaster = new Roaster(place);
      state.roaster.start(state.beat);
      still = false;
      draw();
    };

    const one = ({ x, y, size, angle, frame, roast }) => {
      const level = Math.floor(roast);
      const pose = ((Math.floor(frame) % FRAMES) + FRAMES) % FRAMES;
      const stamp = row =>
        paint.drawImage(
          sheet,
          pose * CELL,
          row * CELL,
          CELL,
          CELL,
          -size / 2,
          -size / 2,
          size,
          size
        );
      paint.save();
      paint.translate(x, y);
      paint.globalAlpha = 0.34;
      paint.drawImage(spot, -size * 0.54, -size * 0.42, size * 1.08, size * 1.08);
      paint.globalAlpha = 1;
      paint.rotate(angle);
      stamp(level);
      if (roast > level) {
        paint.globalAlpha = roast - level;
        stamp(level + 1);
      }
      paint.restore();
    };

    const draw = () => {
      const { roaster } = state;
      if (!roaster || !sheet.complete) return;
      if (state.mode === "still" && !still) {
        still = true;
        roaster.compose();
      }
      const { beans, heat, place, time } = roaster;
      const { x, y, radius } = place.drum;
      paint.setTransform(density, 0, 0, density, 0, 0);
      paint.clearRect(0, 0, node.clientWidth, node.clientHeight);
      for (const bean of beans) if (bean.state === "in" || bean.state === "ride") one(bean);

      // Lit by the fire under them, and dark at the top.
      paint.save();
      paint.globalCompositeOperation = "source-atop";
      paint.beginPath();
      paint.arc(x, y, radius, 0, 7);
      paint.clip();
      const dark = paint.createLinearGradient(0, y - radius, 0, y + radius * 0.5);
      dark.addColorStop(0, "rgb(24 8 2 / 0.4)");
      dark.addColorStop(1, "rgb(24 8 2 / 0)");
      paint.fillStyle = dark;
      paint.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      const fire = paint.createRadialGradient(x, y + radius, 0, x, y + radius, radius * 0.95);
      fire.addColorStop(0, `rgb(255 150 50 / ${0.4 * heat})`);
      fire.addColorStop(1, "rgb(255 120 30 / 0)");
      paint.fillStyle = fire;
      paint.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      paint.restore();

      for (const bean of beans) if (bean.state === "air" || bean.state === "out") one(bean);
      drum.current.style.setProperty("--turned", `${roaster.turned.toFixed(4)}rad`);
      // It flickers, more the hotter it is.
      const flicker = Math.sin(time * 9) * Math.sin(time * 5.3) * 0.14;
      drum.current.style.setProperty("--heat", (heat * (0.94 + flicker)).toFixed(3));
    };

    const moving = () => state.mode === "play" || state.mode === "rest";
    const tick = time => {
      request = 0;
      if (!moving()) return;
      state.roaster?.advance((time - (last ?? time)) / 1000);
      last = time;
      draw();
      request = requestAnimationFrame(tick);
    };
    state.wake = () => {
      if (moving()) {
        if (request) return;
        last = undefined;
        request = requestAnimationFrame(tick);
      } else if (state.mode === "still") draw();
    };

    const point = event => {
      if (!state.roaster || event.pointerType === "touch") return;
      const { left, top } = node.getBoundingClientRect();
      state.roaster.pointer = { x: event.clientX - left, y: event.clientY - top };
    };
    window.addEventListener("pointermove", point, { passive: true });
    const observer = new ResizeObserver(lay);
    observer.observe(node);
    sheet.onload = draw;
    sheet.src = "/images/work/union-roasted/rolling.webp";
    state.wake();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("pointermove", point);
      state.wake = undefined;
      state.roaster = undefined;
    };
  }, [onPlan]);

  return (
    <>
      <div ref={drum}>{children}</div>
      <canvas ref={canvas} aria-hidden="true" />
    </>
  );
}
