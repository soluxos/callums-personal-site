import { picture } from "@/components/Stage/picture";
import { DOODLES } from "./doodles";
import { fontVariables } from "./fonts";
import { LAYOUTS, PARTS } from "./layouts";
import { PATTERNS } from "./patterns";
import styles from "./ui.module.css";

export { LAYOUTS };

const cx = (...names) => names.filter(Boolean).join(" ");

/** Wraps anything built from this library: supplies its tokens and type. */
/** For what's straight on one of the site's cards, so that it can be read in the dark. */
export const { loose } = styles;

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

/** The template's one button. `small` is how it is in the menu. */
export function Button({ children, pressed, small, ...props }) {
  return (
    <button
      type="button"
      className={styles.button}
      data-pressed={pressed || undefined}
      data-small={small || undefined}
      {...props}
    >
      <Basket />
      {children}
    </button>
  );
}

export function NavBar({ links, current, className, children }) {
  return (
    <div className={cx(styles.nav, className)}>
      <span>
        <Logo />
        Nifty
      </span>
      <div>
        {links.map(link => (
          <button
            key={link}
            type="button"
            className={styles.link}
            data-current={link === current || undefined}
            {...picture}
          >
            {link}
          </button>
        ))}
      </div>
      {children}
    </div>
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

export function Logo() {
  return (
    <span className={styles.logo}>
      {[0, 1, 3, 2].map(place => (
        <span key={place}>
          <LogoPiece place={place} />
        </span>
      ))}
    </span>
  );
}

/**
 * A page with one of the layouts on it, by number. Give it another and everything moves to its new
 * place. `plain` is for a small one, in grey.
 */
export function Layout({ number, plain }) {
  const layout = LAYOUTS[number];
  return (
    <span className={styles.layout} data-plain={plain || undefined}>
      {PARTS.map((part, index) => {
        const [x, y, w, h] = layout[part] ?? [48, 40, 0, 0];
        return (
          <span
            key={part}
            data-part={part}
            style={{ "--x": x, "--y": y, "--w": w, "--h": h, "--order": index }}
          />
        );
      })}
    </span>
  );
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
