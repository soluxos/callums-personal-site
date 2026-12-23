"use client";

import { useEffect, useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import Photo from "./scenes/Photo";
import { inspaceFont } from "./scenes/siteFonts";
import { Icon, StudioUI, Tile } from "./ui";

// The same blocks, as three different sites: the photo, and the button's two colours.
const SITES = [
  ["tower", "#ffd426", "#111318"],
  ["lane", "#ffffff", "#17341f"],
  ["desks", "#ff5a36", "#ffffff"],
];

const STEPS = [
  ["page", 2600],
  ["blocks", 2700],
  ["half", 1900],
];

const Words = () => (
  <>
    Room <br />
    to think
  </>
);

/**
 * Rests the line on a letter: the "o" nearest the middle of the page, so that one letter is half built
 * and half finished. Where that is depends on the size of the card and which font has loaded.
 */
function useRest() {
  const page = useRef(null);
  useEffect(() => {
    const node = page.current;
    const letters = document.createTreeWalker(node.querySelector("p"), NodeFilter.SHOW_TEXT);
    const places = [];
    while (letters.nextNode()) {
      const text = letters.currentNode;
      [...text.data].forEach((letter, at) => letter === "o" && places.push([text, at]));
    }
    const measure = () => {
      const { left, width } = node.getBoundingClientRect();
      if (!width) return;
      const range = document.createRange();
      const middles = places.map(([text, at]) => {
        range.setStart(text, at);
        range.setEnd(text, at + 1);
        const letter = range.getBoundingClientRect();
        return (letter.left + letter.width / 2 - left) / width;
      });
      const nearest = middles.reduce((a, b) => (Math.abs(b - 0.5) < Math.abs(a - 0.5) ? b : a));
      node.style.setProperty("--rest", nearest.toFixed(4));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, []);
  return page;
}

/**
 * One page with a line across it: the blocks it's made of on one side, and what they make on the
 * other. Each time it's nothing but blocks, it comes back as another site. Pointing at the card moves
 * the line.
 */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "half" });
  const site = (lap + (index === 2 ? 1 : 0)) % SITES.length;
  const [, colour, ink] = SITES[site];
  const page = useRest();

  return (
    <Stage mode={mode}>
      <StudioUI className={`${styles.scene} ${inspaceFont}`} data-step={step}>
        <div ref={page} className={styles.page}>
          <div className={styles.blocks}>
            <div className={styles.container}>
              <Tile type="container" />
              Container
              <Icon name="dots" />
            </div>
            <div className={styles.block} data-is="heading">
              <Tile type="heading" />
            </div>
            <div className={styles.block} data-is="paragraph">
              <Tile type="paragraph" />
            </div>
            <div className={styles.block} data-is="button">
              <Tile type="button" />
            </div>
            <p className={styles.heading}>
              <Words />
            </p>
            <p className={styles.paragraph}>Studios and desks, by the day.</p>
            <p className={styles.button}>Book a tour</p>
          </div>
          <div className={styles.site} style={{ "--accent": colour, "--on-accent": ink }}>
            {SITES.map(([photo], place) => (
              <div key={photo} className={styles.photo} data-on={place === site || undefined}>
                <Photo name={photo} width={1000} />
              </div>
            ))}
            <p className={styles.heading}>
              <Words />
            </p>
            <p className={styles.paragraph}>Studios and desks, by the day.</p>
            <p className={styles.button}>Book a tour</p>
          </div>
          <div className={styles.line}>
            <span>
              <Icon name="grip" size={18} />
            </span>
          </div>
        </div>
      </StudioUI>
    </Stage>
  );
}
