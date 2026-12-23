"use client";

import { useLayoutEffect, useRef } from "react";
import { Icon, Outline } from "../ui";
import styles from "./Inspace.module.css";
import Photo from "./Photo";
import { inspaceFont } from "./siteFonts";

export const PHOTOS = ["terrace", "square", "tower"];
export const PHOTO_NAMES = ["Terrace", "Square", "Tower"];
export const COLOURS = [
  { name: "Ink", value: "#111318" },
  { name: "Sky", value: "#00a5dc" },
  { name: "Plum", value: "#7d1f4b" },
];
export const GROUNDS = [
  { name: "None", value: "transparent" },
  { name: "Mist", value: "#eef3f6" },
  { name: "Sun", value: "#ffd426" },
  { name: "Night", value: "#14181f", dark: true },
];
export const STYLES = ["None", "Overlap", "Padding top bottom large"];
export const WIDTHS = ["Full width", "Boxed width"];

/** What every element says before anyone has changed it. */
export const STARTS = {
  container: { width: 0, style: 0, ground: 0 },
  row: {},
  column: {},
  heading: { text: "Room to think", size: 36, colour: 0, align: 0 },
  paragraph: { text: "Plug into our energy and watch your world accelerate.", size: 20 },
  link: { text: "See all locations" },
  quote: { text: "We want to redefine the way work is done." },
  image: { photo: 1 },
  button: { text: "Book a tour", kind: 0 },
};

export const make = (id, type, name, props, children) => ({
  id,
  type,
  name,
  props: { ...STARTS[type], ...props },
  children,
});

/** Inspace's home page, as it comes. */
export const HOME = [
  make("a-hero", "container", "Container - Hero", {}, [
    make("b-photo", "image", undefined, { photo: 0 }),
    make("c-text", "container", "Container - Text", { style: 1, width: 1 }, [
      make("d-heading", "heading", undefined, {
        text: "Creative working spaces with a start-up spirit",
        size: 44,
      }),
      make("e-button", "button"),
    ]),
  ]),
  make("f-row", "row", undefined, {}, [
    make("g-left", "column", undefined, {}, [
      make("h-photo", "image", undefined, { photo: 1 }),
      make("i-heading", "heading", undefined, { text: "Hot desks", size: 30 }),
      make("j-text", "paragraph", undefined, {
        text: "A community of thinkers, achievers and imagineers.",
      }),
    ]),
    {
      ...make("k-right", "column", undefined, {}, [
        make("l-photo", "image", undefined, { photo: 2 }),
        make("m-heading", "heading", undefined, { text: "Private offices", size: 30 }),
        make("n-text", "paragraph", undefined, {
          text: "Plug into our energy and watch your world accelerate.",
        }),
      ]),
      closed: true,
    },
  ]),
  make("o-quote", "container", "Container - Quote", { ground: 2 }, [make("p-quote", "quote")]),
];

/** Large type breaks between words, never at the hyphen in one. */
const wholeWords = text =>
  text.split(/(\S+-\S+)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className={styles.word}>
        {part}
      </span>
    ) : (
      part
    )
  );

function Leaf({ type, props }) {
  switch (type) {
    case "heading":
      return (
        <h3
          className={styles.heading}
          style={{
            "--size": Math.min(120, Math.max(12, props.size)),
            "--colour": props.colour ? COLOURS[props.colour].value : undefined,
            textAlign: ["left", "center", "right"][props.align],
          }}
        >
          {wholeWords(props.text)}
        </h3>
      );
    case "paragraph":
      return (
        <p
          className={styles.paragraph}
          style={{ "--size": Math.min(60, Math.max(10, props.size)) }}
        >
          {props.text}
        </p>
      );
    case "link":
      return <span className={styles.link}>{props.text}</span>;
    case "quote":
      return <blockquote className={styles.quote}>{props.text}</blockquote>;
    case "button":
      return (
        <span className={styles.button} data-kind={props.kind ? "outline" : "solid"}>
          {props.text}
        </span>
      );
    case "image":
      return (
        <div className={styles.picture}>
          <div data-crop>
            {PHOTOS.map((name, index) => (
              <span key={name} data-shown={index === props.photo || undefined}>
                <Photo name={name} width={640} />
              </span>
            ))}
          </div>
        </div>
      );
  }
}

function Part({ node, depth, selected, onPick }) {
  const { id, type, props, children } = node;
  const pick = event => {
    event.stopPropagation();
    onPick(id);
  };
  const shared = {
    "data-part": id,
    "data-type": type,
    onClick: onPick && pick,
  };
  if (!children) {
    return (
      <div {...shared} className={styles.leaf}>
        <Leaf type={type} props={props} />
        <Outline visible={id === selected} live={Boolean(onPick)} />
      </div>
    );
  }
  const ground = GROUNDS[props.ground];
  return (
    <div
      {...shared}
      className={styles[type]}
      style={type === "row" ? { "--columns": children.length } : undefined}
      data-empty={!children.length || undefined}
      data-top={depth === 0 || undefined}
      data-width={props.width ? "boxed" : undefined}
      data-style={props.style ? STYLES[props.style].split(" ")[0].toLowerCase() : undefined}
      data-filled={props.ground > 0 || undefined}
      data-dark={ground?.dark}
    >
      {type === "row" ? null : (
        <i data-ground style={ground?.value ? { background: ground.value } : undefined} />
      )}
      {children.map(child => (
        <Part key={child.id} node={child} depth={depth + 1} selected={selected} onPick={onPick} />
      ))}
      <Outline visible={id === selected} live={Boolean(onPick)} />
    </div>
  );
}

/** Where an element sits on the page, whatever is moving it at the moment. */
function placeOf(node, page) {
  let x = 0;
  let y = 0;
  for (let at = node; at && at !== page; at = at.offsetParent) {
    x += at.offsetLeft;
    y += at.offsetTop;
  }
  return { node, x, y, w: node.offsetWidth, h: node.offsetHeight };
}

/** Everything on the page glides to wherever the layout puts it next. */
function useGlide(page, layout, still) {
  const last = useRef(null);
  const width = useRef(0);
  useLayoutEffect(() => {
    const now = new Map();
    for (const node of page.current.querySelectorAll("[data-part]")) {
      now.set(node.dataset.part, placeOf(node, page.current));
    }
    const before = last.current;
    const resized = width.current !== page.current.offsetWidth;
    last.current = now;
    width.current = page.current.offsetWidth;
    if (!before || resized || still) return;

    const easing = getComputedStyle(document.documentElement).getPropertyValue("--spring-glide");
    const timing = { duration: 750, easing };
    for (const [id, { node, x, y, w, h }] of now) {
      const from = before.get(id);
      const holds = node.className !== styles.leaf;
      const moving = holds ? node.querySelector(":scope > [data-ground]") : node;
      if (!moving) continue;
      if (!from) {
        moving.animate(
          { opacity: [0, 0, 1], translate: ["0 14px", "0 14px", "0 0"] },
          { ...timing, duration: 850 }
        );
        continue;
      }
      if (from.x !== x || from.y !== y) {
        moving.animate(
          { translate: [`${from.x - x}px ${from.y - y}px`, "0 0"] },
          { ...timing, composite: "add" }
        );
      }
      if (from.w === w && from.h === h) continue;
      if (holds) {
        moving.animate({ scale: [`${from.w / w} ${from.h / h}`, "1 1"] }, timing);
      }
      const crop = !holds && node.querySelector("[data-crop]");
      if (crop) {
        // Grows without stretching: scaled evenly, and trimmed to the shape it used to be.
        const by = Math.max(from.w / w, from.h / h);
        const right = 100 - (from.w / w / by) * 100;
        const foot = 100 - (from.h / h / by) * 100;
        crop.animate(
          { scale: [by, 1], clipPath: [`inset(0 ${right}% ${foot}% 0)`, "inset(0 0% 0% 0)"] },
          timing
        );
      }
    }
    // React has let go of these, so they are put back just long enough to leave.
    for (const [id, { node, x, y, w }] of before) {
      if (now.has(id) || node.className !== styles.leaf || node.isConnected) continue;
      const ghost = node.cloneNode(true);
      ghost.removeAttribute("data-part");
      ghost.style.cssText = `position: absolute; z-index: 0; top: ${y}px; left: ${x}px; width: ${w}px; margin: 0`;
      page.current.append(ghost);
      ghost.animate({ opacity: [1, 0] }, { duration: 220, fill: "forwards" }).onfinish = () =>
        ghost.remove();
    }
  }, [page, layout, still]);
}

export function InspaceHeader() {
  return (
    <header className={styles.header}>
      <b>
        <Icon name="home" />
        Inspace
      </b>
      <nav>
        <span>Home</span>
        <span>Locations</span>
        <span>Membership</span>
        <span>Blog</span>
        <span>Contact</span>
      </nav>
    </header>
  );
}

/**
 * The page a layout makes. Set --u on or above it: the size of one of the site's own pixels, of
 * which the page is 1100 wide.
 */
export default function Inspace({ layout, selected, onPick, still, ref }) {
  const page = useRef(null);
  useGlide(page, layout, still);
  return (
    <div className={`${styles.site} ${inspaceFont}`} ref={ref}>
      <InspaceHeader />
      <div ref={page} className={styles.body}>
        {layout.map(node => (
          <Part key={node.id} node={node} depth={0} selected={selected} onPick={onPick} />
        ))}
      </div>
    </div>
  );
}
