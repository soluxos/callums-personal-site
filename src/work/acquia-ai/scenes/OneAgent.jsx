"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence } from "@/components/Stage/useSequence";
import {
  AcquiaUI,
  ActionCard,
  Bubble,
  Composer,
  Processing,
  ProjectPicker,
  Provenance,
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
import { PROMPTS } from "./signal";

const STEPS = [
  ["fold", 1350],
  ["one", 520],
  ["send", 260],
  ["work", 1350],
  ["done", 3400],
  ["clear", 380],
  ["gather", 1250],
  ["team", 1800],
];

const PROJECT = "Signal Platform";
const JOB = PROMPTS[PROJECT].find(({ id }) => id === "footer");
const REQUEST = "Fix the broken footer links.";

/**
 * The decision that shaped the second version. A whole team to choose from, which people didn't want,
 * goes into one project's chat box. The same request goes to that instead, and gets done.
 */
export default function OneAgent({ mode }) {
  // Standing still, it's the choice that was made that shows.
  const step = useSequence(STEPS, { mode, rest: mode === "still" ? "done" : "team" });
  const team = ["clear", "gather", "team"].includes(step);
  const asked = ["work", "done", "clear"].includes(step);
  const answered = step === "done" || step === "clear";

  return (
    <Stage mode={mode} data-step={step}>
      <div className={styles.scene} data-team={team || undefined}>
        <div className={styles.frame}>
          <p className={styles.choice}>
            <span>A team of agents</span>
            <span>One agent</span>
          </p>

          <div className={styles.glow} />

          <AcquiaUI className={styles.thread} data-asked={asked || undefined}>
            <Bubble>{REQUEST}</Bubble>
            <div data-answered={answered || undefined}>
              <span>
                <Processing />
              </span>
              <div>
                <Provenance seconds={JOB.seconds} />
                <Stream text={JOB.text} shown={answered} pace={34} />
                <ActionCard {...JOB.card} project={PROJECT} />
              </div>
            </div>
          </AcquiaUI>

          <FirstUI className={styles.team}>
            <h4>Your favourite teammates</h4>
            {FAVOURITES.map((teammate, index) => (
              <FirstUI key={teammate.name} className={styles.card} style={{ "--turn": index }}>
                <Teammate teammate={teammate} />
              </FirstUI>
            ))}
            {TEAMMATES.map((name, index) => (
              <div
                key={name}
                className={styles.face}
                style={{ "--index": index, "--turn": index + 2 }}
              >
                <Avatar name={name} />
              </div>
            ))}
          </FirstUI>

          <div className={styles.box}>
            <FirstUI>
              <FirstComposer value={REQUEST} />
            </FirstUI>
            <AcquiaUI>
              <Composer value={asked ? "" : REQUEST} pressed={step === "send"}>
                <span className={styles.project}>
                  <ProjectPicker projects={[PROJECT]} active={PROJECT} />
                </span>
              </Composer>
            </AcquiaUI>
          </div>
        </div>
      </div>
    </Stage>
  );
}
