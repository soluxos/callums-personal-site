"use client";

import { useEffect, useState } from "react";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import { picture } from "@/components/Stage/picture";
import styles from "./Library.module.css";
import { PERMISSIONS } from "./scenes/permissions";
import { NAMES, PROJECTS } from "./scenes/signal";
import {
  AcquiaUI,
  loose,
  Permission,
  Processing,
  ProjectCard,
  Provenance,
  StatusTag,
  Usage,
} from "./ui";
import { AgentChip, FAVOURITES, FirstUI, Teammate } from "./ui/first";

/** Goes back to `resting` a while after it was last changed. */
function useMoment(resting, ms) {
  const [value, setValue] = useState(resting);
  useEffect(() => {
    if (value === resting) return;
    const timer = setTimeout(() => setValue(resting), ms);
    return () => clearTimeout(timer);
  }, [value, resting, ms]);
  return [value, setValue];
}

const STATUSES = {
  executed: "Done",
  waiting: "Waiting",
  declined: "Declined",
  cancelled: "Cancelled",
};

function Statuses() {
  const names = Object.keys(STATUSES);
  const [index, setIndex] = useState(1);
  const status = names[index];
  return (
    <div className={styles.status}>
      <StatusTag
        status={status}
        aria-label={`Status: ${STATUSES[status]}. Change it`}
        onClick={() => setIndex((index + 1) % names.length)}
      />
    </div>
  );
}

const GIVEN = PERMISSIONS.filter(([, given]) => given).length;
const SOME = [
  "Access the Cloud API",
  "Delete Application Tags",
  "View Edge-CDN",
  "Create site",
  "Reboot server",
].map(label => PERMISSIONS.find(([name]) => name === label));

function Permissions() {
  const [granted, setGranted] = useState(() => SOME.map(([, given]) => Boolean(given)));
  const others = GIVEN - SOME.filter(([, given]) => given).length;
  return (
    <div className={styles.permissions}>
      <p>
        <b>Agent permissions</b>
        <span>
          {others + granted.filter(Boolean).length} of {PERMISSIONS.length}
        </span>
      </p>
      {SOME.map(([label], index) => (
        <Permission
          key={label}
          checked={granted[index]}
          onChange={given => setGranted(granted.with(index, given))}
        >
          {label}
        </Permission>
      ))}
    </div>
  );
}

const SOURCES = [
  ["Brand Guidelines.pdf"],
  ["Relaunch campaign brief", "link"],
  ["Launch content calendar.xlsx"],
];

const Sources = () => (
  <div className={styles.sources}>
    <Provenance seconds={18} sources={SOURCES} live />
  </div>
);

const Working = () => (
  <div className={styles.working}>
    <Processing />
  </div>
);

function Projects() {
  const [selected, setSelected] = useState(NAMES[1]);
  return (
    <div className={styles.projects} role="radiogroup" aria-label="Project">
      {PROJECTS.slice(0, 2).map(project => (
        <ProjectCard
          key={project.name}
          group="library-project"
          project={project}
          selected={project.name === selected}
          onSelect={() => setSelected(project.name)}
        />
      ))}
    </div>
  );
}

const LEVELS = [36, 62, 84, 100];

function Meter() {
  const [index, setIndex] = useState(0);
  return (
    <div className={`${styles.usage} ${loose}`}>
      <Usage
        percent={LEVELS[index]}
        aria-label={`Usage: ${LEVELS[index]}%. Use some more`}
        onClick={() => setIndex((index + 1) % LEVELS.length)}
      />
    </div>
  );
}

const Person = () => (
  <FirstUI className={styles.person}>
    <Teammate teammate={FAVOURITES[1]} {...picture} />
  </FirstUI>
);

function Handing() {
  const [picking, setPicking] = useMoment(false, 1500);
  return (
    <FirstUI className={styles.handing}>
      <AgentChip
        avatar="phil"
        name="Phil"
        role="Full stack engineer"
        picking={picking}
        open={!picking}
        aria-label="Find the right teammate"
        onClick={() => setPicking(true)}
      />
    </FirstUI>
  );
}

/** Sizes are columns by rows, as on the homepage. `true` for two to a row on a phone. */
const PIECES = [
  ["Permissions", "You tick what’s allowed", "1x2", Permissions],
  ["Teammate", "Version one had these", "1x2", Person],
  ["Project", "This is who you’re asking", "1x2", Projects],
  ["Handing over", "Version one did this", "1x1", Handing],
  ["Status", "It says how an action went", "1x1", Statuses],
  ["Sources", "You see what an answer used", { 4: "2x1", 1: "1x1" }, Sources],
  ["Working", "You see this while it’s busy", "1x1", Working, true],
  ["Usage", "It turns amber, then red", "1x1", Meter, true],
];

export default function Library() {
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece, half], index) => (
        <div key={name} {...cells[index]} data-half={half}>
          <article className={styles.piece}>
            <AcquiaUI className={styles.stand}>
              <Piece />
            </AcquiaUI>
            <h3>
              {name} <span>{use}</span>
            </h3>
          </article>
        </div>
      ))}
    </Masonry>
  );
}
