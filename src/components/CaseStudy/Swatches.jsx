"use client";

import { useEffect, useState } from "react";
import styles from "./Swatches.module.css";

/** Black or white, whichever shows up on it. */
const over = hex => {
  const [r, g, b] = [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? "#000000" : "#ffffff";
};

/**
 * A library's colours. Reaching for one swaps its name for its value, and pressing it copies that.
 *
 * colours  [name, "#rrggbb"] pairs
 * radius   for a product whose corners aren't round
 */
export default function Swatches({ colours, radius }) {
  const [copied, setCopied] = useState(null);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 1400);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className={styles.swatches} style={{ "--radius": radius }}>
      {colours.map(([name, value]) => (
        <button
          key={name}
          type="button"
          aria-label={`Copy ${name}, ${value}`}
          data-copied={copied === name || undefined}
          style={{ "--colour": value, "--over": over(value) }}
          onClick={() =>
            navigator.clipboard?.writeText(value).then(
              () => setCopied(name),
              () => {} // The browser said no, so it doesn't claim to have.
            )
          }
        >
          <i>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="m4.5 10.500 3.700 3.700 7.300-8" />
            </svg>
          </i>
          <span>
            <span>{name}</span>
            <span>{copied === name ? "Copied" : value}</span>
          </span>
        </button>
      ))}
      <p className="sr-only" aria-live="polite">
        {copied ? `Copied ${copied}` : ""}
      </p>
    </div>
  );
}
