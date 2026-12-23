"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Button, Card, Icon, Outline, SourceUI, Tag, Toggle } from "../ui";
import styles from "./Guardrails.module.css";

const STEPS = [
  ["next", 1300],
  ["spot", 1700],
  ["fix", 700],
  ["pass", 1700],
];

const RULES = ["Buttons", "Page width", "Colour tokens", "Design system components"];

// What somebody added to each card, the rule it breaks and what it should have been.
const ADDED = [
  {
    level: "Critical",
    tone: "red",
    affects: "5 sites",
    title: "5 sites down from a single origin failure",
    part: "button",
    name: "BigButton",
    rule: 0,
    use: "GelButton",
  },
  {
    level: "Opportunity",
    tone: "green",
    affects: "The Signal UK",
    title: "A 756% traffic surge on Comet 12P that AI answers aren’t capturing",
    part: "tag",
    name: "ColourTag",
    rule: 2,
    use: "GelTag",
  },
  {
    level: "Needs attention",
    tone: "amber",
    affects: "The Signal France",
    title: "12 new articles invisible in social shares",
    part: "link",
    name: "PlainLink",
    rule: 3,
    use: "GelButton",
  },
];

/** One component. `own` is what was put there instead, until it's `fixed`. */
function Part({ name, own, ownName, fixed, shown, children }) {
  const off = Boolean(own) && !fixed;
  return (
    <span className={styles.part} data-off={off || undefined} data-swaps={own ? "" : undefined}>
      {own ? <span className={styles.own}>{own}</span> : null}
      <span className={styles.real}>{children}</span>
      <Outline kind={off ? "custom" : "system"} name={off ? ownName : name} shown={shown} />
    </span>
  );
}

function Added({ item, fixed, shown }) {
  const { level, tone, affects, title, part, name } = item;
  const swap = (at, own) => (at === part ? { own, ownName: name, fixed } : {});
  return (
    <Card className={styles.card}>
      <header>
        <Part
          name="GelTag"
          shown={shown}
          {...swap("tag", <b className={styles.loudTag}>{level}</b>)}
        >
          <Tag tone={tone}>{level}</Tag>
        </Part>
        <Part name="GelTag" shown={shown}>
          <Tag>{affects}</Tag>
        </Part>
      </header>
      <h4>{title}</h4>
      <footer>
        <Part
          name="GelButton"
          shown={shown}
          {...swap("button", <b className={styles.bigButton}>Fix with AI</b>)}
        >
          <Button icon="ai">Fix with AI</Button>
        </Part>
        <Part
          name="GelButton"
          shown={shown}
          {...swap("link", <u className={styles.link}>Dismiss</u>)}
        >
          <Button variant="text">Dismiss</Button>
        </Part>
      </footer>
      <Outline name="GelCard" shown={shown} />
    </Card>
  );
}

// Twice round, so a card is long out of sight before it's needed again.
const CARDS = [...ADDED, ...ADDED];

/**
 * Something that isn't in the design system turns up on a page. The designer tools outline it in
 * orange, a lint rule says which rule it breaks, and it's swapped for the real thing.
 */
export default function Guardrails({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "pass" });
  const now = lap + (index < 0 ? 0 : 1);
  const fixed = step === "fix" || step === "pass";
  const checked = step !== "next";
  const { rule, use } = ADDED[now % ADDED.length];

  return (
    <Stage mode={mode}>
      <SourceUI className={styles.scene} data-step={step}>
        <div className={styles.column}>
          {CARDS.map((item, at) => {
            const place = ((((at - now + 2) % 6) + 6) % 6) - 2;
            return (
              <div
                key={at}
                className={styles.slot}
                data-here={place === 0 || undefined}
                data-next={place === 1 || undefined}
                data-away={Math.abs(place) > 1 || undefined}
                style={{ "--place": place }}
              >
                <Added
                  item={item}
                  fixed={place < 0 || (place === 0 && fixed)}
                  shown={place === 0}
                />
              </div>
            );
          })}
        </div>

        <div className={styles.tools}>
          <header>
            <h5>Designer tools</h5>
            <small>Outline components</small>
          </header>
          <Toggle label="GEL components" on count={fixed ? 5 : 4} tone="var(--system)" />
          <Toggle label="Custom components" on count={fixed ? 0 : 1} tone="var(--custom)" />
        </div>

        <div className={styles.lint}>
          <header>
            <i />
            Lint rules
          </header>
          <ul>
            {RULES.map((name, at) => {
              const broken = at === rule && !fixed;
              return (
                <li
                  key={name}
                  data-state={!checked ? "waiting" : broken ? "broken" : "fine"}
                  style={{ "--at": at }}
                >
                  <span>
                    <Icon name={broken && checked ? "close" : "check"} size={13} />
                  </span>
                  {name}
                  <em data-shown={(at === rule && step === "spot") || undefined}>Use {use}</em>
                </li>
              );
            })}
          </ul>
        </div>
      </SourceUI>
    </Stage>
  );
}
