/*
 * A day, as a handful of moments with the light eased between them. The last is the first again, a day
 * later, so it can go round and round. `clock` is the time, in hours, and `at` its place along the day.
 */
const FIRST_LIGHT = {
  azimuth: 56,
  elevation: 16,
  sun: "#ffd9b0",
  strength: 1.45,
  sky: "#9ea5b3",
  wall: "#f4f1ec",
  exposure: 1.7,
  soft: 0.05,
  cloud: 0.2,
  prism: 0.5,
  ink: "#2b2926",
};

export const DAY = [
  { at: 1, clock: 6.2, ...FIRST_LIGHT },
  {
    at: 2,
    clock: 9.5,
    azimuth: 52,
    elevation: 24,
    sun: "#fff0dc",
    strength: 1.5,
    sky: "#a4aab6",
    wall: "#f6f3ef",
    exposure: 1.8,
    soft: 0.045,
    cloud: 0.35,
    prism: 0.7,
    ink: "#2b2926",
  },
  {
    at: 3,
    clock: 12.5,
    azimuth: 47,
    elevation: 31,
    sun: "#fff8ee",
    strength: 1.5,
    sky: "#a9adb5",
    wall: "#f7f4f0",
    exposure: 1.9,
    soft: 0.04,
    cloud: 0.5,
    prism: 0.5,
    ink: "#2a2826",
  },
  {
    at: 4,
    clock: 17 + 35 / 60,
    azimuth: 43,
    elevation: 19,
    sun: "#ffb27a",
    strength: 1.65,
    sky: "#9c8d93",
    wall: "#f6ece4",
    exposure: 1.7,
    soft: 0.05,
    cloud: 0.2,
    prism: 1,
    ink: "#3a2519",
  },
  {
    at: 5,
    clock: 20 + 5 / 60,
    azimuth: 41,
    elevation: 12,
    sun: "#ff8a5a",
    strength: 0.8,
    sky: "#5f5568",
    wall: "#efe6e2",
    exposure: 1.25,
    soft: 0.06,
    cloud: 0.1,
    prism: 0.3,
    ink: "#f4ebe6",
  },
  {
    at: 6,
    clock: 23 + 10 / 60,
    azimuth: 44,
    elevation: 17,
    sun: "#a9bde0",
    strength: 0.34,
    sky: "#323a48",
    wall: "#e6e9ee",
    exposure: 1.2,
    soft: 0.065,
    cloud: 0,
    prism: 0,
    ink: "#e3e8f0",
  },
  { at: 7, clock: 30.2, ...FIRST_LIGHT },
];

export const START = 1;
export const END = 7;
/** The sun low and warm: when it looks its best. */
export const GOLDEN = 4;

/** Carries on past the end of the day into the next. */
export const wrap = place =>
  START + ((((place - START) % (END - START)) + END - START) % (END - START));

const pad = number => String(number).padStart(2, "0");

/** The time at a place along the day, as a clock would say it. It eases just as the light does. */
export function timeAt(place) {
  const from = Math.min(DAY.length - 2, Math.floor(place - START));
  const f = place - START - from;
  const { clock } = DAY[from];
  const hours = clock + (DAY[from + 1].clock - clock) * f * f * (3 - 2 * f);
  const minutes = Math.floor(hours * 60 + 1e-6);
  return `${pad(Math.floor(minutes / 60) % 24)}:${pad(minutes % 60)}`;
}
