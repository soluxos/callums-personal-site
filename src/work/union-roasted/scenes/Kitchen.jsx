import { Photo } from "../ui";
import styles from "./Kitchen.module.css";

/** Metro tiles, laid half a tile across on every other row. Each is [column, row, wait]. */
function lay([from, to], rows) {
  const tiles = [];
  for (let row = 0; row < rows; row++) {
    for (let column = from; column <= to; column++) {
      const x = column + (row % 2) / 2;
      // They turn in a ripple that starts behind the bag.
      const wait = Math.round(Math.hypot(x + 0.5, (row + 0.5) * 0.62) * 105);
      tiles.push([x, row, wait]);
    }
  }
  return tiles;
}

/**
 * The worktop from Union's product photographs, taken apart: a tiled wall, the marble, and what
 * stands on it. Turning the wall's tiles over shows the farm behind.
 *
 * Everything is placed in the photograph's own pixels (--k), around the middle of the bag's base.
 * The stylesheet of whichever scene it's in sets --k and where that is: --base-x and --base-y.
 *
 * turns    how many times the wall has turned: the farm shows on odd ones
 * columns  the first and last column of tiles to each side of the bag, and `rows` how many go up
 * caption  is laid over the farm, behind the worktop
 * children stand on the worktop, in front of everything else on it
 */
export default function Kitchen({
  turns = 0,
  columns = [-5, 4],
  rows = 5,
  farmWidth = 1400,
  caption,
  children,
}) {
  const open = turns % 2 !== 0;
  return (
    <div className={styles.kitchen} data-open={open || undefined}>
      <div className={styles.farm}>
        <Photo name="farm" width={farmWidth} position="var(--farm-position, 50% 0)" />
      </div>
      <div className={styles.wall}>
        <div className={styles.origin}>
          {lay(columns, rows).map(([x, y, wait]) => (
            <i
              key={`${x}/${y}`}
              style={{ "--x": x, "--y": y, "--turns": turns, transitionDelay: `${wait}ms` }}
            />
          ))}
        </div>
        <div className={styles.light} />
      </div>
      {caption}
      <div className={styles.worktop}>
        <div className={styles.origin}>
          <div className={styles.marble} />
          <div className={styles.shade} />
          <div className={styles.succulent}>
            <Photo name="succulent" width={240} loading="eager" />
          </div>
          <div className={styles.cups}>
            <div className={styles.steam}>
              <i />
              <i />
              <i />
            </div>
            <Photo name="cups" width={240} loading="eager" />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/** What a bag does to the marble it stands on. */
export const BagShadow = () => <div className={styles.bagShadow} />;
