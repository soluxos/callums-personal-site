"use client";

import ScenePhoto from "@/components/Stage/ScenePhoto";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Films.module.css";

const STEPS = [
  ["move", 850],
  ["rate", 2100],
];
// How many there are to each side of the middle one. The last of them has faded right out.
const REACH = 4;

const STAR = "M8 1.1 10.1 5.6 15 6.2 11.4 9.6 12.3 14.5 8 12.1 3.7 14.5 4.6 9.6 1 6.2 5.9 5.6Z";

/** Out of five, and halves count. */
function Stars({ rating }) {
  return (
    <div className={styles.stars}>
      {[0, 1, 2, 3, 4].map(star => {
        const share = Math.min(1, Math.max(0, rating - star));
        return (
          <svg key={star} viewBox="0 0 16 16" style={{ "--nth": star, "--share": share }}>
            <path d={STAR} />
            {share ? <path d={STAR} className={styles.lit} /> : null}
          </svg>
        );
      })}
    </div>
  );
}

/** Posters going by, with no end to them. Each one gets the stars it was given as it reaches the middle. */
export default function Films({ mode, details: films }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "rate" });
  const middle = lap + (index >= 0 ? 1 : 0);
  // Never the same one twice in a row, however few there are.
  const reach = Math.min(REACH, Math.floor((films.length - 1) / 2));
  const places = Array.from({ length: reach * 2 + 1 }, (_, nth) => middle - reach + nth);
  const filmAt = place =>
    films[place % films.length] ?? films[films.length + (place % films.length)];
  // The last one's stars stay until they've faded.
  const rated = middle - (step === "move" ? 1 : 0);
  const { rating } = filmAt(rated);

  return (
    <Stage mode={mode}>
      <div className={styles.scene}>
        <div className={styles.row}>
          {places.map(place => (
            <div
              key={place}
              className={styles.film}
              data-middle={place === middle || undefined}
              style={{ "--away": place - middle, "--side": Math.sign(place - middle) }}
            >
              <ScenePhoto src={filmAt(place).poster} fill sizes="200px" quality={90} />
            </div>
          ))}
        </div>
        <div className={styles.rating} data-on={step === "rate" || undefined}>
          {rating ? <Stars key={rated} rating={rating} /> : null}
        </div>
      </div>
    </Stage>
  );
}
