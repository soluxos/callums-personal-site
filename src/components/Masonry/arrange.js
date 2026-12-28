import styles from "./Masonry.module.css";

const COUNTS = [4, 3, 2, 1];

/** What a size asks for with `count` columns, as [columns, rows, column to sit in]. */
function shapeFor(size, count) {
  const byCount = typeof size === "string" ? { 4: size } : size;
  // A count without its own shape uses the nearest larger one.
  const from = COUNTS.filter(n => n >= count && byCount[n]).at(-1) ?? COUNTS.find(n => byCount[n]);
  const [shape, column] = byCount[from].split("@");
  const [columns, rows] = shape.split("x").map(Number);
  // A column only means something for the count it was chosen for.
  return [Math.min(columns, count), rows, from === count && column ? column - 1 : null];
}

/** Puts every card in the first space it fits, then grows cards into whatever is left over. */
function pack(sizes, count) {
  const taken = new Set();
  const cells = ({ x, y, w, h }) =>
    Array.from({ length: w * h }, (_, i) => `${x + (i % w)},${y + Math.floor(i / w)}`);
  const isFree = box => cells(box).every(cell => !taken.has(cell));
  const take = box => cells(box).forEach(cell => taken.add(cell));

  const boxes = sizes.map(size => {
    const [w, h, column] = shapeFor(size, count);
    for (let y = 0; ; y++) {
      for (let x = column ?? 0; x <= (column ?? count - w); x++) {
        const box = { x, y, w, h };
        if (isFree(box)) {
          take(box);
          return box;
        }
      }
    }
  });

  const height = Math.max(...boxes.map(({ y, h }) => y + h));
  // The strip of cells just outside each edge, and the box once it has grown over it.
  const edges = [
    ({ x, y, w, h }) => x + w < count && [{ x: x + w, y, w: 1, h }, { w: w + 1 }],
    ({ x, y, w, h }) => y + h < height && [{ x, y: y + h, w, h: 1 }, { h: h + 1 }],
    ({ x, y, w, h }) =>
      x > 0 && [
        { x: x - 1, y, w: 1, h },
        { x: x - 1, w: w + 1 },
      ],
    ({ x, y, w, h }) =>
      y > 0 && [
        { x, y: y - 1, w, h: 1 },
        { y: y - 1, h: h + 1 },
      ],
  ];
  for (const edge of edges) {
    for (const box of boxes) {
      for (let step = edge(box); step && isFree(step[0]); step = edge(box)) {
        take(step[0]);
        Object.assign(box, step[1]);
      }
    }
  }
  return boxes;
}

/**
 * Lays out a list of cards for every column count at once. Returns the class and style for each.
 *
 * A size is "columns x rows". Give one, or one per column count:
 *
 *   "3x3"                              narrowed when there are fewer columns
 *   { 4: "3x3", 2: "2x3", 1: "1x3" }   a missing count uses the next one up
 *
 * "2x2@3" also says which column it starts in, for that count alone.
 *
 * Sizes are a starting point: a card next to a gap grows to close it.
 */
export function arrange(sizes) {
  const items = sizes.map(() => ({ className: styles.item, style: {} }));
  if (!sizes.length) return items;
  for (const count of COUNTS) {
    pack(sizes, count).forEach(({ x, y, w, h }, index) => {
      items[index].style[`--c${count}`] = `${x + 1} / span ${w}`;
      items[index].style[`--r${count}`] = `${y + 1} / span ${h}`;
      items[index].style[`--w${count}`] = w;
      items[index].style[`--h${count}`] = h;
    });
  }
  return items;
}

/**
 * Lays out cards that are one column each, but for a few that are two. How many of those there are is worked
 * out for every column count, so that however many cards there are, there's never a gap in the last row.
 * `wide` on a card is its place in the queue for being one of them, 1 first. Leave it out for never.
 */
export function share(cards) {
  const queue = cards.filter(({ wide }) => wide).sort((a, b) => a.wide - b.wide);
  const some = cards.length / 3.5;
  const [two, three, four] = [2, 3, 4].map(count => {
    const amounts = Array.from({ length: queue.length + 1 }, (_, amount) => amount);
    const full = amounts.filter(amount => (cards.length + amount) % count === 0);
    // However many leave nothing over, and of those whichever is nearest to a few.
    const [amount] = (full.length ? full : amounts).sort(
      (a, b) => Math.abs(a - some) - Math.abs(b - some)
    );
    return new Set(queue.slice(0, amount));
  });
  const size = isWide => (isWide ? "2x1" : "1x1");
  return arrange(
    cards.map(card => ({
      4: size(four.has(card)),
      3: size(three.has(card)),
      2: size(two.has(card)),
      1: "1x1",
    }))
  );
}
