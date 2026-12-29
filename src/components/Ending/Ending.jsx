import styles from "./Ending.module.css";

const EMAIL = "callumharrod1994@hotmail.co.uk";

const ELSEWHERE = [
  ["LinkedIn", "https://www.linkedin.com/in/callumharrod/"],
  ["GitHub", "https://github.com/soluxos"],
];

/** The end of every page: how to get in touch, in one line. */
export default function Ending() {
  return (
    <footer className={styles.ending}>
      <a href={`mailto:${EMAIL}`} className={styles.write}>
        Say hello <span>{EMAIL}</span>
      </a>
      <ul>
        {ELSEWHERE.map(([label, href]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noreferrer">
              {label}
              <span aria-hidden="true">{"\u2009"}↗</span>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
