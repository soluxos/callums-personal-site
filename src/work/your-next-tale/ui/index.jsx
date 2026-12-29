import { CheckIcon, PlusIcon, StarFilledIcon } from "@radix-ui/react-icons";
import { COVERS } from "./covers";
import { fontVariables } from "./fonts";
import styles from "./ui.module.css";

export { COVERS };

const cx = (...names) => names.filter(Boolean).join(" ");

/** Wraps anything built from this library: supplies its tokens and type. */
/** For what's straight on one of the site's cards, so that it can be read in the dark. */
export const { loose } = styles;

export function TaleUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

function Cover({ name }) {
  return (
    <svg viewBox="0 0 120 180" className={styles.cover} aria-hidden="true">
      {COVERS[name].art}
    </svg>
  );
}

/**
 * A book standing face out. `solid` gives it a spine, pages and a back, for when it will be turned, and
 * `scale` makes it that many times larger.
 */
export function Book({ name, solid, scale = 1, className }) {
  const { title, author, opening, spine } = COVERS[name];
  return (
    <div
      className={cx(styles.book, className)}
      style={{ "--spine": spine[0], "--spine-text": spine[1], "--book": scale }}
      data-solid={solid || undefined}
    >
      {solid ? (
        <>
          <span className={styles.back}>
            {opening ? <q>{opening}</q> : null}
            <span>{author}</span>
          </span>
          <span className={styles.spine}>
            <span>{title}</span>
          </span>
          <span className={styles.top} />
          <span className={styles.edge} />
        </>
      ) : null}
      <span className={styles.front}>
        <Cover name={name} />
      </span>
    </div>
  );
}

/** One of a few, in the app's small capitals: which shelf a book is on, say. */
export function Choice({ options, value, pressed, onChange, label, className }) {
  return (
    <div role="group" aria-label={label} className={cx(styles.choice, className)}>
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === value}
          data-pressed={id === pressed || undefined}
          onClick={() => onChange(id)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

/** What there is to know about a book. */
export function About({ name, quote, className }) {
  const { title, author, opening } = COVERS[name];
  return (
    <div className={cx(styles.about, className)}>
      <h3>{title}</h3>
      <p>{author}</p>
      {quote ? <blockquote>“{opening}…”</blockquote> : null}
    </div>
  );
}

/** Puts a book on a shelf, and says so once it's there. */
export function AddButton({ added, pressed, ...props }) {
  return (
    <button
      type="button"
      className={styles.add}
      aria-pressed={added}
      data-pressed={pressed || undefined}
      {...props}
    >
      {added ? <CheckIcon aria-hidden="true" /> : <PlusIcon aria-hidden="true" />}
      {added ? "On your shelf" : "Add to shelf"}
    </button>
  );
}

/** How far through a book you are. A real slider, so it can be dragged, or moved with the arrow keys. */
export function PageSlider({ page, pages, onChange, dragging }) {
  return (
    <label className={styles.slider} data-dragging={dragging || undefined}>
      <span>
        <b>Page {page}</b>
        <span>of {pages}</span>
      </span>
      <input
        type="range"
        min="0"
        max={pages}
        value={page}
        aria-label="Page"
        onChange={event => onChange(Number(event.target.value))}
        style={{ "--done": page / pages }}
      />
    </label>
  );
}

/** Out of five. */
export function Stars({ value, onChange, className }) {
  return (
    <div role="group" aria-label="Your rating" className={cx(styles.stars, className)}>
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          type="button"
          aria-label={`${star} out of 5`}
          aria-pressed={star === value}
          data-on={star <= value || undefined}
          style={{ "--star": star }}
          onClick={() => onChange(star)}
        >
          <StarFilledIcon aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
