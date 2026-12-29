"use client";

import { memo, useEffect, useRef, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { StudioUI, Tile } from "../ui";
import { ELEMENTS } from "../ui/layout";
import styles from "./Migration.module.css";
import Photo from "./Photo";
import { wrenfieldFont } from "./siteFonts";
import {
  CELL,
  LINKS,
  LOOKS,
  painter,
  PHOTOS,
  SITE,
  siteOf,
  SITES,
  TONES,
  TYPES,
  WORDS,
} from "./sites";

const STEPS = [
  ["old", 1300],
  ["boxes", 1500],
  ["new", 1500],
  ["back", 2800],
  ["far", 1900],
  ["dive", 1900],
];
const LENGTH = Object.fromEntries(STEPS);

/** From one site that's looked at to the next, in columns and rows, and how far each change spreads. */
const NEXT = [8, 9];
const REACH = 10.8;

const between = (from, to, at) => from + (to - from) * at;
const clamp = value => Math.min(1, Math.max(0, value));
const ease = at => (at < 0.5 ? 4 * at ** 3 : 1 - (2 - 2 * at) ** 3 / 2);

/** A number from 0 to 1 that's always the same for the same place. */
const chance = (column, row) => {
  const number = Math.sin(column * 12.9898 + row * 78.233) * 43758.5453;
  return number - Math.floor(number);
};

/** The wall has no edges. This is whatever stands in one place on it. */
const siteAt = (column, row) => {
  const nth = column / NEXT[0];
  if (Number.isInteger(nth) && nth >= 0 && row === nth * NEXT[1]) return siteOf(nth);
  return siteOf(Math.floor(chance(column, row) * SITES.length));
};

/** How far a change has spread, `ms` after the view starts to pull back. */
const spread = ms => REACH * clamp((ms - 350) / 3700) ** 1.35;

/** What the small ones are drawn from. It never changes, so it's only rendered the once. */
const Photos = memo(() =>
  PHOTOS.map(name => (
    <div key={name}>
      <Photo name={name} width={320} />
    </div>
  ))
);
Photos.displayName = "Photos";

/** The site in front, and the only one that's real. `skin` is "old", "boxes" or "new". */
function Front({ site, skin }) {
  const { look, tone, name, title, photo } = site;
  const { at, face, ground, ink, head, nav, title: heading, action } = LOOKS[look];
  const [plain, lead, body] = TONES[tone];
  const says = {
    head: <b>{name}</b>,
    nav: LINKS.map(link => <span key={link}>{link}</span>),
    picture: <Photo name={photo} width={360} />,
    title,
    words: WORDS,
    action: "Read more",
  };
  return (
    <div
      className={styles.site}
      data-skin={skin}
      data-look={look}
      style={{
        "--old-face": face,
        "--old-ground": ground,
        "--old-ink": ink,
        "--head": head[0],
        "--on-head": head[1],
        "--nav": nav[0],
        "--on-nav": nav[1],
        "--title": heading[0],
        "--title-size": heading[1],
        "--action": action[0],
        "--on-action": action[1],
        "--action-round": action[2],
        "--new-ground": plain,
        "--lead": lead,
        "--on-ground": body,
      }}
    >
      <div className={styles.ground} data-of="boxes" />
      <div className={styles.ground} data-of="new" />
      {Object.entries(at).map(([part, [x, y, w, h]], index) => (
        <div
          key={part}
          className={styles.part}
          style={{ "--x": x, "--y": y, "--w": w, "--h": h, "--i": index }}
        >
          <div className={styles.old} data-part={part}>
            {says[part]}
          </div>
          <div className={styles.box}>
            <Tile type={TYPES[part]} />
            {w > 46 + ELEMENTS[TYPES[part]].name.length * 5.2 ? (
              <span>{ELEMENTS[TYPES[part]].name}</span>
            ) : null}
          </div>
          <div className={styles.new} data-part={part}>
            {says[part]}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * One old website becomes boxes, and then a new one. The view pulls back while the same thing happens
 * to hundreds of others, further and further out, then goes in on the next one that's still old.
 */
export default function Migration({ mode }) {
  const { step, lap } = useLoop(STEPS, { mode, rest: "old" });
  const still = mode === "still";
  const canvas = useRef(null);
  const front = useRef(null);
  const photos = useRef(null);
  const clock = useRef({ beat: null, spent: 0 });
  const [size, setSize] = useState(null);
  const [loaded, setLoaded] = useState(0);
  const paint = useRef(null);

  useEffect(() => {
    const observer = new ResizeObserver(
      ([
        {
          contentRect: { width, height },
        },
      ]) => setSize(width ? { width, height, density: Math.min(2, window.devicePixelRatio) } : null)
    );
    observer.observe(canvas.current.parentElement);
    return () => observer.disconnect();
  }, []);

  // Ready-made pictures of the small ones, made a few at a time once the photos and typeface are here.
  const density = size?.density;
  useEffect(() => {
    if (!density) return;
    let going = true;
    const face = getComputedStyle(photos.current).fontFamily;
    const swap = next => {
      paint.current = next;
      setLoaded(count => count + 1);
    };
    const load = image =>
      new Promise(done => {
        if (image.naturalWidth) return done();
        image.addEventListener("load", done, { once: true });
        image.addEventListener("error", done, { once: true });
      })
        .then(() => createImageBitmap(image))
        .catch(() => null);
    const pause = () => new Promise(done => requestAnimationFrame(() => done(going)));
    const prepare = async () => {
      const found = [...photos.current.querySelectorAll("img")].map(load);
      await document.fonts.load(`600 20px ${face}`);
      const bitmaps = await Promise.all(found);
      if (!going) return;
      const images = Object.fromEntries(PHOTOS.map((name, index) => [name, bitmaps[index]]));
      const next = painter({ images, face, density });
      if (await next.all(pause)) swap(next);
    };
    if (!paint.current) swap(painter({ images: {}, face, density }));
    prepare();
    return () => (going = false);
  }, [density]);

  useEffect(() => {
    if (!size || !paint.current) return;
    const { width, height, density } = size;
    const surface = canvas.current;
    if (surface.width !== Math.round(width * density)) surface.width = Math.round(width * density);
    if (surface.height !== Math.round(height * density)) {
      surface.height = Math.round(height * density);
    }
    const ctx = surface.getContext("2d");
    const nearest = front.current;
    const near = nearest.offsetWidth;
    const part = SITE.width / CELL.width;
    const far = Math.min(width / 17.4, height / (19.2 * (CELL.height / CELL.width))) * part;

    const draw = () => {
      const at = still ? 0 : clamp(clock.current.spent / LENGTH[step]);
      const diving = step === "dive";
      // Zooming by the same amount each moment, however far away it is.
      const zoom = (from, to, along) => from * (to / from) ** along;
      const wide = still
        ? far * 2.3
        : ({ back: zoom(near, far, ease(at)), far, dive: zoom(far, near, ease(at)) }[step] ?? near);
      const cell = wide / part;
      const deep = (cell * CELL.height) / CELL.width;
      const goal = diving ? NEXT : [0, 0];
      const away = diving ? 1 - ease(clamp(at * 1.12)) : 0;
      const shift = [
        (goal[0] * far * away) / part,
        (goal[1] * far * away * CELL.height) / CELL.width / part,
      ];
      // Where the middle of the view is, in columns and rows from the one that's just been changed.
      const middle = [goal[0] - shift[0] / cell, goal[1] - shift[1] / deep];
      const since =
        { back: clock.current.spent, far: LENGTH.back + clock.current.spent, dive: 1e5 }[step] ?? 0;
      const [edge, core] = still ? [3.9, 2.4] : [spread(since), spread(since - 460)];
      const shown = still || wide < 104 ? null : goal;

      nearest.style.visibility = shown ? "visible" : "hidden";
      nearest.style.transform = `translate(${shift[0]}px, ${shift[1]}px) scale(${wide / near})`;

      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingQuality = "high";
      const [across, down] = [width / 2 / cell + 1, height / 2 / deep + 1];
      for (let row = Math.floor(middle[1] - down); row <= middle[1] + down; row += 1) {
        for (
          let column = Math.floor(middle[0] - across);
          column <= middle[0] + across;
          column += 1
        ) {
          if (shown && column === goal[0] && row === goal[1]) continue;
          const place = [lap * NEXT[0] + column, lap * NEXT[1] + row];
          const site = siteAt(...place);
          const uneven = (chance(place[1], place[0]) - 0.5) * 1.5;
          const distance = Math.hypot(column, row) + uneven;
          const next = column === NEXT[0] && row === NEXT[1];
          const before =
            !still &&
            [1, 2].some(
              ago =>
                ago <= lap &&
                Math.hypot(column + NEXT[0] * ago, row + NEXT[1] * ago) + uneven < REACH
            );
          const middleOne = !column && !row && step !== "old" && step !== "boxes";
          const done = middleOne || before || distance < core;
          const skin = next ? "old" : done ? "new" : distance < edge ? "boxes" : "old";
          paint.current.draw(
            ctx,
            site,
            skin,
            width / 2 + (column - middle[0]) * cell - wide / 2,
            height / 2 + (row - middle[1]) * deep - (wide * SITE.height) / SITE.width / 2,
            wide
          );
        }
      }
    };

    const beat = `${lap}${step}`;
    if (clock.current.beat !== beat) clock.current = { beat, spent: 0 };
    draw();
    if (still || mode === "paused" || !["back", "far", "dive"].includes(step)) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      clock.current.spent += now - last;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [size, loaded, step, lap, mode, still]);

  const diving = step === "dive";
  const now = lap + (diving ? 1 : 0);
  const skin = { boxes: "boxes", old: "old", dive: "old" }[step] ?? "new";

  return (
    <Stage mode={mode}>
      <StudioUI className={`${styles.scene} ${wrenfieldFont}`}>
        <canvas ref={canvas} className={styles.wall} />
        <div ref={front} className={styles.front}>
          <Front key={now} site={siteOf(now)} skin={skin} />
        </div>
        <div ref={photos} className={styles.photos}>
          <Photos />
        </div>
      </StudioUI>
    </Stage>
  );
}
