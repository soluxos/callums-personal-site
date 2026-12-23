import styles from "./Thumb.module.css";

/*
 * Halcyon's pages, small enough to sit on a card. Give one --thumb-w, how wide it's shown, and it
 * draws itself to that.
 */

const Bones = ({ count }) => Array.from({ length: count }, (_, index) => <i key={index} />);

const BODY = {
  home: (
    <>
      <p>
        <b />
        <b />
      </p>
      <section>
        <Bones count={6} />
      </section>
    </>
  ),
  split: (
    <>
      <p>
        <b />
        <b />
      </p>
      <section />
    </>
  ),
  dark: (
    <section>
      <Bones count={3} />
    </section>
  ),
  article: <section />,
  docs: (
    <>
      <aside>
        <Bones count={5} />
      </aside>
      <section />
      <div>
        <Bones count={3} />
      </div>
    </>
  ),
  pricing: (
    <section>
      <Bones count={3} />
    </section>
  ),
  list: (
    <section>
      <Bones count={4} />
    </section>
  ),
  form: (
    <section>
      <Bones count={3} />
      <b />
    </section>
  ),
  // A test page from the first builds, before there was a Halcyon.
  fixture: (
    <>
      <div>
        <Bones count={3} />
      </div>
      <p>
        <b />
        <b />
        <b />
      </p>
    </>
  ),
};

/** `kind` is one of the layouts above, `title` the page's heading. */
export default function Thumb({ kind, title }) {
  return (
    <div className={styles.thumb} data-kind={kind}>
      <header>
        <i />
        <span>{kind === "fixture" ? "Home" : "Halcyon"}</span>
      </header>
      <h6>{title}</h6>
      {BODY[kind]}
    </div>
  );
}
