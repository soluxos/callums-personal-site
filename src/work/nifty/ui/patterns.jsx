// The bold cut-paper shapes from the template, one to a tile. Each is 100 × 100, and every ink line
// has pathLength 1 so it can be drawn on.

const INK = "#111111";
const ink = {
  fill: "none",
  stroke: INK,
  strokeWidth: 4.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  pathLength: 1,
};

const dashes = [
  [28, 26, 30],
  [48, 18, -20],
  [68, 28, 60],
  [20, 48, -50],
  [42, 40, 10],
  [62, 48, -30],
  [82, 46, 20],
  [32, 66, 70],
  [52, 64, -10],
  [74, 68, 45],
  [44, 84, 20],
  [64, 84, -60],
];

export const PATTERNS = {
  scribble: {
    paper: "#5fb0dd",
    art: (
      <>
        {[8, 46, 84, 122, 158].map((turn, index) => (
          <ellipse
            key={turn}
            {...ink}
            strokeWidth="3.6"
            cx={50 + (index % 2 ? 2 : -2)}
            cy="50"
            rx="39"
            ry={[22, 27, 18, 25, 20][index]}
            transform={`rotate(${turn} 50 50)`}
          />
        ))}
      </>
    ),
  },
  zigzag: {
    paper: "#e883bf",
    art: (
      <path
        {...ink}
        strokeWidth="5"
        d="M-6 84C6 62 12 42 18 22q1-4 2 0l9 54q1 4 2 0l15-60q1-4 2 0l8 58q1 4 2 0l15-60q1-4 2 0l7 50q1 4 2 0 8-24 22-46"
      />
    ),
  },
  stripes: {
    paper: "#36a35f",
    art: (
      <>
        {[-10, 14, 38, 62, 86].map(x => (
          <path key={x} {...ink} d={`M${x} 104 ${x + 34} -4`} />
        ))}
      </>
    ),
  },
  dashes: {
    paper: "#ffffff",
    art: (
      <>
        {dashes.map(([x, y, turn]) => (
          <path
            key={`${x}-${y}`}
            {...ink}
            d="M-4 0H4"
            transform={`translate(${x} ${y}) rotate(${turn})`}
          />
        ))}
      </>
    ),
  },
  squiggle: {
    paper: "#ffffff",
    art: (
      <>
        <path
          {...ink}
          d="M22 14c26 0 30 18 14 30s-14 26 8 26 38-4 36 18"
          stroke="#f2512c"
          strokeWidth="21"
        />
        <path
          {...ink}
          d="M22 14c26 0 30 18 14 30s-14 26 8 26 38-4 36 18"
          stroke="#fff"
          strokeWidth="3"
        />
      </>
    ),
  },
  bolt: {
    paper: "#ffcb3d",
    art: (
      <>
        <path d="M62 12 26 56h20L38 90l38-48H54L62 12Z" fill="#f2512c" />
        <path {...ink} d="M66 14 30 58h20L42 92l38-48H58L66 14Z" />
      </>
    ),
  },
  flower: {
    paper: "#bfe8c9",
    art: (
      <>
        <g fill="#e883bf">
          {[0, 60, 120, 180, 240, 300].map(angle => (
            <circle key={angle} cx="50" cy="29" r="14.5" transform={`rotate(${angle} 50 50)`} />
          ))}
        </g>
        <circle cx="50" cy="50" r="12" fill="#f2512c" />
        <circle {...ink} cx="50" cy="50" r="12" />
      </>
    ),
  },
  curls: {
    paper: "#cdbcf5",
    art: (
      <path
        {...ink}
        strokeWidth="5"
        d="M-4 84c20 6 36-8 34-32S6 34 10 54s34 20 44-8-14-38-18-16 30 26 42 2-10-38-14-18 22 24 42 0"
      />
    ),
  },
  sun: {
    paper: "#f2512c",
    art: (
      <>
        <circle cx="50" cy="50" r="19" fill="#ffcb3d" />
        {Array.from({ length: 10 }, (_, index) => (
          <path key={index} {...ink} d="M50 23V10" transform={`rotate(${index * 36} 50 50)`} />
        ))}
      </>
    ),
  },
  waves: {
    paper: "#ffffff",
    art: (
      <>
        {[20, 40, 60, 80].map((y, index) => (
          <path
            key={y}
            {...ink}
            stroke={index % 2 ? "#5fb0dd" : INK}
            strokeWidth={index % 2 ? 9 : 4.5}
            d={`M-4 ${y}q13.5-15 27 0t27 0 27 0 27 0`}
          />
        ))}
      </>
    ),
  },
  arches: {
    paper: "#ffcb3d",
    art: (
      <>
        <path d="M14 100V58a36 36 0 0 1 72 0v42Z" fill="#36a35f" />
        <path d="M30 100V60a20 20 0 0 1 40 0v40Z" fill="#fff" />
        <path {...ink} d="M14 100V58a36 36 0 0 1 72 0v42" />
        <path {...ink} d="M30 100V60a20 20 0 0 1 40 0v40" />
      </>
    ),
  },
  loop: {
    paper: "#e883bf",
    art: (
      <>
        <circle cx="50" cy="50" r="24" fill="none" stroke="#fff" strokeWidth="17" />
        <circle {...ink} cx="50" cy="50" r="33" />
        <circle {...ink} cx="50" cy="50" r="15" />
      </>
    ),
  },
};
