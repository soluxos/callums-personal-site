import { useSyncExternalStore } from "react";

/**
 * The card someone has opened, by its slug. It's the only one that turns into the next page, or that a page
 * turns back into. Most cards are on more than one page, and going from Home to Work they'd all set off at
 * once, across each other.
 */
let opened = null;
const listeners = new Set();

export function open(slug) {
  if (slug === opened) return;
  opened = slug;
  for (const listener of listeners) listener();
}

/** Someone has arrived at `pathname`. If it's a card's own page, that card is still the one that's open. */
export const arriveAt = pathname => open(pathname.split("/").at(-1) || null);

const subscribe = listener => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useIsOpened = slug =>
  useSyncExternalStore(
    subscribe,
    () => opened === slug,
    () => false
  );
