"use client";

import { useLayoutEffect, useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { AcquiaUI, Icon, Processing, SourceChip, Stream } from "../ui";
import styles from "./Layers.module.css";
import Turns from "./Turns";

const STEPS = [
  ["clear", 420],
  ["ask", 900],
  ["look", 2500],
  ["answer", 4200],
];
const ASK = 1;
// How long each layer is looked at before the next, and how long what's found takes to get there.
const BEAT = 430;
const TRIP = 820;

// What each layer holds, widest first. The last one is whatever comes with the message.
const LAYERS = [
  {
    name: "Organisation",
    icon: "globe",
    sources: [["Accessibility Policy"], ["Brand Guidelines"], ["Org baseline"]],
  },
  {
    name: "Groups",
    icon: "copy",
    sources: [["Tone of voice.md"], ["Regulated claims.md"], ["Logo usage.pdf"]],
  },
  {
    name: "Project",
    icon: "folder",
    sources: [["Relaunch campaign brief", "link"], ["Launch content calendar.xlsx"]],
  },
];

const ANSWERS = [
  {
    said: "Summarize the brief for the standup.",
    attached: "Standup notes.docx",
    used: ["Accessibility Policy", "Tone of voice.md", "Relaunch campaign brief"],
    seconds: 18,
    text: "Three things matter this sprint: the gold accent, a conversational hero and the accessibility pass.",
  },
  {
    said: "Draft three homepage headlines.",
    attached: "Homepage draft.docx",
    used: ["Brand Guidelines", "Regulated claims.md", "Relaunch campaign brief"],
    seconds: 21,
    text: "Three options are staged as drafts. My pick is the second: plain, confident, no “leverage” in sight.",
  },
];

const kindOf = Object.fromEntries(LAYERS.flatMap(({ sources }) => sources));

/** Sends each source that was used from its place in its layer down to its place on the answer. */
function useTrips(root, step, mode) {
  useLayoutEffect(() => {
    if (step !== "look" || mode === "still") return;
    const chips = name => [...root.current.querySelectorAll(`[data-${name}]`)];
    const from = chips("from");
    const trips = chips("to").map((node, layer) => {
      const [here, there] = [node, from[layer]].map(each => each.getBoundingClientRect());
      const start = `${there.left - here.left}px ${there.top - here.top}px`;
      return node.animate(
        [
          { translate: start, opacity: 0, easing: "ease-out" },
          { translate: start, opacity: 1, offset: 0.24, easing: "cubic-bezier(0.5, 0, 0.1, 1)" },
          { translate: "0 0", opacity: 1 },
        ],
        { duration: TRIP, delay: 160 + layer * BEAT, fill: "backwards" }
      );
    });
    return () => trips.forEach(trip => trip.playState === "finished" || trip.finish());
  }, [root, step, mode]);
}

/** Four layers of context, from the whole organisation down to one message, and what each gave. */
function Scene({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "answer" });
  const turn = index >= ASK ? lap + 1 : lap;
  const { said, attached, used, seconds, text } = ANSWERS[turn % ANSWERS.length];
  const root = useRef(null);
  useTrips(root, step, mode);

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI className={styles.scene} ref={root} style={{ "--beat": `${BEAT}ms` }}>
        {LAYERS.map(({ name, icon, sources }, layer) => (
          <section key={name} className={styles.layer} style={{ "--layer": layer }}>
            <b>
              <Icon name={icon} size={16} />
              {name}
            </b>
            <ul>
              {sources.map(([source, kind]) => {
                const taken = used.includes(source) || undefined;
                return (
                  <li key={source} data-from={taken} data-taken={taken}>
                    <SourceChip kind={kind}>{source}</SourceChip>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <section className={styles.layer} style={{ "--layer": 3 }} data-message>
          <b>
            <Icon name="spark" size={16} />
            Message
          </b>
          <div key={turn}>
            <p>{said}</p>
            <span data-from data-taken>
              <SourceChip>{attached}</SourceChip>
            </span>
          </div>
        </section>

        <div className={styles.answer} key={`answer ${turn}`}>
          <p className={styles.state}>
            <span>
              <Processing />
            </span>
            <span>Completed in {seconds}s · Used</span>
          </p>
          <ul>
            {[...used, attached].map(name => (
              <li key={name} data-to>
                <SourceChip kind={kindOf[name]} lit>
                  {name}
                </SourceChip>
              </li>
            ))}
          </ul>
          <Stream text={text} shown={step === "answer" || step === "clear"} pace={30} />
        </div>
      </AcquiaUI>
    </Stage>
  );
}

export default function Layers({ mode }) {
  return (
    <Turns place={1} mode={mode}>
      {mode => <Scene mode={mode} />}
    </Turns>
  );
}
