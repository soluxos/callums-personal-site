import { toys } from "@/playground/registry";
import { registry } from "@/work/registry";

/**
 * What's on the homepage, after the hello, in order. It's a mix: some of the work, things from the Playground,
 * and posts. Everything there is has a page of its own to be on, so this is only what to show first.
 *
 * work    a slug from src/work/registry.js
 * toy     a slug from src/playground/registry.js
 * post    a place for the newest post that isn't on here yet. With no posts, it isn't there
 * wide    who gets to be two columns wide, 1 before anything else. How many do is worked out from how many
 *         cards there are, so that every row is full. See `share` in Masonry
 * object  how large the thing on it is, if it should be different here
 */
const MIX = [
  { work: "drupal-canvas", wide: 1 },
  { work: "acquia-ai", wide: 3 },
  { toy: "daylight", wide: 5, object: [0.62, 1.5] },
  { work: "union-roasted" },
  { post: true },
  { toy: "cutting-mat" },
  { work: "your-next-tale", wide: 2 },
  { work: "evenui" },
  { post: true },
  { toy: "ripples" },
  { work: "acquia-source", wide: 4 },
];

const find = (list, slug) => {
  const found = list.find(item => item.slug === slug);
  if (!found) throw new Error(`src/home.js: there's nothing called "${slug}".`);
  return found;
};

/** The mix, with `posts` (newest first) in their places. Each is ready for a WorkCard, bar the posts. */
export function mix(posts) {
  const waiting = [...posts];
  return MIX.flatMap(({ work, toy, post, ...here }) => {
    if (post) return waiting.length ? [{ ...here, post: waiting.shift() }] : [];
    if (work) return [{ ...find(registry, work), wide: undefined, ...here }];
    const it = find(toys, toy);
    return [{ ...it, meta: ["Playground", it.meta[0]], wide: undefined, ...here }];
  });
}
