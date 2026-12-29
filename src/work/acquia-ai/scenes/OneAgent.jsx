"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import {
  AcquiaUI,
  ActionCard,
  Bubble,
  Composer,
  loose,
  Processing,
  ProjectPicker,
  Stream,
} from "../ui";
import {
  Avatar,
  FAVOURITES,
  Composer as FirstComposer,
  FirstUI,
  Teammate,
  TEAMMATES,
} from "../ui/first";
import styles from "./OneAgent.module.css";

const STEPS = [
  ["sweep", 2000],
  ["work", 650],
  ["done", 3600],
  ["back", 1700],
  ["team", 2200],
];

const PROJECT = "Signal Relaunch";
const REQUEST = "Fix the broken footer links.";

/**
 * The decision that shaped the second version. On one side of a line, a whole team to choose from,
 * which people didn't want. The line comes down the card, and behind it is the same job in one
 * project's chat box: no choosing, just jobs that get done. Every point of the card is on one side of
 * the line or the other, so nothing's ever in front of anything else.
 */
export default function OneAgent({ mode }) {
  // Standing still, it's the choice that was made that shows.
  const step = useSequence(STEPS, { mode, rest: mode === "still" ? "done" : "team" });
  const team = step === "back" || step === "team";
  const finished = step === "done" || step === "back";

  return (
    <Stage mode={mode} data-step={step}>
      <div className={styles.scene} data-team={team || undefined}>
        <div className={styles.side}>
          <div className={styles.frame}>
            <FirstUI className={styles.team}>
              {FAVOURITES.map(teammate => (
                <FirstUI key={teammate.name} className={styles.card}>
                  <Teammate teammate={teammate} />
                </FirstUI>
              ))}
              {TEAMMATES.map((name, index) => (
                <div key={name} className={styles.face} style={{ "--index": index }}>
                  <Avatar name={name} />
                </div>
              ))}
            </FirstUI>
            <FirstUI className={styles.box}>
              <FirstComposer value={REQUEST} />
            </FirstUI>
          </div>
        </div>

        <div className={styles.side} data-one>
          <div className={styles.frame}>
            <AcquiaUI className={styles.thread} data-finished={finished || undefined}>
              <Bubble>Draft three hero headlines.</Bubble>
              <div>
                <p className={loose}>Three options are staged as drafts.</p>
                <ActionCard verb="edit" target="Signal UK" project={PROJECT} status="executed" />
              </div>
              <Bubble>{REQUEST}</Bubble>
              <div>
                <span>
                  <Processing />
                </span>
                <Stream
                  text="The four dead footer links now point at the right pages."
                  shown={finished}
                  className={loose}
                  pace={34}
                />
                <ActionCard verb="edit" target="Signal UK" project={PROJECT} status="executed" />
              </div>
            </AcquiaUI>
            <AcquiaUI className={styles.box}>
              <Composer>
                <ProjectPicker projects={[PROJECT]} active={PROJECT} />
              </Composer>
            </AcquiaUI>
          </div>
        </div>

        <i className={styles.line} />

        <div className={styles.frame}>
          <p className={styles.choice}>
            <span>A team of agents</span>
            <span>One agent</span>
          </p>
        </div>
      </div>
    </Stage>
  );
}
