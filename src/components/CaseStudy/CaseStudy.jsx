import Image from "next/image";
import { ViewTransition } from "react";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import WorkCard from "@/components/WorkCard/WorkCard";
import { studies } from "@/work/registry";
import styles from "./CaseStudy.module.css";

/** The page. Text is set on the same columns as the navigation and the homepage's cards. */
export function CaseStudy(props) {
  return <main className={styles.page} {...props} />;
}

/** The name, very large, and a sentence or two on what it is. Four lines at most, so the hero fits. */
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

/** What came of it, as one very large figure and a sentence. */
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
 * layout  "statement"  the page's best moment, once: a large heading, then edge to edge
 *         "side"       words in one column, which follow along beside a scene three columns wide
 *         "tall"       half and half, for something that runs down
 *         "plain"      words, then whatever's under them, on the page's own columns
 * flip    puts the scene on the left, for "side" and "tall"
 * text    a paragraph, or an array of them
 * act     starts a new part of the page, with more room above it
 */
export function Chapter({ title, text, layout = "plain", flip, act, children }) {
  return (
    <section
      className={styles.chapter}
      data-layout={layout}
      data-flip={flip || undefined}
      data-act={act ? "" : undefined}
    >
      <div className={styles.row}>
        <h2>{title}</h2>
        {text ? <Paragraphs>{text}</Paragraphs> : null}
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

/** Short lines with a rule above each, across the page's columns. */
export function Points({ items }) {
  return (
    <ul className={`${styles.row} ${styles.points}`}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/** Results you can count. `items` are [figure, what it counts] pairs, up to four. */
export function Figures({ items }) {
  return (
    <dl className={`${styles.row} ${styles.figures}`}>
      {items.map(([figure, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{figure}</dd>
        </div>
      ))}
    </dl>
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
 * Real screenshots, three at most. The first is shown whole. The rest are cropped to a detail at the
 * size it really is, and on a phone they all are. `focus` is the part to show, as [across, down] in
 * percent. `width` and `height` are the file's own, at two pixels to one. `phone` takes a `focus` of its
 * own and a `zoom` (0.8 unless you say), for when what matters is too wide to fit.
 */
export function Screens({ images }) {
  return (
    <div className={styles.screens}>
      {images.map(({ src, alt, width, height, caption, focus = [0, 0], phone }, index) => (
        <figure key={src}>
          <div
            style={{
              "--width": width / 2,
              "--x": focus[0],
              "--y": focus[1],
              "--phone-x": phone?.focus?.[0],
              "--phone-y": phone?.focus?.[1],
              "--phone-zoom": phone?.zoom,
            }}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={index ? `${width / 2}px` : `(width < 672px) ${width / 2}px, 1400px`}
            />
          </div>
          {caption ? <figcaption>{caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}

const TALL = { 4: "1x3", 1: "1x3" };
const WIDE = { 4: "3x3", 2: "1x3", 1: "1x3" };

/** The next two case studies on the homepage after `slug`, on their own cards. */
export function More({ slug }) {
  const from = studies.findIndex(study => study.slug === slug);
  const next = [1, 2].map(step => studies[(from + step) % studies.length]);
  const cells = arrange([WIDE, TALL]);
  return (
    <Chapter title="More work" act>
      <Masonry>
        {next.map(({ size, ...study }, index) => (
          <div key={study.slug} {...cells[index]}>
            <WorkCard {...study} />
          </div>
        ))}
      </Masonry>
    </Chapter>
  );
}
