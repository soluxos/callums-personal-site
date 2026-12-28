/*
 * Union's icons, redrawn from the site. The brewing ones are outlines at 1.3 on a 40 grid, and fill
 * in when they sit on colour. Everything takes the text colour around it.
 */

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

/** One bean, and the crease that shows what's behind it. `at` places it: "x y angle size". */
function Bean({ at: [x, y, angle, size] }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <path
        fill="currentColor"
        d="M-1.4 -9.6C-5.6 -9 -7.6 -4.6 -7.4 .4C-7.2 5 -5 8.6 -1.9 9.6C-1.2 6.6 -3.2 4.2 -2.4 .6C-1.7 -2.6 .4 -5.4 -1.4 -9.6Z"
      />
      <path
        fill="currentColor"
        d="M.5 -9.8C5 -9.4 7.5 -5 7.4 .2C7.3 5.4 4.4 9.6 -.3 9.8C.2 6.6 -1.6 4.2 -.8 .9C-.1 -2.3 2 -5.4 .5 -9.8Z"
      />
    </g>
  );
}

const ICONS = {
  wholebean: (
    <>
      <Bean at={[14.6, 8, -26, 0.74]} />
      <Bean at={[29.4, 14, 42, 0.94]} />
      <Bean at={[13.2, 28.4, 104, 1.08]} />
    </>
  ),
  cafetiere: (
    <g {...line}>
      <circle cx="19.6" cy="4" r="1.9" />
      <path d="M19.6 5.9v3.4M13 17.5v-3.8c0-2.6 1.7-4.4 4.4-4.4h4.4c2.7 0 4.4 1.8 4.4 4.4v3.8M13 13.4l-2.8-1.6M13 13.2h13.2M12.8 17.5h13.6M12.8 17.5v20M26.4 17.5v20M17.3 17.5v14.2M22 17.5v14.2M26.4 18.7h3.2v13h-3.2M12.8 31.7h13.6M12.8 34h13.6M17.3 34v3.5M22 34v3.5" />
    </g>
  ),
  filter: (
    <g {...line}>
      <path d="M7.4 3h21.8l-6.2 14.4h-9.4L7.4 3ZM9 6.9h18.4M10.8 11h14.9M12.4 14.6h11.8M28.6 4.6c3.2-.4 5.4.8 5.4 3.4 0 3.4-3.6 5.6-7.8 6M7.6 19.6h21.8M13.6 17.4v2.2M23 17.4v2.2M12.4 19.6v14.6c0 1.6.9 2.6 2.6 2.6h7.2c1.7 0 2.6-1 2.6-2.6V19.6M12.4 22h12.4M24.8 24.4c2.2-.3 3.6.8 3.6 2.8 0 2.2-1.6 3.8-3.6 4" />
    </g>
  ),
  espresso: (
    <g {...line}>
      <path d="M1.4 15.4h12.8M1.8 18.2h12.4M1.4 15.4v5.8c0 1.4.9 2.4 2.4 2.4h8c1.5 0 2.4-1 2.4-2.4v-5.8M14.2 17.2h2v3.4h-2M16.2 17.2c4.6-.4 8.6-1.6 14.4-1.6 5 0 8 1.6 8 3.4s-3 3.4-8 3.4c-5.8 0-9.8-1.2-14.4-1.6" />
      <path d="M5 23.6c-.4 3.2.6 4.6 1.6 6.2.6 1 .9 1.9 1 3 1.5-1.1 2.3-2.3 2.5-4.3.1-1.8.7-3.4 1.4-4.9M8.6 23.6c-.6 1.6-1 3.2-.8 5M10.4 28.2c1.6.2 2.8-.7 2.7-2.3 0-1-.4-1.7-1.2-2.3" />
    </g>
  ),
  kettle: (
    <>
      <path
        fill="currentColor"
        d="M12.6 13.6h13.2l4.4 16.2c.5 1.8-.4 3-2.2 3H10.6c-1.8 0-2.7-1.2-2.2-3l4.2-16.2ZM15.4 12.4c.4-1.7 1.7-2.7 3.8-2.7s3.4 1 3.8 2.7h-7.6ZM18 7.6h2.4v2.2H18z"
      />
      <path
        {...line}
        strokeWidth="1.9"
        d="M10.6 21.6 4.4 13.4 1.6 14.4M27.8 25.4c4.8 0 5.4-3.8 6-7.2.5-3 1.6-4.9 4.4-5"
      />
    </>
  ),
  pot: (
    <>
      <path
        fill="currentColor"
        d="M18.5 3.5h2.6v4h-2.6zM13 15c0-4 2-7 6.8-7s6.8 3 6.8 7l-13.6 0ZM12 16.5h15.6V36H12z"
      />
      <path {...line} strokeWidth="2.2" d="M28.6 19.6h3.2v11h-3.2" />
    </>
  ),
  honey: (
    <g {...line} strokeWidth="2">
      {[
        [20, 20],
        [20, 8.6],
        [20, 31.4],
        [10.1, 14.3],
        [29.9, 14.3],
        [10.1, 25.7],
        [29.9, 25.7],
      ].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y - 5.6}l4.85 2.8v5.6l-4.85 2.8-4.85-2.8v-5.6z`} />
      ))}
    </g>
  ),
  search: (
    <g {...line} strokeWidth="2.6">
      <circle cx="18" cy="18" r="11.5" />
      <path d="m26.5 26.5 7.5 7.5" />
    </g>
  ),
  person: (
    <g {...line} strokeWidth="2.6">
      <circle cx="20" cy="11.5" r="7.5" />
      <path d="M13.8 18.5C9.6 21 6.5 26 6.5 35h27c0-9-3.1-14-7.3-16.5" />
    </g>
  ),
  left: <path {...line} strokeWidth="2.6" d="M24.5 8.5 13 20l11.5 11.5" />,
  right: <path {...line} strokeWidth="2.6" d="M15.5 8.5 27 20 15.5 31.5" />,
  down: <path {...line} strokeWidth="2.4" d="M7 14l13 12.5L33 14" />,
  plus: <path {...line} strokeWidth="2.6" d="M20 5v30M5 20h30" />,
  // The one that's marked by hand on the front of a bag.
  tick: (
    <path
      {...line}
      strokeWidth="4.4"
      d="M3.500 23c4 2 7 5.700 9 10.600C18 19.500 26 8.200 36.500 1"
    />
  ),
};

export const BREWS = ["wholebean", "cafetiere", "filter", "espresso"];

export function Icon({ name, size = 20, className }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      style={{ width: `calc(${size} * var(--px))`, height: `calc(${size} * var(--px))` }}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

/** A single upright bean, as used to count roasts. */
export function BeanIcon({ className }) {
  return (
    <svg viewBox="-9 -11 18 22" className={className} aria-hidden="true">
      <Bean at={[0, 0, 8, 1]} />
    </svg>
  );
}
