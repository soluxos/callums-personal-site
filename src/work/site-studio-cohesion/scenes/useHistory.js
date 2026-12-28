"use client";

import { useReducer } from "react";
import { change } from "../ui/layout";

/**
 * The layout, and every layout before it. Changing the same setting over and over counts as one
 * change, so undo never goes back a letter at a time.
 */
function reduce(state, action) {
  const { layout, past, future, selected, last, opened } = state;
  switch (action.do) {
    case "select":
      return { ...state, selected: action.id, last: null };
    case "open":
      return { ...state, selected: action.id, last: null, opened: { layout, past } };
    case "cancel":
      return opened ? { ...state, ...opened, future: [], last: null, opened: null } : state;
    case "fold":
      return {
        ...state,
        layout: change(layout, action.id, node => ({ closed: !node.closed })),
        last: null,
      };
    case "put":
      return {
        ...state,
        layout: action.layout,
        past: [...past, layout],
        future: [],
        selected: action.selected === undefined ? selected : action.selected,
        last: null,
      };
    case "set": {
      const key = `${action.id}:${Object.keys(action.update)}:${Object.keys(action.update.props ?? {})}`;
      const next = change(layout, action.id, node => ({
        ...action.update,
        props: { ...node.props, ...action.update.props },
      }));
      return {
        ...state,
        layout: next,
        past: key === last ? past : [...past, layout],
        future: [],
        last: key,
      };
    }
    case "undo":
      if (!past.length) return state;
      return {
        ...state,
        layout: past.at(-1),
        past: past.slice(0, -1),
        future: [layout, ...future],
        last: null,
        opened: null,
      };
    case "redo":
      if (!future.length) return state;
      return {
        ...state,
        layout: future[0],
        past: [...past, layout],
        future: future.slice(1),
        last: null,
        opened: null,
      };
  }
}

export const useHistory = (layout, selected) =>
  useReducer(reduce, { layout, selected, past: [], future: [], last: null, opened: null });
