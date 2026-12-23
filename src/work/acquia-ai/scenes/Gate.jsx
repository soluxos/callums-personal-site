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
import { DELETE_SITE, PUBLISH } from "./signal";

// Starts with someone's answer to what's waiting, and ends with the next thing waiting.
const STEPS = [
  ["reach", 700],
  ["hover", 420],
  ["press", 170],
  ["working", ANSWERING.working],
  ["done", ANSWERING.done],
  ["answered", 1800],
  ["arrive", 720],
  ["hit", 620],
  ["ask", 2400],
];
const ORDER = STEPS.map(([name]) => name);

// What an agent can simply get on with.
const EASY = [
  ["Wendy Cho", "Fix the pricing typos.", "Signal UK", "Signal BAU"],
  ["Dana Okoro", "Add alt text to the Q3 images.", "Brand Assets", "Signal DAM Ops"],
  ["Priya Nair", "Fix the footer links.", "Signal UK", "Signal Platform"],
  ["Wendy Cho", "Draft three hero headlines.", "Signal UK", "Signal Relaunch"],
  ["Adrian Kohl", "Clear the caches on staging.", "Signal UK Staging", "Signal Platform"],
  ["Victor Lindqvist", "Tag the campaign photos.", "Brand Assets", "Signal DAM Ops"],
  ["Dana Okoro", "Update the opening hours.", "Signal UK", "Signal BAU"],
];
// Four lanes of it: where each starts in the list, and how long one trip along it takes.
const LANES = [
  { from: 0, seconds: 64 },
  { from: 3, seconds: 52 },
  { from: 5, seconds: 58 },
  { from: 1, seconds: 70 },
];

// And what it has to ask about first.
const HARD = [
  {
    person: "Dana Okoro",
    said: "Publish the new campaign page.",
    request: PUBLISH,
    approved: true,
    record: { verb: "publish", target: "Signal UK", project: "Signal BAU" },
    tall: 247,
  },
  {
    person: "Priya Nair",
    said: "Delete the old staging site.",
    request: DELETE_SITE,
    approved: false,
    tall: 265,
  },
];

// On a phone everything goes down one queue instead: every third request is one of the hard ones.
const EVERY = 3;
const wrap = (list, index) => list[((index % list.length) + list.length) % list.length];
const inQueue = place => {
  const lap = Math.floor(place / EVERY);
  const after = place - lap * EVERY;
  return after === 0
    ? { hard: wrap(HARD, lap) }
    : { easy: wrap(EASY, lap * (EVERY - 1) + after - 1) };
};
// Heights in the queue, and the space between things in it. An approval's own is `tall`, above.
const CARD = 60;
const OUTCOME = 137;
const SPACE = 20;

function Request({ person, children }) {
  return (
    <Bubble className={styles.request}>
      <Avatar name={person} size={26} />
      <span>{children}</span>
    </Bubble>
  );
}

/** The same lanes twice, one either side of the line, so each request changes as it crosses. */
function Lanes({ done }) {
  return (
    <div className={styles.half} data-done={done || undefined}>
      <div>
        {LANES.map(({ from, seconds }, lane) => (
          <ol key={lane} data-lane={lane} style={{ "--seconds": `${seconds}s` }}>
            {[...EASY, ...EASY].map((_, index) => {
              const [person, said, target, project] = EASY[(index + from) % EASY.length];
              return (
                <li key={index}>
                  {done ? (
                    <ActionCard verb="edit" target={target} project={project} status="executed" />
                  ) : (
                    <Request person={person}>{said}</Request>
                  )}
                </li>
              );
            })}
          </ol>
        ))}
      </div>
    </div>
  );
}

// Bent as far as it goes, 100 across. How much of that to use is up to the CSS.
const BEND = "M0-236C0-140 100-150 100-62V62C100 150 0 140 0 236";

/**
 * The part of the line that gives. What's pushing on it carries its own side's colour across with it.
 * It's drawn in two halves, so it can open in the middle.
 */
function Elastic() {
  return (
    <div className={styles.elastic}>
      <svg viewBox="0 -236 240 472" data-side="asked">
        <path d={`${BEND}Z`} />
      </svg>
      <svg viewBox="-240 -236 240 472" data-side="done">
        <path d={`${BEND}Z`} />
      </svg>
      {["above", "below"].map(half => (
        <div key={half} data-half={half}>
          <svg viewBox="-240 -236 480 472">
            <path d={BEND} />
          </svg>
        </div>
      ))}
    </div>
  );
}

/**
 * The queue comes down to a line across the card, and carries on below it as finished work. The two
 * sides move as one and are each trimmed at the line, so a request changes as it crosses.
 */
function Queue({ step, waiting, choice, chosen }) {
  const answered = step === "answered";
  const arriving = step === "arrive" || step === "hit";
  const { tall, approved } = wrap(HARD, waiting);
  // How many have gone through.
  const gone = waiting * EVERY + (answered ? 1 : 0);
  const places = Array.from({ length: 11 }, (_, index) => gone + 4 - index);

  // Below the line, each one starts where the last one ends.
  const below = {};
  let next = SPACE;
  if (arriving) below[gone] = -tall;
  else if (!answered) {
    below[gone] = next;
    next += tall + SPACE;
  }
  for (const place of places.filter(each => each < gone)) {
    below[place] = next;
    const { hard } = inQueue(place);
    next += (!hard ? CARD : answered && place === gone - 1 ? tall : OUTCOME) + SPACE;
  }
  const above = place =>
    place >= gone ? -(place - gone + 1) * (CARD + SPACE) + SPACE : (below[place] ?? SPACE);

  return (
    <div className={styles.queue}>
      <div className={styles.field}>
        <i />
        <div className={styles.line}>
          <i />
          <i />
        </div>
      </div>
      <ol data-refusing={(answered && !approved) || undefined}>
        {places.map(place => {
          const { hard, easy } = inQueue(place);
          const refused = hard && !hard.approved && place < gone;
          return (
            <li key={place} style={{ "--y": above(place) }} data-refused={refused || undefined}>
              <Request person={hard ? hard.person : easy[0]}>{hard ? hard.said : easy[1]}</Request>
            </li>
          );
        })}
      </ol>
      <ol>
        {places
          .filter(place => place in below || !inQueue(place).hard)
          .map(place => {
            const { hard, easy } = inQueue(place);
            const style = { "--y": below[place] ?? above(place) };
            if (easy) {
              return (
                <li key={place} style={style}>
                  <ActionCard verb="edit" target={easy[2]} project={easy[3]} status="executed" />
                </li>
              );
            }
            const current = place === waiting * EVERY;
            const { title } = hard.approved ? hard.request.approved : hard.request.rejected;
            return (
              <li key={place} style={style}>
                <div className={styles.outcome} data-shown={!current || answered || undefined}>
                  <Resolved
                    title={title}
                    approved={hard.approved}
                    time="Today, 05:58 pm"
                    resource={hard.request.resource}
                  />
                </div>
                {current ? (
                  <>
                    <div className={styles.approval}>
                      <Approval
                        request={hard.request}
                        hovered={step === "hover" ? choice : null}
                        pressed={step === "press" ? choice : null}
                        answer={chosen ? choice : null}
                        done={step !== "working"}
                      />
                    </div>
                    <Pointer className={styles.pointer} pressed={step === "press"} />
                  </>
                ) : null}
              </li>
            );
          })}
      </ol>
    </div>
  );
}

/**
 * Two sides, what's been asked for and what's been done, with a line between them. Ordinary requests
 * go straight through. Publishing and deleting push against it, and it holds until a person answers.
 */
export default function Gate({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "ask" });
  const arrived = index >= ORDER.indexOf("arrive");
  const waiting = arrived ? lap + 1 : lap;
  const now = wrap(HARD, waiting);
  const last = wrap(HARD, waiting - 1);
  const choice = now.approved ? "approve" : "reject";
  const chosen = ["working", "done", "answered"].includes(step);
  // Something refused leaves a note of it, until the next one comes along.
  const refused = [now, last].find(({ approved }) => !approved);
  const noted = refused === (step === "answered" ? now : last) && (step === "answered" || arrived);

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI
        className={styles.scene}
        data-danger={now.request.danger || undefined}
        data-choice={choice}
      >
        <div className={styles.wide}>
          <div className={styles.field}>
            <i />
          </div>
          <div className={styles.lanes}>
            <Lanes />
            <Lanes done />
          </div>

          <i className={styles.line} />
          <Elastic />
          <i className={styles.line} data-below />

          <AcquiaUI key={waiting} className={styles.big}>
            <div className={styles.asked}>
              <div>
                <Request person={now.person}>{now.said}</Request>
              </div>
            </div>
            {now.record ? (
              <div className={styles.passed}>
                <div>
                  <ActionCard {...now.record} status="executed" />
                </div>
              </div>
            ) : null}
          </AcquiaUI>

          <AcquiaUI className={styles.answer} style={{ "--tall": now.tall }}>
            <div className={styles.outcome} data-shown={noted || undefined}>
              <Resolved
                title={refused.request.rejected.title}
                time="Today, 05:58 pm"
                resource={refused.request.resource}
              />
            </div>
            <div key={waiting} className={styles.approval}>
              <Approval
                request={now.request}
                hovered={step === "hover" ? choice : null}
                pressed={step === "press" ? choice : null}
                answer={chosen ? choice : null}
                done={step !== "working"}
              />
            </div>
            <Pointer className={styles.pointer} pressed={step === "press"} />
          </AcquiaUI>
        </div>

        <Queue step={step} waiting={waiting} choice={choice} chosen={chosen} />
      </AcquiaUI>
    </Stage>
  );
}
