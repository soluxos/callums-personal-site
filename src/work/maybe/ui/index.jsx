import ScenePhoto from "@/components/Stage/ScenePhoto";
import { fontVariables } from "./fonts";
import styles from "./ui.module.css";

const cx = (...names) => names.filter(Boolean).join(" ");

export { default as Drink } from "./Drink";

/** Wraps anything built from this library: supplies its tokens and type. */
export function MaybeUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

export function NavBar({ links, current }) {
  return (
    <nav className={styles.nav}>
      <span>Maybe</span>
      <ul>
        {links.map(link => (
          <li key={link} data-current={link === current || undefined}>
            {link}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Heading({ children }) {
  return <p className={styles.heading}>{children}</p>;
}

/** Something for sale. `children` is its picture, and `press` is for a button over the whole of it. */
export function ProductCard({ name, price, press, children }) {
  return (
    <article className={styles.card}>
      <header>
        <span className={styles.pill}>Product</span>
        <span>${price}</span>
      </header>
      <div className={styles.picture}>{children}</div>
      <footer>{name} – Framer Portfolio Theme</footer>
      {press ? <button type="button" className={styles.press} {...press} /> : null}
    </article>
  );
}

/** Something to read: its photo is the whole card. */
export function PostCard({ title, src, focus, press }) {
  return (
    <article className={styles.post}>
      <div>
        <ScenePhoto
          src={src}
          fill
          sizes="(width < 672px) 420px, 620px"
          style={{ objectPosition: focus }}
        />
      </div>
      <span className={styles.pill}>Blog post</span>
      <p>{title}</p>
      {press ? <button type="button" className={styles.press} {...press} /> : null}
    </article>
  );
}

const POSTERS = [
  <div key="float" className={styles.posterFloat}>
    Delivering creative campaigns that float
  </div>,
  <div key="date" className={styles.posterDate}>
    January
    <br />
    Third
  </div>,
  <div key="glow" className={styles.posterGlow} />,
  <div key="ring" className={styles.posterRing} />,
];

/** Another template, for sale on this one. Its posters never stop going by. */
export function Agency() {
  return (
    <div className={styles.agency}>
      <p>A simple digital agency</p>
      <div>
        <div>
          {POSTERS}
          {POSTERS}
        </div>
      </div>
    </div>
  );
}

/** What the other two templates look like, small. */
export function HeyYou() {
  return (
    <div className={cx(styles.preview, styles.heyYou)}>
      <div>
        <p>Hey you.</p>
        <span>
          <ScenePhoto src="/images/about/image-2.jpg" fill sizes="(width < 672px) 700px, 880px" />
        </span>
      </div>
    </div>
  );
}

export function NipAndTuck() {
  return (
    <div className={cx(styles.preview, styles.nipAndTuck)}>
      <div>
        <span>
          <ScenePhoto src="/images/photos/lily.webp" fill sizes="600px" />
        </span>
        <div>
          <p>Our prices</p>
          <i />
          <i />
          <i />
          <b>View our prices</b>
        </div>
      </div>
    </div>
  );
}
