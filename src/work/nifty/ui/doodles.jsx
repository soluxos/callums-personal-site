// The template's cut-out shapes, each in its own box: [width, height] and what's drawn in it. Ink sits
// a little off the colour, as if it was printed in a hurry.

const INK = "#10131f";
// For the two that are nothing but ink. Straight on a card in the dark, they have to be light.
const ONLY_INK = "var(--only-ink, #10131f)";
const BLUE = "#4fb0dc";
const PINK = "#f07fb4";
const RED = "#f3471f";
const YELLOW = "#ffc93a";
const GREEN = "#35a566";

const ink = {
  fill: "none",
  stroke: INK,
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const DOTS = [
  [38, 20],
  [55, 17],
  [70, 25],
  [24, 34],
  [44, 36],
  [60, 40],
  [79, 42],
  [30, 50],
  [50, 54],
  [70, 58],
  [22, 66],
  [41, 70],
  [58, 73],
  [80, 72],
  [33, 86],
  [51, 90],
  [68, 87],
  [46, 104],
  [62, 103],
];

export const DOODLES = {
  scribble: {
    size: [120, 120],
    art: (
      <>
        <path
          d="M61 4c31-2 56 20 56 53 1 34-22 58-55 59C28 118 4 95 3 62 1 29 27 6 61 4Z"
          fill={BLUE}
        />
        <path
          {...ink}
          d="M17 24c26-26 86-14 88 30 2 36-44 62-72 44-30-20-14-74 28-78 40-4 62 44 38 72-24 26-74 22-82-10-8-34 30-52 58-40 30 12 32 58 4 70-28 10-54-16-48-46C38 28 76 4 96 22"
        />
        <path {...ink} d="M46 6c-20 30 6 100 40 104M9 48c36-14 86 2 102 34" />
      </>
    ),
  },
  blob: {
    size: [220, 140],
    art: (
      <>
        <path
          d="M4 96C2 58 50 30 98 17c48-13 104-16 115 14 10 28-24 62-70 82-44 19-86 27-110 21C15 129 5 116 4 96Z"
          fill={PINK}
        />
        <path
          {...ink}
          strokeWidth="3"
          d="M9 116c8-14 14-52 19-51 6 2-2 50 5 52 8 1 28-68 37-68 8 1-8 72 1 74 10 1 34-88 45-88 9 1-12 78-1 78 10-1 32-88 43-90 10 0-10 72 1 72 9-1 24-62 34-64 8 0-2 32 4 36"
        />
      </>
    ),
  },
  ribbon: {
    size: [70, 120],
    art: (
      <>
        <path
          d="M20 12c30-2 34 20 20 38s-8 34 12 42"
          {...ink}
          strokeWidth="24"
          transform="translate(-4 4)"
        />
        <path d="M20 12c30-2 34 20 20 38s-8 34 12 42" {...ink} stroke={RED} strokeWidth="23" />
        <path
          d="M20 12c30-2 34 20 20 38s-8 34 12 42"
          {...ink}
          stroke="#fff"
          strokeWidth="4.6"
          strokeDasharray="0.1 11"
        />
      </>
    ),
  },
  pebble: {
    size: [104, 122],
    art: (
      <>
        <path
          d="M52 3c22-3 44 4 47 30 2 20-3 40-3 56-1 20-18 31-42 30C26 118 10 110 8 86 7 66 2 46 6 30 10 10 32 5 52 3Z"
          fill="#fff"
        />
        {DOTS.map(([x, y], index) => (
          <ellipse key={index} cx={x} cy={y} rx="3" ry="3.6" fill={INK} />
        ))}
      </>
    ),
  },
  coil: {
    size: [120, 90],
    art: (
      <path
        {...ink}
        strokeWidth="3"
        d="M8 84c4-12 2-30-2-34-6-6-12 8 0 14 18 8 30-10 24-24-5-12-18-4-10 8 10 14 34 6 34-14 0-16-18-14-16 0 3 18 32 18 38-4 4-16-14-20-16-6-2 20 30 22 40 0 6-14-8-20-12-8-4 14 14 22 28 8"
      />
    ),
  },
  flower: {
    size: [60, 60],
    art: (
      <>
        <g fill={GREEN}>
          {[0, 60, 120, 180, 240, 300].map(angle => (
            <circle key={angle} cx="30" cy="15" r="11" transform={`rotate(${angle} 30 30)`} />
          ))}
          <circle cx="30" cy="30" r="14" />
        </g>
        <circle cx="30" cy="30" r="9.500" fill={PINK} />
      </>
    ),
  },
  bean: {
    size: [130, 56],
    art: (
      <>
        <path
          d="M10 16C24 0 100 2 118 12c14 8 12 30-4 36-18 7-82 8-98 0C2 41 0 27 10 16Z"
          fill={GREEN}
        />
        <path
          {...ink}
          strokeWidth="3"
          d="M22 9c2 16 10 30 14 42M38 6c-2 16 4 32 12 46M58 5c0 16 6 30 8 48M74 5c4 16 4 32 14 46M96 7c0 14 4 28 8 42"
        />
      </>
    ),
  },
  capsule: {
    size: [120, 50],
    art: (
      <>
        <path d="M60 3H25C10 4 3 14 3 26s9 21 23 21h34Z" fill={PINK} />
        <path d="M60 3h34c15 0 23 10 23 22 0 13-9 22-23 22H60Z" fill={YELLOW} />
        <path
          {...ink}
          d="M61 40c6-4 14-26 10-29-5-2-10 26 0 26 9 0 16-24 12-26-6-2-10 26 0 26s16-24 11-26c-5-1-9 26 1 26 7 0 12-10 13-16"
        />
      </>
    ),
  },
  bolt: {
    size: [84, 120],
    art: (
      <>
        <path d="M34 8h46L62 48h20L30 116l14-46H20Z" fill={INK} />
        <path d="M24 5h46L52 45h20L20 113l14-46H8Z" fill={RED} />
      </>
    ),
  },
  spark: {
    size: [40, 40],
    art: <path d="M20 1q2 17 19 19-17 2-19 19-2-17-19-19 17-2 19-19Z" fill={ONLY_INK} />,
  },
  ring: {
    size: [70, 76],
    art: (
      <path
        {...ink}
        stroke={ONLY_INK}
        strokeWidth="9.500"
        d="M38 7C20 5 8 20 8 40c0 18 12 30 28 29 16-2 27-16 26-34C61 20 52 9 34 9"
      />
    ),
  },
};
