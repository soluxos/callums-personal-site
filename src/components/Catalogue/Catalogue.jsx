"use client";

import { useEffect } from "react";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import WorkCard from "@/components/WorkCard/WorkCard";
import { registry } from "@/work/registry";
import styles from "./Catalogue.module.css";
import Intro from "./Intro";

const INTRO_SIZE = { 4: "1x4", 2: "2x2", 1: "1x3" };

// Cards rise in on the first page someone opens. Coming back to it later, they are just there.
let arrived = false;

export default function Catalogue() {
  const [introCell, ...cells] = arrange([INTRO_SIZE, ...registry.map(({ size }) => size)]);
  const arriving = arrived ? undefined : true;

  useEffect(() => {
    arrived = true;
  }, []);

  return (
    <Masonry>
      <div {...introCell} className={`${introCell.className} ${styles.intro}`}>
        <div className={styles.card} data-arriving={arriving} style={{ "--turn": 0 }}>
          <Intro />
        </div>
      </div>
      {registry.map(({ slug, title, meta, href, Card }, index) => (
        <div key={slug} {...cells[index]}>
          <div
            className={styles.card}
            data-arriving={arriving}
            style={{ "--turn": Math.min(index + 1, 6) }}
          >
            <WorkCard slug={slug} title={title} meta={meta} href={href} Card={Card} />
          </div>
        </div>
      ))}
    </Masonry>
  );
}
