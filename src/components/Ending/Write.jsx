"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Ending.module.css";

const EMAIL = "callumharrod1994@hotmail.co.uk";
// How long it says that it's been copied for.
const SAID = 2000;

/** How to email Callum: a link that starts one, and a way to copy the address for people who do that in a browser tab. */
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
    <>
      <a href={`mailto:${EMAIL}`} className={styles.write}>
        Say hello <span ref={address}>{EMAIL}</span>
      </a>
      <button
        type="button"
        className={styles.copy}
        data-copied={copied > 0 || undefined}
        onClick={copy}
      >
        <span>Copy address</span>
        <span aria-hidden="true">Copied</span>
      </button>
      <span className="sr-only" role="status">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}
