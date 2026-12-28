"use client";

import { Masonry, share } from "@/components/Masonry/Masonry";
import WorkCard from "@/components/WorkCard/WorkCard";
import { toys } from "@/playground/registry";

/** Cards for everything in the Playground, or for the two that come `after` one of them. */
export default function Toys({ after }) {
  const from = toys.findIndex(({ slug }) => slug === after);
  const shown = after ? [1, 2].map(step => toys[(from + step) % toys.length]) : toys;
  const cells = share(shown);
  return (
    <Masonry upright beside>
      {shown.map(({ slug, title, meta, href, object, Card }, index) => (
        <div key={slug} {...cells[index]}>
          <WorkCard {...{ slug, title, meta, href, object, Card }} />
        </div>
      ))}
    </Masonry>
  );
}
