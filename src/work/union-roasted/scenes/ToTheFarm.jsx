"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Bag, BeanIcon, Icon, Photo, Score, UnionUI, VERDE_ALTO } from "../ui";
import { BagShadow } from "./Kitchen";
import styles from "./ToTheFarm.module.css";

const STEPS = [
  ["details", 2900],
  ["microlot", 3300],
  ["farm", 4600],
];
const FARM = STEPS.length - 1;

const DETAILS = [
  [
    "Roast",
    [0, 1, 2].map(level => (
      <BeanIcon key={level} className={level > VERDE_ALTO.roast ? styles.not : undefined} />
    )),
  ],
  ["Quality score", <Score key="score">{VERDE_ALTO.score}</Score>],
  [
    "Best brewed as",
    ["pot", "espresso", "kettle"].map(name => <Icon key={name} name={name} size={56} />),
  ],
  ["Processing method", <Icon key="honey" name="honey" size={56} />],
];

function Page({ number, reached }) {
  const seen = stop => reached >= stop || undefined;
  return (
    <div className={styles.page} style={{ "--page": number }}>
      <dl className={styles.details} data-seen={seen(0)}>
        {DETAILS.map(([name, value], index) => (
          <div key={name} style={{ "--index": index }}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <section className={styles.microlot} data-seen={seen(0)}>
        <div className={styles.about}>
          <h4>More about this microlot</h4>
          <p>
            Verde Alto is grown by the Cordero family, whose farm sits high in the hills of San
            Pablo de León Cortés in Costa Rica’s famous Tarrazu region.
          </p>
        </div>
        <div className={styles.bag}>
          <BagShadow />
          <div>
            <Bag coffee={VERDE_ALTO} grind="wholebean" width={430} />
          </div>
        </div>
      </section>

      <section className={styles.farm} data-seen={seen(FARM)}>
        <div className={styles.photo}>
          <Photo name="farm" width={1800} position="46% 40%" />
        </div>
        <div className={styles.story}>
          <small>{VERDE_ALTO.origin}</small>
          <p>
            Juani Cordero’s farm ‘Verde Alto’ sits at around <span>1750-1800</span> metres above sea
            level and is located in San Pablo de León Cortés in the famous coffee growing region of
            Tarrazu.
          </p>
        </div>
      </section>
    </div>
  );
}

/**
 * The product page, all the way down: what's in the coffee, the bag it comes in, and the farm whose
 * name is on it. The bag stays in view above the farm, so that both names are there to be read. The
 * next page follows on underneath, so it only ever goes down.
 */
export default function ToTheFarm({ mode }) {
  const { index, lap } = useLoop(STEPS, { mode, rest: "details" });
  // Where it's going matters most, so that's what there is to see when nothing moves.
  const stop = mode === "still" ? FARM : Math.max(0, index);
  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene} style={{ "--page": lap }} data-stop={stop}>
        <div className={styles.scroll}>
          {stop === 0 && lap ? <Page key={lap - 1} number={lap - 1} reached={FARM} /> : null}
          <Page key={lap} number={lap} reached={stop} />
          {stop === FARM ? <Page key={lap + 1} number={lap + 1} reached={-1} /> : null}
        </div>
      </UnionUI>
    </Stage>
  );
}
