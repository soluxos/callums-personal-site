"use client";

import { useEffect, useRef } from "react";
import { scatter } from "./Flurry";

const FRAMES = 24;
const CELL = 104;
const ROASTED = 3.2;

/**
 * Where the beans go, for a scene this size: in from the farm, once round the roaster, and out to
 * the bag. Everything else in the scene is laid out from the same numbers.
 */
export function course(width, height) {
  if (width < 640) {
    const unit = Math.min(width / 343, height / 560);
    const [x, y, radius] = [width / 2, height * 0.5, 73 * unit];
    const low = y + radius;
    return {
      unit: unit * 0.68,
      drum: { x, y, radius },
      band: 46 * unit,
      before: `M${-60 * unit} ${height * 0.235}C${width * 0.2} ${height * 0.235} ${width * 0.02} ${low} ${width * 0.3} ${low}L${x} ${low}`,
      after: `M${x} ${low}C${width * 1.02} ${low} ${width * 1.0} ${height * 0.865} ${x} ${height * 0.865}`,
    };
  }
  const unit = Math.min(1.15, Math.max(0.6, Math.min(width / 1240, height / 540)));
  const band = 84 * unit;
  const radius = Math.min(height * 0.265, width / 6 - band / 2 - 26 * unit);
  const low = height * 0.76;
  const [x, y] = [width / 2, low - radius];
  return {
    unit,
    drum: { x, y, radius },
    band,
    before: `M${-80 * unit} ${height * 0.87}C${width * 0.16} ${height * 0.87} ${width * 0.26} ${low} ${x} ${low}`,
    after: `M${x} ${low}C${width * 0.64} ${low} ${width * 0.72} ${height * 0.8} ${width * 0.845} ${height * 0.78}`,
  };
}

/** Points along the course, evenly spaced, with which way it's heading at each. */
function survey({ before, after, drum }) {
  const points = [];
  const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const follow = path => {
    line.setAttribute("d", path);
    const length = line.getTotalLength();
    for (let at = 0; at < length; at += 4) points.push(line.getPointAtLength(at));
    return points.length;
  };
  const start = follow(before);
  const round = Math.round((Math.PI * 2 * drum.radius) / 4);
  for (let at = 0; at < round; at++) {
    const angle = Math.PI / 2 - (at / round) * Math.PI * 2;
    points.push({
      x: drum.x + Math.cos(angle) * drum.radius,
      y: drum.y + Math.sin(angle) * drum.radius,
    });
  }
  const end = points.length;
  follow(after);
  const heading = points.map((point, at) => {
    const next = points[Math.min(points.length - 1, at + 3)];
    const last = points[Math.max(0, at - 3)];
    return Math.atan2(next.y - last.y, next.x - last.x);
  });
  return { points, heading, start, end };
}

/** A river of beans that never stops. How dark one is depends only on how far along it has got. */
export default function River({ mode, onCourse }) {
  const canvas = useRef(null);
  const state = useRef({ beans: [], pointer: null, time: 0 });
  const running = useRef(mode);

  useEffect(() => {
    running.current = mode;
    state.current.wake?.();
  }, [mode]);

  useEffect(() => {
    const node = canvas.current;
    const paint = node.getContext("2d");
    const river = state.current;
    const sheet = new window.Image();
    let request = 0;
    let last;

    const lay = () => {
      const [width, height] = [node.clientWidth, node.clientHeight];
      if (!width || !height) return;
      const density = Math.min(2, window.devicePixelRatio);
      node.width = width * density;
      node.height = height * density;
      const way = course(width, height);
      onCourse(way);
      Object.assign(river, survey(way), { density, width, height, unit: way.unit, band: way.band });
      const random = scatter(11);
      const long = 45 * way.unit;
      const count = Math.round((river.points.length * 4 * way.band) / (long * long * 0.29));
      river.long = long;
      river.beans = Array.from({ length: count }, (_, at) => {
        // Spread evenly along, then shaken, so there are no holes in it.
        const across = random() + random() - 1;
        return {
          at: (((at * 0.618034) % 1) * 0.996 + random() * 0.004) * river.points.length,
          across: across * 0.62,
          size: 0.86 + random() * 0.26,
          pace: 0.94 + random() * 0.12,
          frame: random() * FRAMES,
          tilt: (random() - 0.5) * 1.5,
          bob: random() * 6.3,
          x: 0,
          y: 0,
          dx: 0,
          dy: 0,
        };
      });
      draw(0);
    };

    const one = (bean, passed) => {
      const { points, heading, start, end, band, unit, pointer } = river;
      const length = points.length;
      bean.at = (bean.at + passed * 0.0165 * unit * bean.pace) % length;
      const place = Math.floor(bean.at);
      const point = points[place];
      const next = points[Math.min(length - 1, place + 1)];
      const part = bean.at - place;
      const angle = heading[place];
      const off = bean.across * band + Math.sin(river.time * 0.0011 + bean.bob) * 2.5 * unit;
      const x = point.x + (next.x - point.x) * part - Math.sin(angle) * off;
      const y = point.y + (next.y - point.y) * part + Math.cos(angle) * off;

      if (passed) {
        if (pointer) {
          const [gapX, gapY] = [x + bean.x - pointer.x, y + bean.y - pointer.y];
          const far = Math.hypot(gapX, gapY) || 1;
          const reach = 84 * unit + 14;
          if (far < reach) {
            const push = ((1 - far / reach) * passed * 0.09) / far;
            bean.dx += gapX * push;
            bean.dy += gapY * push;
          }
        }
        const beats = passed / 16.7;
        bean.dx = (bean.dx - bean.x * 0.016 * beats) * Math.pow(0.88, beats);
        bean.dy = (bean.dy - bean.y * 0.016 * beats) * Math.pow(0.88, beats);
        bean.x += bean.dx * beats;
        bean.y += bean.dy * beats;
      }

      const heat = Math.min(1, Math.max(0, (bean.at - start * 0.9) / (end - start * 0.9)));
      const roast = heat * heat * (3 - 2 * heat) * ROASTED;
      const level = Math.floor(roast);
      const size = river.long * bean.size;
      const frame =
        Math.floor(bean.frame + (bean.at * 4 * FRAMES) / (river.long * 2.5) + bean.x * 0.2) %
        FRAMES;
      paint.save();
      paint.translate(x + bean.x, y + bean.y);
      paint.globalAlpha = 0.32;
      paint.drawImage(river.shade, -size * 0.5, -size * 0.36, size * 1.1, size * 1.1);
      paint.globalAlpha = 1;
      // Long side across the current, the way anything rolls.
      paint.rotate(angle + Math.PI / 2 + bean.tilt);
      const stamp = row =>
        paint.drawImage(
          sheet,
          ((frame + FRAMES) % FRAMES) * CELL,
          row * CELL,
          CELL,
          CELL,
          -size / 2,
          -size / 2,
          size,
          size
        );
      stamp(level);
      if (roast > level) {
        paint.globalAlpha = roast - level;
        stamp(level + 1);
      }
      paint.restore();
    };

    const draw = passed => {
      if (!sheet.complete || !river.beans.length) return;
      river.time += passed;
      paint.setTransform(river.density, 0, 0, river.density, 0, 0);
      paint.clearRect(0, 0, river.width, river.height);
      // What comes out of the roaster passes in front of what's going in.
      const top = (river.start + river.end) / 2;
      const later = [];
      for (const bean of river.beans) {
        if (bean.at < top) one(bean, passed);
        else later.push(bean);
      }
      for (const bean of later) one(bean, passed);
    };

    const tick = now => {
      draw(Math.min(48, now - (last ?? now)));
      last = now;
      request = requestAnimationFrame(tick);
    };
    river.wake = () => {
      cancelAnimationFrame(request);
      last = undefined;
      if (running.current === "play" || running.current === "rest") {
        request = requestAnimationFrame(tick);
      }
    };

    river.shade = document.createElement("canvas");
    river.shade.width = river.shade.height = 64;
    const soft = river.shade.getContext("2d");
    const blur = soft.createRadialGradient(32, 32, 6, 32, 32, 32);
    blur.addColorStop(0, "rgb(20 10 4 / 1)");
    blur.addColorStop(1, "rgb(20 10 4 / 0)");
    soft.fillStyle = blur;
    soft.fillRect(0, 0, 64, 64);

    const point = event => {
      if (event.pointerType === "touch") return;
      const { left, top } = node.getBoundingClientRect();
      river.pointer = { x: event.clientX - left, y: event.clientY - top };
    };
    window.addEventListener("pointermove", point, { passive: true });
    const observer = new ResizeObserver(lay);
    observer.observe(node);
    sheet.onload = () => draw(0);
    sheet.src = "/images/work/union-roasted/rolling.webp";
    river.wake();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("pointermove", point);
    };
  }, [onCourse]);

  return <canvas ref={canvas} aria-hidden="true" />;
}
