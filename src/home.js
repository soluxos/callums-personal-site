import { toys } from "@/playground/registry";
import { registry } from "@/work/registry";

/**
 * What's on the homepage, after the hello, in order. It's a mix: some of the work, things from the Playground,
 * posts, and a few photos to break up the boxes. Everything else there is has a page of its own to be on, so
 * this is only what to show first.
 *
 * work    a slug from src/work/registry.js
 * toy     a slug from src/playground/registry.js
 * post    a place for the newest post that isn't on here yet. With no posts, it isn't there
 * photo   a file in public/images/about, with `alt` for what's in it and `focus` for the part to keep in view.
 *         Not one from public/images/photos: those are small ones made larger, and look soft at this size.
 *         Keep them apart, however many cards there are across: look at 2, 3 and 4
 * wide    who gets to be two columns wide, 1 before anything else. How many do is worked out from how many
 *         cards there are, so that every row is full. See `share` in Masonry
 * object  how large the thing on it is, if it should be different here
 */
const MIX = [
  { work: "drupal-canvas", wide: 1 },
  { work: "acquia-ai", wide: 3 },
  { photo: "image-13.jpg", alt: "Inside a bookshop, with its door open", focus: "62% 50%" },
  { toy: "daylight", wide: 5, object: [0.62, 1.5] },
  { work: "union-roasted" },
  { post: true },
  { toy: "cutting-mat" },
  {
    photo: "hero.jpg",
    alt: "A couple kissing on some steps while their guests hold up sparklers",
    focus: "28% 50%",
  },
  { work: "your-next-tale", wide: 2 },
  { work: "evenui" },
  { post: true },
  { toy: "ripples" },
  { photo: "image-5.jpg", alt: "A tabby cat stretched out on a sofa", focus: "46% 50%" },
  { work: "acquia-source", wide: 4 },
];

const find = (list, slug) => {
  const found = list.find(item => item.slug === slug);
  if (!found) throw new Error(`src/home.js: there's nothing called "${slug}".`);
  return found;
};

/** The mix, with `posts` (newest first) in their places. Each is ready for Cards, bar the posts. */
export function mix(posts) {
  const waiting = [...posts];
  return MIX.flatMap(({ work, toy, post, photo, alt, focus, ...here }) => {
    if (post) return waiting.length ? [{ ...here, post: waiting.shift() }] : [];
    if (photo) {
      const src = `/images/about/${photo}`;
      return [{ ...here, slug: `photo-${photo}`, photo: { src, alt, focus } }];
    }
    if (work) return [{ ...find(registry, work), wide: undefined, ...here }];
    const it = find(toys, toy);
    return [{ ...it, meta: ["Playground", it.meta[0]], wide: undefined, ...here }];
  });
}
