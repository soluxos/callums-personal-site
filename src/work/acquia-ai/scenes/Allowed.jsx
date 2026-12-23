"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import { AcquiaUI, ActionCard, Bubble, Icon, Permission, Processing } from "../ui";
import styles from "./Allowed.module.css";
import { PERMISSIONS } from "./permissions";

const STEPS = [
  ["reset", 1000],
  ["count", 2300],
  ["allowed", 1000],
  ["allowedDone", 1900],
  ["refused", 1000],
  ["refusedDone", 3600],
];
const ORDER = STEPS.map(([name]) => name);

const ROWS = 20;
const GIVEN = PERMISSIONS.filter(([, given]) => given).length;

// Each request, the permission it comes down to, and how it goes.
const REQUESTS = [
  {
    at: "allowed",
    needs: "Clear caches for non-production environments",
    said: "Clear the caches on staging.",
    card: { verb: "edit", target: "Signal UK Staging", status: "executed" },
    text: "Updated Signal UK Staging. Its caches are clear.",
  },
  {
    at: "refused",
    needs: "Deploy code, files, or databases to the production environment",
    said: "Deploy the new release to Signal UK.",
    card: { verb: "deploy", target: "Signal UK", status: "declined" },
    text: "Signal Platform doesn’t have deploy permission for Signal UK. Grant it on the project’s Agent access page.",
  },
];

/** Every permission Cloud has, the few the agent role starts with, and two requests meeting them. */
export default function Allowed({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "refusedDone" });
  const at = ORDER.indexOf(step);
  const since = name => at >= ORDER.indexOf(name);
  const ticked = step !== "reset";
  const checking = REQUESTS.find(({ at: name }) => step === name || step === `${name}Done`);

  return (
    <Stage mode={mode} data-step={step}>
      <AcquiaUI className={styles.scene}>
        <ol className={styles.wall} data-checking={checking ? true : undefined}>
          {PERMISSIONS.map(([label, given], index) => {
            const column = Math.floor(index / ROWS);
            const request = REQUESTS.find(({ needs }) => needs === label);
            const shown = request && request === checking;
            return (
              <li
                key={label}
                data-shown={shown || undefined}
                data-late={column > 1 || undefined}
                style={{ "--column": column, "--row": index % ROWS, "--place": index % 10 }}
              >
                <Permission checked={Boolean(given && ticked)}>{label}</Permission>
                {request ? (
                  <div className={styles.plate} data-given={given || undefined}>
                    <Permission checked={given} locked={!given}>
                      {label}
                    </Permission>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>

        <div className={styles.side}>
          <header>
            <Icon name="shield" size={18} />
            <b>Agent permissions</b>
            <span className={styles.count} data-counted={ticked || undefined}>
              <span>
                <span>
                  {Array.from({ length: GIVEN + 1 }, (_, number) => (
                    <i key={number}>{number}</i>
                  ))}
                </span>
              </span>
              of {PERMISSIONS.length} selected
            </span>
          </header>

          {REQUESTS.map(({ at: name, said, card, text }) => {
            const [asked, answered] = [since(name), since(`${name}Done`)];
            return (
              <div
                key={name}
                className={styles.exchange}
                data-asked={asked || undefined}
                data-answered={answered || undefined}
                data-past={(asked && name === "allowed" && since("refused")) || undefined}
              >
                <Bubble>{said}</Bubble>
                <div>
                  <Processing />
                  <div>
                    <ActionCard {...card} project="Signal Platform" />
                    <p>{text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AcquiaUI>
    </Stage>
  );
}
