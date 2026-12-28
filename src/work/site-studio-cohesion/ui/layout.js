/*
 * A layout is a list of elements, some of which hold others:
 *
 *   { id, type, name, props, children, closed }
 *
 * Everything here returns a new layout and leaves the old one alone, so any of them can be kept to
 * go back to.
 */

/** What each element is called in the sidebar, and what it can go inside. */
export const ELEMENTS = {
  container: { name: "Container", holds: true },
  row: { name: "Row for columns", holds: true, only: "column" },
  column: { name: "Column", holds: true, within: "row" },
  heading: { name: "Heading" },
  paragraph: { name: "Paragraph" },
  link: { name: "Link" },
  quote: { name: "Block quote" },
  wysiwyg: { name: "WYSIWYG" },
  image: { name: "Image" },
  button: { name: "Button" },
};

/** Sizes in design pixels, measured from the product. */
export const ROW = 40;
const GAP = 8;
const INSET = 9;
const FOOT = 12;

/** Where every box on the layout canvas goes. A flat list, so a box keeps its place in the DOM. */
export function measure(layout, width) {
  const rows = [];
  const place = (nodes, parent, depth, x, top, w) => {
    let y = top;
    nodes.forEach((node, index) => {
      const row = { id: node.id, node, parent, index, depth, x, y, w, h: node.height ?? ROW };
      rows.push(row);
      if (node.children && !node.closed) {
        const end = place(node.children, node.id, depth + 1, x + INSET, y + ROW + 5, w - 2 * INSET);
        row.h = Math.max(ROW + 22, end - y - GAP + FOOT);
      }
      y += row.h + GAP;
    });
    return y;
  };
  const height = place(layout, null, 0, 0, 0, width) - GAP;
  return { rows, height };
}

export function find(layout, id) {
  for (const node of layout) {
    if (node.id === id) return node;
    const inside = node.children && find(node.children, id);
    if (inside) return inside;
  }
  return null;
}

/** The list an element is in, its place in that list, and what holds it. */
export function whereIs(layout, id, parent = null) {
  const index = layout.findIndex(node => node.id === id);
  if (index >= 0) return { parent, index, siblings: layout };
  for (const node of layout) {
    const inside = node.children && whereIs(node.children, id, node);
    if (inside) return inside;
  }
  return null;
}

export function change(layout, id, update) {
  return layout.map(node => {
    if (node.id === id) return { ...node, ...update(node) };
    return node.children ? { ...node, children: change(node.children, id, update) } : node;
  });
}

export function remove(layout, id) {
  return layout
    .filter(node => node.id !== id)
    .map(node => (node.children ? { ...node, children: remove(node.children, id) } : node));
}

/** Puts `node` inside `parent` (or at the top level, for null) at `index`. */
export function insert(layout, node, { parent, index }) {
  if (parent === null) return layout.toSpliced(index, 0, node);
  return change(layout, parent, ({ children }) => ({
    children: children.toSpliced(index, 0, node),
    closed: false,
  }));
}

const accepts = (holder, type) => {
  const { within } = ELEMENTS[type];
  if (!holder) return !within;
  const { only } = ELEMENTS[holder.type];
  return within ? holder.type === within : !only || only === type;
};

/** Every place an element of `type` could go, and where the top of it would be. */
export function places(layout, type, width) {
  const { rows, height } = measure(layout, width);
  const spots = [];
  const list = (nodes, parent, x, top) => {
    let y = top;
    nodes.forEach(({ id }, index) => {
      if (accepts(parent, type)) spots.push({ parent: parent?.id ?? null, index, x, y });
      y += rows.find(row => row.id === id).h + GAP;
    });
    if (accepts(parent, type)) {
      spots.push({ parent: parent?.id ?? null, index: nodes.length, x, y: nodes.length ? y : top });
    }
  };
  list(layout, null, 0, 0);
  for (const { node, x, y } of rows) {
    if (node.children && !node.closed) list(node.children, node, x + INSET, y + ROW + 5);
  }
  return { spots, height };
}

/** The place nearest to (x, y). */
export function nearest(spots, x, y) {
  let best = null;
  let shortest = Infinity;
  for (const spot of spots) {
    const distance = Math.abs(spot.y - y) + Math.abs(spot.x - x) * 0.35;
    if (distance < shortest) [best, shortest] = [spot, distance];
  }
  return best;
}

/** Where a new element goes when it's added with a click: inside the selection, or just after it. */
export function placeFor(layout, selected, type) {
  let at = selected && whereIs(layout, selected);
  const node = at && at.siblings[at.index];
  if (node?.children && accepts(node, type)) {
    return { parent: node.id, index: node.children.length };
  }
  while (at) {
    if (accepts(at.parent, type)) return { parent: at.parent?.id ?? null, index: at.index + 1 };
    at = at.parent && whereIs(layout, at.parent.id);
  }
  if (type !== "column") return { parent: null, index: layout.length };
  const rowIn = nodes => {
    for (const item of nodes) {
      if (item.type === "row") return item;
      const inside = item.children && rowIn(item.children);
      if (inside) return inside;
    }
  };
  const row = rowIn(layout);
  return row ? { parent: row.id, index: row.children.length } : null;
}

/**
 * One step up or down for the keyboard. An element leaves its container at either end of it, and
 * goes into an open one it meets.
 */
export function nudge(layout, id, by) {
  const { parent, index, siblings } = whereIs(layout, id);
  const node = siblings[index];
  const rest = remove(layout, id);
  const next = siblings[index + by];
  if (next) {
    if (next.children && !next.closed && accepts(next, node.type)) {
      return insert(rest, node, { parent: next.id, index: by > 0 ? 0 : next.children.length });
    }
    return insert(rest, node, { parent: parent?.id ?? null, index: index + by });
  }
  // At the end of what holds it: carry on outside, wherever it's next allowed.
  let holder = parent;
  while (holder) {
    const at = whereIs(rest, holder.id);
    if (accepts(at.parent, node.type)) {
      return insert(rest, node, {
        parent: at.parent?.id ?? null,
        index: at.index + (by > 0 ? 1 : 0),
      });
    }
    holder = at.parent;
  }
  return layout;
}
