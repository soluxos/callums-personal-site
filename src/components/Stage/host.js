import { useEffect, useRef } from "react";

/**
 * The cursor in the intro card can leave it, and go and work on another card. That card is its host,
 * and says what the cursor does at each step of its own loop:
 *
 *   drags   the steps in which it has hold of `corner`, by its bottom right
 *   writes  the steps in which it's at the end of `words` instead
 *   clicks  the steps that start with a click
 *   leaves  the step in which it goes home
 *   wanted  whether someone is pointing at the card, and so waiting for it
 */
let host = null;
let guest = null;

/**
 * The cursor's side of it. `come` sets it off, and returns whether it's coming. `isInView` returns
 * whether it's somewhere it can be seen.
 */
export function beGuest(me) {
  guest = me;
  return () => {
    if (guest === me) guest = null;
  };
}

export const invite = () => Boolean(guest?.come());

export const isGuestInView = () => Boolean(guest?.isInView());

export const findHost = () => host;

/** Offers this card up. Returns refs for the `corner` and the `words`. */
export function useHost(offer) {
  const corner = useRef(null);
  const words = useRef(null);
  const live = useRef(offer);

  useEffect(() => {
    live.current = offer;
  });

  useEffect(() => {
    const during = name => [live.current[name]].flat().includes(live.current.step);
    const me = {
      get corner() {
        return corner.current;
      },
      get words() {
        return words.current;
      },
      get card() {
        return corner.current.closest("article");
      },
      get step() {
        return live.current.step;
      },
      get resting() {
        return live.current.resting;
      },
      get wanted() {
        return live.current.wanted;
      },
      start: () => live.current.start(),
      during,
    };
    host = me;
    return () => {
      if (host === me) host = null;
    };
  }, []);

  return { corner, words };
}
