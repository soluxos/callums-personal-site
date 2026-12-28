import { getPosts } from "@/lib/posts";
import { getOpening } from "./Markdown";

/** What a card needs to know about each post, newest first. */
export const getPreviews = () =>
  getPosts().map(({ slug, title, day, draft, body }) => ({
    slug,
    title,
    day,
    draft,
    opening: getOpening(body),
  }));
