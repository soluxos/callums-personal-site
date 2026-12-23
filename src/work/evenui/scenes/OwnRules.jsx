"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { EvenUI, Frame, Icon, Outline, Value } from "../ui";
import styles from "./OwnRules.module.css";
import { PAGES } from "./pages";

const STEPS = [
  ["clear", 700],
  ["place", 60],
  ["measure", 750],
  ["fall", 1300],
  ["four", 1100],
  ["five", 950],
  ["eight", 1350],
  ["own", 1500],
  ["flag", 3700],
];
// The fixed grids the first version had. Anything after them is judged by the page's own rule.
const FIXED = { four: 4, five: 5, eight: 8 };
// On a phone, how much of the page there's room for, in its own pixels.
const SHOWN = 134;
const LINES = Array.from({ length: 13 }, (_, index) => index);
const ROWS = Array.from({ length: 8 }, (_, index) => index);

const onIt = (rule, value) => (Array.isArray(rule) ? rule.includes(value) : value % rule === 0);
// Lines wait spread out past the edge, and close up into whatever is being tried.
const lineAt = (rule, index) =>
  !rule ? index * 26 : Array.isArray(rule) ? ([0, ...rule][index] ?? 26 * index) : index * rule;

const box = ([x, y, w, h]) => ({ "--x": x, "--y": y, "--w": w, "--h": h });

/**
 * Every gap is lifted off a page and lined up. Each of the first version's fixed grids flags more of
 * them than the last. Then the lines close up into the page's own system, and one value is left that
 * breaks it. Each loop is a different page.
 */
export default function OwnRules({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "flag" });
  const past = name => index < 0 || index >= STEPS.findIndex(([at]) => at === name);

  // The next page slides in while the last one's bars close; then they become the next one's.
  const shown = (lap + (index < 0 ? 0 : 1)) % PAGES.length;
  const page = PAGES[(lap + (index < 1 ? 0 : 1)) % PAGES.length];
  const own = past("own");
  const rule = own ? page.own : FIXED[step];
  const isFlagged = value => Boolean(rule) && !onIt(rule, value);
  const count = page.gaps.filter(({ value }) => isFlagged(value)).length;
  const flagged = past("flag");
  const closing = step === "clear";

  return (
    <Stage mode={mode}>
      <EvenUI
        data-legible=""
        className={styles.scene}
        data-step={step}
        style={{
          "--most": page.gaps.at(-1).value,
          "--rows": page.gaps.length,
          "--thick": Math.round(352 / page.gaps.length),
        }}
      >
        {PAGES.map(({ address, Page, ink, gaps, odd }, place) => (
          <Frame
            key={address}
            address={address}
            className={styles.frame}
            data-at={place === shown ? "here" : closing ? "gone" : "next"}
          >
            <div
              className={styles.page}
              data-odd={(place === shown ? flagged : closing) || undefined}
              style={{ "--page-ink": ink, "--odd": odd.box[1] + odd.box[3] / 2 }}
            >
              <Page />
              {gaps.map(({ value, at: [x, y], down }, row) => (
                <i
                  key={value}
                  className={styles.ghost}
                  data-shown={(place === shown && !closing && past("fall")) || undefined}
                  data-wrong={(place === shown && !closing && isFlagged(value)) || undefined}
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

        <header className={styles.verdict}>
          <div>
            <p>
              {own
                ? "The page’s own system"
                : rule
                  ? "The first version, on a fixed grid"
                  : "Reading computed styles"}
            </p>
            <h4>
              {!rule
                ? PAGES[shown].address
                : Array.isArray(rule)
                  ? rule.join(", ")
                  : `${rule}px grid`}
            </h4>
          </div>
          <h4 data-shown={(rule && !closing) || undefined}>
            <b key={count} data-rolls={mode === "still" ? undefined : ""}>
              {count}
            </b>{" "}
            flagged
          </h4>
        </header>

        {ROWS.map(row => {
          const gap = page.gaps[row];
          const { value = 0, at: [x, y] = [0, 0], down } = gap ?? {};
          return (
            <div
              key={row}
              className={styles.row}
              data-below={y + (down ? value : 0) > SHOWN || undefined}
              style={{ "--row": row, "--value": value, "--page-ink": page.ink }}
            >
              <div className={styles.across} style={{ "--x": x }}>
                <div className={styles.down} style={{ "--y": y }}>
                  <i
                    className={styles.bar}
                    data-fits={(rule && !isFlagged(value)) || undefined}
                    data-wrong={isFlagged(value) || undefined}
                    style={{ "--turn": down ? "90deg" : "0deg" }}
                    hidden={!gap}
                  />
                </div>
              </div>
            </div>
          );
        })}

        <div className={styles.lines} data-shown={rule && !closing ? "" : undefined}>
          {LINES.map(line => (
            <i key={line} style={{ "--at": lineAt(rule, line), "--line": line }} />
          ))}
        </div>

        {page.gaps.map(({ value }, row) => (
          <span
            key={row}
            className={styles.label}
            data-shown={(!closing && past("fall")) || undefined}
            style={{ "--row": row }}
          >
            {value}
            <small>px</small>
          </span>
        ))}

        <div
          className={styles.fix}
          data-shown={(flagged && !closing) || undefined}
          style={{
            "--row": page.gaps.findIndex(({ value }) => value === page.odd.from),
            "--end": page.odd.from,
          }}
        >
          <Value old>{page.odd.from}px</Value>
          <Icon name="arrow" size={24} />
          <Value strong>{page.odd.to}px</Value>
        </div>
      </EvenUI>
    </Stage>
  );
}
