"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./Photos.module.css";
import { useDrift } from "./useDrift";

/*
 * In the order they go by. Each is [file, what it is, its shape, the part to keep in view]. Two in an
 * array are one above the other: those files are smaller, so they're shown smaller.
 */
const STRIP = [
  [
    "about/hero.jpg",
    "A couple kissing on some steps while their guests hold up sparklers",
    1.2,
    "46% 50%",
  ],
  [
    ["about/image-12.jpg", "A boat moored on a cobbled quay in Stockholm", 1.3, "60% 50%"],
    ["about/image-11.jpg", "A glass full of mint on a table by a lake", 1.3, "70% 50%"],
  ],
  ["photos/cows.webp", "Three curious cows in a field", 1.5, "50% 50%"],
  ["photos/lane.webp", "A path through long grass", 1.5, "50% 50%"],
  ["photos/tower.webp", "Looking up at a glass tower", 1.35, "50% 50%"],
  [
    ["about/image-5.jpg", "A tabby cat stretched out on a sofa", 1.4, "60% 50%"],
    ["about/image-7.jpg", "Two cocktails on a table by the sea", 1.4, "50% 60%"],
  ],
  ["photos/hollow.webp", "Sunlight on water, seen through leaves", 0.8, "50% 50%"],
  ["photos/flowers.webp", "Orange azaleas", 0.75, "50% 50%"],
  [
    ["about/image-10.jpg", "Yachts in a marina", 1.5, "50% 50%"],
    ["about/image-3.jpg", "Bookshelves in a bookshop", 1.5, "50% 50%"],
  ],
  ["photos/lily.webp", "Yellow azaleas", 0.75, "46% 50%"],
];
// How many of them are in the window to begin with.
const FIRST = 4;

function Photo({ of: [file, alt, shape, focus], tall, hidden, eager }) {
  return (
    <div style={{ aspectRatio: shape }}>
      <Image
        src={`/images/${file}`}
        alt={hidden ? "" : alt}
        fill
        sizes={`${Math.round((tall ? 360 : 180) * Math.max(shape, 1.5))}px`}
        loading={eager ? "eager" : undefined}
        fetchPriority={eager ? "high" : undefined}
        draggable={false}
        style={{ objectPosition: focus }}
      />
    </div>
  );
}

const Run = ({ hidden }) => (
  <div className={styles.run} aria-hidden={hidden}>
    {STRIP.map((item, index) =>
      Array.isArray(item[0]) ? (
        <div key={item[0][0]} className={styles.stack}>
          {item.map(photo => (
            <Photo key={photo[0]} of={photo} hidden={hidden} eager={!hidden && index < FIRST} />
          ))}
        </div>
      ) : (
        <Photo key={item[0]} of={item} tall hidden={hidden} eager={!hidden && index < FIRST} />
      )
    )}
  </div>
);

/** Callum's own photos, going by for ever from one edge of the window to the other. Drag to look along, or use the arrow keys. */
export default function Photos() {
  const strip = useRef(null);
  const handlers = useDrift(strip);
  return (
    <div className={styles.photos} role="group" aria-label="My photos" tabIndex={0} {...handlers}>
      <div ref={strip} className={styles.strip}>
        <Run />
        <Run hidden />
      </div>
    </div>
  );
}
