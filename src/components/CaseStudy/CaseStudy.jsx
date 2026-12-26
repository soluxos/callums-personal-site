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

/** Frames next to each other, on the page's columns, or half the page each. `wide` ones take two. */
export function Frames({ halves, children }) {
  return (
    <div className={styles.frames} data-halves={halves || undefined}>
      {children}
    </div>
  );
}

/**
 * Something real, small, in the middle of a card: part of a screenshot, or whatever's inside it. Its
 * caption is where a title is on the homepage.
 *
 * width, height  the file's own, in pixels, with `density` of them to one of the screen's
 * part           [left, top, across, down], in the screenshot's own (screen) pixels. Always the corner of
 *                something, so that nothing's cut off on that side. Leave it out for all of it
 * phone          a `part` of its own, for one that would be too small to read there
 * size           how wide it is, in pixels, when there's room
 */
export function Frame({
  src,
  alt,
  width,
  height,
  density = 2,
  part = [0, 0, width / density, height / density],
  phone = part,
  size,
  wide,
  caption,
  children,
}) {
  const real = width / density;
  const vars = ([left, top, across, down], on = "") => ({
    [`--${on}left`]: left,
    [`--${on}top`]: top,
    [`--${on}across`]: across,
    [`--${on}down`]: down,
  });
  return (
    <figure className={styles.frame} data-wide={wide || undefined}>
      <div style={{ "--size": `${size}px` }}>
        {children ?? (
          <div
            className={styles.part}
            style={{ "--real": real, ...vars(part), ...vars(phone, "phone-") }}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={`(width < 672px) ${Math.round((real / phone[2]) * 340)}px, ${Math.round((real / part[2]) * size)}px`}
            />
          </div>
        )}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
