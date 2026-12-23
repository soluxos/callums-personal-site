import { DOODLES } from "./doodles";
import { fontVariables } from "./fonts";
import { PATTERNS } from "./patterns";
import styles from "./ui.module.css";

const cx = (...names) => names.filter(Boolean).join(" ");

/** Wraps anything built from this library: supplies its tokens and type. */
export function NiftyUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

export function Headline({ children, className }) {
  return <p className={cx(styles.headline, className)}>{children}</p>;
}

const Basket = () => (
  <svg viewBox="0 0 20 20" className={styles.basket} aria-hidden="true">
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 8h16l-1.5 8.200a1.600 1.600 0 0 1-1.600 1.300H5.100a1.600 1.600 0 0 1-1.600-1.300ZM6 8l2.600-5.500M14 8l-2.600-5.500M7.700 11.500v2.700M10 11.500v2.700M12.300 11.500v2.700" />
    </g>
  </svg>
);

/** The template's one button. */
export function Button({ children, pressed }) {
  return (
    <span className={styles.button} data-pressed={pressed || undefined}>
      <Basket />
      {children}
    </span>
  );
}

/** One of the cut-out shapes, `width` design pixels wide. */
export function Doodle({ name, width }) {
  const { size, art } = DOODLES[name];
  return (
    <svg
      viewBox={`0 0 ${size[0]} ${size[1]}`}
      className={styles.doodle}
      style={{ "--width": width }}
      aria-hidden="true"
    >
      {art}
    </svg>
  );
}

/** The logo's four pieces, clockwise from the top left. */
export function LogoPiece({ place }) {
  return <span className={styles.piece} data-place={place} />;
}

/** Bold shapes on coloured paper. The ink draws itself on when `drawn`. */
export function Pattern({ name, drawn }) {
  const { paper, art } = PATTERNS[name];
  return (
    <span className={styles.pattern} style={{ background: paper }} data-drawn={drawn || undefined}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        {art}
      </svg>
    </span>
  );
}

/** Two faces, back to back. Keep adding to `turns` and it only ever turns onwards. */
export function FlipTile({ turns, front, back, delay = 0, corners }) {
  return (
    <span
      className={styles.tile}
      style={{ "--turns": turns, "--delay": `${delay}ms`, "--corners": corners }}
    >
      <span>{front}</span>
      <span>{back}</span>
    </span>
  );
}

const CONFETTI = {
  spark: <path d="M0-9Q1-1 9 0 1 1 0 9-1 1-9 0-1-1 0-9Z" />,
  ring: <circle r="6" fill="none" stroke="currentColor" strokeWidth="3.6" />,
  dot: <circle r="4.5" />,
  dash: (
    <path
      d="M-8 4Q-4-6 0 0T8-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
  ),
};

export function Confetti({ shape, className, ...props }) {
  return (
    <svg
      viewBox="-10 -10 20 20"
      className={cx(styles.confetti, className)}
      aria-hidden="true"
      {...props}
    >
      {CONFETTI[shape]}
    </svg>
  );
}
