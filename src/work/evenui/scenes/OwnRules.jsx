"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { EvenUI, Frame, Icon, Outline, useCount, Value } from "../ui";
import styles from "./OwnRules.module.css";
import { PAGES } from "./pages";

const STEPS = [
  ["clear", 850],
  ["place", 60],
  ["measure", 950],
  ["fall", 1450],
  ["first", 1050],
  ["second", 1050],
  ["fit", 1250],
  ["flag", 3000],
];
const TRIES = { first: 0, second: 1, fit: 2, flag: 2 };
const LINES = Array.from({ length: 14 }, (_, index) => index);

const onIt = (rule, value) => (Array.isArray(rule) ? rule.includes(value) : value % rule === 0);
// Lines wait spread out past the edge, and close up into whatever is being tried.
const lineAt = (rule, index) =>
  !rule ? index * 26 : Array.isArray(rule) ? ([0, ...rule][index] ?? 26 * index) : index * rule;

const box = ([x, y, w, h]) => ({ "--x": x, "--y": y, "--w": w, "--h": h });

/**
 * Every gap is lifted off a page and lined up. Grids are tried until one explains them, and the odd
 * value is flagged. Each loop is a different page with rules of its own.
 */
export default function OwnRules({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "flag" });
  const past = name => index < 0 || index >= STEPS.findIndex(([at]) => at === name);

  // The next page slides in while the last one's bars close; then they become the next one's.
  const shown = (lap + (index < 0 ? 0 : 1)) % PAGES.length;
  const page = PAGES[(lap + (index < 1 ? 0 : 1)) % PAGES.length];
  const rule = page.tries[TRIES[step]];
  // The numbers fade out with the grid they belong to.
  const last = PAGES[lap % PAGES.length].tries.at(-1);
  const fitting = page.gaps.filter(({ value }) => onIt(rule ?? 1, value)).length;
  const share = useCount(rule ? Math.round((fitting / page.gaps.length) * 100) : 0, {
    ms: 450,
    still: mode === "still",
  });
  const flagged = past("flag");
  const most = page.gaps.at(-1).value;

  return (
    <Stage mode={mode}>
      <EvenUI
        className={styles.scene}
        data-step={step}
        style={{ "--most": most, "--rows": page.gaps.length, "--own-lift": page.lift ?? 0 }}
      >
        {PAGES.map(({ address, Page, gaps, odd, lift = 0 }, place) => (
          <Frame
            key={address}
            address={address}
            className={styles.frame}
            data-at={["here", "next", "gone"][(place - shown + PAGES.length) % PAGES.length]}
          >
            <div className={styles.page} style={{ "--own-lift": lift }}>
              <Page />
              {gaps.map(({ value, at: [x, y], down }, row) => (
                <i
                  key={value}
                  className={styles.ghost}
                  data-shown={(place === shown && past("fall")) || undefined}
                  style={{
                    "--row": row,
                    "--x": x,
                    "--y": y,
                    "--w": down ? 0 : value,
                    "--h": down ? value : 0,
                  }}
                />
              ))}
              <div className={styles.odd} style={box(odd.box)}>
                <Outline
                  level="high"
                  number={1}
                  tag={odd.tag}
                  state={flagged && place === shown ? "selected" : undefined}
                />
              </div>
            </div>
          </Frame>
        ))}

        <div
          className={styles.lines}
          data-shown={rule ? "" : undefined}
          data-set={past("fit") || undefined}
        >
          {LINES.map(line => (
            <i key={line} style={{ "--at": lineAt(rule, line), "--line": line }}>
              <span>{lineAt(rule ?? last, line)}</span>
            </i>
          ))}
        </div>

        <header className={styles.verdict}>
          <p>
            <Icon name="spacing" size={16} />
            Spacing
          </p>
          <h4>{!rule ? page.address : Array.isArray(rule) ? rule.join(", ") : `${rule}px grid`}</h4>
          <p>{rule ? `${share}% of spacing on it` : "Reading computed styles"}</p>
        </header>

        {Array.from({ length: 8 }, (_, row) => {
          const gap = page.gaps[row];
          const { value = 0, at: [x, y] = [0, 0], down } = gap ?? {};
          const wrong = value === page.odd.from;
          return (
            <div key={row} className={styles.row} style={{ "--row": row, "--value": value }}>
              <span
                className={styles.label}
                data-shown={(gap && step !== "clear" && past("fall")) || undefined}
                data-wrong={(flagged && wrong) || undefined}
              >
                {value}px
              </span>
              <div className={styles.across} style={{ "--x": x }}>
                <div className={styles.down} style={{ "--y": y }}>
                  <i
                    className={styles.bar}
                    data-fits={(rule && onIt(rule, value)) || undefined}
                    data-wrong={(flagged && wrong) || undefined}
                    style={{ "--turn": down ? "90deg" : "0deg" }}
                    hidden={!gap}
                  />
                </div>
              </div>
              {wrong ? (
                <div
                  className={styles.fix}
                  data-shown={flagged || undefined}
                  style={{ "--end": Math.max(value, page.odd.to) }}
                >
                  <Value old>{value}px</Value>
                  <Icon name="arrow" size={16} />
                  <Value strong>{page.odd.to}px</Value>
                </div>
              ) : null}
            </div>
          );
        })}
      </EvenUI>
    </Stage>
  );
}
