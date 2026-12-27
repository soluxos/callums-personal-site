import Link from "next/link";
import Career from "@/components/About/Career";
import { month } from "@/components/About/career";
import Photos from "@/components/About/Photos";
import { Away, CaseStudy, Facts, Opening, Passage } from "@/components/CaseStudy/CaseStudy";
import styles from "@/components/About/About.module.css";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "About",
  description:
    "Design lead at Acquia and a design engineer. Over ten years of designing and building for the web, from WordPress sites to Drupal’s new page builder.",
});

const Study = ({ slug, children }) => (
  <Link href={`/case-studies/${slug}`} className={styles.link}>
    {children}
  </Link>
);

const FACTS = [
  [
    "What I do",
    <>
      Product design and design engineering. I lead design on{" "}
      <Study slug="acquia-ai">Acquia AI</Study> and{" "}
      <Study slug="acquia-source">Acquia Source</Study>
    </>,
  ],
  ["Where", "Brighton"],
  [
    "Before that",
    <>
      <Study slug="drupal-canvas">Drupal Canvas</Study>,{" "}
      <Study slug="site-studio-cohesion">Site Studio</Study> and{" "}
      <Study slug="union-roasted">Union Roasted</Study>
    </>,
  ],
  [
    "My CV",
    <>
      As a <Away href="/cv/Callum-Harrod-CV-Product-Designer.pdf">product designer</Away> or a{" "}
      <Away href="/cv/Callum-Harrod-CV-Design-Engineer.pdf">design engineer</Away>
    </>,
  ],
];

export default function About() {
  // Worked out when the site is built.
  const today = new Date();
  const monthsSoFar = month(today.getFullYear(), today.getMonth() + 1);

  return (
    <CaseStudy>
      <Opening title="About me">
        I got my first laptop when I was around 10, and very quickly I was messing about trying to
        make my own applications and websites. I’ve known that I wanted to work with computers ever
        since.
      </Opening>
      <div className={styles.bleed}>
        <Photos />
      </div>
      <Passage label="In short">
        <Facts items={FACTS} />
      </Passage>

      <Career now={monthsSoFar} />

      <Passage
        label="Outside of work"
        text="When I’m not making things I’m a huge gamer, and spend far too long playing them. I love fantasy and sci-fi books, and exploring the world with my wife."
      />
    </CaseStudy>
  );
}
