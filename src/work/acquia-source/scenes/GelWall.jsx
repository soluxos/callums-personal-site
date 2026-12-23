"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Avatar, Button, Icon, Outline, Select, SideNav, SourceUI, Tag, TopBar } from "../ui";
import styles from "./GelWall.module.css";

const STEPS = [
  ["clear", 1000],
  ["in", 1500],
  ["swap", 2700],
  ["out", 1450],
  ["fill", 1500],
  ["wall", 2600],
];

/* The wall ------------------------------------------------------------------- */

const PAGES = 104;
const REBUILT = 35;
// The AI Activity page, which is in the middle whichever way up the wall is.
const ACTIVITY = 45;

// What a page looks like from across the room.
const KINDS = {
  table: "M11 13h36v2H11zM11 18h36v2H11zM11 23h36v2H11zM11 28h36v2H11z",
  cards:
    "M11 13h11v8H11zM24 13h11v8H24zM37 13h10v8H37zM11 23h11v8H11zM24 23h11v8H24zM37 23h10v8H37z",
  dashboard: "M11 12h36v5H11zM11 19h17v12H11zM30 19h17v5H30zM30 26h17v5H30z",
  form: "M11 13h20v3H11zM11 18h20v3H11zM11 23h20v3H11zM35 13h12v13H35z",
  chat: "M27 12h20v4H27zM11 18h24v2H11zM11 22h19v2H11zM11 27h36v4H11z",
  detail: "M11 12h36v9H11zM11 23h23v2H11zM11 27h18v2H11zM37 23h10v8H37z",
};
const NAMES = Object.keys(KINDS);

// The order pages turn blue in, spreading from AI Activity, for a wall this many pages wide.
const orderFrom = columns => {
  const far = at => {
    const across = (at % columns) - (ACTIVITY % columns);
    const down = Math.floor(at / columns) - Math.floor(ACTIVITY / columns);
    return Math.hypot(across, down * 1.1) + ((at * 37) % 101) / 70;
  };
  const near = Array.from({ length: PAGES }, (_, at) => at)
    .filter(at => at !== ACTIVITY)
    .sort((a, b) => far(a) - far(b) || a - b);
  return at => (at === ACTIVITY ? 0 : near.indexOf(at) + 1);
};
const [wide, tall] = [orderFrom(13), orderFrom(8)];

const TILES = Array.from({ length: PAGES }, (_, at) => ({
  kind: at === ACTIVITY ? "table" : NAMES[(at * 7 + Math.floor(at / 6) * 5) % NAMES.length],
  wide: wide(at),
  tall: tall(at),
}));

const Drawing = ({ kind, className }) => (
  <svg viewBox="0 0 50 34" preserveAspectRatio="xMinYMin slice" className={className}>
    <path d="M0 0h7v34H0z" opacity="0.28" />
    <path d="M11 5h12v3H11z" />
    <path d={KINDS[kind]} opacity="0.42" />
  </svg>
);

/* The page ------------------------------------------------------------------- */

const ACTIONS = [
  ["edit · Signal UK", "Wendy Cho", "Signal Relaunch"],
  ["publish · Signal UK", "Wendy Cho", "Signal BAU"],
  ["delete · Signal UK", "Wendy Cho", "Signal Platform"],
  ["edit · Brand Assets", "Wendy Cho", "Signal DAM Ops"],
  ["delegation declined", "Victor Lindqvist", "Signal BAU"],
];

/** Something that was custom, and is a GEL component once it's `fixed`. */
const Swap = ({ at, was, now, fixed, children }) => (
  <span className={styles.swap} style={{ "--at": at }}>
    {children}
    <Outline kind="custom" name={was} shown={!fixed} />
    <Outline name={now} shown={fixed} />
  </span>
);

const Activity = ({ fixed }) => (
  <>
    <div className={styles.nav}>
      <SideNav section="ai" page="activity" collapsed />
      <Outline kind="custom" />
    </div>
    <div className={styles.body}>
      <div className={styles.whole}>
        <TopBar section="AI" page="Activity" />
        <Outline kind="custom" />
      </div>
      <div className={styles.heading}>
        <span className={styles.whole}>
          <h3>Activity</h3>
          <Outline kind="custom" name="PageHeading" />
        </span>
        <span className={styles.whole}>
          <Icon name="help" size={16} />
          <Outline kind="custom" name="InfoTip" />
        </span>
      </div>
      <div className={styles.filters}>
        <span className={styles.swap}>
          <Select label="User" value="All users" />
          <Outline name="GelSelect" />
        </span>
        <span className={styles.swap}>
          <Select label="Mechanism" value="All mechanisms" />
          <Outline name="GelSelect" />
        </span>
      </div>
      <ul className={styles.table}>
        {ACTIONS.map(([action, person, project], row) => (
          <li key={action}>
            <Swap at={row * 2} fixed={fixed}>
              <Avatar name={person} />
            </Swap>
            <div>
              <b>{action}</b>
              <small>{person}</small>
            </div>
            <Swap at={row * 2 + 2} fixed={fixed}>
              <Button variant="text">{project}</Button>
            </Swap>
            <Swap
              at={row * 2 + 4}
              was={row ? null : "StatusPill"}
              now={row ? null : "GelTag"}
              fixed={fixed}
            >
              <Tag tone="blue">AI action</Tag>
            </Swap>
            <Swap at={row * 2 + 6} now={row ? null : "GelButton"} fixed={fixed}>
              <Button variant="outline">View</Button>
            </Swap>
          </li>
        ))}
        <Outline kind="custom" />
      </ul>
    </div>
  </>
);

/* The numbers ---------------------------------------------------------------- */

const DIGITS = ["", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** A number that rolls round to its next value. */
const Count = ({ value }) => {
  const digits = String(value).padStart(3, " ").split("");
  return (
    <span className={styles.count} style={{ "--spare": digits.filter(d => d === " ").length }}>
      {digits.map((digit, column) => (
        <span
          key={column}
          data-blank={digit === " " || undefined}
          style={{ "--digit": digit === " " ? 0 : Number(digit) + 1 }}
        >
          <i>
            {DIGITS.map(each => (
              <em key={each}>{each}</em>
            ))}
          </i>
        </span>
      ))}
    </span>
  );
};

const Tally = ({ title, shown, system, custom }) => (
  <div className={styles.tally} data-shown={shown || undefined}>
    <h4>{title}</h4>
    {[system, custom].map(([value, label], at) => (
      <p key={label} data-kind={at ? "custom" : "system"}>
        <Count value={value} />
        {label}
      </p>
    ))}
  </div>
);

/**
 * All 104 pages of the prototype. One of them comes close enough to see what it's made of, turns
 * from custom components to GEL's, and takes its place among the ones that have been rebuilt.
 */
export default function GelWall({ mode }) {
  const { step } = useLoop(STEPS, { mode, rest: "wall" });
  const close = step === "in" || step === "swap";
  const fixed = step !== "clear" && step !== "in";
  const all = step === "fill" || step === "wall";
  const first = all || step === "out";
  const rebuilt = all ? REBUILT : first ? 1 : 0;

  return (
    <Stage mode={mode}>
      <SourceUI
        className={styles.scene}
        data-step={step}
        data-close={close || undefined}
        data-all={all || undefined}
        data-first={first || undefined}
      >
        <div className={styles.frame}>
          <div className={styles.wall}>
            {TILES.map((tile, at) => (
              <div
                key={at}
                className={styles.tile}
                data-activity={at === ACTIVITY || undefined}
                data-wide={tile.wide < REBUILT || undefined}
                data-tall={tile.tall < REBUILT || undefined}
                style={{ "--wide": tile.wide, "--tall": tile.tall }}
              >
                <Drawing kind={tile.kind} />
                <Drawing kind={tile.kind} className={styles.gel} />
              </div>
            ))}
          </div>
          <div className={styles.page}>
            <Activity fixed={fixed} />
          </div>
        </div>
        <Tally
          title="AI Activity page"
          shown={close}
          system={[fixed ? 60 : 2, "GEL components"]}
          custom={[fixed ? 7 : 67, "custom components"]}
        />
        <Tally
          title="The whole prototype"
          shown={!close}
          system={[rebuilt, "pages rebuilt on GEL"]}
          custom={[PAGES - rebuilt, "still on the original"]}
        />
      </SourceUI>
    </Stage>
  );
}
