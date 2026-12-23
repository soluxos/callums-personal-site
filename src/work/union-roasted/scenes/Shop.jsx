"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Stage from "@/components/Stage/Stage";
import {
  AddToBasket,
  Announcement,
  Arrows,
  Bag,
  Cursor,
  GrindPicker,
  Header,
  NameBanner,
  Photo,
  SizePicker,
  UnionUI,
  VERDE_ALTO,
} from "../ui";
import { BREWS } from "../ui/icons";
import { useMoment } from "../ui/useMoment";
import Kitchen, { BagShadow } from "./Kitchen";
import styles from "./Shop.module.css";
import { useDemo } from "./useDemo";

// Where the second bag onwards stand: across, back and smaller, in bags.
const PLACES = [
  [0.62, 0.028, 0.93],
  [-0.62, 0.028, 0.93],
  [1.16, 0.05, 0.87],
  [-1.16, 0.05, 0.87],
];

/** One bag, on its way from the worktop to the basket. */
function Flight({ from, to, grind, onLand }) {
  const across = useRef(null);
  const up = useRef(null);
  const land = useRef(onLand);
  useLayoutEffect(() => {
    const scale = to.width / from.width;
    const x = to.left + to.width / 2 - (from.left + from.width / 2);
    const y = to.top + to.height / 2 - (from.top + from.height / 2);
    const timing = { duration: 820, fill: "forwards" };
    // Sideways and upwards ease differently, which bends the path into an arc.
    across.current.animate(
      { transform: ["none", `translateX(${x}px)`] },
      { ...timing, easing: "cubic-bezier(.55, 0, .7, .6)" }
    );
    const flight = up.current.animate(
      [
        { transform: "none", opacity: 1 },
        { opacity: 1, offset: 0.88 },
        { transform: `translateY(${y}px) rotate(16deg) scale(${scale})`, opacity: 0 },
      ],
      { ...timing, easing: "cubic-bezier(.3, 0, .35, 1)" }
    );
    flight.onfinish = () => land.current();
    return () => flight.cancel();
  }, [from, to]);
  return (
    <div
      ref={across}
      className={styles.flight}
      style={{ left: from.left, top: from.top, width: from.width }}
    >
      <div ref={up}>
        <Bag coffee={VERDE_ALTO} grind={grind} />
      </div>
    </div>
  );
}

/**
 * A small working version of the page Callum designed for a coffee. It shows itself off until a
 * pointer arrives; from the first click, key press or tap it belongs to whoever is using it.
 *
 * `taken` leaves the worktop without its bag, for a scene that's carrying it somewhere else.
 */
export default function Shop({ mode, taken }) {
  const [size, setSize] = useState("200g");
  const [grind, setGrind] = useState("wholebean");
  const [quantity, setQuantity] = useState(1);
  const [count, setCount] = useState(0);
  const [turns, setTurns] = useState(0);
  const [flights, setFlights] = useState([]);
  const [news, setNews] = useState("");
  // Which bag was the last to land, for as long as the button says so.
  const [added, setAdded] = useMoment(0, 1700);

  const stage = useRef(null);
  const bag = useRef(null);
  const [flown, setFlown] = useState(0);
  const farm = turns % 2 !== 0;

  const land = (id, bags) => {
    setFlights(all => all.filter(flight => flight.id !== id));
    setCount(before => before + bags);
    setNews(`${bags} added to the basket`);
    setAdded(before => (id ?? before) + 1);
  };
  const add = () => {
    if (mode === "still") return land(null, quantity);
    const frame = stage.current.getBoundingClientRect();
    const [from, to] = [bag.current, stage.current.querySelector("[data-demo='mug'] svg")].map(
      node => {
        const { left, top, width, height } = node.getBoundingClientRect();
        return { left: left - frame.left, top: top - frame.top, width, height };
      }
    );
    const id = flown + 1;
    setFlown(id);
    setFlights(all => [...all, { id, from, to, grind, bags: quantity }]);
  };
  const empty = () => {
    setCount(0);
    setNews(count ? "Basket emptied" : "The basket is empty");
  };
  const turn = by => setTurns(before => before + by);

  const demo = useDemo({
    stage,
    mode,
    act: { setSize, setGrind, setQuantity, add, turn, empty },
  });
  const { sizes, title, text } = VERDE_ALTO;
  return (
    <Stage mode={mode}>
      <UnionUI
        className={styles.scene}
        ref={stage}
        {...demo.handlers}
        data-farm={farm || undefined}
      >
        <div className={styles.view}>
          <Kitchen
            turns={turns}
            columns={[-8, 5]}
            rows={5}
            caption={
              <div className={styles.story} inert={!farm}>
                <h3>{VERDE_ALTO.name}</h3>
                <small>{VERDE_ALTO.origin}</small>
                <p>
                  Juani Cordero’s farm ‘Verde Alto’ sits at around 1750-1800 metres above sea level
                  and is located in San Pablo de León Cortés in the famous coffee growing region of
                  Tarrazu.
                </p>
              </div>
            }
          >
            {PLACES.map(([x, y, scale], index) => (
              <div
                key={index}
                className={styles.another}
                data-shown={quantity > index + 1 || undefined}
                style={{ "--x": x, "--y": y, "--size": scale, zIndex: index < 2 ? 2 : 1 }}
              >
                <div className={styles.sized} data-size={size}>
                  <BagShadow />
                  <Bag coffee={VERDE_ALTO} grind={grind} />
                </div>
              </div>
            ))}
            <div className={`${styles.sized} ${styles.chosen}`} data-size={size} hidden={taken}>
              <BagShadow />
              <div ref={bag} key={flown} className={styles.bag} data-again={flown > 0 || undefined}>
                <Bag coffee={VERDE_ALTO} grind={grind} width={420} />
              </div>
            </div>
            <div className={styles.piles}>
              {BREWS.map(name => (
                <div key={name} data-shown={name === grind || undefined}>
                  <Photo name={`pile-${name}`} width={240} loading="eager" />
                </div>
              ))}
            </div>
          </Kitchen>
        </div>

        <div className={styles.top}>
          <Announcement />
          <Header count={count} onBasket={empty} />
        </div>

        <div className={styles.panel}>
          <NameBanner coffee={VERDE_ALTO} />
          <section>
            <h4>Size</h4>
            <SizePicker sizes={sizes} active={size} onChange={setSize} />
          </section>
          <section>
            <h4>Grind style</h4>
            <GrindPicker active={grind} onChange={setGrind} />
          </section>
          <section>
            <AddToBasket
              quantity={quantity}
              onQuantity={setQuantity}
              onAdd={add}
              state={flights.length ? "adding" : added ? "added" : undefined}
            />
            <div className={styles.about}>
              <h5>{title}</h5>
              <p>{text}</p>
            </div>
          </section>
        </div>

        <Arrows
          className={styles.arrows}
          shown={farm ? "The farm" : "The bag"}
          onBack={() => turn(-1)}
          onNext={() => turn(1)}
        />

        {flights.map(({ id, bags, ...flight }) => (
          <Flight key={id} {...flight} onLand={() => land(id, bags)} />
        ))}
        <div className={styles.pointer}>
          <Cursor {...demo.cursor} hidden={!demo.running} />
        </div>
        <p className="sr-only" role="status">
          {news}
        </p>
      </UnionUI>
    </Stage>
  );
}
