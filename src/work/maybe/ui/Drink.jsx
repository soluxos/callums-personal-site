import styles from "./drink.module.css";

// [middle x, middle y, size, turned by, how far behind the others it bobs]
const ICE = [
  [112, 112, 56, -14, 0],
  [172, 104, 60, 18, -1.1],
  [138, 164, 58, 8, -2.3],
  [194, 168, 50, -22, -0.6],
  [96, 184, 50, 24, -1.7],
  [152, 226, 60, -9, -0.4],
  [106, 252, 54, 12, -2.6],
  [190, 258, 52, 20, -1.3],
];
const DROPS = [
  [-26, -22, 3.4],
  [-15, -34, 2.4],
  [13, -36, 3],
  [25, -20, 2.2],
];

/**
 * Something cold being poured over ice. The whole width of the glass always fits: the space it's in
 * decides how much wall there is around it, and how far down it goes. `state` is "empty", "pouring",
 * "full" or "draining". Each one on a page needs an `id` of its own.
 */
export default function Drink({ state, id = "drink" }) {
  const url = name => `url(#${id}-${name})`;

  return (
    <svg
      viewBox="50 26 192 210"
      preserveAspectRatio="xMidYMid meet"
      className={styles.drink}
      data-state={state}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-wall`} cx=".5" cy=".35" r=".8">
          <stop offset="0" stopColor="#fbb524" />
          <stop offset="1" stopColor="#ee9b0b" />
        </radialGradient>
        <linearGradient id={`${id}-juice`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ff7f50" />
          <stop offset=".35" stopColor="#f9552f" />
          <stop offset="1" stopColor="#dc3216" />
        </linearGradient>
        <linearGradient id={`${id}-tint`} x1="0" x2="1">
          <stop offset="0" stopColor="#c52a10" stopOpacity=".72" />
          <stop offset=".22" stopColor="#ff6a40" stopOpacity=".36" />
          <stop offset=".72" stopColor="#ff6a40" stopOpacity=".3" />
          <stop offset="1" stopColor="#b8240c" stopOpacity=".74" />
        </linearGradient>
        <linearGradient id={`${id}-ice`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".5" stopColor="#ffe3d6" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff" stopOpacity=".72" />
        </linearGradient>
        <linearGradient id={`${id}-stream`} gradientUnits="userSpaceOnUse" x1="145" x2="159">
          <stop offset="0" stopColor="#d93a18" />
          <stop offset=".4" stopColor="#ff8a5e" />
          <stop offset="1" stopColor="#e2431f" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".1" stopColor="#fff" stopOpacity=".1" />
          <stop offset=".88" stopColor="#fff" stopOpacity=".05" />
          <stop offset="1" stopColor="#fff" stopOpacity=".42" />
        </linearGradient>
        <clipPath id={`${id}-inside`}>
          <path d="M70 0h152v76l-18 344H88L70 76Z" />
        </clipPath>
      </defs>

      <rect x="-300" y="-300" width="900" height="900" fill={url("wall")} />
      <ellipse cx="146" cy="72" rx="79" ry="11" fill="#fff" opacity=".16" />

      {/* Behind the drink, so it always ends wherever the drink has got to. */}
      <g className={styles.pour}>
        <path
          pathLength="1"
          d="M160-160C150 20 156 180 151 420"
          stroke={url("stream")}
          strokeWidth="12"
        />
        <path
          pathLength="1"
          d="M158-160C148 20 154 180 149 420"
          stroke="#ffc9b3"
          strokeWidth="2.6"
        />
      </g>
      <g clipPath={url("inside")}>
        <g className={styles.level}>
          <path d="M60 100h172v400H60Z" fill={url("juice")} />
          <ellipse cx="146" cy="100" rx="78" ry="10" fill="#ff9a74" />
          {ICE.map(([x, y, size, turn, late]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
              <g className={styles.ice} style={{ "--late": `${late}s` }}>
                <rect
                  x={-size / 2}
                  y={-size / 2}
                  width={size}
                  height={size}
                  rx="12"
                  fill={url("ice")}
                />
                <rect
                  x={-size / 2 + 7}
                  y={-size / 2 + 7}
                  width={size - 14}
                  height={size - 14}
                  rx="8"
                  fill="#fff"
                  opacity=".28"
                />
                <path
                  d={`M${-size / 2 + 6} ${size / 6}V${-size / 2 + 14}q0-8 8-8H${size / 8}`}
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity=".9"
                />
              </g>
            </g>
          ))}
          <path d="M60 104q86 22 172 0v400H60Z" fill={url("tint")} />
          <path
            d="M70 103q76 17 152 0"
            fill="none"
            stroke="#ffd2bf"
            strokeWidth="1.6"
            opacity=".8"
          />
        </g>
      </g>

      <g className={styles.splash} transform="translate(151 100)">
        {DROPS.map(([x, y, r], index) => (
          <circle
            key={x}
            r={r}
            fill="#ff7a4c"
            style={{ "--x": `${x}px`, "--y": `${y}px`, "--late": `${index * -0.17}s` }}
          />
        ))}
      </g>

      <path d="M67 72 86 420h120l19-348" fill={url("glass")} />
      <path
        d="M67 72 86 420M225 72 206 420"
        fill="none"
        stroke="#fff"
        strokeWidth="2.200"
        opacity=".7"
      />
      <path d="M84 92l7 134" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".55" />
      <path d="M98 96l3 60" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" opacity=".5" />
      <path d="M208 98l-5 96" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".4" />
      <ellipse
        cx="146"
        cy="72"
        rx="79"
        ry="11"
        fill="none"
        stroke="#fff"
        strokeWidth="2.600"
        opacity=".85"
      />
    </svg>
  );
}
