"use client";

import { use, useEffect, useRef } from "react";
import { LoadContext } from "@/components/Stage/ScenePhoto";
import { FRAMES, plan, Roaster } from "./roaster";

const CELL = 104;
const QUARTERS = 15;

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

/** What they go round in, in hundredths of its radius: two rims, the holes between them and the paddles. */
function drumLines() {
  const lines = new Path2D();
  const ring = (x, y, radius) => {
    lines.moveTo(x + radius, y);
    lines.arc(x, y, radius, 0, 7);
  };
  ring(0, 0, 107.5);
  ring(0, 0, 101.5);
  for (let at = 0; at < 24; at++) {
    const angle = (at * Math.PI) / 12;
    ring(Math.cos(angle) * 104.5, Math.sin(angle) * 104.5, 1.4);
  }
  const paddle = new Path2D("M101-3.4H93.5a3.4 3.4 0 0 0 0 6.8H101");
  for (let at = 0; at < 8; at++) lines.addPath(paddle, new DOMMatrix().rotateSelf(at * 45));
  return lines;
}

/**
 * One bean from every side, green to dark. The file has a row for each roast. This has a row for each
 * quarter of one, so that a bean is always a single picture, however far along it is.
 */
async function everyRoast() {
  const file = await fetch("/images/work/union-roasted/rolling.webp");
  const sheet = await createImageBitmap(await file.blob());
  const all = document.createElement("canvas");
  all.width = FRAMES * CELL;
  all.height = QUARTERS * CELL;
  const paint = all.getContext("2d");
  const copy = (roast, row) =>
    paint.drawImage(sheet, 0, roast * CELL, all.width, CELL, 0, row * CELL, all.width, CELL);
  for (let row = 0; row < QUARTERS; row++) {
    paint.globalAlpha = 1;
    copy(Math.floor(row / 4), row);
    paint.globalAlpha = (row % 4) / 4;
    if (row % 4) copy(Math.floor(row / 4) + 1, row);
  }
  sheet.close();
  return all;
}

/**
 * The beans, and the drum that carries them round. It's on a canvas no larger than itself, with the
 * ones inside. The ones in the air are on another over the whole scene, which is only drawn on while
 * there are any.
 *
 * beat    what the roastery is doing: see roaster.js
 * onPlan  hears where everything stands, whenever the scene changes size
 */
export default function Drum({ mode, beat, onPlan }) {
  const fire = useRef(null);
  const inside = useRef(null);
  const flying = useRef(null);
  const now = useRef({ mode, beat });
  const near = use(LoadContext) !== "later";

  useEffect(() => {
    const before = now.current.beat;
    now.current.mode = mode;
    now.current.beat = beat;
    if (beat !== before) now.current.roaster?.start(beat);
    now.current.wake?.();
  }, [mode, beat]);

  useEffect(() => {
    const [held, air, flames] = [inside.current, flying.current, fire.current];
    const [paint, sky] = [held.getContext("2d"), air.getContext("2d")];
    const state = now.current;
    const [spot, lines] = near ? [shade(), drumLines()] : [];
    let sheet = null;
    let request = 0;
    let settling = 0;
    let last;
    let density = 1;
    let still = false;
    let clear = true;
    let [width, height, left, top] = [0, 0, 0, 0];

    const lay = () => {
      [width, height] = [air.clientWidth, air.clientHeight];
      if (!width || !height) return;
      const place = plan(width, height);
      onPlan(place);
      if (!near) return;

      density = Math.min(2, window.devicePixelRatio);
      const { x, y, radius } = place.drum;
      const size = Math.ceil(radius * 2.18);
      left = Math.round(x - size / 2);
      top = Math.round(y - size / 2);
      Object.assign(held.style, { left: `${left}px`, top: `${top}px` });
      Object.assign(held.style, { width: `${size}px`, height: `${size}px` });
      held.width = held.height = size * density;
      air.width = Math.round(width * density);
      air.height = Math.round(height * density);
      clear = true;

      state.roaster = new Roaster(place);
      state.roaster.start(state.beat);
      still = false;
      cancelAnimationFrame(settling);
      const settle = () => {
        if (state.mode !== "paused" || state.roaster.settle(16)) draw();
        else settling = requestAnimationFrame(settle);
      };
      settle();
    };

    const one = (on, { x, y, size, angle, frame, roast }) => {
      const pose = ((Math.floor(frame) % FRAMES) + FRAMES) % FRAMES;
      const row = Math.min(QUARTERS - 1, Math.round(roast * 4));
      on.translate(x, y);
      on.globalAlpha = 0.34;
      on.drawImage(spot, -size * 0.54, -size * 0.42, size * 1.08, size * 1.08);
      on.globalAlpha = 1;
      on.rotate(angle);
      on.drawImage(sheet, pose * CELL, row * CELL, CELL, CELL, -size / 2, -size / 2, size, size);
      on.rotate(-angle);
      on.translate(-x, -y);
    };

    const draw = () => {
      const { roaster } = state;
      if (!roaster) return;
      if (state.mode === "still" && !still) {
        still = true;
        roaster.compose();
      }
      const { heat, place, time } = roaster;
      const beans = sheet ? roaster.beans : [];
      const { x, y, radius } = place.drum;
      paint.setTransform(density, 0, 0, density, -left * density, -top * density);
      paint.clearRect(left, top, held.width, held.height);
      let flew = false;
      for (const bean of beans) {
        if (bean.state === "in" || bean.state === "ride") one(paint, bean);
        else flew = true;
      }

      // Lit by the fire under them, and dark at the top.
      paint.save();
      paint.globalCompositeOperation = "source-atop";
      const dark = paint.createLinearGradient(0, y - radius, 0, y + radius * 0.5);
      dark.addColorStop(0, "rgb(24 8 2 / 0.4)");
      dark.addColorStop(1, "rgb(24 8 2 / 0)");
      paint.fillStyle = dark;
      paint.fillRect(left, top, held.width, y + radius * 0.5 - top);
      const glow = paint.createRadialGradient(x, y + radius, 0, x, y + radius, radius * 0.95);
      glow.addColorStop(0, `rgb(255 150 50 / ${0.4 * heat})`);
      glow.addColorStop(1, "rgb(255 120 30 / 0)");
      paint.fillStyle = glow;
      paint.fillRect(left, y, held.width, radius * 1.1);

      // Behind them all.
      paint.globalCompositeOperation = "destination-over";
      paint.translate(x, y);
      paint.rotate(roaster.turned);
      paint.scale(radius / 100, radius / 100);
      paint.lineWidth = 1.15;
      paint.strokeStyle = "#ffe9d6";
      paint.stroke(lines);
      paint.restore();

      if (flew || !clear) {
        sky.setTransform(density, 0, 0, density, 0, 0);
        sky.clearRect(0, 0, width, height);
        for (const bean of beans) if (bean.state === "air" || bean.state === "out") one(sky, bean);
        clear = !flew;
      }

      // It flickers, more the hotter it is.
      const flicker = Math.sin(time * 9) * Math.sin(time * 5.3) * 0.14;
      flames.style.opacity = (0.16 + heat * (0.94 + flicker) * 0.84).toFixed(3);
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
      const box = air.getBoundingClientRect();
      state.roaster.pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    window.addEventListener("pointermove", point, { passive: true });
    const observer = new ResizeObserver(lay);
    observer.observe(air);
    let gone = false;
    if (near) {
      everyRoast().then(all => {
        if (gone) return;
        sheet = all;
        draw();
      });
    }
    state.wake();
    return () => {
      gone = true;
      cancelAnimationFrame(request);
      cancelAnimationFrame(settling);
      observer.disconnect();
      window.removeEventListener("pointermove", point);
      state.wake = undefined;
      state.roaster = undefined;
    };
  }, [onPlan, near]);

  return (
    <>
      <div>
        <i ref={fire} />
      </div>
      <canvas ref={inside} aria-hidden="true" />
      <canvas ref={flying} aria-hidden="true" />
    </>
  );
}
