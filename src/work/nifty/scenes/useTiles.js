"use client";

import { useEffect, useReducer } from "react";

// One set of patterns at a time, clockwise from the top left.
const SETS = [
  ["scribble", "bolt", "zigzag", "stripes"],
  ["flower", "squiggle", "arches", "curls"],
  ["sun", "dashes", "loop", "waves"],
];

// How long each move is left alone before the next, in ms.
const HOLD = { quiet: 3400, reveal: 1500, orbit: 1350, change: 1600, home: 1900 };
// A turn takes this long. Until then, the far side of a tile can still be seen.
const TURN = 1000;

/** Turns a tile over, on to whatever `face` says. A tile only ever turns onwards. */
function flip(tile, face, now) {
  const turns = tile.turns + 1;
  const faces = [...tile.faces];
  // Caught halfway round: go back to what was there, so nothing changes in plain sight.
  if (now - tile.at > TURN || !faces[turns % 2].pattern !== !face.pattern) faces[turns % 2] = face;
  return { turns, faces, at: now };
}

const isPattern = ({ turns, faces }) => Boolean(faces[turns % 2].pattern);

/** The next move, from wherever the tiles are now. */
function reducer(state, { play, now }) {
  const { tiles, orbits, set, accent, move } = state;
  const logo = index => ({ place: (index + orbits) % 4 });
  const pattern = (index, from = set) => ({ pattern: SETS[from % SETS.length][index] });

  if (!play) {
    // Three pieces of the logo, and one in colour. It moves round by one each time.
    const next = state.party ? accent : (accent + 1) % 4;
    return {
      ...state,
      party: false,
      move: state.party ? "home" : "quiet",
      accent: next,
      set: next < accent ? set + 1 : set,
      tiles: tiles.map((tile, index) => {
        if (index === next) {
          return isPattern(tile)
            ? tile
            : flip(tile, pattern(index, next < accent ? set + 1 : set), now);
        }
        return isPattern(tile) ? flip(tile, logo(index), now) : tile;
      }),
    };
  }
  if (!state.party) {
    return {
      ...state,
      party: true,
      move: "reveal",
      tiles: tiles.map((tile, index) => (isPattern(tile) ? tile : flip(tile, pattern(index), now))),
    };
  }
  if (move !== "orbit") return { ...state, move: "orbit", orbits: orbits + 1 };
  return {
    ...state,
    move: "change",
    set: set + 1,
    tiles: tiles.map((tile, index) => flip(tile, pattern(index, set + 1), now)),
  };
}

const START = {
  tiles: [0, 1, 2, 3].map(place => ({
    turns: place === 1 ? 1 : 0,
    faces: [{ place }, { pattern: SETS[0][place] }],
    at: -Infinity,
  })),
  orbits: 0,
  set: 0,
  accent: 1,
  party: false,
  move: "quiet",
};

/**
 * Decides which way up each tile is. There is no timeline to loop: each move starts from wherever
 * the last one ended, so it can go from quiet to lively and back at any moment.
 */
export function useTiles(mode) {
  const [state, dispatch] = useReducer(reducer, START);
  const moving = mode === "rest" || mode === "play";
  const play = mode === "play";

  useEffect(() => {
    if (!moving) return;
    // Starts almost as soon as someone reaches for it; otherwise the last move gets its time.
    const wait = play && !state.party ? 90 : HOLD[state.move];
    const timer = setTimeout(() => dispatch({ play, now: performance.now() }), wait);
    return () => clearTimeout(timer);
  }, [moving, play, state]);

  return state;
}
