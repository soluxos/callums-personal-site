"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import NameCursor from "@/components/Stage/NameCursor";
import about from "./About.module.css";
import { month, shape } from "./career";
import styles from "./Career.module.css";
import { useTravel } from "./useTravel";

const Study = ({ slug, children }) => (
  <Link href={`/case-studies/${slug}`} className={about.link}>
    {children}
  </Link>
);

/** Newest first. `from` is the month it started, and it lasted until the one after it did. */
const JOBS = [
  {
    id: "product-designer",
    role: "Senior, then Lead Product Designer",
    place: "Acquia",
    dates: "Jan 2025 to now",
    from: month(2025, 1),
    text: [
      <>
        <Study slug="acquia-source">Acquia Source</Study> brings every Acquia product under one
        navigation. In <Study slug="acquia-ai">Acquia AI</Study>, agents do work across those
        products with a person in charge. Two designers work under me across both.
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
    from: month(2020, 5),
    text: [
      <>
        Two of us were responsible for the whole front end of{" "}
        <Study slug="site-studio-cohesion">Site Studio</Study>. We rebuilt it in React, migrating
        more than 100,000 lines of AngularJS, and built its visual page builder from scratch.
      </>,
      "New features usually started with me in Figma before I built them.",
    ],
  },
  {
    id: "cohesion",
    role: "Senior Frontend Designer",
    place: "Cohesion, then Acquia",
    dates: "Sep 2018 to May 2020",
    from: month(2018, 9),
    text: [
      "A 12-person startup, where the job spanned design, development and customer success. Over one weekend, our Product Design Director and I designed and built a prototype that helped land a £1m deal with Bayer, and that deal led to Acquia acquiring us.",
      "I also built a full website live on stage at Acquia Engage.",
    ],
  },
  {
    id: "wemakewebsites",
    role: "Frontend Designer",
    place: "WeMakeWebsites",
    dates: "May 2018 to Sep 2018",
    from: month(2018, 5),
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
    from: month(2016, 6),
    text: [
      "I joined as a developer making WordPress sites, and moved to the design team after about a year, as I’d been doing design outside my day job. From there I worked with the likes of Sage and Bacardi, including UX work that’s still used on all of Bacardi’s websites.",
    ],
  },
  {
    id: "unitedus",
    role: "Web Developer",
    place: "UnitedUs",
    dates: "Apr 2015 to Jun 2016",
    from: 0,
    text: [
      "My first job out of university, doing full-stack WordPress development for small and large businesses. It’s where I learned how much good design matters to a brilliant website.",
    ],
  },
];

const YEARS = Array.from({ length: 12 }, (_, index) => 2015 + index);

const Bands = ({ now }) => (
  <>
    <div className={styles.design}>
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path d={shape(1, now)} />
      </svg>
      <span style={{ left: `${(month(2018, 3) / now) * 100}%` }}>Design</span>
    </div>
    <div className={styles.engineering}>
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path d={shape(2, now, true)} />
      </svg>
      <span style={{ left: `${(month(2020, 9) / now) * 100}%` }}>Engineering</span>
    </div>
  </>
);

/**
 * Ten years and more, to scale: design above, engineering below, each thick where it was the job and
 * thin where it was the other half of it. Under it is every job. It stays in view while they're read, and
 * the cursor goes back through the years with you. `now` is how many months it's been.
 */
export default function Career({ now }) {
  const band = useRef(null);
  const list = useRef(null);
  const [spans] = useState(() =>
    JOBS.map(({ from }, index) => [from, index ? JOBS[index - 1].from : now])
  );
  const { reading, over, point } = useTravel({ band, list, spans, now });
  const lit = over < 0 ? reading : over;
  const [from, to] = lit < 0 ? [0, now] : spans[lit];

  return (
    <section className={styles.career}>
      <h2>For over ten years I’ve been a designer, an engineer, and usually both</h2>
      <div ref={band} className={styles.band} data-reading={reading >= 0 || undefined}>
        <div className={styles.drawing}>
          <div className={styles.drawn} aria-hidden="true">
            <div className={styles.quiet}>
              <Bands now={now} />
            </div>
            <div
              className={styles.lit}
              style={{ "--lit-from": `${(from / now) * 100}%`, "--lit-to": `${(to / now) * 100}%` }}
            >
              <Bands now={now} />
            </div>
          </div>
          <nav aria-label="Jobs, newest first">
            <ol className={styles.jumps}>
              {JOBS.map(({ id, role, place }, index) => {
                const [start, end] = spans[index];
                return (
                  <li
                    key={id}
                    style={{
                      left: `${((start + end) / 2 / now) * 100}%`,
                      width: `${((end - start) / now) * 100}%`,
                      // The short ones stay on top, where they can be reached.
                      zIndex: end - start < 12 ? 1 : undefined,
                    }}
                  >
                    <a
                      href={`#${id}`}
                      aria-label={`${role}, ${place}`}
                      aria-current={index === reading || undefined}
                      onPointerEnter={event => event.pointerType === "mouse" && point(index)}
                      onPointerLeave={() => point(-1)}
                      onFocus={event =>
                        event.target.matches(":focus-visible") && point(index, true)
                      }
                      onBlur={() => point(-1)}
                    />
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className={styles.head} aria-hidden="true">
            <NameCursor name="Callum" />
          </div>
        </div>
        <ol className={styles.years} aria-hidden="true">
          {YEARS.map(year => (
            <li key={year} style={{ "--when": Math.max(0, month(year, 1)) / now }}>
              {year}
            </li>
          ))}
        </ol>
      </div>
      <ol ref={list} className={styles.jobs}>
        {JOBS.map(({ id, role, place, dates, text }) => (
          <li key={id} id={id}>
            <h3>{role}</h3>
            <p>
              {place}
              <span>{dates}</span>
            </p>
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
