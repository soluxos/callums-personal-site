import Image from "next/image";
import { ViewTransition } from "react";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import WorkCard from "@/components/WorkCard/WorkCard";
import { registry } from "@/work/registry";
import styles from "./CaseStudy.module.css";

/** The page. Text is set on the same columns as the navigation and the homepage's cards. */
export function CaseStudy(props) {
  return <main className={styles.page} {...props} />;
}

/** `facts` are [label, value] pairs. `link` is { href, label } for something to go and try. */
export function Opening({ title, facts, link, children }) {
  return (
    <header className={`${styles.row} ${styles.opening}`}>
      <h1>{title}</h1>
      <div className={styles.lead}>
        <p>{children}</p>
        {link ? (
          <p>
            <Away href={link.href}>{link.label}</Away>
          </p>
        ) : null}
      </div>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </header>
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

/**
 * A heading and a few lines of text, then whatever shows it.
 *
 * lead  one sentence in larger type: the question the project answered
 * text  a paragraph, or an array of them
 */
export function Chapter({ title, lead, text, children }) {
  return (
    <section className={styles.chapter}>
      <div className={styles.row}>
        <h2>{title}</h2>
        {lead || text ? (
          <div className={styles.text}>
            {lead ? <p className={styles.question}>{lead}</p> : null}
            {[text ?? []].flat().map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/** Who did what. Each list is an array of short lines; leave one out when it's empty. */
export function Role({ summary, owned, shared, others }) {
  const groups = [
    ["What I owned", owned],
    ["What I shared", shared],
    ["What others did", others],
  ].filter(([, items]) => items?.length);
  return (
    <Chapter title="My role" text={summary}>
      <div className={`${styles.row} ${styles.role}`} data-groups={groups.length}>
        {groups.map(([title, items]) => (
          <div key={title}>
            <h3>{title}</h3>
            <Points items={items} />
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/** Short lines with a rule above each. On its own it runs across the page's columns. */
export function Points({ items }) {
  return (
    <ul className={styles.points}>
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
    <ViewTransition name={`stage-${slug}`} share="auto" default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * Real screenshots, each on a grey card with an optional caption under it. The first is shown
 * large and the rest in pairs; `wide` makes any other one large too.
 */
export function Screens({ images }) {
  return (
    <div className={styles.screens}>
      {images.map(({ src, alt, width, height, caption, wide }, index) => (
        <figure key={src} data-wide={wide || index === 0 || undefined}>
          <div>
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="(width < 672px) 750px, 1400px"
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
  const studies = registry.filter(({ href }) => href.startsWith("/case-studies/"));
  const from = studies.findIndex(study => study.slug === slug);
  const next = [1, 2].map(step => studies[(from + step) % studies.length]);
  const cells = arrange([WIDE, TALL]);
  return (
    <Chapter title="More work">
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
