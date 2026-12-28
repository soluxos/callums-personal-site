import styles from "./NameCursor.module.css";

const ARROW = "M1.5 1.5 7.9 17.4 10.6 10.6 17.4 7.9Z";

/**
 * A cursor with a name on it, the way a designer's is in the tools they work in. It's drawn in ems, and
 * its top left corner is the tip.
 */
export default function NameCursor({ name, className = "", ...props }) {
  return (
    <div className={`${styles.cursor} ${className}`} data-part="cursor" {...props}>
      <svg viewBox="0 0 19 19" className={styles.arrow}>
        <path d={ARROW} className={styles.rim} />
        <path d={ARROW} />
      </svg>
      <span className={styles.name} data-part="name">
        {name}
      </span>
    </div>
  );
}
