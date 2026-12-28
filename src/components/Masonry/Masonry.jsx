import styles from "./Masonry.module.css";

export { arrange, share } from "./arrange";

/**
 * Masonry grid with up to `columns` columns (1 to 4), following the width of its container.
 *
 * A row is exactly half a column (gaps included), so every shape lines up with every other:
 * "1x2" and "2x4" are squares, and two "1x2" stack to the height of one "2x4".
 *
 *   const cells = arrange(items.map(item => item.size));
 *   <Masonry>{items.map((item, i) => <div key={item.id} {...cells[i]} />)}</Masonry>
 *
 * With `upright`, a row is a whole card instead, a little taller than it is wide, so "1x1" is a card and
 * "2x1" two of them side by side. There are three columns on a laptop, and four with room to spare. With
 * `beside` as well, the first of those has words in it, so it's one fewer. `share` arranges these.
 *
 * With `even`, every card is that shape and one column wide, and there are as many columns as there's room
 * for, up to four. Nothing grows to close a gap, so these don't need arranging.
 *
 * With `fit`, a phone ignores the heights: each card is as tall as what's in it. Those with `data-half`
 * sit two to a row there, so give it to them in pairs.
 */
export function Masonry({ columns = 4, upright, beside, even, fit, children }) {
  return (
    <div className={styles.root}>
      <div
        className={styles.grid}
        data-columns={even ? undefined : columns}
        data-upright={upright || undefined}
        data-beside={beside || undefined}
        data-even={even || undefined}
        data-fit={fit || undefined}
      >
        {children}
      </div>
    </div>
  );
}
