"use client";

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
 * One page with a line across it: the blocks it's made of on one side, and what they make on the
 * other. Each time it's nothing but blocks, it comes back as another site. Pointing at the card moves
 * the line.
 */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "half" });
  const site = (lap + (index === 2 ? 1 : 0)) % SITES.length;
  const [, colour, ink] = SITES[site];

  return (
    <Stage mode={mode}>
      <StudioUI className={`${styles.scene} ${inspaceFont}`} data-step={step}>
        <div className={styles.page}>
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
