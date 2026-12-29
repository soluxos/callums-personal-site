"use client";

import { useEffect, useId } from "react";
import { followTheme, switchTheme } from "./theme";
import { useDark } from "./useDark";
import styles from "./ThemeSwitch.module.css";

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

/** A sun that turns into a moon. Which one it is comes from the page, so it's right from the first frame. */
export default function ThemeSwitch({ className = "" }) {
  const id = useId();
  const dark = useDark();
  useEffect(followTheme, []);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`${styles.switch} ${className}`}
      onClick={switchTheme}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <mask id={id}>
          <path d="M0 0h16v16H0z" fill="#fff" />
          <circle className={styles.shade} cx="8" cy="8" r="5.6" fill="#000" />
        </mask>
        <g mask={`url(#${id})`}>
          <circle className={styles.disc} cx="8" cy="8" r="6.5" />
        </g>
        <g className={styles.rays}>
          {RAYS.map(turn => (
            <path key={turn} d="M8 1v1.6" transform={`rotate(${turn} 8 8)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
