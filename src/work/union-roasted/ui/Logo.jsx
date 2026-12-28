/** Union's logo, redrawn from the one on the site. */
export function Logo({ className, tagline = true, ...props }) {
  return (
    <svg
      viewBox={tagline ? "0 0 1276 660" : "0 0 1276 330"}
      className={className}
      fill="currentColor"
      // Small text can land a pixel low, and mustn't lose its feet.
      overflow="visible"
      aria-hidden="true"
      {...props}
    >
      <path d={CURLED_U} />
      <path d="M352 4h32l99 119V4h42v198h-31L395 82v120h-43zM615 4h44v197h-44zM1003 4h32l99 119V4h42v198h-31l-99-120v120h-43z" />
      <path fillRule="evenodd" d="M836.5 0a101 102.5 0 1 0 .1 0zM836.5 40a58.5 62.5 0 1 1-.1 0z" />
      <path d="M2 297h1272l-24 30H27z" />
      {tagline ? (
        <g
          fontFamily="var(--union-body)"
          fontWeight="650"
          fontSize="118"
          textAnchor="middle"
          lengthAdjust="spacing"
        >
          <text x="652" y="523" textLength="1074">
            HAND-ROASTED
          </text>
          <text x="652" y="658" textLength="482">
            COFFEE
          </text>
        </g>
      ) : null}
    </svg>
  );
}

const CURLED_U =
  "M146 4H85a57 57 0 0 0 0 114V91a26.5 26.5 0 0 1 0-53h18v84a82.5 82.5 0 0 0 165 0V4h-43v118a39.5 42 0 0 1-79 0z";

/** The U on its own, in a circle. */
export function Mark({ className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="currentColor" />
      <g fill="#ffffff" transform="translate(27 26) scale(.155)">
        <path d={CURLED_U} />
        <path d="M20 262h262v30H20z" />
      </g>
    </svg>
  );
}
