"use client";

import { useEffect, useRef, useState } from "react";
import { find, insert, measure, nearest, places, remove, whereIs } from "../ui/layout";

/**
 * Picking elements up and putting them down. A row on the canvas is carried itself, with everything
 * inside it; a new element is carried as it looks in the sidebar. Either way a space opens where it
 * would land. Works from points on the screen, so a mouse, a finger and the demo all use it.
 */
export function useCarry({ canvas, layout, width, onDrop }) {
  const [carried, setCarried] = useState(null);
  const hold = useRef(null);
  const latest = useRef(null);
  useEffect(() => {
    latest.current = { layout, width, onDrop };
  });

  /** The canvas's corner on screen, and the size of one design pixel. */
  const frame = () => {
    const node = canvas.current.firstElementChild;
    const box = node.getBoundingClientRect();
    return { node, left: box.left, top: box.top, px: box.width / latest.current.width };
  };

  const shift = (dx, dy) => {
    const { node } = frame();
    node.style.setProperty("--dx", dx);
    node.style.setProperty("--dy", dy);
  };

  const start = (source, x, y) => {
    const { layout, width } = latest.current;
    const { left, top, px } = frame();
    if (source.id) {
      const { rows } = measure(layout, width);
      const row = rows.find(({ id }) => id === source.id);
      const node = find(layout, source.id);
      const within = new Set();
      const gather = ({ id, children }) => {
        within.add(id);
        children?.forEach(gather);
      };
      gather(node);
      const base = remove(layout, source.id);
      const at = whereIs(layout, source.id);
      hold.current = {
        node,
        base,
        rows: rows.filter(({ id }) => within.has(id)),
        height: row.h,
        from: { x, y },
        origin: { x: row.x, y: row.y },
        spots: places(base, node.type, width).spots,
        home: { parent: at.parent?.id ?? null, index: at.index },
        spot: null,
      };
      shift(0, 0);
    } else {
      hold.current = {
        type: source.type,
        base: layout,
        height: undefined,
        from: { x, y },
        origin: { x: (x - left) / px, y: (y - top) / px },
        spots: places(layout, source.type, width).spots,
        spot: null,
      };
    }
    move(x, y);
  };

  const move = (x, y) => {
    const held = hold.current;
    if (!held) return;
    const { node, left, top, px } = frame();
    const dx = (x - held.from.x) / px;
    const dy = (y - held.from.y) / px;
    let spot;
    if (held.node) {
      shift(dx, dy);
      spot = nearest(held.spots, held.origin.x + dx, held.origin.y + dy);
    } else {
      const inside =
        x > left - 60 * px &&
        x < left + node.offsetWidth + 40 * px &&
        y > top - 50 * px &&
        y < top + node.offsetHeight + 70 * px;
      spot = inside ? nearest(held.spots, (x - left) / px - 30, (y - top) / px - 18) : null;
    }
    if (held.spot === spot && held.shown) return;
    held.spot = spot;
    held.shown = true;
    const slot = { id: "slot", type: "slot", height: held.height };
    setCarried({
      type: held.type,
      over: Boolean(spot),
      layout: spot ? insert(held.base, slot, spot) : held.base,
      lifted: held.node ? { rows: held.rows } : undefined,
    });
  };

  const end = drop => {
    const held = hold.current;
    if (!held) return;
    hold.current = null;
    setCarried(null);
    const { spot, home } = held;
    const same = home && spot && home.parent === spot.parent && home.index === spot.index;
    if (drop && spot && !same) latest.current.onDrop(held, spot);
  };

  return { carried, start, move, end };
}
