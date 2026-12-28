"use client";

import { useEffect } from "react";
import { Masonry, share } from "@/components/Masonry/Masonry";
import Writing from "@/components/Posts/Writing";
import WorkCard from "@/components/WorkCard/WorkCard";
import { mix } from "@/home";
import styles from "./Catalogue.module.css";
import Intro from "./Intro";

// About half a column, like everything else, and the shape of a sheet of paper.
const PAGE = [0.48, 0.78];

// Cards rise in on the first page someone opens. Coming back to it later, they are just there.
let arrived = false;

const toCard = ({ slug, title, meta, href, object, Card, wide, post }) =>
  post
    ? {
        slug: `post-${post.slug}`,
        title: post.title,
        meta: [post.draft ? "Draft post" : "Post", post.day],
        href: `/posts/${post.slug}`,
        object: PAGE,
        Card: Writing,
        details: post.opening,
      }
    : { slug, title, meta, href, object, Card, wide };

/** The homepage: a hello, then some of everything. What's on it is in src/home.js. */
export default function Catalogue({ posts }) {
  const cards = mix(posts).map(toCard);
  const [introCell, ...cells] = share([{}, ...cards]);
  const arriving = arrived ? undefined : true;

  useEffect(() => {
    arrived = true;
  }, []);

  return (
    <Masonry upright>
      <div {...introCell} className={`${introCell.className} ${styles.intro}`}>
        <div className={styles.card} data-arriving={arriving} style={{ "--turn": 0 }}>
          <Intro />
        </div>
      </div>
      {cards.map(({ wide, ...card }, index) => (
        <div key={card.slug} {...cells[index]}>
          <div
            className={styles.card}
            data-arriving={arriving}
            style={{ "--turn": Math.min(index + 1, 6) }}
          >
            <WorkCard {...card} first={!index} />
          </div>
        </div>
      ))}
    </Masonry>
  );
}
