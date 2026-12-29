"use client";

import { CaseStudy, Chapter, Opening } from "@/components/CaseStudy/CaseStudy";
import Scene from "@/components/CaseStudy/Scene";
import { toys } from "@/playground/registry";
import Toys from "./Toys";

/** The page for one of them: the thing itself, as large as it goes, and what it is. */
export default function Toy({ slug }) {
  const { title, about, facts, window, Toy } = toys.find(toy => toy.slug === slug);
  return (
    <CaseStudy>
      <Opening
        slug={slug}
        title={title}
        facts={facts}
        hero={
          <Scene shape="hero" window={window} phone={420}>
            {Toy}
          </Scene>
        }
      >
        {about}
      </Opening>
      <Chapter title="More to play with">
        <Toys after={slug} />
      </Chapter>
    </CaseStudy>
  );
}
