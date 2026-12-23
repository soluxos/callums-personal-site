"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { CrispUI, FloatingNav, Greeting, Project } from "./ui";

const LINKS = ["Home", "About", "Projects", "Blog", "Contact"];

const STEPS = [
  ["home", 2700],
  ["shop", 3000],
  ["pair", 3000],
];

function Page({ place, ready }) {
  return (
    <div className={styles.page} style={{ "--place": place }}>
      <div className={styles.hello}>
        <Greeting className={styles.greeting}>
          Hey <span>you.</span>
        </Greeting>
        <p>I’m a digital designer and developer with over 8 years of professional experience.</p>
      </div>
      <Project
        className={styles.shop}
        title="The bookshop"
        src="/images/work/crisp/the-bookshop.webp"
        focus="50% 40%"
        ready={ready}
        sizes="(min-width: 1112px) 75vw, (min-width: 640px) 110vw, 210vw"
      />
      <div className={styles.pair}>
        <Project
          title="Plant life"
          src="/images/about/image-4.jpg"
          focus="52% 50%"
          ready={ready}
          sizes="(min-width: 1112px) 40vw, (min-width: 640px) 60vw, 110vw"
        />
        <Project
          title="House cat"
          src="/images/about/image-5.jpg"
          focus="58% 50%"
          ready={ready}
          sizes="(min-width: 1112px) 40vw, (min-width: 640px) 60vw, 110vw"
        />
      </div>
    </div>
  );
}

/**
 * The template's home page: a hello, then the work, edge to edge. It waits on the work. Pages follow on
 * from each other, so scrolling past the end is the start again.
 */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "pair" });
  // A lap ends where the last one did, a page further on.
  const top = lap + (index >= 0 ? 1 : 0);

  return (
    <Stage mode={mode}>
      <CrispUI className={styles.scene} data-step={step} data-dark>
        <div className={styles.strip} style={{ "--lap": top }}>
          {[lap, lap + 1].map(place => (
            <Page key={place} place={place} ready={mode === "rest" || mode === "play"} />
          ))}
        </div>
        <FloatingNav
          className={styles.nav}
          links={LINKS}
          current={step === "home" ? "Home" : "Projects"}
        />
      </CrispUI>
    </Stage>
  );
}
