import styles from "./Ending.module.css";
import Write from "./Write";

const ELSEWHERE = [
  ["LinkedIn", "https://www.linkedin.com/in/callumharrod/"],
  ["GitHub", "https://github.com/soluxos"],
];

/** The end of every page: how to get in touch, on the same columns as everything above it. */
export default function Ending() {
  return (
    <footer className={styles.ending}>
      <div>
        <h2 className="sr-only">Get in touch</h2>
        <Write />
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
      </div>
    </footer>
  );
}
