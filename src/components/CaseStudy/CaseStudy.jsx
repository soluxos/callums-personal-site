import Image from "next/image";
import { ViewTransition } from "react";
import styles from "./CaseStudy.module.css";

/**
 * The page. It's the homepage's grid: words are always in the first column, and what they're about is
 * always in the rest.
 */
export function CaseStudy(props) {
  return <main className={styles.page} {...props} />;
}

/** `items` are up to five [label, value] pairs. A value can have a link in it. */
export function Facts({ items }) {
  return (
    <dl className={styles.facts}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The first screen, all of it at once: the name, what it is and its `facts`, beside the `hero`. That's a
 * `Scene`, and it's what the homepage's card turns into. Without one it's just the words.
 */
export function Opening({ slug, title, facts, hero, children }) {
  if (!hero) {
    return (
      <header className={styles.plain}>
        <h1>{title}</h1>
        <p>{children}</p>
      </header>
    );
  }
  return (
    <header className={styles.opening}>
      <div className={styles.name}>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
      <ViewTransition name={`stage-${slug}`} share="stage" default="none">
        {hero}
      </ViewTransition>
      <Facts items={facts} />
    </header>
  );
}

/**
 * A page that's about what's on it: a post, or a list of things. Its name and a line or two stay beside
 * that for as long as it takes to go by.
 */
export function Index({ as: As = "section", title, text, facts, children }) {
  return (
    <As className={styles.index}>
      <div className={styles.name}>
        <h1>{title}</h1>
        {text ? <p>{text}</p> : null}
        {facts ? <Facts items={facts} /> : null}
      </div>
      <div className={styles.contents}>{children}</div>
    </As>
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

/**
 * A heading and a few lines, which stay beside the cards they're about for as long as those are on the
 * screen. `children` are the cards, in two columns: a `Scene` or `Frame` takes both unless it's `half`.
 */
export function Chapter({ title, text, children }) {
  return (
    <section className={styles.chapter}>
      <div className={styles.words}>
        <h2>{title}</h2>
        {text ? <Paragraphs>{text}</Paragraphs> : null}
      </div>
      <div className={styles.cards}>{children}</div>
    </section>
  );
}

/**
 * Only words, with a quiet label where a chapter's heading would be. It's a pause between chapters.
 *
 * title     a line that says it all, a little larger
 * text      a paragraph, or an array of them
 * children  anything else that goes there
 */
export function Passage({ label, title, text, children }) {
  return (
    <section className={styles.passage}>
      {title ? <p className={styles.label}>{label}</p> : <h2 className={styles.label}>{label}</h2>}
      <div>
        {title ? <h2>{title}</h2> : null}
        {text ? <Paragraphs>{text}</Paragraphs> : null}
        {children}
      </div>
    </section>
  );
}

/** Who did what: a sentence each. Leave one out when it's empty. */
export function Role({ owned, shared, others }) {
  const lines = [
    ["I owned", owned],
    ["I shared", shared],
    ["Others did", others],
  ].filter(([, line]) => line);
  return (
    <section className={styles.passage}>
      <h2 className={styles.label}>My role</h2>
      <div className={styles.role}>
        {lines.map(([label, line]) => (
          <div key={label}>
            <h3>{label}</h3>
            <p>{line}</p>
          </div>
        ))}
      </div>
    </section>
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
 * half           takes one of the chapter's two columns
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
  half,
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
    <figure className={styles.frame} data-half={half || undefined}>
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
