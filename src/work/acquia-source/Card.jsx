"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { PRODUCTS, ProductMark, SourceUI } from "./ui";
import { Drop, Flower } from "./ui/Logo";

const STEPS = [
  ["apart", 2300],
  ["together", 2600],
];

// Where a drop goes when they come apart: in a row, or two by two where there's no room for one.
const spread = index => ({
  "--place": index - 1.5,
  "--column": (index % 2) - 0.5,
  "--row": Math.floor(index / 2) - 0.5,
});

/** One product that used to be several: four drops of the same thing, running together. */
export default function Card({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "together" });

  return (
    <Stage mode={mode}>
      <SourceUI className={styles.scene} data-step={step}>
        <svg className={styles.filter} aria-hidden="true">
          {/* Blurred until they touch, then sharpened again: whatever is close becomes one shape. */}
          <filter id="source-liquid" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="11" />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" />
          </filter>
        </svg>
        <div className={styles.liquid}>
          {Object.keys(PRODUCTS).map((product, index) => (
            <span key={product} className={styles.drop} style={spread(index)}>
              <Drop />
            </span>
          ))}
          <span className={styles.source}>
            <Drop />
          </span>
        </div>
        {Object.keys(PRODUCTS).map((product, index) => (
          <span key={product} className={styles.product} style={spread(index)}>
            <ProductMark product={product} />
          </span>
        ))}
        <span className={styles.flower}>
          <Flower />
        </span>
      </SourceUI>
    </Stage>
  );
}
