"use client";

import Link from "next/link";
import { ViewTransition } from "react";
import { open, useIsOpened } from "@/components/Stage/opened";
import { LoadContext, whenToLoad } from "@/components/Stage/ScenePhoto";
import { LapContext } from "@/components/Stage/turns";
import { useStage } from "@/components/Stage/useStage";
import styles from "./WorkCard.module.css";

/**
 * A grey card. The link covers the whole card and the animation behind it is inert, so real UI
 * components can be used on the stage without nesting buttons in a link.
 *
 * `object` is how large the one thing on it is. See the registry.
 * `long` lets the title have a second line.
 * `details` is anything else that its Card needs to know, and gets passed on.
 * `aside` is anything its animation shows that has to be said to people who can't see it.
 * Without an `href` it goes nowhere, and what's on it can be played with where it is.
 * `first` is for the card the page opens on: its picture loads before anything else.
 */
export default function WorkCard({
  slug,
  title,
  long,
  meta,
  href,
  object,
  Card,
  details,
  first,
  aside,
}) {
  const { ref, mode, near, lifted, handlers, onLap } = useStage({ turns: true });
  const isOpened = useIsOpened(slug);
  const external = href?.startsWith("http");

  return (
    <article
      ref={ref}
      {...handlers}
      className={styles.card}
      data-linked={href ? true : undefined}
      data-lifted={lifted || undefined}
    >
      <h2 className={styles.title} data-long={long || undefined}>
        {href ? (
          <Link
            href={href}
            onNavigate={() => open(slug)}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
          >
            {title}
            <span className={styles.arrow} data-external={external || undefined} aria-hidden="true">
              {external ? "↗" : "→"}
            </span>
            {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
          </Link>
        ) : (
          title
        )}
      </h2>
      <p className={styles.meta}>{meta.join("\u2002·\u2002")}</p>
      {aside ? <p className="sr-only">{aside}</p> : null}
      <ViewTransition name={isOpened ? `stage-${slug}` : "auto"} share="stage" default="none">
        <div inert={Boolean(href)} className={styles.stage}>
          <LoadContext value={whenToLoad(near, first)}>
            <LapContext value={onLap}>
              <div className={styles.object} style={{ "--wide": object[0], "--shape": object[1] }}>
                {Card ? <Card mode={mode} details={details} /> : null}
              </div>
            </LapContext>
          </LoadContext>
        </div>
      </ViewTransition>
    </article>
  );
}
