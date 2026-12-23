"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { Icon, SourceUI } from "./ui";

// Everything here had a home in some other product, and looked like it did.
const ITEMS = [
  { label: "Sites", icon: "sites", from: "building" },
  { label: "Digital assets", icon: "assets", from: "dam" },
  { label: "Codebases", icon: "codebases", from: "hosting" },
  { label: "Insights and actions", icon: "insights", from: "governance" },
  { label: "Users and teams", icon: "users", from: "building" },
  { label: "Workflow", icon: "branch", from: "dam" },
  { label: "Security and CDN", icon: "cloud", from: "hosting" },
  { label: "Compliance", icon: "governance", from: "governance" },
];
const itemAt = at => ITEMS[((at % ITEMS.length) + ITEMS.length) % ITEMS.length];

const STEPS = [
  ["land", 1000],
  ["next", 1300],
];
const ROWS = 8;

/**
 * One navigation, made out of four. Each thing arrives dressed as the product it came from, and by the
 * time it's in the list it looks like everything else there. The list only ever moves up.
 */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "next" });
  const landed = index === 0;
  // The one on its way in, or that has just landed.
  const now = lap + (index === 1 ? 1 : 0);

  return (
    <Stage mode={mode}>
      <SourceUI className={styles.scene} data-step={step}>
        <div className={styles.panel} />
        <div className={styles.rows}>
          <ul className={styles.list} style={{ "--now": now }}>
            {Array.from({ length: ROWS + 2 }, (_, place) => now + 1 - place).map(at => {
              const { label, icon, from } = itemAt(at);
              const state = at > now ? "waiting" : at < now || landed ? "in" : "arriving";
              return (
                <li key={at} style={{ "--at": at }}>
                  <span className={styles.item} data-from={from} data-state={state}>
                    <Icon name={icon} size={36} />
                    {label}
                  </span>
                </li>
              );
            })}
            <i className={styles.current} style={{ "--at": landed ? now : now - 1 }} />
            <i className={styles.space} style={{ "--at": now }} />
          </ul>
        </div>
      </SourceUI>
    </Stage>
  );
}
