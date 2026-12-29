"use client";

import { useState } from "react";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import styles from "./Library.module.css";
import Sticker from "./scenes/Sticker";
import {
  AddToBasket,
  Announcement,
  Bag,
  COFFEES,
  Control,
  GrindPicker,
  Header,
  loose,
  MORE_COFFEES,
  Mug,
  Notes,
  ProductCard,
  Roast,
  SizePicker,
  Swap,
  UnionUI,
  VERDE_ALTO,
} from "./ui";
import { useMoment } from "./ui/useMoment";

function Sizes() {
  const [active, setActive] = useState("200g");
  return (
    <div className={loose}>
      <SizePicker sizes={VERDE_ALTO.sizes} active={active} onChange={setActive} />
    </div>
  );
}

function Grinds() {
  const [active, setActive] = useState("cafetiere");
  return (
    <div className={`${styles.grinds} ${loose}`}>
      <GrindPicker active={active} onChange={setActive} />
    </div>
  );
}

function Basket() {
  const [quantity, setQuantity] = useState(1);
  const [count, setCount] = useState(2);
  // How many are on their way, and which was the last to arrive.
  const [adding, setAdding] = useState(0);
  const [added, setAdded] = useMoment(0, 1700);

  const add = () => {
    setAdding(before => before + 1);
    setTimeout(() => {
      setAdding(before => before - 1);
      setCount(before => Math.min(99, before + quantity));
      setAdded(before => before + 1);
    }, 800);
  };
  return (
    <div className={styles.basket}>
      <div>
        <Mug count={count} onClick={() => setCount(0)} />
      </div>
      <AddToBasket
        quantity={quantity}
        onQuantity={setQuantity}
        onAdd={add}
        state={adding ? "adding" : added ? "added" : undefined}
      />
    </div>
  );
}

function Bags() {
  const [index, setIndex] = useState(0);
  const coffee = COFFEES[index % COFFEES.length];
  return (
    <Control
      className={styles.bag}
      aria-label={`${coffee.name}, ${coffee.origin}. Change the label`}
      onClick={() => setIndex(index + 1)}
    >
      <Bag grind="wholebean" width={300}>
        <Sticker coffee={coffee} />
      </Bag>
    </Control>
  );
}

const LEVELS = ["Light", "Medium", "Dark"];

function Roasts() {
  const [level, setLevel] = useState(1);
  return (
    <div className={`${styles.roast} ${loose}`}>
      <Roast level={level} onChange={setLevel} />
      <p>
        <Swap on={level}>{LEVELS[level]}</Swap>
      </p>
    </div>
  );
}

function Tasting() {
  const [index, setIndex] = useState(0);
  const coffee = COFFEES[index % COFFEES.length];
  return (
    <Control
      className={`${styles.tasting} ${loose}`}
      aria-label={`${coffee.name}: notes of ${coffee.notes}. Show the next coffee`}
      onClick={() => setIndex(index + 1)}
    >
      <Notes coffee={coffee} />
    </Control>
  );
}

// The other one has more to say, which would change the size of the card.
const CARDS = MORE_COFFEES.filter(({ line }) => line.length < 40);

function Cards() {
  const [index, setIndex] = useState(0);
  const coffee = CARDS[index % CARDS.length];
  return (
    <ProductCard
      coffee={coffee}
      width={330}
      className={styles.product}
      aria-label={`${coffee.name}, ${coffee.origin}, ${coffee.price}. Show the next coffee`}
      onClick={() => setIndex(index + 1)}
    />
  );
}

function Navigation() {
  const [count, setCount] = useState(3);
  return (
    <div className={styles.navigation}>
      <Announcement />
      <Header links={5} count={count} onBasket={() => setCount(count ? 0 : 3)} />
    </div>
  );
}

/**
 * Sizes are columns by rows, as on the homepage. They fill four columns, or two, exactly. On a phone,
 * the ones that are `half` sit two to a row.
 */
const PIECES = [
  ["Bag", "Press it for the next coffee", { 4: "1x3", 1: "1x2" }, Bags],
  ["Grind style", "You choose by how you brew", { 4: "2x1", 1: "1x1" }, Grinds],
  ["Product card", "It looks like the label", "1x4", Cards],
  ["Basket", "Add a few and it fills up", "1x2", Basket],
  ["Roast", "You can see how dark it is", "1x1", Roasts, "half"],
  ["Notes", "This is what it tastes of", { 4: "1x1", 2: "1x2", 1: "1x1" }, Tasting],
  ["Size", "The price is the button", { 4: "1x1", 2: "1x2", 1: "1x1" }, Sizes, "half"],
  ["Navigation", "The basket is a mug", { 4: "2x1", 1: "1x1" }, Navigation],
];

export default function Library() {
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece, half], index) => (
        <div key={name} {...cells[index]} data-half={half}>
          <article className={styles.piece}>
            <UnionUI className={styles.stand}>
              <Piece />
            </UnionUI>
            <h3>
              {name} <span>{use}</span>
            </h3>
          </article>
        </div>
      ))}
    </Masonry>
  );
}
