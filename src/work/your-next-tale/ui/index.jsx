import { ArrowRightIcon } from "@radix-ui/react-icons";
import { COVERS } from "./covers";
import { fontVariables } from "./fonts";
import styles from "./ui.module.css";

export { COVERS };

const cx = (...names) => names.filter(Boolean).join(" ");

/** Wraps anything built from this library: supplies its tokens and type. */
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

export function Shelf({ children }) {
  return <div className={styles.shelf}>{children}</div>;
}

/** The frosted note that opens beside a book. */
export function Note({ name, className, ...props }) {
  const { title, author, opening } = COVERS[name];
  return (
    <section className={cx(styles.note, className)} {...props}>
      <h3>{title}</h3>
      <p>By {author}</p>
      <blockquote>{opening}…</blockquote>
      <button type="button">
        View book
        <ArrowRightIcon aria-hidden="true" />
      </button>
    </section>
  );
}
