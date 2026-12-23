import { createContext } from "react";

/**
 * On the homepage, cards perform one at a time, in reading order, so there's always something going on
 * and never two things at once. Any that haven't had a turn yet go first, the largest of them
 * before the rest. A turn is one whole loop, however long that takes. It all waits while someone is
 * busy with a card of their own.
 */
const FIRST = 2000;
const BETWEEN = 500;
// For anything that never says it has finished.
const LONGEST = 14000;
// How long the greeting is left whole for, once its cursor is back.
const WHOLE = 6400;

const cards = new Map();
let current = null;
let last = null;
const seen = new WeakSet();
let quiet = null;
let busy = false;
let timer = 0;

const inOrder = () =>
  [...cards.keys()]
    .map(node => ({ node, box: node.getBoundingClientRect() }))
    .filter(({ box }) => {
      const seen = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0);
      return seen > Math.min(box.height, window.innerHeight) * 0.55;
    })
    .sort((a, b) => a.box.top - b.box.top || a.box.left - b.box.left)
    .map(({ node }) => node);

function wait(time) {
  clearTimeout(timer);
  timer = setTimeout(next, time);
}

function stop() {
  cards.get(current)?.(false);
  current = null;
}

function next() {
  stop();
  const waiting = inOrder();
  if (busy || !waiting.length) return wait(600);
  const area = node => node.offsetWidth * node.offsetHeight;
  const unseen = last ? waiting.filter(node => !seen.has(node)) : [];
  const node = unseen.length
    ? unseen.reduce((largest, node) => (area(node) > area(largest) ? node : largest))
    : waiting[(waiting.indexOf(last) + 1) % waiting.length];
  last = node;
  seen.add(node);
  if (node === quiet) {
    quiet = null;
    // With nothing else to watch, it would only set off again.
    return wait(waiting.length > 2 ? BETWEEN : WHOLE);
  }
  current = node;
  cards.get(node)(true);
  wait(LONGEST);
}

/** Someone has picked a card themselves, or has just left it. */
export function hold(isBusy) {
  busy = isBusy;
  if (!busy) return wait(BETWEEN);
  clearTimeout(timer);
  stop();
}

/** Whose turn it was says that it has finished. Returns whether it was indeed their turn. */
export function finish(node) {
  if (!node || node !== current) return false;
  stop();
  wait(BETWEEN);
  return true;
}

/** `node` has just been part of someone else's turn, so it sits out its own. */
export function sitOut(node) {
  quiet = node;
}

/** `notify` hears when a turn starts and stops. Returns a way to leave. */
export function join(node, notify) {
  cards.set(node, notify);
  // Everything gets to land first, and the first card gets to be read.
  if (cards.size === 1) wait(FIRST);
  return () => {
    cards.delete(node);
    notify(false);
    if (current === node) {
      current = null;
      wait(BETWEEN);
    }
    if (!cards.size) clearTimeout(timer);
  };
}

/** What a loop calls at the end of each lap. It returns true when it should stop there. */
export const LapContext = createContext(null);
