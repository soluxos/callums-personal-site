"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import about from "./About.module.css";
import styles from "./Experience.module.css";

const Study = ({ slug, children }) => (
  <Link href={`/case-studies/${slug}`} className={about.link}>
    {children}
  </Link>
);

/** Newest first. `months` is how long it lasted; the first is still going. */
const JOBS = [
  {
    id: "product-designer",
    role: "Senior, then Lead Product Designer",
    place: "Acquia",
    dates: "Jan 2025 to now",
    since: [2025, 1],
    text: [
      <>
        I lead design on <Study slug="acquia-source">Acquia Source</Study>, which brings every
        Acquia product under one navigation, and on <Study slug="acquia-ai">Acquia AI</Study>, where
        AI agents do work across those products with a person in charge. Two designers work under me
        across both.
      </>,
      <>
        Before that I led the design of <Study slug="drupal-canvas">Drupal Canvas</Study>. I joined
        it as a front-end engineer, saw it had no design system, and built one. From there I
        redesigned the whole product.
      </>,
    ],
  },
  {
    id: "engineer",
    role: "Senior Software Engineer",
    place: "Acquia",
    dates: "May 2020 to Jan 2025",
    months: 56,
    text: [
      <>
        I was one of two front-end engineers responsible for the whole of{" "}
        <Study slug="site-studio-cohesion">Site Studio</Study>, Acquia’s low-code site builder. We
        rebuilt it in React, migrating more than 100,000 lines of AngularJS, and built its visual
        page builder from scratch.
      </>,
      "I built the React component library the whole app used, and new features usually started with me in Figma before I built them.",
    ],
  },
  {
    id: "cohesion",
    role: "Senior Frontend Designer",
    place: "Cohesion, then Acquia",
    dates: "Sep 2018 to May 2020",
    months: 20,
    text: [
      "Cohesion was a 12-person startup, and the job spanned design, development and customer success. Over one weekend, our Product Design Director and I designed and built a prototype that helped land a £1m deal with Bayer, and that deal led to Acquia acquiring us.",
      "I also built a full website live on stage at Acquia Engage, and recorded a whole site build in a single day to close a major customer.",
    ],
  },
  {
    id: "wemakewebsites",
    role: "Frontend Designer",
    place: "WeMakeWebsites",
    dates: "May 2018 to Sep 2018",
    months: 4,
    text: [
      <>
        I designed and built Shopify sites, including{" "}
        <Study slug="union-roasted">Union Roasted</Study>, one of my favourite sites I’ve ever
        worked on. Before leaving I was named employee of the month, and I still have the trophy to
        prove it.
      </>,
    ],
  },
  {
    id: "pragmatic",
    role: "Designer & Developer",
    place: "Pragmatic",
    dates: "Jun 2016 to May 2018",
    months: 23,
    text: [
      "I joined as a developer making WordPress sites, and moved to the design team after about a year, as I’d been doing design outside my day job. From there I worked with the likes of Sage and Bacardi, including UX work that’s still used on all of Bacardi’s websites.",
    ],
  },
  {
    id: "unitedus",
    role: "Web Developer",
    place: "UnitedUs",
    dates: "Apr 2015 to Jun 2016",
    months: 14,
    text: [
      "My first job out of university, doing full-stack WordPress development for small and large businesses. It’s where I learned how much good design matters to a brilliant website.",
    ],
  },
];

const monthsSince = ([year, month]) => {
  const now = new Date();
  return (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month;
};

/** Every job, under a line that's to scale and shows how far back you've read. */
export default function Experience() {
  const list = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const jobs = [...list.current.children];
    // The one that crosses a line a third of the way down the window.
    const watch = new IntersectionObserver(
      entries => {
        const entered = entries.find(({ isIntersecting }) => isIntersecting);
        if (entered) setCurrent(jobs.indexOf(entered.target));
      },
      { rootMargin: "-33% 0px -66%" }
    );
    jobs.forEach(job => watch.observe(job));
    return () => watch.disconnect();
  }, []);

  return (
    <section className={styles.experience}>
      <h2>For over ten years I’ve been a designer, an engineer, and usually both</h2>
      <nav className={styles.line} aria-label="Jobs, newest first">
        <span aria-hidden="true">Now</span>
        <ol>
          {JOBS.map(({ id, role, place, months, since }, index) => (
            <li
              key={id}
              style={{ flexGrow: months ?? monthsSince(since) }}
              // Built one month, read in another.
              suppressHydrationWarning
            >
              <a
                href={`#${id}`}
                aria-label={`${role}, ${place}`}
                aria-current={index === current || undefined}
              />
            </li>
          ))}
        </ol>
        <span aria-hidden="true">2015</span>
      </nav>
      <ol ref={list} className={styles.jobs}>
        {JOBS.map(({ id, role, place, dates, text }) => (
          <li key={id} id={id}>
            <p>{dates}</p>
            <h3>
              {role}
              <span>{place}</span>
            </h3>
            <div>
              {text.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
