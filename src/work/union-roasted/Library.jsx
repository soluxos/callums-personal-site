"use client";

import { useEffect, useState } from "react";
import Swatches from "@/components/CaseStudy/Swatches";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import { picture } from "@/components/Stage/picture";
import styles from "./Library.module.css";
import Sticker from "./scenes/Sticker";
import {
  AddToBasket,
  Announcement,
  Arrows,
  Bag,
  Button,
  COFFEES,
  Control,
  Facts,
  GrindPicker,
  Header,
  Icon,
  MORE_COFFEES,
  MoreLink,
  Mug,
  NameBanner,
  Notes,
  Photo,
  ProductCard,
  Roast,
  Score,
  SizePicker,
  Swap,
  UnionUI,
  VERDE_ALTO,
} from "./ui";
import { useMoment } from "./ui/useMoment";

function Sizes() {
  const [active, setActive] = useState("200g");
  return <SizePicker sizes={VERDE_ALTO.sizes} active={active} onChange={setActive} />;
}

function Grinds() {
  const [active, setActive] = useState("cafetiere");
  return <GrindPicker active={active} onChange={setActive} />;
}

const LABELS = ["Learn more", "Sign up", "Add to basket"];

function Buttons() {
  const [index, setIndex] = useState(0);
  return (
    <Button className={styles.button} onClick={() => setIndex((index + 1) % LABELS.length)}>
      <Swap on={index}>{LABELS[index]}</Swap>
    </Button>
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
    <div className={styles.roast}>
      <Roast level={level} onChange={setLevel} />
      <p>
        <Swap on={level}>{LEVELS[level]}</Swap>
      </p>
    </div>
  );
}

const PICTURES = [
  // Closer in, on the farm's own sign.
  ["farm", "46% 0", 1.36],
  ["picker", "64% 0", 1],
];

function Pictures() {
  const [index, setIndex] = useState(0);
  const shown = ((index % PICTURES.length) + PICTURES.length) % PICTURES.length;
  return (
    <div className={styles.pictures}>
      {PICTURES.map(([name, position, closer], at) => (
        <div key={name} data-shown={at === shown || undefined} style={{ "--closer": closer }}>
          <Photo name={name} width={900} position={position} />
        </div>
      ))}
      <Arrows
        className={styles.arrows}
        shown={`${shown + 1} of ${PICTURES.length}`}
        onBack={() => setIndex(index - 1)}
        onNext={() => setIndex(index + 1)}
      />
    </div>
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

const COLOURS = [
  ["Purple", "#2c104e"],
  ["Rust", "#a24711"],
  ["Lilac", "#b9b3c6"],
  ["Sand", "#eceadb"],
  ["Cream", "#f8f7f3"],
];

const Colours = () => <Swatches colours={COLOURS} radius="0px" />;

const Type = () => (
  <div className={styles.type}>
    <b>Aa</b>
    <p>A creamy and luxurious cup</p>
    <em>Notes of</em>
    <Score>85.5</Score>
  </div>
);

const ICONS = [
  ...["wholebean", "cafetiere", "filter", "espresso"],
  ...["pot", "kettle", "honey", "search"],
  ...["person", "left", "right", "down"],
];

const Icons = () => (
  <div className={styles.icons}>
    {ICONS.map(name => (
      <Control key={name} {...picture}>
        <Icon name={name} size={27} />
      </Control>
    ))}
  </div>
);

function Tasting() {
  const [index, setIndex] = useState(0);
  const coffee = COFFEES[index % COFFEES.length];
  return (
    <Control
      className={styles.tasting}
      aria-label={`${coffee.name}: notes of ${coffee.notes}. Show the next coffee`}
      onClick={() => setIndex(index + 1)}
    >
      <Notes coffee={coffee} />
    </Control>
  );
}

function Details() {
  const [round, setRound] = useState(0);
  return (
    <Control
      inside
      className={styles.details}
      aria-label="A coffee’s details. Play them in again"
      onClick={() => setRound(round + 1)}
    >
      <Entering key={round}>
        {shown => <Facts coffee={VERDE_ALTO} shown={round === 0 || shown} />}
      </Entering>
    </Control>
  );
}

/** Passes true once it has been on the page for a frame, so there's something to move from. */
function Entering({ children }) {
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const request = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(request);
  }, []);
  return children(entered);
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

const Links = () => (
  <MoreLink title="Our sourcing principle" {...picture}>
    Click to view
  </MoreLink>
);

function Name() {
  const [index, setIndex] = useState(1);
  const coffee = COFFEES[index % COFFEES.length];
  return (
    <Control
      inside
      className={styles.name}
      aria-label={`${coffee.name}, ${coffee.origin}. Show the next coffee`}
      onClick={() => setIndex(index + 1)}
    >
      <NameBanner coffee={coffee} as="span" />
    </Control>
  );
}

/** Sizes are columns by rows, as on the homepage. They fill four columns, or two, exactly. */
const PIECES = [
  ["Bag", "Click it for the next coffee", "1x2", Bags],
  ["Grind style", "By how you brew", "1x1", Grinds],
  ["Navigation", "The basket is a mug", { 4: "2x1", 1: "1x1" }, Navigation],
  ["Size", "The price is the button", "1x1", Sizes],
  ["Pictures", "Where the coffee comes from", { 4: "2x2", 1: "1x2" }, Pictures],
  ["Basket", "Add a few and it fills up", "1x2", Basket],
  ["Product card", "Like the label", { 4: "1x3", 1: "1x4" }, Cards],
  ["Roast", "Light to dark, in beans", "1x1", Roasts],
  ["Colour", "Click one to copy it", { 4: "2x1", 1: "1x1" }, Colours],
  ["Type", "Close to Union’s own", "1x2", Type],
  ["Notes", "What each one tastes of", "1x1", Tasting],
  ["Icon", "For brewing, mostly", "1x2", Icons],
  ["Name", "The bag’s own band", "1x1", Name],
  ["Button", "Square, and spaced out", "1x1", Buttons],
  ["Details", "Read at a glance", { 4: "2x1", 1: "1x1" }, Details],
  ["Link", "On to the next story", "1x1", Links],
];

export default function Library() {
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece], index) => (
        <div key={name} {...cells[index]}>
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
