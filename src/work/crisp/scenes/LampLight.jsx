"use client";

import { useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import { CrispUI, Greeting, Lamp, NavBar } from "../ui";
import styles from "./LampLight.module.css";
import { usePendulum } from "./usePendulum";

// The bulb is old, and the swinging doesn't help.
const STEPS = [
  ["falter", 700],
  ["swing", 6400],
];

const Words = () => (
  <Greeting className={styles.words}>
    Hey <span>you.</span>
  </Greeting>
);

/**
 * A dark room and one lamp. The wall and the words are always fully lit; over them hangs a sheet of
 * darkness with a hole in it, fixed to the lamp, so whatever the light reaches is what you see.
 */
export default function LampLight({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "swing" });
  const room = useRef(null);
  usePendulum(room, { mode });

  return (
    <Stage mode={mode} data-step={step}>
      <CrispUI className={styles.scene}>
        <div ref={room} className={styles.room}>
          <div className={styles.wall} />
          {[1, 2, 3].map(depth => (
            <div key={depth} className={styles.cast} data-depth={depth}>
              <Words />
            </div>
          ))}
          <Words />

          <div className={styles.rig}>
            <div className={styles.dark} />
          </div>
          <div className={styles.out} />
          <div className={styles.rig}>
            <div className={styles.halo} />
            <div className={styles.cord} />
            <Lamp className={styles.lamp} />
            <div className={styles.dim} />
          </div>
          <div className={styles.nav}>
            <NavBar links={["Home", "About", "Projects", "Blog", "Contact"]} current="Home" />
          </div>
          <div className={styles.grain} />
        </div>
      </CrispUI>
    </Stage>
  );
}
