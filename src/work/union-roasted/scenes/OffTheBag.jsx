"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  Bag,
  MORE_COFFEES,
  NameBanner,
  Notes,
  Photo,
  Price,
  Ribbon,
  Roast,
  Score,
  UnionUI,
} from "../ui";
import { BagShadow } from "./Kitchen";
import styles from "./OffTheBag.module.css";
import Sticker from "./Sticker";

const STEPS = MORE_COFFEES.flatMap(({ id }) => [
  [`label ${id}`, 1250],
  [`page ${id}`, 3500],
]);
const COUNT = MORE_COFFEES.length;
const nth = number => MORE_COFFEES[((number % COUNT) + COUNT) % COUNT];

/**
 * What names a coffee on the page is printed on its bag first. A new label goes on, and its name,
 * notes and score lift off it and land on a card. The cards before it move along and off the edge.
 */
export default function OffTheBag({ mode }) {
  const { index, lap } = useLoop(STEPS, { mode, rest: "rest" });
  // How many coffees have been and gone, on the bag and on the page.
  const labelled = lap * COUNT + Math.floor(Math.max(-1, index) / 2);
  const landed = lap * COUNT + Math.floor((Math.max(-1, index) + 1) / 2) - 1;
  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene}>
        <div className={styles.bag}>
          <BagShadow />
          <div>
            <Bag grind="wholebean" width={320}>
              <Sticker coffee={nth(labelled)} />
            </Bag>
          </div>
        </div>
        {[1, 0].map(place => {
          const number = landed - place;
          const coffee = nth(number);
          return (
            <div
              key={number}
              className={styles.card}
              style={{ "--place": place }}
              data-new={(place === 0 && landed > -1) || undefined}
            >
              <div className={styles.paper} />
              <div className={styles.photo}>
                <Photo name={coffee.id} width={330} position="50% 0" loading="eager" />
                <Ribbon>Limited parcel</Ribbon>
                <Price>{coffee.price}</Price>
              </div>
              <div className={styles.facts}>
                <span>Quality score:</span>
                <span>
                  Roast: <Roast level={0} />
                </span>
              </div>
              <div className={styles.banner}>
                <NameBanner coffee={coffee} />
              </div>
              <div className={styles.notes}>
                <Notes coffee={coffee} />
              </div>
              <p className={styles.says}>{coffee.line}</p>
              <div className={styles.score}>
                <Score>{coffee.score}</Score>
              </div>
            </div>
          );
        })}
      </UnionUI>
    </Stage>
  );
}
