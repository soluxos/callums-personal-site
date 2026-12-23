// Redrawn from the product, which has its own small set: solid, square-cornered and drawn to pixels.

const frame = <rect x="13.5" y="10.5" width="13" height="11" fill="none" stroke="currentColor" />;

/** What each element looks like on its tile, which is 40 by 32. */
const GLYPHS = {
  container: frame,
  row: (
    <>
      {frame}
      <rect x="19" y="10" width="2" height="12" />
    </>
  ),
  column: (
    <>
      {frame}
      <rect x="19" y="10" width="8" height="12" />
      <rect x="21" y="12" width="4" height="8" fill="var(--tile)" />
    </>
  ),
  wysiwyg: (
    <>
      {frame}
      <rect x="15" y="14" width="5" height="3" />
      <rect x="21" y="14" width="4" height="1" />
      <rect x="21" y="16" width="4" height="1" />
      <rect x="15" y="18" width="10" height="1" />
    </>
  ),
  heading: (
    <>
      <rect x="13" y="10" width="14" height="4" />
      <rect x="13" y="15" width="8" height="4" />
    </>
  ),
  paragraph: (
    <>
      <rect x="13" y="10" width="9" height="2" />
      <rect x="13" y="13" width="13" height="2" />
      <rect x="13" y="16" width="10" height="2" />
      <rect x="13" y="19" width="14" height="2" />
    </>
  ),
  link: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="16.3" cy="12.3" r="2.6" />
      <circle cx="22.7" cy="18.7" r="2.6" />
      <path d="m18.2 14.2 2.6 2.6" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  ),
  quote: (
    <>
      <path d="M13 21v-6.5c0-3 1.6-4.5 4.5-4.5v2c-1.5 0-2.2.8-2.2 2.5h3.2V21Z" />
      <path d="M20.5 21v-6.5c0-3 1.6-4.5 4.5-4.5v2c-1.5 0-2.2.8-2.2 2.5H26V21Z" />
    </>
  ),
  image: (
    <>
      {frame}
      <circle cx="17" cy="14" r="1.3" />
      <path d="m15 20 3.4-3.6 1.8 1.7 2.3-2.9L25 18v2Z" />
    </>
  ),
  button: (
    <>
      <rect x="12" y="11" width="16" height="8" rx="1.5" />
      <rect x="15" y="14.5" width="7" height="1.2" fill="var(--tile)" />
      <path d="m22 16.2 6 2.3-2.5 1.1-1.1 2.6Z" stroke="var(--tile)" strokeWidth=".8" />
    </>
  ),
};

/** An element's coloured tile. Yellow holds other elements; blue is content. */
export function Glyph({ type }) {
  return (
    <svg viewBox="0 0 40 32" fill="currentColor" aria-hidden="true">
      {GLYPHS[type]}
    </svg>
  );
}

const ICONS = {
  caret: [10, <path key="a" d="M0 2.5h10l-5 5Z" />],
  close: [12, <path key="a" d="m1.5 1.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="2.8" />],
  plus: [16, <path key="a" d="M0 8h16M8 0v16" stroke="currentColor" strokeWidth="3" />],
  add: [
    14,
    <g key="a">
      <circle cx="7" cy="7" r="7" />
      <path d="M3 7h8M7 3v8" stroke="var(--on-icon, #212121)" strokeWidth="2" />
    </g>,
  ],
  chevron: [
    14,
    <path key="a" d="m1.5 4.5 5.5 5.5 5.5-5.5" fill="none" stroke="currentColor" strokeWidth="2" />,
  ],
  undo: [
    14,
    <g key="a">
      <path d="M7 2.9a4.6 4.6 0 1 1-4.6 4.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.8.6 4.9 2.9l2.9 2.3Z" />
    </g>,
  ],
  redo: [
    14,
    <g key="a" transform="matrix(-1 0 0 1 14 0)">
      <path d="M7 2.9a4.6 4.6 0 1 1-4.6 4.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.8.6 4.9 2.9l2.9 2.3Z" />
    </g>,
  ],
  search: [
    13,
    <g key="a" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="5.3" cy="5.3" r="4" />
      <path d="m8.4 8.4 3.6 3.6" />
    </g>,
  ],
  eye: [
    16,
    <g key="a">
      <path
        d="M.8 8C2.7 4.8 5.2 3.3 8 3.3S13.3 4.8 15.2 8c-1.9 3.2-4.4 4.7-7.2 4.7S2.7 11.2.8 8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="8" cy="7.8" r="2.9" />
      <circle cx="7" cy="6.7" r=".9" fill="#ffffff" />
    </g>,
  ],
  popout: [
    16,
    <g key="a">
      <path
        d="M.8 9C2.7 5.8 5.2 4.3 8 4.3M15.2 9c-1.9 3.2-4.4 4.7-7.2 4.7S2.7 12.2.8 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="8" cy="8.8" r="2.9" />
      <path d="M10.5 1H15v4.5l-1.6-1.6-2 2-1.3-1.3 2-2Z" />
    </g>,
  ],
  // The two arrows on anything that holds something: pointing in when open, out when closed.
  collapse: [
    12,
    <g key="a">
      <path d="M6.6 1.8v3.6h3.6ZM1.8 6.6h3.6v3.6Z" />
      <path d="m8.3 3.7 3-3m-7.6 7.6-3 3" stroke="currentColor" strokeWidth="1.6" />
    </g>,
  ],
  expand: [
    12,
    <g key="a">
      <path d="M7.4.8h3.8v3.8ZM.8 7.4v3.8h3.8Z" />
      <path d="M9.5 2.5 6.7 5.3M2.5 9.5l2.8-2.8" stroke="currentColor" strokeWidth="1.6" />
    </g>,
  ],
  dots: [
    14,
    <g key="a">
      <circle cx="2" cy="7" r="2" />
      <circle cx="7" cy="7" r="2" />
      <circle cx="12" cy="7" r="2" />
    </g>,
  ],
  grip: [
    12,
    <g key="a">
      {[2, 6, 10].flatMap(y => [
        <circle key={`l${y}`} cx="3.5" cy={y} r="1.2" />,
        <circle key={`r${y}`} cx="8.5" cy={y} r="1.2" />,
      ])}
    </g>,
  ],
  edit: [
    14,
    <g key="a">
      <path d="M11.5 7.8v4.7h-10v-10h5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="m5 9.2.4-2.3L11.2 1 13 2.8 7.3 8.7Z" />
    </g>,
  ],
  pencil: [
    14,
    <path key="a" d="m1 13 .8-3.7 7.3-7.3 2.9 2.9-7.3 7.3ZM10 1.1 11.1 0 14 2.9 12.9 4Z" />,
  ],
  check: [
    14,
    <path key="a" d="m1.5 7.5 3.8 3.8 7.2-8" fill="none" stroke="currentColor" strokeWidth="2.6" />,
  ],
  pause: [12, <path key="a" d="M2 1h3v10H2zM7 1h3v10H7z" />],
  reload: [
    16,
    <g key="a" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M13.8 6.5A6 6 0 0 0 3 4.7M2.2 9.5A6 6 0 0 0 13 11.3" />
      <path
        d="M14.8 1.8v5.2H9.6L14.8 1.8ZM1.2 14.2V9h5.2L1.2 14.2Z"
        fill="currentColor"
        stroke="none"
      />
    </g>,
  ],
  resize: [
    20,
    <path
      key="a"
      d="M4 10h12M0 10l5-4.5v9Zm20 0-5-4.5v9Z"
      stroke="currentColor"
      strokeWidth="1.8"
    />,
  ],
  list: [
    14,
    <g key="a">
      {[1.5, 6, 10.5].map(y => (
        <g key={y}>
          <rect y={y} width="2" height="2" />
          <rect x="4" y={y} width="10" height="2" />
        </g>
      ))}
    </g>,
  ],
  tree: [14, <path key="a" d="M1 1h12v3H4v1.5h9v3H4V10h9v3H1V1Z" />],
  bin: [
    14,
    <path
      key="a"
      d="M5 0h4v1.5h4v2H1v-2h4ZM2 4.5h10L11.3 14H2.7Zm2.5 1.8.3 6h1l-.2-6Zm4 0-.2 6h1l.3-6Z"
    />,
  ],
  cog: [
    14,
    <path
      key="a"
      fillRule="evenodd"
      d="M5.9 0h2.2l.3 1.9 1 .4L11 1.2 12.7 3l-1.1 1.5.4 1 2 .4v2.2l-2 .4-.4 1 1.1 1.5L11 12.8l-1.6-1.1-1 .4-.3 1.9H5.9l-.3-1.9-1-.4L3 12.8 1.3 11l1.1-1.5-.4-1-2-.4V5.9l2-.4.4-1L1.3 3 3 1.2l1.6 1.1 1-.4ZM7 4.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Z"
    />,
  ],
  // Screen sizes, largest first.
  xl: [
    30,
    <g key="a">
      <path d="M2 5h26v17H2Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 26h10v1.8H10ZM13.5 22h3v4h-3Z" />
    </g>,
  ],
  lg: [
    30,
    <g key="a">
      <path d="M2 5h26v16H2Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M1.2 18h27.6v5.5H18.5V28h-7v-4.5H1.2Z" />
    </g>,
  ],
  sm: [
    30,
    <g key="a">
      <path d="M6 7h18v13H6Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M1 22.5h28v1.2c0 .7-.6 1.3-1.3 1.3H2.3c-.7 0-1.3-.6-1.3-1.3Z" />
    </g>,
  ],
  xs: [
    30,
    <path
      key="a"
      fillRule="evenodd"
      d="M7 9h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8c0-1.1.9-2 2-2Zm2 2v8h12v-8Zm-2.7 3.2v1.6h1.2v-1.6Z"
    />,
  ],
  home: [
    18,
    <g key="a">
      <circle cx="9" cy="9" r="9" />
      <path
        d="M5.5 12.8H3.8M5.5 12.8V8.3L9 5.2l3.5 3.1v4.5h-2V9.7a1.5 1.5 0 0 0-3 0v3.1Z"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
      />
    </g>,
  ],
};

export function Icon({ name, size, ...props }) {
  const [box, art] = ICONS[name];
  const side = `calc(${size ?? box} * var(--px))`;
  return (
    <svg
      viewBox={`0 0 ${box} ${box}`}
      fill="currentColor"
      aria-hidden="true"
      style={{ width: side, height: side, flex: "none" }}
      {...props}
    >
      {art}
    </svg>
  );
}
