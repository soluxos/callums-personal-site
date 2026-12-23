"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence, useTyping } from "@/components/Stage/useSequence";
import { AcquiaUI, Composer, Icon, ProjectCard, ProjectPicker } from "../ui";
import { FirstUI, Teammate } from "../ui/first";
import styles from "./Fold.module.css";
import { PROJECTS } from "./signal";

const STEPS = [
  ["fold", 1900],
  ["close", 560],
  ["become", 1000],
  ["ask", 2500],
  ["leave", 240],
  ["gather", 1350],
  ["open", 1700],
];

// Left to right, with Phil in the middle. `turn` is when each of them goes in.
const TEAM = [
  { avatar: "leo", tools: 2, turn: 5 },
  { avatar: "zora", tools: 3, turn: 3 },
  { avatar: "sam", tools: 2, turn: 1 },
  { avatar: "phil", name: "Phil", role: "Full-stack engineer", tools: 2, turn: 0 },
  { avatar: "ada", tools: 3, turn: 2 },
  { avatar: "iris", tools: 2, turn: 4 },
  { avatar: "raj", tools: 3, turn: 6 },
];
const PROJECT = PROJECTS.find(({ name }) => name === "Signal Platform");
const REQUEST = "Fix the footer links.";

/** What testing found: a whole team of agents folds away into one project, and that's who you ask. */
export default function Fold({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "open" });
  const typed = useTyping(REQUEST, {
    typing: step === "ask",
    done: step === "leave" || step === "gather",
    speed: 52,
  });

  return (
    <Stage mode={mode} data-step={step}>
      <div className={styles.scene}>
        <div className={styles.centre}>
          <AcquiaUI className={styles.project}>
            <ProjectCard project={PROJECT} />
            <Composer value={typed} typing={step === "ask"}>
              <ProjectPicker projects={[PROJECT.name]} active={PROJECT.name} />
            </Composer>
          </AcquiaUI>

          <div className={styles.folder}>
            <svg viewBox="0 0 280 190" aria-hidden="true">
              <defs>
                <linearGradient id="acquia-fold-back" x2="0" y2="1">
                  <stop stopColor="#7cc0e6" />
                  <stop offset="1" stopColor="#4a9fd2" />
                </linearGradient>
              </defs>
              <path
                fill="url(#acquia-fold-back)"
                d="M12 0h78c5 0 9 2 12 5l12 12c3 3 7 5 12 5h142a12 12 0 0 1 12 12v144a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12V12A12 12 0 0 1 12 0z"
              />
            </svg>
          </div>

          <FirstUI className={styles.team}>
            {TEAM.map(({ turn, ...teammate }, index) => {
              const place = index - (TEAM.length - 1) / 2;
              return (
                <div
                  key={teammate.avatar}
                  style={{ "--k": place, "--far": Math.abs(place), "--turn": turn }}
                >
                  <Teammate {...teammate} />
                </div>
              );
            })}
          </FirstUI>

          <div className={styles.folder} data-front>
            <AcquiaUI className={styles.flap}>
              <Icon name="spark" size={44} />
            </AcquiaUI>
          </div>
        </div>
      </div>
    </Stage>
  );
}
