import styles from "./Ending.module.css";

const EMAIL = "callumharrod1994@hotmail.co.uk";
const ELSEWHERE = [
  ["LinkedIn", "https://www.linkedin.com/in/callumharrod/"],
  ["GitHub", "https://github.com/soluxos"],
];

/** The end of every page: how to get in touch, on the same columns as everything above it. */
export default function Ending() {
  return (
    <footer className={styles.ending}>
      <div>
        <h2>Say hello</h2>
        <p>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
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
