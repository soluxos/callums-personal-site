/*
 * The shape of a cut, and how it pushes the mat aside, from the background of an older version of this site.
 * Everything's in units of a mat with squares of 20, so it looks the same however large that is.
 */

export const SQUARE = 20;

const HALF_WIDTH = 3.4; // The slit is twice this at its widest.
const FULL_WIDTH_LENGTH = 140; // Shorter cuts open less, like a nick rather than a slice.
const POINT_SPACING = 2.5; // Between points once they're smoothed.

// The lines are pushed by PUSH_AMOUNT times the slit's width at its edge, easing off to nothing PUSH_REACH
// beyond it. The reach is always more than twice the push, so lines bend and never fold over each other.
const PUSH_AMOUNT = 2.1;
const PUSH_REACH = 26;
const SAMPLE_STEP = 2.5;

// Chaikin's smoothing, so a shaky hand still leaves a clean line.
function smooth(points, times = 2) {
  let line = points;
  for (let k = 0; k < times && line.length > 2; k++) {
    const next = [line[0]];
    for (let i = 0; i < line.length - 1; i++) {
      const [ax, ay] = line[i];
      const [bx, by] = line[i + 1];
      next.push([ax * 0.75 + bx * 0.25, ay * 0.75 + by * 0.25]);
      next.push([ax * 0.25 + bx * 0.75, ay * 0.25 + by * 0.75]);
    }
    next.push(line.at(-1));
    line = next;
  }
  return line;
}

/** The same line, with its points evenly spaced. */
export function space(line, spacing = POINT_SPACING) {
  const out = [line[0]];
  let carry = 0;
  for (let i = 1; i < line.length; i++) {
    const [ax, ay] = line[i - 1];
    const [bx, by] = line[i];
    const segment = Math.hypot(bx - ax, by - ay);
    if (!segment) continue;
    let along = spacing - carry;
    for (; along <= segment; along += spacing) {
      const t = along / segment;
      out.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
    }
    carry = segment - (along - spacing);
  }
  if (out.at(-1) !== line.at(-1)) out.push(line.at(-1));
  return out;
}

// A closed band round the cut, `half(i)` either side of its point `i`.
function band({ line, normals }, half) {
  const path = new Path2D();
  line.forEach(([x, y], i) => {
    const w = half(i);
    path.lineTo(x + normals[i][0] * w, y + normals[i][1] * w);
  });
  for (let i = line.length - 1; i >= 0; i--) {
    const w = half(i);
    path.lineTo(line[i][0] - normals[i][0] * w, line[i][1] - normals[i][1] * w);
  }
  path.closePath();
  return path;
}

/** The slit when it's this far open, from 0 to 1, and `extra` wider all round. */
export const slit = (cut, open, extra = 0) =>
  band(cut, i => cut.taper[i] * (HALF_WIDTH * open + extra));

/** Everything about a cut that only changes when its points do, or nothing if it's too short to be one. */
export function shape(points) {
  const line = space(smooth(points));
  const lengths = [0];
  for (let i = 1; i < line.length; i++) {
    const step = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
    lengths.push(lengths[i - 1] + step);
  }
  const total = lengths.at(-1);
  if (line.length < 3 || total < 3) return null;

  const most = Math.min(1, total / FULL_WIDTH_LENGTH);
  const normals = line.map((_, i) => {
    const [ax, ay] = line[Math.max(0, i - 1)];
    const [bx, by] = line[Math.min(line.length - 1, i + 1)];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    return [-(by - ay) / length, (bx - ax) / length];
  });
  // It comes to a point at both ends.
  const taper = lengths.map(length => most * Math.sqrt(Math.sin(Math.PI * (length / total))));
  const cut = { line, normals, taper };
  return { ...cut, ...pushing(cut) };
}

// How it pushes the mat aside: away from the slit, most at its edge.
function pushing({ line, normals, taper }) {
  const reach = i => taper[i] * (HALF_WIDTH * 3 + PUSH_REACH);
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  let furthest = 0;
  line.forEach(([x, y], i) => {
    const r = reach(i);
    furthest = Math.max(furthest, r);
    box[0] = Math.min(box[0], x - r);
    box[1] = Math.min(box[1], y - r);
    box[2] = Math.max(box[2], x + r);
    box[3] = Math.max(box[3], y + r);
  });

  // The points by area, so that anywhere on a line only has to look at the few that are near it.
  const cell = Math.max(8, furthest);
  const key = (x, y) => x * 65536 + y;
  const near = new Map();
  line.forEach(([x, y], i) => {
    const place = key(Math.floor(x / cell), Math.floor(y / cell));
    if (near.has(place)) near.get(place).push(i);
    else near.set(place, [i]);
  });

  /** How far the mat moves at a point when the cut's fully open, or nothing if it doesn't. */
  function push(x, y) {
    if (x < box[0] || x > box[2] || y < box[1] || y > box[3]) return null;
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    let best = Infinity;
    let at = -1;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (const i of near.get(key(cx + dx, cy + dy)) ?? []) {
          const d = (x - line[i][0]) ** 2 + (y - line[i][1]) ** 2;
          if (d < best) {
            best = d;
            at = i;
          }
        }
      }
    }
    const r = at < 0 ? 0 : reach(at);
    const distance = Math.sqrt(best);
    if (distance >= r) return null;
    const [nx, ny] = normals[at];
    const side = (x - line[at][0]) * nx + (y - line[at][1]) * ny >= 0 ? 1 : -1;
    const amount = side * PUSH_AMOUNT * HALF_WIDTH * taper[at] * (1 - distance / r) ** 2;
    return [nx * amount, ny * amount];
  }

  return { push, box, area: band({ line, normals }, reach) };
}

/**
 * The mat's lines wherever a cut moves them. Where cuts cross, their pushes add up, so they bend the same
 * lines. Each point keeps how far each cut moves it at its widest, so a frame only has to scale that.
 */
export function bend(shapes, [left, top, right, bottom], major) {
  const lines = [];
  for (const down of [true, false]) {
    const [from, to] = down ? [left, right] : [top, bottom];
    const [start, end] = down ? [top, bottom] : [left, right];
    for (let n = 0; from + n * SQUARE <= to + 0.01; n++) {
      const at = from + n * SQUARE;
      const crossing = shapes.filter(
        ({ box }) => at >= box[down ? 0 : 1] && at <= box[down ? 2 : 3]
      );
      if (!crossing.length) continue;
      const points = [];
      const first = Math.max(start, Math.min(...crossing.map(({ box }) => box[down ? 1 : 0])));
      const last = Math.min(end, Math.max(...crossing.map(({ box }) => box[down ? 3 : 2])));
      for (let v = first; ; v = Math.min(last, v + SAMPLE_STEP)) {
        const [x, y] = down ? [at, v] : [v, at];
        const moves = [];
        for (const cut of crossing) {
          const by = cut.push(x, y);
          if (by) moves.push([cut, ...by]);
        }
        points.push([x, y, moves]);
        if (v >= last) break;
      }
      lines.push({ major: n % major === 0, points });
    }
  }
  return lines;
}
