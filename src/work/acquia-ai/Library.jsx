"use client";

import { useEffect, useRef, useState } from "react";
import Swatches from "@/components/CaseStudy/Swatches";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import { picture } from "@/components/Stage/picture";
import styles from "./Library.module.css";
import { PERMISSIONS } from "./scenes/permissions";
import { NAMES, PROJECTS, PUBLISH } from "./scenes/signal";
import {
  AcquiaUI,
  ActivityRow,
  ANSWERING,
  Approval,
  Button,
  Composer,
  Icon,
  Permission,
  Processing,
  ProjectCard,
  ProjectPicker,
  Provenance,
  Resolved,
  StatusTag,
  Usage,
} from "./ui";
import { AgentChip, FirstUI, Teammate } from "./ui/first";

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

/**
 * What happens once a button has been chosen: each of `steps` in turn, then back to nothing chosen.
 * Gives the choice, where it's got to, and a way to choose.
 */
function useAnswer(steps) {
  const [{ choice, at }, setAnswer] = useState({ choice: null, at: 0 });
  useEffect(() => {
    if (!choice) return;
    const next = at + 1 < steps.length ? { choice, at: at + 1 } : { choice: null, at: 0 };
    const timer = setTimeout(() => setAnswer(next), steps[at][1]);
    return () => clearTimeout(timer);
  }, [choice, at, steps]);
  return [choice, choice && steps[at][0], choice => setAnswer({ choice, at: 0 })];
}

const TO_A_RECORD = [...Object.entries(ANSWERING), ["answered", 2600]];

function Confirmation() {
  const [choice, step, choose] = useAnswer(TO_A_RECORD);
  const answered = step === "answered";
  const { title } = choice === "approve" ? PUBLISH.approved : PUBLISH.rejected;

  // Folded away it can't hold on to the keyboard, so it's handed back once it's there again.
  const pressed = useRef(null);
  useEffect(() => {
    if (choice) return;
    if (document.activeElement === document.body) pressed.current?.focus({ preventScroll: true });
    pressed.current = null;
  }, [choice]);
  const press = choice => event => {
    pressed.current = event.detail ? null : event.currentTarget;
    choose(choice);
  };

  return (
    <div className={styles.confirmation} data-answered={answered || undefined}>
      <Approval
        inert={answered}
        request={PUBLISH}
        answer={choice}
        done={step !== "working"}
        onApprove={press("approve")}
        onReject={press("reject")}
      />
      <div role="status">
        {answered ? (
          <Resolved
            title={title}
            approved={choice === "approve"}
            time="Today, 05:58 pm"
            resource={PUBLISH.resource}
          />
        ) : null}
      </div>
    </div>
  );
}

function Asking() {
  const [value, setValue] = useState("");
  const [sent, setSent] = useMoment(false, 1800);
  const submit = () => {
    if (!value.trim()) return;
    setValue("");
    setSent(true);
  };
  return (
    <Composer
      value={value}
      placeholder={sent ? "Sent. Anything else?" : undefined}
      onChange={setValue}
      onSubmit={submit}
    />
  );
}

const AND_BACK = [
  ["working", ANSWERING.working],
  ["done", 1100],
];
const BUTTONS = [
  ["Approve", "primary"],
  ["Reject", "outline", "close"],
  ["Delete site", "danger"],
];

function Buttons() {
  const [choice, step, choose] = useAnswer(AND_BACK);
  return (
    <div className={styles.row}>
      {BUTTONS.map(([label, variant, mark]) => (
        <Button
          key={label}
          variant={variant}
          mark={mark}
          state={choice === label ? step : null}
          aria-disabled={Boolean(choice && choice !== label)}
          onClick={() => choice || choose(label)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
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

function Picker() {
  const [active, setActive] = useState(NAMES[1]);
  const [open, setOpen] = useState(true);
  return (
    <div className={styles.picker} data-open={open || undefined}>
      <ProjectPicker
        projects={NAMES}
        active={active}
        open={open}
        onOpen={setOpen}
        onChange={setActive}
      />
    </div>
  );
}

const GIVEN = PERMISSIONS.filter(([, given]) => given).length;
const SOME = [
  "Access the Cloud API",
  "Delete Application Tags",
  "View Edge-CDN",
  "View site attributes",
  "Create site",
  "Reboot server",
  "Execute pipelines",
].map(label => PERMISSIONS.find(([name]) => name === label));

function Permissions() {
  const [granted, setGranted] = useState(() => SOME.map(([, given]) => Boolean(given)));
  const others = GIVEN - SOME.filter(([, given]) => given).length;
  return (
    <div className={styles.permissions}>
      <p>
        <b>Agent permissions</b>
        <span>
          {others + granted.filter(Boolean).length} of {PERMISSIONS.length} selected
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

const DID = {
  person: "Dana Okoro",
  action: "publish",
  target: "Signal UK",
  project: "Signal BAU",
  time: "3h ago",
};
const LOOKED = {
  person: "Priya Nair",
  action: "oversight transcript access",
  project: "Signal BAU",
  mechanism: "Oversight access",
  time: "just now",
};

function Log() {
  const [looked, setLooked] = useMoment(false, 3000);
  return (
    <div className={styles.log} data-looked={looked || undefined}>
      <ActivityRow entry={LOOKED} compact aria-hidden={!looked} />
      <ActivityRow entry={DID} onOpen={() => setLooked(true)} />
    </div>
  );
}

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
    <div className={styles.usage}>
      <Usage
        percent={LEVELS[index]}
        aria-label={`Usage: ${LEVELS[index]}%. Use some more`}
        onClick={() => setIndex((index + 1) % LEVELS.length)}
      />
    </div>
  );
}

const COLOURS = [
  ["Action", "#036bb5"],
  ["Soft", "#d3ecf8"],
  ["Done", "#398623"],
  ["Waiting", "#b8500a"],
  ["Danger", "#cc1f1f"],
  ["Text", "#2c373f"],
];

const Colours = () => <Swatches colours={COLOURS} />;

const ICONS = [
  ...["spark", "folder", "people", "shield", "eye", "globe"],
  ...["publish", "edit", "trash", "send", "copy", "link"],
  ...["file", "image", "search", "plus", "work", "info"],
  ...["done", "stopped", "warning", "lock", "check", "close"],
];

const Icons = () => (
  <div className={styles.icons}>
    {ICONS.map(name => (
      <span key={name}>
        <Icon name={name} size={18} />
      </span>
    ))}
  </div>
);

const Type = () => (
  <div className={styles.type}>
    <span>Aa</span>
    <p>
      <b>Project name</b> 14 semibold
    </p>
    <p>
      <span>What it says</span> 14 regular
    </p>
    <p>
      <small>When it said it</small> 12 regular
    </p>
  </div>
);

const Person = () => (
  <FirstUI className={styles.person}>
    <Teammate avatar="phil" name="Phil" role="Full-stack engineer" pressable {...picture} />
  </FirstUI>
);

function Handing() {
  const [picking, setPicking] = useMoment(false, 1500);
  return (
    <FirstUI className={styles.handing}>
      <AgentChip
        avatar="phil"
        name="Phil"
        role="Full-stack engineer"
        picking={picking}
        open={!picking}
        aria-label="Find the right teammate"
        onClick={() => setPicking(true)}
      />
    </FirstUI>
  );
}

const HALF = { 4: "2x1", 1: "1x1" };

/** Sizes are columns by rows, as on the homepage. Nearly all of these can be used. */
const PIECES = [
  ["Confirmation", "Says what will change", { 4: "2x2", 1: "1x2" }, Confirmation],
  ["Icon", "One set, everywhere", "1x2", Icons],
  ["Project", "The one you’re asking", "1x2", Projects],
  ["Working", "While the agent’s busy", "1x1", Working],
  ["Button", "Red only ever deletes", "1x1", Buttons],
  ["Sources", "What an answer used", "1x1", Sources],
  ["Usage", "Turns amber, then red", "1x1", Meter],
  ["Permissions", "What the agent can do", "1x2", Permissions],
  ["Teammate", "In the first version", "1x2", Person],
  ["Handing over", "In the first version", "1x1", Handing],
  ["Status", "How an action went", "1x1", Statuses],
  ["Activity", "Looking is logged too", HALF, Log],
  ["Picker", "Changes who you’re asking", "1x2", Picker],
  ["Type", "Proxima Nova", "1x2", Type],
  ["Colour", "Click one to copy it", HALF, Colours],
  ["Composer", "Where you ask", HALF, Asking],
];

export default function Library() {
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece], index) => (
        <div key={name} {...cells[index]}>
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
