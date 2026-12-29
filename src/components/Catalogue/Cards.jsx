"use client";

import { useEffect } from "react";
import { Masonry, share } from "@/components/Masonry/Masonry";
import WorkCard from "@/components/WorkCard/WorkCard";
import styles from "./Catalogue.module.css";
import Photo from "./Photo";

// Cards rise in on the first page someone opens. Coming back to it later, they are just there.
let arrived = false;

/**
 * A whole page of cards: Home, Work, Posts and About. `intro` is what goes on a card of its own before the rest.
 * A card with a `photo` is only that. With `even` they're all the same size, and up to four across.
 */
export default function Cards({ intro, cards, even }) {
  const all = intro ? [{ slug: "intro", intro }, ...cards] : cards;
  const cells = even ? all.map(() => ({})) : share(all);
  const first = intro ? 1 : 0;
  const arriving = arrived ? undefined : true;

  useEffect(() => {
    arrived = true;
  }, []);

  return (
    <Masonry upright={!even} even={even}>
      {all.map(
        ({ slug, title, long, meta, href, object, details, Card, aside, photo, intro }, index) => (
          <div
            key={slug}
            {...cells[index]}
            className={intro ? `${cells[index].className} ${styles.intro}` : cells[index].className}
          >
            <div
              className={styles.card}
              data-arriving={arriving}
              style={{ "--turn": Math.min(index, 6) }}
            >
              {intro}
              {photo ? <Photo {...photo} /> : null}
              {href || Card ? (
                <WorkCard
                  {...{ slug, title, long, meta, href, object, details, Card, aside }}
                  first={index === first}
                />
              ) : null}
            </div>
          </div>
        )
      )}
    </Masonry>
  );
}
