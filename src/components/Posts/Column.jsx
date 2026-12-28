import styles from "./Posts.module.css";

/** A page to read: one column, down the middle. */
export function Column({ children }) {
  return (
    <main className={styles.page}>
      <div>{children}</div>
    </main>
  );
}

/** What's at the top of it. `details` is a few short things, on one quiet line. */
export function Heading({ title, text, details }) {
  return (
    <header className={styles.heading}>
      <h1>{title}</h1>
      {text ? <p>{text}</p> : null}
      {details ? (
        <ul>
          {details.filter(Boolean).map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
