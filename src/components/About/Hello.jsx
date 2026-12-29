import Link from "next/link";
import styles from "./Hello.module.css";

const CVS = [
  ["Product designer CV", "/cv/Callum-Harrod-CV-Product-Designer.pdf"],
  ["Design engineer CV", "/cv/Callum-Harrod-CV-Design-Engineer.pdf"],
];

/** The first card on About, set the way the one on Home is. */
export default function Hello() {
  return (
    <div className={styles.card}>
      <h1>About me</h1>
      <div className={styles.text}>
        <p>
          I’m a product designer and design engineer. My{" "}
          <Link href="/work" className={styles.link}>
            work
          </Link>{" "}
          has a page of its own, so this one is about what I’m into outside of it.
        </p>
        <ul>
          {CVS.map(([label, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer">
                {label}
                <span aria-hidden="true">{"\u2009"}↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
