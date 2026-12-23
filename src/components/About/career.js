/** Months since the first job started, in April 2015. */
export const month = (year, month) => (year - 2015) * 12 + month - 4;

/*
 * How much of each job was design and how much was engineering, from what it was called and what's said
 * about it. 1 is the job itself, and SOME is what went with it. Each is [from, design, engineering].
 */
const SOME = 0.4;
const SHARES = [
  [month(2015, 4), 0, 1],
  // About a year into this one is the move to the design team.
  [month(2017, 6), 1, SOME],
  [month(2018, 5), 1, 1],
  [month(2020, 5), SOME, 1],
  [month(2025, 1), 1, SOME],
];
// How many months a change takes, either side of when it happened.
const EASE = 4;

/**
 * One of the two as a shape, 1000 wide and 100 tall, standing on its bottom edge or (`down`) hanging
 * from its top. `which` is 1 for design and 2 for engineering.
 */
export function shape(which, now, down) {
  const x = at => ((at / now) * 1000).toFixed(1);
  const y = share => (down ? share : 1 - share) * 100;
  const curve = (at, from, to, ease) =>
    `L${x(at - ease)} ${y(from)}C${x(at)} ${y(from)} ${x(at)} ${y(to)} ${x(at + ease)} ${y(to)}`;
  let path = `M0 ${y(0)}`;
  let last = 0;
  for (const share of SHARES) {
    const [at, to] = [share[0], share[which]];
    if (to !== last) path += at ? curve(at, last, to, EASE) : curve(EASE, last, to, EASE);
    last = to;
  }
  return `${path}L1000 ${y(last)}V${y(0)}Z`;
}
