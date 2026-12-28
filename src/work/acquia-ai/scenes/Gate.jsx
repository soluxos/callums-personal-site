"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  AcquiaUI,
  ActionCard,
  ANSWERING,
  Approval,
  Avatar,
  Bubble,
  Pointer,
  Resolved,
} from "../ui";
import styles from "./Gate.module.css";
import { DELETE_SITE } from "./signal";

// Starts with someone's answer to what's been stopped, and ends with the next one stopping.
const STEPS = [
  ["reach", 750],
  ["hover", 400],
  ["press", 170],
  ["working", ANSWERING.working],
  ["done", ANSWERING.done],
  ["answered", 1350],
  ["flow", 4400],
  ["hit", 520],
  ["ask", 2600],
];
const FLOW = STEPS.findIndex(([name]) => name === "flow");

// What an agent can simply get on with.
const EDITS = [
  ["Wendy Cho", "Fix the pricing typos.", "Signal UK", "Signal BAU"],
  ["Dana Okoro", "Add alt text to the Q3 images.", "Brand Assets", "Signal DAM Ops"],
  ["Priya Nair", "Fix the footer links.", "Signal UK", "Signal Platform"],
  ["Wendy Cho", "Draft three hero headlines.", "Signal UK", "Signal Relaunch"],
  ["Adrian Kohl", "Clear the caches on staging.", "Signal UK Staging", "Signal Platform"],
  ["Victor Lindqvist", "Tag the campaign photos.", "Brand Assets", "Signal DAM Ops"],
  ["Dana Okoro", "Update the opening hours.", "Signal UK", "Signal BAU"],
];
const editAt = index => EDITS[((index % EDITS.length) + EDITS.length) % EDITS.length];

// How many of those go through before somebody asks for something else.
const EVERY = 3;
const range = (from, to) => Array.from({ length: to - from }, (_, index) => from + index);

function Request({ person, children }) {
  return (
    <Bubble className={styles.request}>
      <Avatar name={person} size={26} />
      <span>{children}</span>
    </Bubble>
  );
}

// Bent as far as it goes, 100 across. How much of that to use is up to the CSS.
const BEND = "M0-236C0-140 100-150 100-62V62C100 150 0 140 0 236";

/**
 * Two sides and the line between them. The part of the line that gives carries its own side's colour
 * across with it. It's there twice, calm and alarmed, and one spreads over the other.
 */
function Ground({ alarm }) {
  return (
    <div className={styles.ground} data-alarm={alarm || undefined}>
      <i />
      <div className={styles.elastic}>
        <svg viewBox="0 -236 240 472" data-side="asked">
          <path d={`${BEND}Z`} />
        </svg>
        <svg viewBox="-240 -236 240 472" data-side="done">
          <path d={`${BEND}Z`} />
        </svg>
        <svg viewBox="-240 -236 480 472">
          <path d={BEND} />
        </svg>
      </div>
    </div>
  );
}

/**
 * One queue, heading for a line. What's been asked for is on one side and what's been done is on the
 * other, so each thing changes as it crosses. Small edits go straight through, one after another. A
 * request to delete a site comes along just like them, and the line stops it.
 *
 * Places in the queue are counted in edits, and nothing's ever counted back: `through` is how many
 * have crossed. Whatever's held takes up a place of its own until it's answered, and what it leaves on
 * the far side pushes the rest along.
 */
export default function Gate({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "ask" });
  const held = index >= FLOW ? lap + 1 : lap;
  const through = held * EVERY;
  const answered = step === "answered";
  const next = answered ? held + 1 : held;
  const asking = !["answered", "flow", "hit"].includes(step);
  const chosen = ["working", "done", "answered"].includes(step);

  const edits = range(through - 10, through + 6);
  // Behind each one still to be answered, everybody's a place further back.
  const behind = edit => Math.max(0, Math.floor(edit / EVERY) - next + 1);
  const ahead = place => ({
    "--notes": range(held - 4, next).filter(each => each * EVERY > place).length,
    "--asking": asking && through > place ? 1 : 0,
  });

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI className={styles.scene} style={{ "--through": through }}>
        <Ground />
        <Ground alarm />

        <div className={styles.half}>
          <ol>
            {edits.map(edit => {
              const [person, said] = editAt(edit);
              return (
                <li key={edit} style={{ "--place": edit + behind(edit) }}>
                  <Request person={person}>{said}</Request>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={styles.half} data-held>
          <ol>
            {[held, held + 1].map(each => (
              <li
                key={each}
                style={{ "--place": each * EVERY + Math.max(0, each - next) }}
                data-gone={each < next || undefined}
              >
                <Request person="Priya Nair">Delete the old staging site.</Request>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.half} data-done>
          <ol>
            {edits.map(edit => {
              const [, , target, project] = editAt(edit);
              return (
                <li key={edit} style={{ "--place": edit + behind(edit), ...ahead(edit) }}>
                  <ActionCard verb="edit" target={target} project={project} status="executed" />
                </li>
              );
            })}
            {range(held - 2, held + 1).map(each => {
              const current = each === held;
              return (
                <li
                  key={`answer ${each}`}
                  className={styles.answer}
                  data-current={current || undefined}
                  style={{ "--place": each * EVERY, ...ahead(each * EVERY) }}
                >
                  <div>
                    <div className={styles.outcome} data-shown={each < next || undefined}>
                      <Resolved
                        title={DELETE_SITE.rejected.title}
                        time="Today, 05:58 pm"
                        resource={DELETE_SITE.resource}
                      />
                    </div>
                    {current ? (
                      <>
                        <div className={styles.approval}>
                          <Approval
                            request={DELETE_SITE}
                            hovered={step === "hover" ? "reject" : null}
                            pressed={step === "press" ? "reject" : null}
                            answer={chosen ? "reject" : null}
                            done={step !== "working"}
                          />
                        </div>
                        <Pointer className={styles.pointer} pressed={step === "press"} />
                      </>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </AcquiaUI>
    </Stage>
  );
}
