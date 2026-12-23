"use client";

import { arrange, Masonry } from "@/components/Masonry/Masonry";
import WorkCard from "@/components/WorkCard/WorkCard";
import { studies } from "@/work/registry";
import { Chapter } from "./CaseStudy";

const TALL = { 4: "1x3", 1: "1x3" };
const WIDE = { 4: "3x3", 2: "1x3", 1: "1x3" };

/**
 * The next two case studies on the homepage after `slug`, on their own cards. It's on its own here
 * because it brings in every card there is, and a page that doesn't use it shouldn't wait for them.
 */
export default function More({ slug }) {
  const from = studies.findIndex(study => study.slug === slug);
  const next = [1, 2].map(step => studies[(from + step) % studies.length]);
  const cells = arrange([WIDE, TALL]);
  return (
    <Chapter title="More work" act>
      <Masonry>
        {next.map(({ size, ...study }, index) => (
          <div key={study.slug} {...cells[index]}>
            <WorkCard {...study} />
          </div>
        ))}
      </Masonry>
    </Chapter>
  );
}
