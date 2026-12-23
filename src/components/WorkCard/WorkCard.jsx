"use client";

import Link from "next/link";
import { ViewTransition } from "react";
import { LoadContext, whenToLoad } from "@/components/Stage/ScenePhoto";
import { LapContext } from "@/components/Stage/turns";
import { useStage } from "@/components/Stage/useStage";
import styles from "./WorkCard.module.css";

/**
 * A grey card. The link covers the whole card and the animation behind it is inert, so real UI
 * components can be used on the stage without nesting buttons in a link.
 *
 * `first` is for the card the page opens on: its picture loads before anything else.
 *
 * A scene that has gone dark to its edges says so with `data-dark`, and the label turns white.
 */
export default function WorkCard({ slug, title, meta, href, Card, first }) {
  const { ref, mode, near, handlers, onLap } = useStage({ turns: true });
  const external = href.startsWith("http");

  return (
    <article ref={ref} {...handlers} className={styles.card}>
      <h2 className={styles.title}>
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
        >
          {title}
          <span className={styles.arrow} data-external={external || undefined} aria-hidden="true">
            {external ? "↗" : "→"}
          </span>
          {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </Link>
      </h2>
      <p className={styles.meta}>{meta.join("\u2002·\u2002")}</p>
      <ViewTransition name={`stage-${slug}`} share="stage" default="none">
        <div inert className={styles.stage}>
          <LoadContext value={whenToLoad(near, first)}>
            <LapContext value={onLap}>{Card ? <Card mode={mode} /> : null}</LapContext>
          </LoadContext>
        </div>
      </ViewTransition>
    </article>
  );
}
