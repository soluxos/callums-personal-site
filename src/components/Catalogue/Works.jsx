"use client";

import { Masonry, share } from "@/components/Masonry/Masonry";
import WorkCard from "@/components/WorkCard/WorkCard";
import { registry } from "@/work/registry";

/** Every piece of work there is. */
export default function Works() {
  const cells = share(registry);
  return (
    <Masonry upright beside>
      {registry.map(({ slug, title, meta, href, object, Card }, index) => (
        <div key={slug} {...cells[index]}>
          <WorkCard {...{ slug, title, meta, href, object, Card }} first={!index} />
        </div>
      ))}
    </Masonry>
  );
}
