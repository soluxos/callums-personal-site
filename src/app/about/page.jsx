import Link from "next/link";
import Experience from "@/components/About/Experience";
import Photos from "@/components/About/Photos";
import { Away, CaseStudy, Chapter, Facts, Opening } from "@/components/CaseStudy/CaseStudy";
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
  ["Where", "Brighton"],
  [
    "Now",
    <>
      Leading design on <Study slug="acquia-ai">Acquia AI</Study> and{" "}
      <Study slug="acquia-source">Acquia Source</Study>
    </>,
  ],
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
  return (
    <CaseStudy>
      <Opening title="About me">
        I’m a product designer and design engineer. I lead design on two of Acquia’s products, and I
        still build a lot of what I design.
      </Opening>
      <div className={styles.bleed}>
        <Photos />
      </div>
      <Facts items={FACTS} />

      <Experience />

      <Chapter
        act
        title="Outside of work"
        text={[
          "I got my first laptop when I was around 10, and very quickly I was messing about trying to make my own applications and websites. I’ve known that I wanted to work with computers ever since.",
          "When I’m not making things I’m a huge gamer, and spend far too long playing them. I love fantasy and sci-fi books, and exploring the world with my wife.",
        ]}
      />
    </CaseStudy>
  );
}
