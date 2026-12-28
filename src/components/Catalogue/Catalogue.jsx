"use client";

import { toCard } from "@/components/Posts/toCard";
import { mix } from "@/home";
import Cards from "./Cards";
import Intro from "./Intro";

/** The homepage: a hello, then some of everything. What's on it is in src/home.js. */
export default function Catalogue({ posts }) {
  const cards = mix(posts).map(({ post, ...card }) =>
    post ? toCard(post, { kind: "Post", wide: 0.48 }) : card
  );
  return <Cards intro={<Intro />} cards={cards} />;
}
