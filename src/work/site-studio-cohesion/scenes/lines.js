/*
 * 100,000 lines of code, drawn small enough to see all of them at once. Every line has a cell of its
 * own, a few pixels long. Files run down one column and on into the next, as pages of a book do.
 */

export const LINES = 100000;
export const GROUND = "#1b1d23";
const MARK = "#1a7dc4";
const ROUNDS = 260;

const pack = hex => {
  const [r, g, b] = [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16));
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
};
const WORDS = "#8d93a1";
const [ground, words] = [GROUND, WORDS].map(pack);
/** What a file is written in, which is what gives it its colour. */
const KINDS = [
  ["#ef7d84", "#f0c27b", "#b8a3f5"],
  ["#82c4ff", "#8fd6b4", "#8d93a1"],
  ["#82c4ff", "#b8a3f5", "#f0c27b"],
  ["#8fd6b4", "#8d93a1", "#f0c27b"],
].map(kind => kind.map(pack));

function random(seed) {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

/** Where every line goes, in the canvas's own pixels. `gaps` are boxes that are kept clear. */
function rule({ width, height, density, gaps }) {
  const [wide, tall] = [Math.round(width * density), Math.round(height * density)];
  const deep = density > 1.5 ? 3 : 2;
  const boxes = gaps.map(gap => gap.map(side => side * density));
  const kept = boxes.reduce((sum, [, , w, h]) => sum + w * h, 0);
  // As long as they can be, but a phone hasn't the room for all of them.
  const long = Math.max(deep * 2, (wide * tall - kept) / (LINES * deep));
  return { wide, tall, deep, long, boxes, columns: Math.ceil(wide / long) };
}

/**
 * Draws them, a few columns at a time so that nothing else has to wait: `pause` is called in between,
 * and says whether to carry on. Returns the picture, and which lines go when: the ones furthest from
 * `centre` first.
 */
export async function write(space, pause) {
  const { wide, tall, deep, long, boxes, columns } = rule(space);
  const rows = Math.ceil(tall / deep);
  const picture = document.createElement("canvas");
  [picture.width, picture.height] = [wide, tall];
  const paint = picture.getContext("2d");
  const next = random(41);

  const [x, y] = [new Int16Array(columns * rows), new Int16Array(columns * rows)];
  const round = new Int16Array(columns * rows);
  const sizes = new Uint32Array(ROUNDS + 1);
  const [centreX, centreY] = space.centre.map(at => at * space.density);
  const reach = Math.hypot(Math.max(centreX, wide - centreX), Math.max(centreY, tall - centreY));
  const edge = column => Math.round(column * long);

  let count = 0;
  let [kind, left, indent, clump] = [KINDS[0], 0, 0, 0];
  const slice = 12;
  for (let from = 0; from < columns; from += slice) {
    const start = edge(from);
    const across = Math.min(wide, edge(from + slice)) - start;
    if (across <= 0) break;
    const image = paint.createImageData(across, tall);
    const pixels = new Uint32Array(image.data.buffer);
    pixels.fill(ground);
    for (let column = from; column < Math.min(columns, from + slice); column++) {
      const cell = edge(column);
      const room = Math.min(wide, edge(column + 1)) - cell - 1;
      for (let row = 0; row < rows; row++) {
        const top = row * deep;
        if (!left) {
          kind = KINDS[Math.floor(next() * KINDS.length)];
          left = 30 + Math.floor(next() ** 3 * 700);
          indent = 0;
        }
        if (row % 14 === 0) clump = next();
        left -= 1;
        const inside = ([l, t, w, h]) =>
          cell >= l && cell + room < l + w && top >= t && top + deep <= t + h;
        if (boxes.some(inside)) continue;
        const far = Math.hypot(cell - centreX, top - centreY) / reach;
        const when = Math.min(1, Math.max(0, 1 - far * 0.86 - clump * 0.14));
        x[count] = cell;
        y[count] = top;
        round[count] = Math.min(ROUNDS - 1, Math.floor(when * ROUNDS));
        sizes[round[count] + 1] += 1;
        count += 1;

        // In a step, out a step, or a gap between two parts of a file.
        const move = next();
        indent = Math.min(
          0.5,
          Math.max(0, indent + (move < 0.24 ? 0.14 : move > 0.74 ? -0.14 : 0))
        );
        if (left < 3 || move > 0.95) continue;
        let at = Math.round(indent * room);
        const end = Math.min(room, at + 1 + Math.round(next() ** 1.4 * (room - at)));
        for (let word = 0; at < end; word++) {
          const upTo = Math.min(end, at + 1 + Math.floor(next() * room * 0.5));
          const colour = word && next() < 0.5 ? words : kind[Math.floor(next() * 3)];
          for (let line = 0; line < deep - 1 && top + line < tall; line++) {
            const place = (top + line) * across + cell - start;
            pixels.fill(colour, place + at, place + upTo);
          }
          at = upTo + (room > 7 ? 1 : 0);
        }
      }
    }
    paint.putImageData(image, start, 0);
    if (!(await pause())) return null;
  }

  for (const box of boxes) paint.clearRect(...box.map(Math.round));

  // In the order they go.
  for (let at = 0; at < ROUNDS; at++) sizes[at + 1] += sizes[at];
  const starts = sizes.slice();
  const order = new Uint32Array(count);
  for (let line = 0; line < count; line++) order[sizes[round[line]]++] = line;
  return { picture, count, x, y, order, starts, long: Math.ceil(long), deep };
}

/** Takes lines away from a copy of the picture. `to` is how far it's got, from 0 to 1. */
export function eraser(paint, { count, x, y, order, starts, long, deep }) {
  let [gone, marked] = [0, 0];
  const upTo = part => starts[Math.min(ROUNDS, Math.max(0, Math.floor(part * ROUNDS)))];
  return to => {
    // The next ones are selected just before they go.
    const [last, next] = [upTo(to), to < 1 ? upTo(to + 0.03) : count];
    paint.fillStyle = MARK;
    for (; marked < next; marked++) paint.fillRect(x[order[marked]], y[order[marked]], long, deep);
    for (; gone < last; gone++) paint.clearRect(x[order[gone]], y[order[gone]], long, deep);
    return count - gone;
  };
}
