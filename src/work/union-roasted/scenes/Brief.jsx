"use client";

import { useEffect, useId, useRef, useState } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { UnionUI } from "../ui";
import styles from "./Brief.module.css";

const TALK = [
  {
    who: "union",
    text: "We want a new site, but we don’t want it to look like a Shopify site. We want something that represents our brand.",
  },
  {
    who: "me",
    text: "No problem. I’ll get to know your brand and design something that represents it.",
  },
  {
    who: "union",
    text: "We want to show off our process and our team, and sell our freshly roasted coffee. Can you capture all of that?",
  },
  {
    who: "me",
    text: "Absolutely. I’ll make sure I understand your process, your team and your coffee. Let’s get cracking.",
  },
];

/** What the scene says, for its label. */
export const WORDS = TALK.map(({ who, text }) => `${who === "me" ? "Me" : "Union"}: ${text}`).join(
  " "
);

// Even beats are someone thinking, odd ones are what they say.
const STEPS = [
  ["pour", 1000],
  ["0", 1100],
  ["1", 3300],
  ["2", 900],
  ["3", 2600],
  ["4", 1000],
  ["5", 3300],
  ["6", 900],
  ["7", 4200],
];

const FOAM = {
  // Union's U, and a pointer: whose coffee is whose.
  union:
    "M-19-24c-8 .5-12 6-10 12 1.300 4 5.500 5.500 8 3v11c0 16 8 25 21 25s21-9 21-25v-24H11V4c0 8-3.500 13-10.500 13S-10 12-10 4v-16c0-7-3-12.400-9-12z",
  me: "M-20-26 21-4.500C24-3 23.500 0 20.500.700L4 4.500-2 20.500C-3.200 23.500-6.500 23.400-7.400 20.400L-24-22C-25-25.500-23-27.500-20-26z",
};

function Cup({ who, sips, speaking }) {
  const id = useId();
  return (
    <div className={styles.cup} data-who={who} data-speaking={speaking || undefined}>
      <div className={styles.china}>
        <div className={styles.coffee} style={{ "--sips": sips }}>
          <svg viewBox="-50 -50 100 100">
            <filter id={`${id}poured`} x="-30%" y="-30%" width="160%" height="160%">
              <feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="2" seed="7" />
              <feDisplacementMap in="SourceGraphic" scale="5" />
              <feGaussianBlur stdDeviation=".55" />
            </filter>
            <g filter={`url(#${id}poured)`}>
              <path className={styles.wash} d={FOAM[who]} />
              <path className={styles.milk} d={FOAM[who]} />
              <path className={styles.foam} d={FOAM[who]} />
            </g>
          </svg>
          <i />
          <i />
        </div>
        <div className={styles.shine} />
      </div>
      <div className={styles.steam}>
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

const Thinking = () => (
  <span className={styles.thinking}>
    <i />
    <i />
    <i />
  </span>
);

/** Where each turn starts and ends, from the top of the first, whatever size its words come out. */
function useTurns() {
  const ref = useRef(null);
  const [turns, setTurns] = useState([]);
  useEffect(() => {
    const all = [...ref.current.children];
    const observer = new ResizeObserver(() => {
      const { offsetTop: top } = all[0];
      setTurns(all.map(turn => [turn.offsetTop - top, turn.offsetTop - top + turn.offsetHeight]));
    });
    all.forEach(turn => observer.observe(turn));
    return () => observer.disconnect();
  }, []);
  return [ref, turns];
}

function Talk({ beat, leaving }) {
  const [ref, turns] = useTurns();
  const now = Math.max(0, beat);
  const thinking = now % 2 === 0;
  const [from, to] = turns[now >> 1] ?? [0, 0];
  const left = (turns.at(-1)?.[1] ?? 0) - (thinking ? from : to);
  return (
    <div
      ref={ref}
      className={styles.talk}
      data-leaving={leaving || undefined}
      style={{ "--left": `${left}px`, "--thinking": thinking ? 1 : 0 }}
    >
      {TALK.map(({ who, text }, index) => (
        <div key={index} className={styles.turn} data-who={who} style={{ "--index": index }}>
          <p data-shown={beat > index * 2 || undefined}>{text}</p>
          <div data-shown={beat === index * 2 || undefined}>
            <Thinking />
          </div>
        </div>
      ))}
    </div>
  );
}

/** The kick-off, over coffee. Every turn in the conversation costs whoever is speaking a sip. */
export default function Brief({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "7" });
  const pouring = step === "pour";
  const beat = pouring ? -1 : Number(step);
  const talk = index < 0 ? lap : lap + 1;
  const speaker = beat % 2 ? TALK[(beat - 1) / 2]?.who : null;
  const said = who => TALK.filter((turn, at) => turn.who === who && beat > at * 2).length;
  return (
    <Stage mode={mode}>
      <UnionUI className={styles.scene}>
        <div className={styles.beans}>
          {Array.from({ length: 7 }, (_, at) => (
            <i key={at} />
          ))}
        </div>
        {["union", "me"].map(who => (
          <Cup key={who} who={who} sips={said(who)} speaking={speaker === who} />
        ))}
        {pouring ? <Talk key={talk - 1} beat={7} leaving /> : null}
        <Talk key={talk} beat={beat} />
      </UnionUI>
    </Stage>
  );
}
