"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  AcquiaUI,
  ActionCard,
  ActivityRow,
  Avatar,
  Bubble,
  Button,
  Icon,
  Pointer,
  Processing,
  Provenance,
  Resolved,
  Select,
  StatusTag,
} from "../ui";
import styles from "./Activity.module.css";
import { NAMES, PUBLISH } from "./signal";

const STEPS = [
  ["close", 1000],
  ["first", 1000],
  ["firstDone", 900],
  ["second", 900],
  ["secondDone", 900],
  ["third", 1000],
  ["thirdDone", 1000],
  ["reach", 600],
  ["hover", 350],
  ["press", 200],
  ["open", 1500],
  ["logged", 3200],
];
const ORDER = STEPS.map(([name]) => name);
const DONE = ["firstDone", "secondDone", "thirdDone", "logged"].map(name => ORDER.indexOf(name));
const RUN = ["first", "second", "third"].map(name => ORDER.indexOf(name));

const [RELAUNCH, BAU, DAM, PLATFORM] = NAMES;
const ADMIN = "Priya Nair";

const event = (person, said, action, target, project, status = "executed") => ({
  person,
  said,
  action,
  target,
  project,
  status,
});
const looked = project => ({
  person: ADMIN,
  action: "oversight transcript access",
  project,
  mechanism: "Oversight access",
});

// Two rounds of what happens: three requests each, then an admin opening the last one's transcript.
const EVENTS = [
  event("Wendy Cho", "Draft three hero headlines.", "edit", "Signal UK", RELAUNCH),
  event("Dana Okoro", "Fix the pricing typos.", "edit", "Signal UK", BAU),
  event(
    "Victor Lindqvist",
    "Delete the outdated logos.",
    "agent declined",
    "Brand Assets",
    DAM,
    "declined"
  ),
  looked(DAM),
  event("Dana Okoro", "Add alt text to the images.", "edit", "Brand Assets", DAM),
  event("Adrian Kohl", "Fix the footer links.", "edit", "Signal UK", PLATFORM),
  event("Dana Okoro", "Publish the campaign page.", "publish", "Signal UK", BAU),
  looked(BAU),
];
const PER_LAP = EVENTS.length / 2;
const at = n => EVENTS[((n % EVENTS.length) + EVENTS.length) % EVENTS.length];

/** The last thing a project was asked before event `n`. */
function latest(name, n) {
  let found = n - 1;
  while (at(found).project !== name || !at(found).said) found -= 1;
  return found;
}

// How each of the opened conversations went.
const TRANSCRIPTS = [
  {
    title: "Delete the outdated logos",
    seconds: 6,
    text: "Signal DAM Ops doesn’t have delete permission for Brand Assets. Grant it on the project’s Agent access page.",
    card: { verb: "delete", target: "Brand Assets", project: DAM, status: "declined" },
  },
  {
    title: "Publish the campaign page",
    seconds: 20,
    sources: [["Accessibility Policy"]],
    text: "The new site page is ready. Publishing puts it in front of visitors, so it needs your approval first.",
    approved: true,
  },
];

const AGES = [
  "just now",
  "2m ago",
  "6m ago",
  "11m ago",
  "18m ago",
  "24m ago",
  "37m ago",
  "52m ago",
  "1h ago",
];

/** Agents get on with things in four projects, all of it lands in one log, and so does looking. */
export default function Activity({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "logged" });
  const first = lap * PER_LAP;
  const count = first + DONE.filter(beat => index >= beat).length;
  const started = Math.max(count, first + RUN.filter(beat => index >= beat).length);
  const reading = !index || index < 0 ? lap - 1 : lap;
  const opened = reading * PER_LAP + 2;
  const read = at(opened);
  const { title, seconds, sources, text, card, approved } = TRANSCRIPTS[((reading % 2) + 2) % 2];
  const open = ["open", "logged"].includes(step);

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI className={styles.scene}>
        <ul className={styles.projects}>
          {NAMES.map(name => {
            const n = latest(name, started);
            const working = n >= count;
            const fresh = index >= 0 && n >= first;
            return (
              <li key={name} data-working={working || undefined}>
                <header>
                  <Icon name="folder" size={18} />
                  <b>{name}</b>
                </header>
                {/* The one before stays just long enough to leave. */}
                {[latest(name, n), n].map((line, place) => (
                  <div
                    key={line}
                    data-past={!place || undefined}
                    data-leaving={(!place && fresh) || undefined}
                    data-new={(place && fresh) || undefined}
                    aria-hidden={!place || undefined}
                  >
                    <Avatar name={at(line).person} size={24} />
                    <span>{at(line).said}</span>
                    <span className={styles.state}>
                      {place && working ? (
                        <Processing label="" />
                      ) : (
                        <StatusTag status={at(line).status} />
                      )}
                    </span>
                  </div>
                ))}
              </li>
            );
          })}
        </ul>

        <div className={styles.log}>
          <header>
            <b>Activity</b>
            <span>Org-wide AI activity.</span>
            <Select>All users</Select>
            <Select>All mechanisms</Select>
          </header>
          <ol>
            {Array.from({ length: 11 }, (_, place) => {
              const n = count - place;
              // The one above the top is the next to arrive.
              const age = AGES[Math.max(place - 1, 0)] ?? "1h ago";
              return (
                <li
                  key={n}
                  style={{ "--place": place - 1 }}
                  data-fresh={(place === 1 && DONE.includes(index)) || undefined}
                  data-open={(open && n === opened) || undefined}
                >
                  <ActivityRow
                    entry={{ ...at(n), time: age }}
                    hovered={["hover", "press", "open"].includes(step) && place === 1}
                    pressed={step === "press" && place === 1}
                  />
                </li>
              );
            }).reverse()}
          </ol>
        </div>

        <div className={styles.transcript} data-open={open || undefined}>
          <header>
            <b>{title}</b>
            <Icon name="close" size={18} />
          </header>
          <p>
            <Icon name="eye" size={16} />
            <span>
              Read-only. This access is logged. Invoked by: {read.person} · {read.project}
            </span>
          </p>
          <div>
            <Bubble>{read.said}</Bubble>
            <Provenance seconds={seconds} sources={sources} />
            <p>{text}</p>
            {card ? <ActionCard {...card} /> : null}
            {approved ? (
              <Resolved
                title={PUBLISH.approved.title}
                approved
                time="Today, 05:58 pm"
                resource={PUBLISH.resource}
              />
            ) : null}
          </div>
          <footer>
            <Button variant="neutral">Close</Button>
          </footer>
        </div>

        <Pointer className={styles.pointer} pressed={step === "press"} />
      </AcquiaUI>
    </Stage>
  );
}
