import { bend, shape, slit, space, SQUARE } from "./cuts";

const SURFACE = "#1f4a38";
const DEEP = "#0b2018";
const LIP = "rgb(255 255 255 / 0.34)";
const LINE = "rgb(255 255 255 / 0.13)";
const HEAVY = "rgb(240 222 140 / 0.42)";
const PRINT = "rgb(240 222 140 / 0.72)";
const MAJOR = 5;

// In seconds: how long a finished cut stays open, how long it takes to close, and for its scar to fade.
const HOLD = 0.9;
const HEAL = 1.8;
const SCAR = 1.2;
const SCAR_SHOWS = 0.3;
const MOST_CUTS = 20;

const clamp = t => Math.min(1, Math.max(0, t));
const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const glide = t => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
const mix = (from, to, t) => from + (to - from) * t;

/** A smooth line through a few points, given as shares of the mat's width and height. */
function curve(points, width, height) {
  const at = i => points[Math.min(points.length - 1, Math.max(0, i))];
  const line = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < 16; k++) {
      const t = k / 16;
      const along = axis =>
        0.5 *
        (2 * b[axis] +
          (c[axis] - a[axis]) * t +
          (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * t * t +
          (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * t * t * t);
      line.push([along(0) * width, along(1) * height]);
    }
  }
  line.push([points.at(-1)[0] * width, points.at(-1)[1] * height]);
  return space(line);
}

/**
 * A cutting mat on `canvas`, and the knife over it. Cuts open, hold, and heal from the ends in.
 *
 * square  how large one of its squares is, in pixels
 */
export class Mat {
  cuts = [];
  lines = [];
  /** Where the point of the blade is, and how far off the mat it's held, from 0 to 1. */
  knife = null;
  stroke = null;
  time = 0;

  constructor(canvas, square) {
    this.canvas = canvas;
    this.g = canvas.getContext("2d");
    this.square = square;
    this.print = document.createElement("canvas");
  }

  resize(width, height) {
    if (!width || !height) return;
    const sharp = Math.min(3, window.devicePixelRatio || 1);
    this.scale = this.square / SQUARE;
    this.width = width / this.scale;
    this.height = height / this.scale;
    this.ratio = sharp * this.scale;
    for (const canvas of [this.canvas, this.print]) {
      canvas.width = Math.round(width * sharp);
      canvas.height = Math.round(height * sharp);
    }
    // Whole squares only, with an even edge round them for the numbers.
    const across = Math.floor((this.width - 1.9 * SQUARE) / SQUARE);
    const down = Math.floor((this.height - 1.9 * SQUARE) / SQUARE);
    const left = (this.width - across * SQUARE) / 2;
    const top = (this.height - down * SQUARE) / 2;
    this.area = [left, top, left + across * SQUARE, top + down * SQUARE];
    this.draft(across, down);
    this.settle();
  }

  // What's printed on it, which never changes.
  draft(across, down) {
    const g = this.print.getContext("2d");
    const [left, top, right, bottom] = this.area;
    g.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    g.fillStyle = SURFACE;
    g.fillRect(0, 0, this.width, this.height);
    for (const heavy of [false, true]) {
      g.beginPath();
      for (let n = 0; n <= across; n++) {
        if ((n % MAJOR === 0) !== heavy) continue;
        g.moveTo(left + n * SQUARE, top);
        g.lineTo(left + n * SQUARE, bottom);
      }
      for (let n = 0; n <= down; n++) {
        if ((n % MAJOR === 0) !== heavy) continue;
        g.moveTo(left, top + n * SQUARE);
        g.lineTo(right, top + n * SQUARE);
      }
      g.lineWidth = this.hair;
      g.strokeStyle = heavy ? HEAVY : LINE;
      g.stroke();
    }
    g.lineWidth = this.hair * 1.5;
    g.strokeStyle = PRINT;
    g.strokeRect(left, top, right - left, bottom - top);

    g.fillStyle = PRINT;
    g.font = `500 8px Satoshi, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const edge = SQUARE * 0.5;
    for (let n = 0; n <= across; n++) {
      const x = left + n * SQUARE;
      g.fillRect(x - this.hair / 2, top - (n % MAJOR ? 3 : 5), this.hair, n % MAJOR ? 3 : 5);
      g.fillRect(x - this.hair / 2, bottom, this.hair, n % MAJOR ? 3 : 5);
      if (n % MAJOR) continue;
      g.fillText(n, x, top - edge - 1);
      g.fillText(n, x, bottom + edge + 2);
    }
    for (let n = 0; n <= down; n++) {
      const y = top + n * SQUARE;
      g.fillRect(left - (n % MAJOR ? 3 : 5), y - this.hair / 2, n % MAJOR ? 3 : 5, this.hair);
      g.fillRect(right, y - this.hair / 2, n % MAJOR ? 3 : 5, this.hair);
      if (n % MAJOR) continue;
      g.fillText(n, left - edge - 2, y + 0.5);
      g.fillText(n, right + edge + 2, y + 0.5);
    }
  }

  // About a pixel, however large the squares are.
  get hair() {
    return 1 / this.scale;
  }

  settle() {
    const shapes = this.cuts.map(cut => cut.shape).filter(Boolean);
    this.lines = bend(shapes, this.area, MAJOR);
  }

  begin([x, y]) {
    const cut = { points: [[x, y]], shape: null, let: null };
    this.cuts = [...this.cuts.slice(1 - MOST_CUTS), cut];
    return cut;
  }

  extend(cut, points) {
    cut.points = points;
    cut.shape = shape(points);
    this.settle();
  }

  /** The blade's out, so it can start to heal. */
  release(cut) {
    if (cut && cut.let === null) cut.let = this.time;
  }

  /** Makes a cut by itself, along a few points, and says when it's done. `wait` is a pause beforehand. */
  perform(points, { wait = 0, done } = {}) {
    const line = curve(points, this.width, this.height);
    const length = line.length * 2.5;
    this.stroke = {
      line,
      done,
      cut: null,
      at: -wait,
      from: this.knife ?? { x: line[0][0] + 60, y: line[0][1] - 40, up: 1 },
      travel: this.knife ? 0.95 : 0.5,
      along: 0.55 + length / 420,
    };
  }

  /** Straight to how it looks once it's been cut. */
  finish(points) {
    const line = curve(points, this.width, this.height);
    this.cuts = [{ points: line, shape: shape(line), let: null }];
    this.knife = { x: line.at(-1)[0], y: line.at(-1)[1], up: 1 };
    this.stroke = null;
    this.settle();
  }

  move() {
    const { stroke } = this;
    const { line, from, travel, along } = stroke;
    const [startX, startY] = line[0];
    const t = stroke.at;
    if (t <= 0) {
      this.knife = { ...from, up: mix(from.up, 1, clamp(1 + t / 0.3)) };
    } else if (t < travel) {
      const f = glide(t / travel);
      // Over in a slight arc, as a hand would.
      const arc = Math.sin(Math.PI * f) * 14;
      this.knife = { x: mix(from.x, startX, f), y: mix(from.y, startY, f) - arc, up: 1 };
    } else if (t < travel + 0.14) {
      this.knife = { x: startX, y: startY, up: 1 - clamp((t - travel) / 0.14) };
    } else {
      const f = clamp((t - travel - 0.14) / along);
      const point = Math.max(1, Math.round(glide(f) * (line.length - 1)));
      stroke.cut ??= this.begin(line[0]);
      this.extend(stroke.cut, line.slice(0, point + 1));
      const [x, y] = line[point];
      this.knife = { x, y, up: clamp((t - travel - 0.14 - along) / 0.22) };
      if (this.knife.up === 1) {
        this.stroke = null;
        stroke.done?.(stroke.cut);
      }
    }
  }

  update(dt) {
    this.time += dt;
    if (this.stroke) {
      this.stroke.at += dt;
      this.move();
    }
    const alive = this.cuts.filter(
      cut => cut.let === null || this.time - cut.let < HOLD + HEAL + SCAR
    );
    if (alive.length !== this.cuts.length) {
      this.cuts = alive;
      this.settle();
    }
  }

  // How open a cut is, and how much its scar shows. One comes in as the other goes, so nothing jumps.
  age(cut, still) {
    if (cut.let === null) return { open: 1, scar: 0, shows: 1 };
    const t = this.time - cut.let;
    // With less motion, it just fades.
    if (still) return { open: 1, scar: 0, shows: 1 - clamp((t - HOLD) / 0.3) };
    const healed = easeInOut(clamp((t - HOLD) / HEAL));
    const faded = 1 - (1 - clamp((t - HOLD - HEAL) / SCAR)) ** 3;
    const open = 1 - healed;
    return { open, scar: SCAR_SHOWS * healed * (1 - faded), shows: clamp(open * 4) };
  }

  draw(still) {
    const { g } = this;
    if (!this.area) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(this.print, 0, 0);
    g.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    g.lineJoin = "round";
    g.lineCap = "round";

    const all = this.cuts
      .filter(cut => cut.shape)
      .map(cut => ({ shape: cut.shape, ...this.age(cut, still) }));
    const opens = new Map(all.map(({ shape, open, shows }) => [shape, open * (still ? shows : 1)]));
    const parted = all.filter(({ open, shows }) => open > 0.005 && shows > 0.005);

    // The mat's lines, covered over round each cut and drawn again where they've been pushed to. The cover
    // goes at the very end, when they've all but come back.
    if (parted.length) {
      const [left, top, right, bottom] = this.area;
      const areas = new Path2D();
      g.save();
      g.beginPath();
      g.rect(left, top, right - left, bottom - top);
      g.clip();
      for (const { shape, open: by } of parted) {
        g.globalAlpha = clamp(by * 6);
        g.fillStyle = SURFACE;
        g.fill(shape.area);
        areas.addPath(shape.area);
      }
      g.globalAlpha = 1;
      g.clip(areas);
      for (const heavy of [false, true]) {
        g.beginPath();
        for (const { major, points } of this.lines) {
          if (major !== heavy) continue;
          points.forEach(([x, y, moves], i) => {
            for (const [cut, dx, dy] of moves) {
              const by = opens.get(cut) ?? 0;
              x += dx * by;
              y += dy * by;
            }
            if (i) g.lineTo(x, y);
            else g.moveTo(x, y);
          });
        }
        g.lineWidth = this.hair;
        g.strokeStyle = heavy ? HEAVY : LINE;
        g.stroke();
      }
      g.restore();
      g.lineWidth = this.hair * 1.5;
      g.strokeStyle = PRINT;
      g.strokeRect(left, top, right - left, bottom - top);
    }

    for (const { shape, scar } of all) {
      if (scar < 0.005) continue;
      g.beginPath();
      for (const [x, y] of shape.line) g.lineTo(x, y);
      g.lineWidth = this.hair;
      g.strokeStyle = `rgb(255 255 255 / ${scar})`;
      g.stroke();
    }

    // The mat dips towards each opening, and its far lip catches the light.
    for (const { shape, open: by, shows } of parted) {
      g.globalAlpha = shows;
      g.fillStyle = "rgb(0 0 0 / 0.07)";
      for (const extra of [3.2, 2.1, 1]) g.fill(slit(shape, by, extra * by));
      g.save();
      g.translate(0.4, 0.8);
      g.fillStyle = LIP;
      g.fill(slit(shape, by, 0.3 * by));
      g.restore();
    }
    // What's inside comes last, so where cuts cross they're one opening.
    for (const { shape, open: by, shows } of parted) {
      const hole = slit(shape, by);
      g.globalAlpha = shows;
      g.fillStyle = DEEP;
      g.fill(hole);
      g.save();
      g.clip(hole);
      g.translate(-0.8 * by, -2.2 * by);
      g.fillStyle = "rgb(0 0 0 / 0.42)";
      g.fill(hole);
      g.restore();
    }
    g.globalAlpha = 1;
  }

  /** Moves things on by `dt` seconds and draws them. */
  frame(dt, still) {
    this.update(dt);
    this.draw(still);
  }

  get busy() {
    return Boolean(this.stroke) || this.cuts.some(cut => cut.let !== null);
  }
}
