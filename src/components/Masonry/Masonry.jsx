import styles from "./Masonry.module.css";

export { arrange } from "./arrange";

/**
 * Masonry grid with up to `columns` columns (1 to 4), following the width of its container.
 *
 * A row is exactly half a column (gaps included), so every shape lines up with every other:
 * "1x2" and "2x4" are squares, and two "1x2" stack to the height of one "2x4".
 *
 *   const cells = arrange(items.map(item => item.size));
 *   <Masonry>{items.map((item, i) => <div key={item.id} {...cells[i]} />)}</Masonry>
 *
 * With `fit`, a phone ignores the heights: each card is as tall as what's in it. Those with `data-half`
 * sit two to a row there, so give it to them in pairs.
 */
export function Masonry({ columns = 4, fit, children }) {
  return (
    <div className={styles.root}>
      <div className={styles.grid} data-columns={columns} data-fit={fit || undefined}>
        {children}
      </div>
    </div>
  );
}
