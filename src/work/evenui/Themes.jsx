"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./Themes.module.css";
import { EvenUI, Icon } from "./ui";

/* The same report in each theme, taken so that every pixel lines up. */
const REPORT = {
  width: 2400,
  height: 1500,
  // How wide it's drawn at each arrangement in the stylesheet.
  sizes: "(width >= 1112px) min(80vw, 1160px), (width >= 672px) 136vw, 368vw",
  quality: 90,
  draggable: false,
};
const SRC = "/images/case-studies/evenui/report";
const ALT =
  "A page report for Halcyon’s home page, with a score of 79. The issue list is on the left, a button is outlined on the page in the middle, and the suggested fix is on the right";

const HALF = 50;
const KEYS = {
  ArrowLeft: -5,
  ArrowDown: -5,
  ArrowRight: 5,
  ArrowUp: 5,
  PageDown: -25,
  PageUp: 25,
  Home: -100,
  End: 100,
};
/** How far a finger goes before it's a drag. */
const SLIP = 6;

const within = value => Math.min(100, Math.max(0, value));

/**
 * One real report, light on one side of a line and dark on the other. It arrives light, and the line
 * comes in from the right to the middle. Dragging anywhere moves it, a press brings it to you, and a
 * press on the grip's sun or moon turns all of it.
 */
export default function Themes() {
  const [light, setLight] = useState(100);
  // "press" from the moment it's touched, then "drag" once it has moved.
  const [held, setHeld] = useState(null);
  const report = useRef(null);
  const grip = useRef(null);
  const drag = useRef(null);
  const touched = useRef(false);

  // A screen away. The dark one is all cut off to begin with, so no browser would fetch it in time.
  const [near, setNear] = useState(false);

  // With reduced motion it's there before it can be seen.
  useEffect(() => {
    const node = report.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gone = false;
    const arrive = async () => {
      await Promise.allSettled([...node.querySelectorAll("img")].map(image => image.decode()));
      if (!gone && !touched.current) setLight(HALF);
    };
    const once = (run, options) => {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      }, options);
      observer.observe(node);
      return observer;
    };
    const observers = [
      once(() => setNear(true), { rootMargin: "100% 0px" }),
      once(arrive, still ? { rootMargin: "100% 0px" } : { threshold: 0.6 }),
    ];
    return () => {
      gone = true;
      observers.forEach(observer => observer.disconnect());
    };
  }, []);

  const move = to => {
    touched.current = true;
    setLight(within(to));
  };

  const onPointerDown = event => {
    if (event.button || !event.isPrimary) return;
    const box = report.current.getBoundingClientRect();
    const onGrip = grip.current.contains(event.target);
    const at = ((event.clientX - box.left) / box.width) * 100;
    const middle = grip.current.getBoundingClientRect();
    drag.current = {
      x: event.clientX,
      box,
      // Picked up by the grip, it keeps its place under the pointer.
      off: onGrip ? light - at : 0,
      side: onGrip ? Math.sign(event.clientX - middle.left - middle.width / 2) : 0,
      moved: false,
    };
    report.current.setPointerCapture(event.pointerId);
    grip.current.focus({ preventScroll: true, focusVisible: false });
    setHeld("press");
  };

  const onPointerMove = event => {
    const from = drag.current;
    if (!from) return;
    if (
      !from.moved &&
      Math.abs(event.clientX - from.x) < (event.pointerType === "mouse" ? 2 : SLIP)
    )
      return;
    from.moved = true;
    setHeld("drag");
    move(((event.clientX - from.box.left) / from.box.width) * 100 + from.off);
  };

  const onPointerUp = event => {
    const from = drag.current;
    drag.current = null;
    setHeld(null);
    if (!from || from.moved) return;
    // The sun turns all of it light, and the moon all of it dark.
    if (from.side) return move(from.side < 0 ? 100 : 0);
    move(((event.clientX - from.box.left) / from.box.width) * 100);
  };

  // The page has started scrolling instead.
  const onPointerCancel = () => {
    drag.current = null;
    setHeld(null);
  };

  const onKeyDown = event => {
    const by = KEYS[event.key];
    if (!by || event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault();
    move(light + by);
  };

  const percent = Math.round(light);
  return (
    <EvenUI
      ref={report}
      className={styles.report}
      data-held={held ?? undefined}
      style={{ "--light": light }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <div className={styles.side}>
        <Image {...REPORT} src={`${SRC}.webp`} alt={ALT} loading={near ? "eager" : "lazy"} />
      </div>
      <div className={styles.side} data-dark="">
        <Image {...REPORT} src={`${SRC}-dark.webp`} alt="" loading={near ? "eager" : "lazy"} />
      </div>
      <div className={styles.line} />
      <div className={styles.along}>
        <div
          ref={grip}
          className={styles.grip}
          role="slider"
          tabIndex={0}
          aria-label="Light and dark"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-valuetext={`${percent}% light, ${100 - percent}% dark`}
          onKeyDown={onKeyDown}
        >
          <span>
            <Icon name="sun" size={18} />
          </span>
          <span>
            <Icon name="moon" size={18} />
          </span>
        </div>
      </div>
    </EvenUI>
  );
}
