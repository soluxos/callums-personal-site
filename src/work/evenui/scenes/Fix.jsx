"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { CATEGORIES, EvenUI, FixCard, Frame, Icon, Outline, Tag } from "../ui";
import styles from "./Fix.module.css";
import Photo from "./Photo";

const STEPS = [
  ["next", 950],
  ["old", 1650],
  ["split", 1100],
  ["new", 1700],
  ["press", 180],
  ["copied", 3400],
];

/* Two of the kinds of issue the first version found, on a page of its own. */
const ISSUES = [
  {
    id: "card",
    category: "spacing",
    rule: "spacing.off-scale",
    title: "15px spacing is off the 4px grid",
    text: "15px is used for padding-top, padding-right, padding-bottom and 1 more on 1 element. It doesn’t fit the page’s 4px spacing grid. 16px is used by 40 elements, so this is probably meant to match it.",
    from: "15px",
    to: "16px",
    token: "var(--space-4)",
    css: "padding: var(--space-4);",
    tag: "article.cat · padding: 15px",
    element: 'article.cat "Biscuit"',
    values: ["padding-top", "padding-right", "padding-bottom", "padding-left"],
    common: ["16px ×40", "8px ×16", "12px ×8", "24px ×4", "32px ×4"],
    source: "cats.html:31",
  },
  {
    id: "when",
    category: "type",
    rule: "type.off-scale",
    title: "Font size 15px is 1px off the common 16px",
    text: "15px is used for font-size on 1 element. It’s 1px away from 16px, which is used by 24 elements, so this is probably meant to match it.",
    from: "15px",
    to: "16px",
    token: "var(--text-base)",
    css: "font-size: var(--text-base);",
    tag: "p.when · font-size: 15px",
    element: 'p.when "Free from Friday"',
    values: ["font-size"],
    common: ["16px ×24", "14px ×9", "20px ×6", "32px ×2", "12px ×2"],
    source: "cats.html:58",
  },
];

/**
 * The first version's inspector scrolls by, all one long panel, with the fix somewhere in it. The fix
 * comes out of it and takes the room, and what's left is what's wrong above it and where it is below.
 */
export default function Fix({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "copied" });
  const past = name => index < 0 || index >= STEPS.findIndex(([at]) => at === name);

  const now = (lap + (index < 0 ? 0 : 1)) % ISSUES.length;
  const issue = ISSUES[now];
  // The last fix is still leaving while the next panel arrives.
  const fix = ISSUES[index === 0 ? (now + 1) % ISSUES.length : now];
  const open = past("split") ? "here" : step === "next" ? "gone" : "inside";

  return (
    <Stage mode={mode}>
      <EvenUI data-legible="" className={styles.scene} data-step={step}>
        <Frame address="cats.html" className={styles.frame}>
          <Cats
            mark={id => {
              const { tag } = ISSUES.find(issue => issue.id === id);
              const state = id === issue.id ? "selected" : undefined;
              return (
                <Outline
                  level="high"
                  number={1}
                  tag={tag}
                  side={id === "card" ? "middle" : undefined}
                  state={state}
                />
              );
            }}
          />
        </Frame>

        <div className={styles.long} data-at={index === 0 ? "in" : past("split") ? "out" : "by"}>
          <Long issue={issue} />
        </div>

        <div className={styles.parts} data-at={open}>
          <header>
            <div>
              <Tag tone="high" icon="severity">
                High
              </Tag>
              <Tag icon={fix.category}>{CATEGORIES[fix.category]}</Tag>
            </div>
            <h4>{fix.title}</h4>
          </header>
          <div className={styles.fix}>
            <FixCard
              from={fix.from}
              to={fix.to}
              token={fix.token}
              note={`used ${fix.common[0].split("×")[1]}×`}
              css={fix.css}
              pressed={step === "press"}
              copied={step === "copied" || step === "next"}
            />
          </div>
          <footer>
            <Icon name="file" size={16} />
            {fix.source}
            <span>{fix.element}</span>
          </footer>
        </div>
      </EvenUI>
    </Stage>
  );
}

/* A page of somebody's, with a cat on it. */
function Cats({ mark }) {
  return (
    <div className={styles.cats}>
      <nav>
        <b>Purr</b>
        <span>Find a sitter</span>
      </nav>
      <article>
        <div>
          <Photo name="cat" width={400} />
        </div>
        <h5>Biscuit, 4</h5>
        <p>Likes laps. Distrusts the hoover.</p>
        <div className={styles.when}>
          Free from Friday
          {mark("when")}
        </div>
        {mark("card")}
      </article>
    </div>
  );
}

/* The first version's inspector, with everything it had in it. */
function Long({ issue: { rule, category, title, text, to, token, common, element, values, tag } }) {
  return (
    <div className={styles.panel}>
      <header>
        <em>High</em>
        {CATEGORIES[category]}
        <code>{rule}</code>
        <Icon name="close" size={16} />
      </header>
      <h4>{title}</h4>
      <p>{text}</p>
      <div className={styles.was}>
        <h6>Suggested fix</h6>
        <p>
          <code>{to}</code>
          <code>{token}</code>
        </p>
        <p>matches {common[0].split("×")[1]} elements</p>
      </div>
      <dl>
        {common.map(value => (
          <div key={value}>
            <dt>Common</dt>
            <dd>
              <code>{value}</code>
            </dd>
          </div>
        ))}
      </dl>
      <div className={styles.actions}>
        <span>
          <Icon name="target" size={14} />
          Show on live page
        </span>
        <span>
          <Icon name="spark" size={14} />
          Copy fix prompt
        </span>
        <span>
          <Icon name="terminal" size={14} />
          DevTools snippet
        </span>
        <span>
          <Icon name="download" size={14} />
          Annotated image
        </span>
      </div>
      <h5>1 affected element</h5>
      <div className={styles.affected}>
        <p>
          <b>1</b>
          {element}
        </p>
        <code>main &gt; {tag.split(" · ")[0]}:nth-of-type(1)</code>
        <p>
          {values.map(value => (
            <span key={value}>
              {value} <code>15px</code>
            </span>
          ))}
        </p>
        <pre>{`Inline style attribute\n  ${values[0]}: 15px`}</pre>
      </div>
    </div>
  );
}
