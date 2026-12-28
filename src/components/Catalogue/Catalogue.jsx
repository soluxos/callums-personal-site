"use client";

import Writing from "@/components/Posts/Writing";
import { mix } from "@/home";
import Cards from "./Cards";
import Intro from "./Intro";

// About half a column, like everything else, and the shape of a sheet of paper.
const PAGE = [0.48, 0.78];

const toCard = ({ post, ...card }) =>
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
    : card;

/** The homepage: a hello, then some of everything. What's on it is in src/home.js. */
export default function Catalogue({ posts }) {
  return <Cards intro={<Intro />} cards={mix(posts).map(toCard)} />;
}
