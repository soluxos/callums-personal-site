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
  Message,
  Ranking,
  Stream,
  Thought,
} from "../ui/first";
import styles from "./Handover.module.css";

const REQUEST = "Rank my apps by outdated modules and email me weekly.";
const PHIL = { avatar: "phil", name: "Phil", role: "Full stack engineer" };

// In the order they were found. `rank` is where each belongs once sorted. A phone shows the first three.
const APPS = [
  { label: "Careers", severity: "low", amount: 0.3, rank: 2 },
  { label: "Help centre", severity: "high", amount: 0.58, rank: 1 },
  { label: "Storefront", severity: "critical", amount: 0.92, rank: 0 },
  { label: "Events", severity: "low", amount: 0.12, rank: 4 },
  { label: "Newsroom", severity: "low", amount: 0.21, rank: 3 },
];

// The same eight people over and over, so a whole number of turns looks like no turn at all.
const TURNS = 3;
const WHEEL = Array.from({ length: (TURNS + 1) * EVERYONE.length + 5 }, (_, index) => index);
const CHOSEN = (TURNS + 1) * EVERYONE.length - 1;

const TYPING = 24;
const STEPS = [
  ["clear", 620],
  ["type", TYPING * REQUEST.length + 350],
  ["press", 200],
  ["send", 420],
  ["pick", 1850],
  ["choose", 850],
  ["takeOver", 750],
  ["reply", 900],
  ["scan", 1100],
  ["rank", 1200],
  ["email", 3200],
];
const ORDER = STEPS.map(([name]) => name);

/** The first version: it reads a request, then finds the teammate with the right tools. */
export default function Handover({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "email" });
  const at = ORDER.indexOf(step);
  const since = name => at >= ORDER.indexOf(name);
  // What was said stays put until whoever said it has gone.
  const said = name => step === "clear" || since(name);
  const reported = name => !since("choose") || since(name);

  const asking = !since("send");
  const typing = step === "type";
  const typed = useTyping(REQUEST, { typing, done: step === "press", speed: TYPING });

  const shown = on => ({ "data-shown": on || undefined });

  return (
    <Stage mode={mode} data-step={step}>
      <FirstUI className={styles.scene} data-asking={asking || undefined}>
        <div className={styles.frame}>
          <div className={styles.request} {...shown(since("send"))}>
            <Message avatar="callum" name="Callum Harrod" time="13:24">
              <p>{REQUEST}</p>
            </Message>
          </div>

          <div className={styles.finds} {...shown(since("pick"))}>
            <Message tone="plain">
              <p>
                <AgentChip {...PHIL} picking={step === "pick"} open={said("choose")} />
                <span {...shown(said("choose"))}>can do this.</span>
              </p>
            </Message>
          </div>

          <Composer
            className={styles.composer}
            placeholder={asking ? "What can I help with?" : "What else can I help with?"}
            value={asking ? typed : ""}
            typing={typing}
            pressed={step === "press"}
          />

          <div
            className={styles.wheel}
            data-chosen={!since("pick") || since("choose") || undefined}
            style={{ "--chosen": CHOSEN, "--run": TURNS * EVERYONE.length }}
          >
            <ol>
              {WHEEL.map(index => (
                <li key={index} data-chosen={index === CHOSEN || undefined}>
                  <Avatar name={EVERYONE[index % EVERYONE.length]} size={44} />
                </li>
              ))}
            </ol>
          </div>

          {/* There's always a report up: the last one, until there's somebody new to write one. */}
          <div
            className={styles.phil}
            data-last={!since("pick") || undefined}
            {...shown(since("takeOver"))}
          >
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
      </FirstUI>
    </Stage>
  );
}
