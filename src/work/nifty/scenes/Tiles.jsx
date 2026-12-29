"use client";

import Stage from "@/components/Stage/Stage";
import { Confetti, FlipTile, LogoPiece, loose, NiftyUI, Pattern } from "../ui";
import styles from "./Tiles.module.css";
import { useTiles } from "./useTiles";

// Clockwise from the top left.
const CORNERS = ["50% 50% 50% 14%", "26%", "50%", "14% 50% 50% 50%"];

const CONFETTI = [
  { shape: "spark", x: -138, y: -98, color: "ink", size: 26 },
  { shape: "ring", x: 136, y: -106, color: "red", size: 24 },
  { shape: "dash", x: -144, y: 22, color: "green", size: 28 },
  { shape: "dot", x: 146, y: -8, color: "blue", size: 20 },
  { shape: "spark", x: 134, y: 92, color: "yellow", size: 30 },
  { shape: "ring", x: -130, y: 104, color: "pink", size: 20 },
];

const Face = ({ place, pattern, shown }) =>
  pattern ? <Pattern name={pattern} drawn={shown} /> : <LogoPiece place={place} />;

export default function Tiles({ mode }) {
  const { tiles, orbits, party } = useTiles(mode);

  return (
    <Stage mode={mode}>
      <NiftyUI className={`${styles.scene} ${loose}`} data-party={party || undefined}>
        {CONFETTI.map(({ shape, x, y, color, size }, i) => (
          <span
            key={i}
            className={styles.confetti}
            style={{ "--x": x, "--y": y, "--size": size, "--i": i, color: `var(--${color})` }}
          >
            <Confetti shape={shape} />
          </span>
        ))}

        <div className={styles.tilt}>
          <div className={styles.ring} style={{ "--orbits": orbits }}>
            {tiles.map(({ turns, faces }, tile) => (
              <div key={tile} className={styles.tile} data-tile={tile}>
                <div className={styles.upright}>
                  <FlipTile
                    turns={turns}
                    delay={party ? tile * 70 : 0}
                    corners={CORNERS[tile]}
                    front={<Face {...faces[0]} shown={turns % 2 === 0} />}
                    back={<Face {...faces[1]} shown={turns % 2 === 1} />}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </NiftyUI>
    </Stage>
  );
}
