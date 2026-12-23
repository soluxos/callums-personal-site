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
  Icon,
  Pointer,
  Resolved,
} from "../ui";
import styles from "./Gate.module.css";
import { DELETE_SITE, PUBLISH } from "./signal";

const STEPS = [
  ["reach", 640],
  ["hover", 420],
  ["press", 180],
  ["working", ANSWERING.working],
  ["done", ANSWERING.done],
  ["answered", 1900],
  ["arrive", 1150],
  ["ask", 2100],
];
const ORDER = STEPS.map(([name]) => name);

// What an agent can simply get on with.
const EASY = [
  ["Wendy Cho", "Fix the pricing typos.", "Signal UK", "Signal BAU"],
  ["Dana Okoro", "Add alt text to the Q3 images.", "Brand Assets", "Signal DAM Ops"],
  ["Priya Nair", "Fix the footer links.", "Signal UK", "Signal Platform"],
  ["Wendy Cho", "Draft three hero headlines.", "Signal UK", "Signal Relaunch"],
];
// Four lanes of it: where each starts in the list, and how long one trip along it takes.
const LANES = [
  { from: 0, seconds: 46 },
  { from: 2, seconds: 38 },
  { from: 1, seconds: 42 },
  { from: 3, seconds: 50 },
];

// And what it has to ask about first.
const HARD = [
  {
    person: "Dana Okoro",
    said: "Publish the new campaign page.",
    request: PUBLISH,
    approved: true,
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
            {[...EASY, ...EASY, ...EASY].map((_, index) => {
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

/**
 * The queue comes down to a line across the card, and carries on below it as finished work. The two
 * sides move as one and are each trimmed at the line, so a request changes as it crosses.
 */
function Queue({ step, waiting, choice, chosen }) {
  const answered = step === "answered";
  const { tall, approved } = wrap(HARD, waiting);
  // How many have gone through.
  const gone = waiting * EVERY + (answered ? 1 : 0);
  const places = Array.from({ length: 11 }, (_, index) => gone + 4 - index);

  // Below the line, each one starts where the last one ends.
  const below = {};
  let next = SPACE;
  if (step === "arrive") below[gone] = -tall;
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
    place >= gone ? -(place - gone + 1) * (CARD + SPACE) : (below[place] ?? SPACE);

  return (
    <div className={styles.queue}>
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
      <div className={styles.gate}>
        <span>
          <Icon name="shield" size={18} />
        </span>
      </div>
    </div>
  );
}

/** Ordinary requests go straight through. Publishing and deleting stop, and wait for a person. */
export default function Gate({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "ask" });
  const arrived = index >= ORDER.indexOf("arrive");
  const waiting = arrived ? lap + 1 : lap;
  const now = HARD[waiting % HARD.length];
  const last = HARD[(waiting + HARD.length - 1) % HARD.length];
  const answered = step === "answered";
  const choice = now.approved ? "approve" : "reject";
  const chosen = ["working", "done", "answered"].includes(step);
  // While one leaves, the next is on its way, so there are always two of each.
  const outcome = answered ? now : last;
  const { title } = outcome.approved ? outcome.request.approved : outcome.request.rejected;

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI
        className={styles.scene}
        data-danger={now.request.danger || undefined}
        data-choice={choice}
      >
        <div className={styles.lanes}>
          <Lanes />
          <Lanes done />
        </div>

        <div className={styles.line}>
          <span>
            <Icon name="shield" size={20} />
          </span>
        </div>

        <div className={styles.waiting}>
          <div key={waiting} className={styles.asked}>
            <Request person={now.person}>{now.said}</Request>
          </div>
        </div>

        <div className={styles.answer}>
          <div key={waiting} className={styles.approval}>
            <Approval
              request={now.request}
              hovered={step === "hover" ? choice : null}
              pressed={step === "press" ? choice : null}
              answer={chosen ? choice : null}
              done={step !== "working"}
            />
          </div>
          <div className={styles.outcome}>
            <Resolved
              title={title}
              approved={outcome.approved}
              time="Today, 05:58 pm"
              resource={outcome.request.resource}
            />
          </div>
          <Pointer className={styles.pointer} pressed={step === "press"} />
        </div>

        <Queue step={step} waiting={waiting} choice={choice} chosen={chosen} />
      </AcquiaUI>
    </Stage>
  );
}
