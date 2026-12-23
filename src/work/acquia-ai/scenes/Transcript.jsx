"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  AcquiaUI,
  ActionCard,
  ActivityRow,
  Bubble,
  Button,
  Icon,
  Pointer,
  Provenance,
  Resolved,
  Select,
} from "../ui";
import { NAMES, PUBLISH } from "./signal";
import styles from "./Transcript.module.css";

const STEPS = [
  ["shut", 190],
  ["close", 620],
  ["logged", 1500],
  ["later", 480],
  ["arrive", 900],
  ["hover", 330],
  ["press", 190],
  ["open", 4600],
];
const ORDER = STEPS.map(([name]) => name);
const ARRIVE = ORDER.indexOf("arrive");
// When something new goes on top of the log. There's one of each, every time round.
const NEW = ["logged", "later", "arrive"].map(name => ORDER.indexOf(name));

const [RELAUNCH, BAU, DAM, PLATFORM] = NAMES;

const event = (person, action, target, project) => ({ person, action, target, project });
const looked = project => ({
  person: "Priya Nair",
  action: "oversight transcript access",
  project,
  mechanism: "Oversight access",
});

// Twice round: someone looks, that's logged, and then two more things happen. The second is looked at.
const EVENTS = [
  looked(BAU),
  event("Wendy Cho", "edit", "Signal UK", RELAUNCH),
  {
    ...event("Victor Lindqvist", "agent declined", "Brand Assets", DAM),
    before: {
      said: "Add alt text to the new Q3 images.",
      seconds: 14,
      text: "Updated Brand Assets. All eight Q3 images now carry descriptive alt text.",
      card: { verb: "edit", target: "Brand Assets", project: DAM, status: "executed" },
    },
    said: "Delete the outdated logos.",
    seconds: 6,
    text: "Signal DAM Ops doesn’t have delete permission for Brand Assets. Grant it on the project’s Agent access page.",
    card: { verb: "delete", target: "Brand Assets", project: DAM, status: "declined" },
  },
  looked(DAM),
  event("Adrian Kohl", "edit", "Signal UK", PLATFORM),
  {
    ...event("Dana Okoro", "publish", "Signal UK", BAU),
    said: "Publish the new campaign page.",
    seconds: 20,
    sources: [["Accessibility Policy"]],
    text: "The new site page is ready. Publishing puts it in front of visitors, so it needs your approval first.",
    approved: PUBLISH.approved,
  },
];
const at = n => EVENTS[((n % EVENTS.length) + EVENTS.length) % EVENTS.length];

const AGES = [
  "just now",
  "2m ago",
  "6m ago",
  "11m ago",
  "18m ago",
  "24m ago",
  "37m ago",
  "52m ago",
];

function Turn({ said, seconds, sources, text, card, approved }) {
  return (
    <>
      <Bubble>{said}</Bubble>
      <div>
        <Provenance seconds={seconds} sources={sources} />
        <p>{text}</p>
      </div>
      {card ? <ActionCard {...card} /> : null}
      {approved ? (
        <>
          <Bubble>{approved.said}</Bubble>
          <Resolved
            title={approved.title}
            approved
            time="Today, 05:58 pm"
            resource={PUBLISH.resource}
          />
          <p>{approved.text}</p>
        </>
      ) : null}
    </>
  );
}

function Conversation({ before, ...rest }) {
  return (
    <div className={styles.conversation}>
      <p>
        <Icon name="eye" size={16} />
        Read-only. This access is logged.
      </p>
      {before ? <Turn {...before} /> : null}
      <Turn {...rest} />
    </div>
  );
}

/** One line of the activity log opens into the whole conversation behind it, and that gets logged. */
export default function Transcript({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "open" });
  const first = lap * NEW.length;
  const count = first + NEW.filter(beat => index >= beat).length;
  const opened = (index >= ARRIVE ? first + NEW.length : first) - 1;
  const open = step === "open" || step === "shut";

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI className={styles.scene}>
        <header>
          <b>Activity</b>
          <Select>All users</Select>
          <Select>All mechanisms</Select>
        </header>
        <ol data-open={open || undefined} data-moving={index >= 0 || undefined}>
          {/* From the one that's next to arrive, down to one more than there's room for. */}
          {Array.from({ length: 11 }, (_, row) => row - 1).map(place => {
            const n = count - 1 - place;
            const reading = n === opened;
            const mine = reading && index >= ARRIVE;
            return (
              <li
                key={n}
                style={{ "--place": place }}
                data-fresh={(place === 0 && NEW.includes(index)) || mine || undefined}
                data-open={(open && reading) || undefined}
                aria-hidden={place < 0 || undefined}
              >
                <div className={styles.sheet}>{reading ? <Conversation {...at(n)} /> : null}</div>
                <ActivityRow entry={{ ...at(n), time: AGES[Math.max(place, 0)] ?? "1h ago" }} />
                <span className={styles.look}>
                  <Button
                    variant="neutral"
                    icon="eye"
                    hovered={mine && ["hover", "press"].includes(step)}
                    pressed={mine && step === "press"}
                  >
                    View transcript
                  </Button>
                  {reading ? (
                    <Button variant="neutral" icon="close" pressed={step === "shut"}>
                      Close
                    </Button>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ol>
        <Pointer className={styles.pointer} pressed={step === "press" || step === "shut"} />
      </AcquiaUI>
    </Stage>
  );
}
