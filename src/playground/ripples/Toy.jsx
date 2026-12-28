"use client";

import { useState } from "react";
import { SHAPES } from "./pond";
import styles from "./Toy.module.css";
import Water from "./Water";

const DRAWN = [
  <circle key="circle" cx="8" cy="8" r="5.25" />,
  <path key="diamond" d="M8 1.9 14.1 8 8 14.1 1.9 8z" />,
  <path key="square" d="M3 3h10v10H3z" />,
];

/** As much water as there's room for, and what its ripples are shaped like. */
export default function Toy({ mode }) {
  const [shape, setShape] = useState(0);
  return (
    <>
      <div className={styles.water}>
        <Water
          mode={mode}
          every={[1.6, 1.6]}
          shape={shape}
          role="img"
          aria-label="Ripples spreading over a pond, drawn in black dots. Touching it makes more, in blue."
        />
      </div>
      <div role="radiogroup" aria-label="Ripples" className={styles.shapes}>
        {SHAPES.map((name, index) => (
          <label key={name} title={name}>
            <input
              type="radio"
              name="ripples"
              aria-label={name}
              checked={shape === index}
              onChange={() => setShape(index)}
            />
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {DRAWN[index]}
            </svg>
          </label>
        ))}
      </div>
    </>
  );
}
