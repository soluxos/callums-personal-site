"use client";

import WorkCard from "@/components/WorkCard/WorkCard";
import { studies } from "@/work/registry";
import { Chapter } from "./CaseStudy";
import styles from "./CaseStudy.module.css";

/**
 * The next two case studies on the Work page after `slug`, on their own cards. It's on its own here
 * because it brings in every card there is, and a page that doesn't use it shouldn't wait for them.
 */
export default function More({ slug }) {
  const from = studies.findIndex(study => study.slug === slug);
  const next = [1, 2].map(step => studies[(from + step) % studies.length]);
  return (
    <Chapter title="More work">
      {next.map(({ wide, ...study }) => (
        <div key={study.slug} className={styles.next}>
          <WorkCard {...study} />
        </div>
      ))}
    </Chapter>
  );
}
