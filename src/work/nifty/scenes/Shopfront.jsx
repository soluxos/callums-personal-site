"use client";

import { useEffect, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { Button, Doodle, Headline, NavBar, NiftyUI } from "../ui";
import styles from "./Shopfront.module.css";

// Where everything lands: [shape, on a page 1160 wide, on a phone 340 wide, turned by], each place
// being [middle x, middle y, width], measured from the button. No place on a phone, and it isn't there.
const SETS = [
  [
    ["scribble", [-430, -190, 176], [-104, -254, 112], 0],
    ["blob", [410, -210, 300], [92, -262, 168], -4],
    ["ribbon", [-222, -272, 60], [-14, -212, 40], -8],
    ["spark", [-300, -60, 30], [-104, 92, 22], 0],
    ["bean", [-392, 66, 172], [-128, 34, 74], 38],
    ["bolt", [330, 20, 84], [132, 26, 48], 6],
    ["ring", [216, 96, 38], [88, 88, 24], 10],
    ["flower", [470, 92, 88], null, 0],
    ["capsule", [-216, 128, 108], null, -28],
  ],
  [
    ["bolt", [-404, -214, 110], [-116, -234, 74], -12],
    ["pebble", [-250, -260, 104], [-44, -260, 72], 14],
    ["scribble", [300, -262, 164], [48, -256, 104], 40],
    ["flower", [452, -140, 92], [128, -210, 48], 0],
    ["capsule", [-440, 4, 168], [-126, 40, 74], -28],
    ["coil", [396, 44, 138], [128, 34, 68], 14],
    ["spark", [244, 102, 32], [88, 96, 22], 0],
    ["ribbon", [-268, 104, 62], null, 32],
    ["ring", [-330, -96, 36], null, 0],
  ],
  [
    ["blob", [-400, -206, 300], [-84, -256, 176], 168],
    ["flower", [-196, -256, 82], [34, -218, 48], 20],
    ["ribbon", [236, -262, 78], [92, -268, 54], 24],
    ["ring", [330, -170, 54], [134, -204, 32], 0],
    ["pebble", [-410, 40, 118], [-130, 32, 58], -16],
    ["scribble", [424, 6, 164], [126, 36, 76], 80],
    ["spark", [-250, 92, 34], [-90, 94, 22], 0],
    ["bean", [262, 124, 128], null, -20],
    ["bolt", [466, -238, 74], null, 14],
  ],
];

const vars = (place, on) =>
  place && { [`--${on}x`]: place[0], [`--${on}y`]: place[1], [`--${on}w`]: place[2] };

function Doodles({ set, leaving, first }) {
  return (
    <div className={styles.doodles} data-leaving={leaving || undefined} data-first={first}>
      {set.map(([name, wide, phone, turn], index) => (
        <div
          key={name}
          className={styles.doodle}
          data-wide={!phone || undefined}
          style={{
            ...vars(wide, "wide-"),
            ...vars(phone, "phone-"),
            "--turn": turn,
            "--order": index,
          }}
        >
          <div>
            <Doodle name={name} width="var(--w)" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** The top of the template's home page. Either button throws out a fresh handful of shapes. */
export default function Shopfront({ mode }) {
  const [handful, setHandful] = useState(0);
  const [pressed, setPressed] = useState(false);
  // It presses its own button until somebody else does.
  const [taken, setTaken] = useState(false);
  const itself = mode === "play" && !taken;

  useEffect(() => {
    if (!itself) return;
    const down = setTimeout(() => setPressed(true), 3000);
    const up = setTimeout(() => {
      setPressed(false);
      setHandful(n => n + 1);
    }, 3170);
    return () => {
      clearTimeout(down);
      clearTimeout(up);
      setPressed(false);
    };
  }, [itself, handful]);

  const press = () => {
    setTaken(true);
    setHandful(n => n + 1);
  };

  return (
    <Stage mode={mode}>
      <NiftyUI className={styles.scene} role="group" aria-label="Nifty’s home page">
        <NavBar className={styles.nav} links={["Home", "Releases", "About", "404"]} current="Home">
          <Button small onClick={press}>
            Free download
          </Button>
        </NavBar>

        <div className={styles.middle}>
          {[handful - 1, handful]
            .filter(n => n >= 0)
            .map(n => (
              <Doodles
                key={n}
                set={SETS[n % SETS.length]}
                leaving={n < handful}
                first={n === 0 || undefined}
              />
            ))}
          <div className={styles.words}>
            <Headline>A new way to sell your products</Headline>
            <p>A lovely clean template to wow them all.</p>
          </div>
          <div className={styles.button}>
            <Button pressed={pressed} onClick={press}>
              Free download
            </Button>
          </div>
        </div>
      </NiftyUI>
    </Stage>
  );
}
