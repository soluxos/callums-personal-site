"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Bag, Facts, MORE_COFFEES, MoreLink, Photo, ProductCard, UnionUI, VERDE_ALTO } from "../ui";
import { BagShadow } from "./Kitchen";
import styles from "./LongPage.module.css";
import Shop from "./Shop";

const STEPS = [
  ["coffee", 3000],
  ["microlot", 4800],
  ["farm", 5200],
  ["more", 4200],
];

function Page({ number, reached }) {
  const seen = stop => reached >= stop || undefined;
  return (
    <div className={styles.page} style={{ "--page": number }}>
      <section className={styles.coffee}>
        <Shop mode="still" taken={reached > 0} />
      </section>

      <section className={styles.microlot} data-seen={seen(1)}>
        <Facts coffee={VERDE_ALTO} shown={reached >= 1} />
        <div className={styles.about}>
          <h3>More about this microlot</h3>
          <hr />
          <p>
            Verde Alto is grown by the Cordero family, whose farm sits high in the hills of San
            Pablo de León Cortés in Costa Rica’s famous Tarrazu region. At around 1800 masl, Verde
            Alto is shade grown and carefully tended, with agrochemical use kept to a minimum.
          </p>
          <p>
            Processed using the white honey method, this lot delivers a creamy and luxurious cup
            with notes of juicy white peach, soft pear and honey sweetness. A beautifully balanced
            coffee from a producer dedicated to quality and sustainability.
          </p>
        </div>
        {/* The same bag, brought down from the picture at the top. */}
        <div className={styles.across}>
          <div className={styles.down}>
            <BagShadow />
            <div className={styles.bag}>
              <Bag coffee={VERDE_ALTO} grind="wholebean" width={320} />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.farm} data-seen={seen(2)}>
        <div className={styles.photo}>
          <Photo name="farm" width={1800} position="var(--farm-position, 0 0)" />
        </div>
        <div className={styles.story}>
          <h3>Verde Alto</h3>
          <small>Costa Rica</small>
          <p>
            Juani Cordero’s farm ‘Verde Alto’ sits at around 1750-1800 metres above sea level and is
            located in San Pablo de León Cortés in the famous coffee growing region of Tarrazu.
          </p>
          <div className={styles.links}>
            <MoreLink title="Coffees from Costa Rica">Click to view</MoreLink>
            <MoreLink title="Our sourcing principle">Click to view</MoreLink>
          </div>
        </div>
      </section>

      <section className={styles.more} data-seen={seen(3)}>
        {MORE_COFFEES.map((coffee, index) => (
          <div key={coffee.id} style={{ "--index": index }}>
            <ProductCard coffee={coffee} width={360} />
          </div>
        ))}
      </section>
    </div>
  );
}

/**
 * The product page, all the way down: the coffee, what's in it, the farm it's from, and what to try
 * next. Another copy of the page follows on underneath, so it never has to scroll back up.
 */
export default function LongPage({ mode }) {
  const { index, lap } = useLoop(STEPS, { mode, rest: "coffee" });
  const stop = Math.max(0, index);
  const pages = [
    ...(lap && index <= 0 ? [[lap - 1, STEPS.length - 1]] : []),
    [lap, stop],
    ...(stop === STEPS.length - 1 ? [[lap + 1, 0]] : []),
  ];
  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene} style={{ "--page": lap }} data-stop={stop}>
        <div className={styles.scroll}>
          {pages.map(([number, reached]) => (
            <Page key={number} number={number} reached={reached} />
          ))}
        </div>
      </UnionUI>
    </Stage>
  );
}
