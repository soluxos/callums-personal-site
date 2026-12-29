"use client";

import { CheckIcon, CopyIcon } from "@radix-ui/react-icons";
import { useEffect, useRef, useState } from "react";
import styles from "./Write.module.css";

const EMAIL = "callumharrod1994@hotmail.co.uk";
// How long it says that it's been copied for.
const SAID = 2200;

const Envelope = () => (
  <span className={styles.envelope} aria-hidden="true">
    <svg viewBox="0 4 40 40">
      <path className={styles.back} d="M5 15h30v18H5z" />
      <path className={styles.flap} d="M5 15 20 26 35 15z" />
      <g className={styles.letter}>
        <rect x="9" y="12" width="22" height="19" rx="1" />
        <path d="M13 17h9M13 20.5h14M13 24h14" />
      </g>
      <path
        className={styles.front}
        d="M5 15.5 18.6 25a2.5 2.5 0 0 0 2.8 0L35 15.5V32a1.5 1.5 0 0 1-1.5 1.5h-27A1.5 1.5 0 0 1 5 32z"
      />
    </svg>
  </span>
);

/**
 * How to email Callum. Most of it opens a new email to that address, and the button on the end copies it, for
 * people whose email is in a browser tab.
 */
export default function Write() {
  const [copied, setCopied] = useState(0);
  const address = useRef(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(0), SAID);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(count => count + 1);
    } catch {
      // Not every browser allows it. This leaves it picked out, ready to be copied by hand.
      window.getSelection().selectAllChildren(address.current);
    }
  };

  return (
    <div className={styles.write} data-copied={copied > 0 || undefined}>
      <a href={`mailto:${EMAIL}`} className={styles.open}>
        <Envelope />
        <span className={styles.words}>
          <span>Say hello</span>
          <span ref={address}>{EMAIL}</span>
        </span>
      </a>
      <button
        type="button"
        className={styles.copy}
        aria-label="Copy my email address"
        onClick={copy}
      >
        <span aria-hidden="true">
          <CopyIcon />
          <CheckIcon />
        </span>
        <span className={styles.label} aria-hidden="true">
          <span>Copy</span>
          <span>Copied</span>
        </span>
      </button>
      <span className="sr-only" role="status">
        {copied ? "Copied" : ""}
      </span>
    </div>
  );
}
