"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import { AcquiaUI, Bubble, Permission, StatusTag } from "../ui";
import styles from "./Allowed.module.css";
import { PERMISSIONS } from "./permissions";
import Turns from "./Turns";

const STEPS = [
  ["clear", 700],
  ["count", 2500],
  ["counted", 1100],
  ["first", 1000],
  ["firstDone", 1500],
  ["second", 1100],
  ["secondDone", 2800],
  ["settle", 900],
];

// How long after the first of them each one's ticked, in reading order. The count keeps pace.
const GIVEN = PERMISSIONS.filter(([, given]) => given);
const turnOf = label => GIVEN.findIndex(([name]) => name === label);

// The same request for two places, whose permissions sit side by side: one's ticked, one isn't.
const REQUESTS = [
  {
    at: "first",
    said: "Clear the caches on staging.",
    needs: "Clear caches for non-production environments",
    status: "executed",
  },
  {
    at: "second",
    said: "Clear the caches on production.",
    needs: "Clear caches for the production environment",
    status: "declined",
  },
];

/** All 79 things Cloud lets someone do, and the 19 an agent starts with. */
function Scene({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "settle" });
  const ticked = step !== "clear";
  const checking = REQUESTS.find(({ at }) => step.startsWith(at));
  const answered = step.endsWith("Done");

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI className={styles.scene} style={{ "--given": GIVEN.length }}>
        <ol className={styles.wall} data-checking={checking ? true : undefined}>
          {PERMISSIONS.map(([label, given]) => (
            <li key={label} style={given ? { "--turn": turnOf(label) } : undefined}>
              <Permission checked={Boolean(given && ticked)} />
              {REQUESTS.filter(({ needs }) => needs === label).map(({ at, status }) => {
                const open = checking?.at === at;
                const refused = open && answered && status === "declined";
                return (
                  <AcquiaUI
                    key={at}
                    className={styles.plate}
                    data-open={open || undefined}
                    data-answered={(open && answered) || undefined}
                    data-refused={refused || undefined}
                  >
                    <AcquiaUI>
                      <Permission checked={given} locked={refused} />
                    </AcquiaUI>
                    <p>{label}</p>
                    <StatusTag status={status} />
                  </AcquiaUI>
                );
              })}
            </li>
          ))}
          <li className={styles.count} data-counted={ticked || undefined}>
            <span>
              <span>
                {Array.from({ length: GIVEN.length + 1 }, (_, number) => (
                  <b key={number}>{number}</b>
                ))}
              </span>
            </span>
            of {PERMISSIONS.length} permissions
          </li>
        </ol>

        <AcquiaUI className={styles.asked}>
          {REQUESTS.map(({ at, said }) => (
            <Bubble key={at} data-shown={checking?.at === at || undefined}>
              {said}
            </Bubble>
          ))}
        </AcquiaUI>
      </AcquiaUI>
    </Stage>
  );
}

export default function Allowed({ mode }) {
  return (
    <Turns place={0} mode={mode}>
      {mode => <Scene mode={mode} />}
    </Turns>
  );
}
