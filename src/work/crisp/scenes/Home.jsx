"use client";

import { useEffect, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { CrispUI, FloatingNav, Greeting, Logo, Posts, Project } from "../ui";
import styles from "./Home.module.css";

// Down the page, and how long it stops at each: the last two are only for the tour.
const STOPS = [
  ["Home", 2600],
  ["Projects", 2700],
  ["Projects", 2700],
  ["Blog", 2700],
];
const LINKS = ["Home", "Projects", "Blog"];

const POSTS = [
  "Starting and growing a career in web design",
  "Create a landing page that performs great",
  "How can designers prepare for the future?",
  "Building a navigation component with variables",
];

function Page({ place, stop }) {
  return (
    <div className={styles.page} style={{ "--place": place }} data-stop={stop}>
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
        focus="50% 44%"
        sizes="(width < 672px) 620px, 1280px"
      />
      <div className={styles.pair}>
        <Project
          title="Plant life"
          src="/images/about/image-4.jpg"
          focus="52% 50%"
          sizes="(width < 672px) 620px, 1280px"
        />
        <Project
          title="House cat"
          src="/images/about/image-5.jpg"
          focus="58% 50%"
          sizes="(width < 672px) 620px, 1280px"
        />
      </div>
      <Posts className={styles.posts} title="My latest thoughts" posts={POSTS} />
    </div>
  );
}

/**
 * The template's home page. It scrolls through itself, past its own end and on into the next one, until
 * someone takes the menu.
 */
export default function Home({ mode }) {
  // Every stop there is, counted from the first page's first.
  const [at, setAt] = useState(0);
  const [taken, setTaken] = useState(false);
  const itself = mode === "play" && !taken;

  const page = Math.floor(at / STOPS.length);
  const stop = at % STOPS.length;

  useEffect(() => {
    if (!itself) return;
    const timer = setTimeout(() => setAt(n => n + 1), STOPS[stop][1]);
    return () => clearTimeout(timer);
  }, [itself, at, stop]);

  const pick = link => {
    setTaken(true);
    setAt(page * STOPS.length + STOPS.findIndex(([name]) => name === link));
  };

  return (
    <Stage mode={mode}>
      <CrispUI className={styles.scene} role="group" aria-label="Crisp’s home page">
        <div className={styles.strip} style={{ "--page-number": page }} data-stop={stop}>
          {[page - 1, page, page + 1].map(place => (
            <Page
              key={place}
              place={place}
              // Which way its photos lag: they've all gone by, or none have, or it's this one.
              stop={place === page ? stop : place < page ? STOPS.length : -1}
            />
          ))}
        </div>
        <span className={styles.logo}>
          <Logo />
          Crisp
        </span>
        <FloatingNav className={styles.nav} links={LINKS} current={STOPS[stop][0]} onPick={pick} />
      </CrispUI>
    </Stage>
  );
}
