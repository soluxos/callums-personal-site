import Writing from "./Writing";

// How wide the sheet of paper is, in columns, and its width over its height.
const SHAPE = 0.86;

/** A post, ready for a WorkCard. `kind` is what to call it, where there are other things too. */
export const toCard = ({ slug, title, day, draft, opening }, { kind, wide = 0.55 } = {}) => ({
  slug: `post-${slug}`,
  title,
  long: true,
  meta: [draft ? "Draft" : kind, day].filter(Boolean),
  href: `/posts/${slug}`,
  object: [wide, SHAPE],
  Card: Writing,
  details: opening,
});
