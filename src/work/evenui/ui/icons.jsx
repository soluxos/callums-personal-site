/* EvenUI's own icons: 24 by 24, drawn with a 1.75 stroke. */
const PATHS = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M14.5 6l-6 6 6 6" />,
  borders: <rect x="4.5" y="4.5" width="15" height="15" rx="2" strokeDasharray="3 2.5" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chevron: <path d="M7 10l5 5 5-5" />,
  close: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  colour: <path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z" />,
  components: (
    <path d="M12 3.4l2.7 2.7L12 8.8 9.3 6.1zM12 15.2l2.7 2.7-2.7 2.7-2.7-2.7zM6.1 9.3L8.8 12l-2.7 2.7L3.4 12zM17.9 9.3l2.7 2.7-2.7 2.7-2.7-2.7z" />
  ),
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
      <path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
    </>
  ),
  desktop: (
    <>
      <rect x="3.5" y="4.5" width="17" height="11.5" rx="2" />
      <path d="M12 16v3.5M8.5 19.5h7" />
    </>
  ),
  dots: <path d="M6 12h.01M12 12h.01M18 12h.01" strokeWidth="2.6" />,
  download: <path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14" />,
  eye: (
    <>
      <path d="M2.8 12S6 5.8 12 5.8 21.2 12 21.2 12 18 18.2 12 18.2 2.8 12 2.8 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  file: <path d="M13.5 3.5H8a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8zM13.5 3.5V8H18" />,
  fit: (
    <path d="M4 8.5v-2A2.5 2.5 0 0 1 6.5 4h2M15.5 4h2A2.5 2.5 0 0 1 20 6.5v2M20 15.5v2a2.5 2.5 0 0 1-2.5 2.5h-2M8.5 20h-2A2.5 2.5 0 0 1 4 17.5v-2" />
  ),
  fold: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M9 4.5v15M15.8 9.5L13.3 12l2.5 2.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="8.7" />
      <path d="M9.6 9.6a2.4 2.4 0 1 1 3.5 2.2c-.7.4-1.1.9-1.1 1.6M12 16.4v.01" />
    </>
  ),
  laptop: (
    <>
      <rect x="5" y="5.5" width="14" height="9.8" rx="1.6" />
      <path d="M3 18.7h18" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  loading: <path d="M12 4.5a7.5 7.5 0 1 1-7.5 7.5" />,
  minus: <path d="M5.5 12h13" />,
  moon: <path d="M19.6 14.4A8 8 0 0 1 9.6 4.4a8 8 0 1 0 10 10z" />,
  options: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
  page: (
    <>
      <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
      <path d="M8 12h8" />
    </>
  ),
  phone: (
    <>
      <rect x="7.3" y="3" width="9.4" height="18" rx="2.2" />
      <path d="M11 17.8h2" />
    </>
  ),
  plus: <path d="M12 5.5v13M5.5 12h13" />,
  radius: <path d="M5 19v-7a7 7 0 0 1 7-7h7" />,
  refresh: (
    <path d="M19.5 11.2A7.6 7.6 0 0 0 5.7 7.8M4.5 12.8a7.6 7.6 0 0 0 13.8 3.4M5.3 3.8v4.1h4.1M18.7 20.2v-4.1h-4.1" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M15.8 15.8L20 20" />
    </>
  ),
  shadows: (
    <>
      <rect x="4.5" y="4.5" width="11.5" height="11.5" rx="2" />
      <path d="M8.5 19.5h9a2 2 0 0 0 2-2v-9" />
    </>
  ),
  site: (
    <>
      <rect x="9" y="3.5" width="6" height="5" rx="1.25" />
      <rect x="3.5" y="15.5" width="6" height="5" rx="1.25" />
      <rect x="14.5" y="15.5" width="6" height="5" rx="1.25" />
      <path d="M12 8.5V12M6.5 15.5V12h11v3.5" />
    </>
  ),
  sizing: <path d="M14 5h5v5M10 19H5v-5M19 5l-6 6M5 19l6-6" />,
  spacing: (
    <>
      <path d="M4 4v16M20 4v16" />
      <path d="M8 12h8M10.5 9.5L8 12l2.5 2.5M13.5 9.5L16 12l-2.5 2.5" />
    </>
  ),
  spark: (
    <>
      <path d="M10.2 4.2l1.5 4.2c.2.6.7 1.1 1.3 1.3l4.2 1.5-4.2 1.5c-.6.2-1.1.7-1.3 1.3l-1.5 4.2L8.7 14c-.2-.6-.7-1.1-1.3-1.3L3.2 11.2l4.2-1.5c.6-.2 1.1-.7 1.3-1.3z" />
      <path d="M18 15.3v5M15.5 17.8h5" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="3.8" />
      <path d="M12 3v1.8M12 19.2V21M3 12h1.8M19.2 12H21M5.6 5.6l1.3 1.3M17.1 17.1l1.3 1.3M18.4 5.6l-1.3 1.3M6.9 17.1l-1.3 1.3" />
    </>
  ),
  tablet: (
    <>
      <rect x="5.5" y="3.5" width="13" height="17" rx="2" />
      <path d="M11 17.4h2" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="6.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 2.8v2.7M12 18.5v2.7M2.8 12h2.7M18.5 12h2.7" />
    </>
  ),
  terminal: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="M7.5 9.8l2.5 2.2-2.5 2.2M12.5 14.5h4" />
    </>
  ),
  trend: <path d="M4 16.5l5-5 3.5 3.5 7-7M14.5 8h5v5" />,
  type: <path d="M5.5 7.5V5h13v2.5M12 5v14M9.5 19h5" />,
  undo: <path d="M8.5 5l-4 4 4 4M4.5 9H15a4.5 4.5 0 0 1 0 9h-4" />,
  wand: (
    <path d="M4.5 19.5l10-10M12.7 7.7l3.6 3.6M18 3.5v3.4M16.3 5.2h3.4M20 11v2.4M18.8 12.2h2.4M9.5 3.8v2.4M8.3 5h2.4" />
  ),
};

export const ICON_NAMES = Object.keys(PATHS);

/** Sized in design pixels, so it grows with whatever it sits in. */
export function Icon({ name, size = 16, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={{
        flex: "none",
        width: `calc(${size} * var(--px))`,
        height: `calc(${size} * var(--px))`,
      }}
    >
      {PATHS[name]}
    </svg>
  );
}

/* The app icon --------------------------------------------------------------- */

const FRAME =
  "M3 8.5V6a3 3 0 0 1 3-3h2.5M15.5 3H18a3 3 0 0 1 3 3v2.5M21 15.5V18a3 3 0 0 1-3 3h-2.5M8.5 21H6a3 3 0 0 1-3-3v-2.5";
const CORNERS = [
  [3.2, 3.2],
  [15.6, 3.2],
  [15.6, 15.6],
  [3.2, 15.6],
];

/** The six options for the icon, in the order they were numbered. The last one was chosen. */
export const MARKS = [
  { name: "Scan frame", draw: <path d={`${FRAME}M7.5 12h9`} /> },
  {
    name: "Focus",
    draw: (
      <>
        <path d={FRAME} />
        <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: "Selection",
    draw: (
      <>
        <rect x="5.6" y="5.6" width="12.8" height="12.8" strokeWidth="1.8" />
        {CORNERS.map(([x, y]) => (
          <rect
            key={`${x}${y}`}
            x={x}
            y={y}
            width="5.2"
            height="5.2"
            rx="1.3"
            fill="currentColor"
            stroke="none"
          />
        ))}
      </>
    ),
  },
  {
    name: "Selection (open)",
    draw: (
      <>
        <path d="M10.4 5.8h3.2M10.4 18.2h3.2M5.8 10.4v3.2M18.2 10.4v3.2" strokeWidth="1.9" />
        {CORNERS.map(([x, y], index) => (
          <rect
            key={`${x}${y}`}
            x={x + 0.2}
            y={y + 0.2}
            width="4.8"
            height="4.8"
            rx="1.4"
            strokeWidth="1.9"
            fill={index === 2 ? "currentColor" : "none"}
          />
        ))}
      </>
    ),
  },
  {
    name: "Inspect",
    draw: (
      <>
        <path d="M9 3H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h2M15 3h2a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-2" />
        <circle cx="12" cy="12" r="2.7" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: "Frame + element",
    draw: (
      <>
        <path d={FRAME} />
        <rect x="8" y="8" width="8" height="8" rx="2" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

/** EvenUI's mark: a frame around one element. `option` picks one of the earlier ideas. */
export function Mark({ size = 22, option = 5, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={{
        flex: "none",
        width: `calc(${size} * var(--px))`,
        height: `calc(${size} * var(--px))`,
      }}
    >
      {MARKS[option].draw}
    </svg>
  );
}
