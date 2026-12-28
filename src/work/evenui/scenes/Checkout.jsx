import { Outline } from "../ui";
import styles from "./Checkout.module.css";
import Photo from "./Photo";

const FLOWERS = [
  ["Yellow lilies", "£32", "lily"],
  ["Orange azaleas", "£28", "azalea"],
  ["Rhododendrons", "£24", "rhododendron"],
];

/** What a scan of it finds, in order, and what each one is changed to. */
export const FLAWS = [
  { id: "gap", level: "high", change: "margin-top: 16px" },
  { id: "radius", level: "high", change: "border-radius: 6px" },
  { id: "height", level: "high", change: "height: 48px" },
  { id: "size", level: "medium", change: "font-size: 20px" },
];

/**
 * A page an agent has already built, with four things wrong with it. `marked` outlines them, and
 * `fixed` is how many have been put right.
 */
export default function Checkout({ marked, fixed = 0 }) {
  const isFixed = id => fixed > FLAWS.findIndex(flaw => flaw.id === id);
  const flawed = id => ({ "data-flaw": id, "data-fixed": isFixed(id) || undefined });
  const outline = id => {
    const order = FLAWS.findIndex(flaw => flaw.id === id);
    const just = fixed === order + 1;
    return (
      <Outline
        level={FLAWS[order].level}
        number={order + 1}
        index={order}
        state={isFixed(id) ? (just ? "fixed" : undefined) : marked ? "selected" : undefined}
      />
    );
  };

  return (
    <div className={styles.page}>
      <header>
        <b>Stem</b>
        <span>Checkout</span>
      </header>
      <div className={styles.order}>
        {FLOWERS.map(([name, price, photo], index) => (
          <div key={name} className={styles.item} {...(index === 2 ? flawed("gap") : null)}>
            <div className={styles.photo} {...(index === 1 ? flawed("radius") : null)}>
              <div>
                <Photo name={photo} width={140} />
              </div>
              {index === 1 ? outline("radius") : null}
            </div>
            <p>
              <b>{name}</b>
              <span>One bunch</span>
            </p>
            <strong>{price}</strong>
            {index === 2 ? outline("gap") : null}
          </div>
        ))}
      </div>
      <div className={styles.form}>
        <p>When should it arrive?</p>
        <div className={styles.fields}>
          <div>Friday</div>
          <div {...flawed("height")}>
            Morning
            {outline("height")}
          </div>
        </div>
        <div className={styles.note}>For Gran, with love</div>
        <div className={styles.total}>
          <span>Total</span>
          <strong {...flawed("size")}>
            <span>£84</span>
            {outline("size")}
          </strong>
        </div>
        <div className={styles.pay}>Pay now</div>
      </div>
    </div>
  );
}
