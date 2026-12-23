"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop, useTyping } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { AcquiaUI, ANSWERING, Button, Icon } from "./ui";

// What someone asks for, and what they decide once the agent comes back to check.
const TASKS = [
  {
    ask: "Publish the campaign page.",
    choices: [
      ["Approve", "primary"],
      ["Reject", "outline"],
    ],
    result: "Page published",
  },
  {
    ask: "Delete the old staging site.",
    choices: [
      ["Delete site", "danger"],
      ["Cancel", "dangerOutline"],
    ],
    stops: true,
    result: "Deletion cancelled",
  },
];
const taskOn = at => TASKS[((at % TASKS.length) + TASKS.length) % TASKS.length];

// One decision and then the other, so that it always comes to rest on the first.
const DECISION = [
  ["press", 180],
  ["working", ANSWERING.working],
  ["result", 1250],
  ["type", 1150],
  ["sent", 260],
  ["choose", 900],
];
const STEPS = [...DECISION, ...DECISION];
const TYPE = 3;

/** A conversation, very large. Someone asks, and nothing happens until a person has said so. */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "choose" });
  const decisions = Math.floor((index + DECISION.length - TYPE) / DECISION.length);
  const now = lap * TASKS.length + (index < 0 ? 0 : decisions);
  const typed = useTyping(taskOn(now).ask, { typing: step === "type", speed: 36 });

  return (
    <Stage mode={mode}>
      <AcquiaUI className={styles.scene}>
        <div className={styles.roll} style={{ "--now": now }} data-step={step}>
          {[now - 2, now - 1, now].map(at => {
            const { ask, choices, stops, result } = taskOn(at);
            const past = at < now;
            const asking = !past && (step === "type" || step === "sent");
            const decided = past || ["press", "working", "result"].includes(step);
            const done = past || step === "result";
            return (
              <div
                key={at}
                className={styles.task}
                style={{ "--at": at }}
                data-past={past || undefined}
              >
                <p className={styles.ask} data-answered={decided || undefined}>
                  {!past && step === "type" ? (
                    // All of it is laid out from the start, so that lines never break again.
                    <>
                      {typed}
                      <i />
                      <span>{ask.slice(typed.length)}</span>
                    </>
                  ) : (
                    ask
                  )}
                </p>
                <AcquiaUI className={styles.choices} data-hidden={asking || undefined}>
                  {choices.map(([choice, variant], place) => {
                    const picked = place === (stops ? 1 : 0);
                    return (
                      <Button
                        key={choice}
                        variant={variant}
                        state={!past && picked && step === "working" ? "working" : null}
                        pressed={!past && picked && step === "press"}
                        aria-disabled={decided && !picked}
                      >
                        {choice}
                      </Button>
                    );
                  })}
                </AcquiaUI>
                <p
                  className={styles.result}
                  data-hidden={!done || undefined}
                  data-stopped={stops || undefined}
                >
                  <Icon name={stops ? "stopped" : "done"} size={60} />
                  {result}
                </p>
              </div>
            );
          })}
        </div>
      </AcquiaUI>
    </Stage>
  );
}
