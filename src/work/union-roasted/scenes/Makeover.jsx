"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  AddToBasket,
  Announcement,
  Arrows,
  Bag,
  Cursor,
  GrindPicker,
  Header,
  NameBanner,
  SizePicker,
  UnionUI,
  VERDE_ALTO,
} from "../ui";
import Kitchen, { BagShadow } from "./Kitchen";
import styles from "./Makeover.module.css";

const STEPS = [
  ["stock", 2300],
  ["photo", 1050],
  ["panel", 800],
  // From the bottom up, so that each moves down into space that's already clear.
  ["about", 340],
  ["buy", 420],
  ["grind", 420],
  ["size", 420],
  ["name", 760],
  ["header", 900],
  ["done", 4200],
];
const DONE = STEPS.length - 1;
const when = name => STEPS.findIndex(([step]) => step === name);

/** Stands in for every picture in a theme that nobody has filled in yet. */
const Placeholder = () => (
  <svg viewBox="0 0 64 48" className={styles.placeholder} aria-hidden="true">
    <circle cx="46" cy="12" r="6" />
    <path d="M2 46 22 18l13 17 8-9 19 20z" />
  </svg>
);

/** One piece of the page, with the theme's version on the front and Union's on the back. */
function Piece({ name, at, stock, children }) {
  return (
    <div className={styles.piece} data-piece={name} data-turned={at >= when(name) || undefined}>
      <div className={styles.stock}>{stock}</div>
      <div className={styles.union}>{children}</div>
    </div>
  );
}

function Page({ at, arriving, leaving }) {
  const reached = name => at >= when(name) || undefined;
  return (
    <div
      className={styles.page}
      data-arriving={arriving || undefined}
      data-leaving={leaving || undefined}
    >
      <div className={styles.view} data-open={reached("photo")}>
        <Kitchen columns={[-9, 5]} rows={6} farmWidth={10}>
          <div className={styles.bag}>
            <BagShadow />
            <div>
              <Bag coffee={VERDE_ALTO} grind="wholebean" width={320} />
            </div>
          </div>
        </Kitchen>
        <div className={styles.empty}>
          <Placeholder />
        </div>
      </div>

      <div className={styles.thumbs} data-turned={reached("photo")}>
        {[0, 1, 2].map(index => (
          <div key={index}>
            <Placeholder />
          </div>
        ))}
      </div>
      <div className={styles.arrows} data-turned={reached("photo")}>
        <Arrows />
      </div>

      <Piece
        name="header"
        at={at}
        stock={
          <div className={styles.stockHeader}>
            <b>Your store</b>
            <span>Home</span>
            <span>Catalog</span>
            <span>Contact</span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3.500 6.500h13l1 11.500h-15zM7 8.500V5a3 3 0 0 1 6 0v3.500" />
            </svg>
          </div>
        }
      >
        <Header count={0} />
      </Piece>
      <div className={styles.announcement} data-turned={reached("header")}>
        <Announcement />
      </div>

      <div className={styles.panel} data-moved={reached("panel")} data-lifted={reached("photo")}>
        <Piece name="name" at={at} stock={<b className={styles.title}>Example product</b>}>
          <NameBanner coffee={VERDE_ALTO} />
        </Piece>
        <Piece name="size" at={at} stock={<span className={styles.price}>£00.00</span>}>
          <SizePicker sizes={VERDE_ALTO.sizes} active="200g" />
        </Piece>
        <Piece
          name="grind"
          at={at}
          stock={
            <div className={styles.options}>
              <span>Option</span>
              <i data-active="">One</i>
              <i>Two</i>
              <i>Three</i>
            </div>
          }
        >
          <GrindPicker active="wholebean" />
        </Piece>
        <Piece
          name="buy"
          at={at}
          stock={
            <div className={styles.cart}>
              <i>
                <span>−</span>1<span>+</span>
              </i>
              <b>Add to cart</b>
            </div>
          }
        >
          <AddToBasket quantity={1} />
        </Piece>
        <Piece
          name="about"
          at={at}
          stock={<p className={styles.describe}>Describe your product here.</p>}
        >
          <h5 className={styles.about}>{VERDE_ALTO.title}</h5>
        </Piece>
      </div>
    </div>
  );
}

/**
 * A theme anyone could have, turned over a piece at a time into the page Union got. The theme is
 * made up for this scene. Each time round, a fresh one takes the finished page's place.
 */
export default function Makeover({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "done" });
  const page = index < 0 ? lap : lap + 1;
  const working = index > 0 && index < DONE;
  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene}>
        {index === 0 ? <Page key={page - 1} at={DONE} leaving /> : null}
        <Page key={page} at={index < 0 ? DONE : index} arriving={index === 0} />
        <div className={styles.pointer} data-step={step} data-working={working || undefined}>
          <div key={step} className={styles.click}>
            <Cursor x={0} y={0} />
          </div>
        </div>
      </UnionUI>
    </Stage>
  );
}
