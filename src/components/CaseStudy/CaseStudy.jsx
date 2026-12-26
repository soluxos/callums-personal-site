import Image from "next/image";
import { ViewTransition } from "react";
import styles from "./CaseStudy.module.css";

/** The page. Text is set on the same columns as the navigation and the homepage's cards. */
export function CaseStudy(props) {
  return <main className={styles.page} {...props} />;
}

/** The name, and a sentence or two on what it is. Four lines at most, so the hero fits. */
export function Opening({ title, children }) {
  return (
    <header className={`${styles.row} ${styles.opening}`}>
      <h1>{title}</h1>
      <p className={styles.lead}>{children}</p>
    </header>
  );
}

/** Under the hero. `items` are up to four [label, value] pairs; a value can be a link. */
export function Facts({ items }) {
  return (
    <dl className={`${styles.row} ${styles.facts}`}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** What came of it, as one figure and a sentence. */
export function Outcome({ figure, children }) {
  return (
    <section className={`${styles.row} ${styles.outcome}`}>
      <strong>{figure}</strong>
      <p>{children}</p>
    </section>
  );
}

/** A link that leaves the site. */
export function Away({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={styles.away}>
      {children}
      <span aria-hidden="true">{"\u2009"}↗</span>
    </a>
  );
}

const Paragraphs = ({ children }) => (
  <div className={styles.text}>
    {[children].flat().map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ))}
  </div>
);

/** The question the project answered, and what made it worth asking. Starts a new part of the page. */
export function Problem({ question, children }) {
  return (
    <section className={styles.chapter} data-act="">
      <div className={`${styles.row} ${styles.problem}`}>
        <h2>{question}</h2>
        <Paragraphs>{children}</Paragraphs>
      </div>
    </section>
  );
}

/**
 * A heading and a few lines of text, and whatever shows it. The layout sets the size of a `Scene`
 * inside it. Never use the same one twice running.
 *
 * layout  "statement"  the page's best moment, once: words, then a scene right across the page
 *         "side"       words in one column, which follow along beside a scene in the rest
 *         "tall"       the same, for something that runs down
 *         "plain"      words, then whatever's under them, on the page's own columns
 * flip    puts the scene on the left, for "side" and "tall"
 * text    a paragraph, or an array of them
 * act     starts a new part of the page, with more room above it
 */
export function Chapter({ title, text, layout = "plain", flip, act, children }) {
  const words = (
    <>
      <h2>{title}</h2>
      {text ? <Paragraphs>{text}</Paragraphs> : null}
    </>
  );
  return (
    <section
      className={styles.chapter}
      data-layout={layout}
      data-flip={flip || undefined}
      data-act={act ? "" : undefined}
    >
      <div className={styles.row}>
        {layout === "side" || layout === "tall" ? (
          <div className={styles.follows}>{words}</div>
        ) : (
          words
        )}
      </div>
      {children}
    </section>
  );
}

/** Two chapters next to each other, each half as wide. */
export function Pair({ children }) {
  return <div className={styles.pair}>{children}</div>;
}

/** Who did what: a sentence each. Leave one out when it's empty. */
export function Role({ owned, shared, others }) {
  const lines = [
    ["I owned", owned],
    ["I shared", shared],
    ["Others did", others],
  ].filter(([, line]) => line);
  return (
    <section className={styles.chapter} data-act="">
      <div className={`${styles.row} ${styles.role}`}>
        <h2>My role</h2>
        {lines.map(([label, line]) => (
          <div key={label}>
            <h3>{label}</h3>
            {[line].flat().map((sentence, index) => (
              <p key={index}>{sentence}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Marks the stage a homepage card turns into. */
export function Arrives({ slug, children }) {
  return (
    <ViewTransition name={`stage-${slug}`} share="stage" default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * A real screenshot, or part of one. What's round it decides how large it is, through `className`.
 *
 * width, height  the file's own, in pixels, with `density` of them to one of the screen's
 * from           the point that goes in the top left corner, in the screenshot's own (screen) pixels:
 *                always the corner of something, so that nothing's cut off on that side
 * zoom           1 is the size it really is. It never shows less than the space it has to fill
 * whole          all of it, as wide as there's room for, instead
 * phone          a `from`, `zoom` or `whole` of its own
 */
export function Shot({
  src,
  alt,
  width,
  height,
  density = 2,
  from = [0, 0],
  zoom = 1,
  whole,
  phone,
  caption,
  className = "",
  children,
}) {
  const real = width / density;
  const small = { from, zoom, whole, ...phone };
  const wide = shown => (shown.whole ? "100vw" : `max(${Math.round(real * shown.zoom)}px, 100vw)`);
  return (
    <figure className={`${styles.shot} ${className}`}>
      <div
        data-whole={whole || undefined}
        data-phone-whole={small.whole || undefined}
        style={{
          "--real": real,
          "--ratio": `${width} / ${height}`,
          "--from-x": from[0],
          "--from-y": from[1],
          "--zoom": zoom,
          "--phone-x": small.from[0],
          "--phone-y": small.from[1],
          "--phone-zoom": small.zoom,
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={`(width < 672px) ${wide(small)}, ${wide({ zoom, whole })}`}
        />
        {children}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
