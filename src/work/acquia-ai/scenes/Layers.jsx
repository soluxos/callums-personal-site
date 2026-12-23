"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { AcquiaUI, Icon, Processing, SourceChip, Stream } from "../ui";
import styles from "./Layers.module.css";

const STEPS = [
  ["clear", 560],
  ["ask", 820],
  ["look", 1900],
  ["answer", 1900],
  ["read", 3200],
];
const ASK = 1;

// What each layer holds, widest first. The last one is whatever comes with the message.
const LAYERS = [
  {
    name: "Organisation",
    about: "All projects",
    icon: "globe",
    sources: [["Accessibility Policy"], ["Brand Guidelines"]],
    more: [0.8, 0.66, 0.9, 0.58, 0.74],
  },
  {
    name: "Groups",
    about: "Brand, Compliance",
    icon: "copy",
    sources: [
      ["Tone of voice.md"],
      ["Regulated claims.md"],
      ["Logo usage.pdf"],
      ["Full brand portal", "link"],
    ],
    more: [0.72, 0.9, 0.62],
  },
  {
    name: "Project",
    about: "Signal Relaunch",
    icon: "folder",
    sources: [
      ["Relaunch campaign brief", "link"],
      ["Launch content calendar.xlsx"],
      ["Brand accent swatch.png", "image"],
    ],
    more: [0.64, 0.8],
  },
];

const ANSWERS = [
  {
    said: "Summarize the relaunch campaign brief for the standup.",
    attached: ["Standup notes.docx"],
    used: ["Accessibility Policy", "Tone of voice.md", "Relaunch campaign brief"],
    seconds: 18,
    text: "Three things matter this sprint: the gold accent replaces the old blue everywhere, the hero goes conversational (no corporate voice), and launch is gated on the accessibility pass.",
  },
  {
    said: "Draft three hero headline options for the new homepage.",
    attached: ["Homepage draft.docx"],
    used: ["Brand Guidelines", "Regulated claims.md", "Relaunch campaign brief"],
    seconds: 21,
    text: "Three options are staged as drafts on the homepage hero. My pick is the second: plain, confident, no “leverage” in sight.",
  },
];

const kindOf = Object.fromEntries(LAYERS.flatMap(({ sources }) => sources));

/** One source on a layer. When it's used, a copy of it goes off to the answer. */
function Source({ name, kind, used }) {
  return (
    <li data-used={used || undefined}>
      <SourceChip kind={kind}>{name}</SourceChip>
      {used ? (
        <span className={styles.copy}>
          <SourceChip kind={kind} lit>
            {name}
          </SourceChip>
        </span>
      ) : null}
    </li>
  );
}

/** Four layers of context, from the whole organisation down to one message, and what each gave. */
export default function Layers({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "read" });
  const turn = index >= ASK ? lap + 1 : lap;
  const { said, attached, used, seconds, text } = ANSWERS[turn % ANSWERS.length];
  const settled = turn === 0;
  const all = [...used, attached[0]];

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI className={styles.scene}>
        <div className={styles.answer} key={`answer ${turn}`} data-settled={settled || undefined}>
          <p className={styles.state}>
            <span>
              <Processing />
            </span>
            <span>Completed in {seconds}s · Used</span>
          </p>
          <ul>
            {all.map((name, layer) => (
              <li key={name} style={{ "--layer": layer }}>
                <SourceChip kind={kindOf[name]}>{name}</SourceChip>
              </li>
            ))}
          </ul>
          <Stream text={text} shown={step !== "ask" && step !== "look"} pace={34} />
        </div>

        {LAYERS.map(({ name, about, icon, sources, more }, layer) => (
          <section key={name} className={styles.layer} style={{ "--layer": layer }}>
            <header>
              <Icon name={icon} size={16} />
              <b>{name}</b>
              <small>{about}</small>
            </header>
            <ul>
              {sources.map(([source, kind]) => (
                <Source key={source} name={source} kind={kind} used={used.includes(source)} />
              ))}
              {more.map((width, place) => (
                <li key={place} data-more style={{ "--width": width, "--place": place }} />
              ))}
            </ul>
          </section>
        ))}

        <section className={styles.layer} style={{ "--layer": 3 }} data-message>
          <header>
            <Icon name="spark" size={16} />
            <b>Message</b>
            <small>Just this once</small>
          </header>
          <div key={turn} className={styles.said} data-settled={settled || undefined}>
            <p>{said}</p>
            <ul>
              <Source name={attached[0]} used />
            </ul>
          </div>
        </section>
      </AcquiaUI>
    </Stage>
  );
}
