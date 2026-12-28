"use client";

import Cards from "@/components/Catalogue/Cards";
import Blank from "./Blank";
import { toCard } from "./toCard";

/** Every post, on a card a quarter of the page wide. Before there are any, there's one that's still blank. */
export default function PostCards({ posts }) {
  return (
    <Cards even intro={posts.length ? null : <Blank />} cards={posts.map(post => toCard(post))} />
  );
}
