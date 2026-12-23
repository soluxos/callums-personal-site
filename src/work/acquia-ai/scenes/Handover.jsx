"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence, useTyping } from "@/components/Stage/useSequence";
import {
  AgentChip,
  Avatar,
  Composer,
  Done,
  EVERYONE,
  FirstUI,
  Logo,
  Message,
  Ranking,
  Stream,
  Thought,
} from "../ui/first";
import styles from "./Handover.module.css";

const REQUEST = "Rank my apps by outdated modules and email me weekly.";
const PHIL = { avatar: "phil", name: "Phil", role: "Full-stack engineer" };

// In the order they were found. `rank` is where each belongs once sorted.
const APPS = [
  { label: "Careers", severity: "low", amount: 0.22, rank: 2 },
  { label: "Help centre", severity: "high", amount: 0.58, rank: 1 },
  { label: "Storefront", severity: "critical", amount: 0.92, rank: 0 },
];

// The same eight people over and over, so a whole number of turns looks like no turn at all.
const TURNS = 3;
const WHEEL = Array.from({ length: (TURNS + 1) * EVERYONE.length + 5 }, (_, index) => index);
const CHOSEN = (TURNS + 1) * EVERYONE.length - 1;

// Each beat of the story and how long it holds, in ms.
const STEPS = [
  ["clear", 900],
  ["type", 38 * REQUEST.length + 450],
  ["press", 220],
  ["send", 750],
  ["pick", 1850],
  ["choose", 1150],
  ["takeOver", 900],
  ["reply", 1000],
  ["scan", 1150],
  ["rank", 1300],
  ["email", 3200],
];
const ORDER = STEPS.map(([name]) => name);

/** The first version: Prospero reads a request, then finds the teammate with the right tools. */
export default function Handover({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "email" });
  const at = ORDER.indexOf(step);
  const since = name => at >= ORDER.indexOf(name);
  // What a message says stays put until the message itself has gone.
  const said = name => step === "clear" || since(name);
  const reported = name => !since("choose") || since(name);

  const asking = !since("send");
  const typing = step === "type";
  const typed = useTyping(REQUEST, { typing, done: step === "press", speed: 38 });

  const shown = on => ({ "data-shown": on || undefined });

  return (
    <Stage mode={mode} data-step={step}>
      <FirstUI className={styles.scene} data-asking={asking || undefined}>
        <div className={styles.logo}>
          <Logo />
        </div>

        <div className={styles.thread}>
          <div className={styles.request} {...shown(since("send"))}>
            <Message avatar="callum" name="Callum Harrod" time="13:24">
              <p>{REQUEST}</p>
            </Message>
          </div>

          <div className={styles.prospero} {...shown(since("pick"))}>
            <Message avatar="prospero" name="Prospero" time="13:25" tone="plain">
              <p className={styles.handover}>
                <AgentChip {...PHIL} picking={step === "pick"} open={said("choose")} />
                <span {...shown(said("choose"))}>can do this.</span>
              </p>
            </Message>
          </div>

          <div className={styles.phil} {...shown(since("takeOver"))}>
            <i className={styles.light} />
            <Message {...PHIL} time="13:26" tone="green">
              <Thought active={step === "takeOver"}>Thought for 0.4 seconds</Thought>
              <Stream
                text="Hello Callum, I’ll check your apps and send that every week."
                shown={reported("reply")}
              />
              <Ranking
                rows={APPS}
                state={reported("rank") ? "ranked" : reported("scan") ? "scanning" : "hidden"}
              />
              <div className={styles.emailed} {...shown(reported("email"))}>
                <Done>Report sent, next one Monday</Done>
              </div>
            </Message>
          </div>
        </div>

        <div className={styles.wheel} data-chosen={!since("pick") || since("choose") || undefined}>
          <ol style={{ "--chosen": CHOSEN, "--run": TURNS * EVERYONE.length }}>
            {WHEEL.map(index => (
              <li key={index} data-chosen={index === CHOSEN || undefined}>
                <Avatar name={EVERYONE[index % EVERYONE.length]} size={52} />
              </li>
            ))}
          </ol>
        </div>

        <Composer
          className={styles.composer}
          placeholder={asking ? "What can I help with?" : "What else can I help with?"}
          value={asking ? typed : ""}
          typing={typing}
          pressed={step === "press"}
        />
      </FirstUI>
    </Stage>
  );
}
