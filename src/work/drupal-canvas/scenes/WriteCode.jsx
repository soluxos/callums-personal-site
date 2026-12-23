"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence, useTyping } from "@/components/Stage/useSequence";
import { Button, CanvasUI, CodeBlock, Tabs } from "../ui";
import Photo from "./Photo";
import styles from "./WriteCode.module.css";

const STEPS = [
  ["select", 900],
  ["clear", 900],
  ["write", 5800],
  ["look", 900],
  ["press", 320],
  ["added", 3600],
];

const CSS = `.trip {
  background: #26406f;
  color: #ffffff;
  padding: 24px;
  border-radius: 10px;
  font-family: Marcellus;
}

.trip img {
  border-radius: 50% 50% 0 0;
}

.trip h3 {
  font-size: 48px;
}`;
const LINES = CSS.split("\n");

// The rules themselves are there from the start. What goes in them is written.
const isWritten = line => line.startsWith("  ");
const WRITTEN = LINES.filter(isWritten).join("");

/** The code with only the first `count` letters of what goes in it, and the line that got to. */
function upTo(count) {
  let left = count;
  let at = 0;
  const lines = LINES.map((line, index) => {
    if (!isWritten(line)) return line;
    const part = line.slice(0, left);
    left -= part.length;
    if (part) at = index;
    return part;
  });
  return { text: lines.join("\n"), at };
}

/** A plain card, styled one line at a time. Each line changes what it says it does, and nothing else. */
export default function WriteCode({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "added" });
  const cleared = step === "clear" || step === "write";
  const typed = useTyping(WRITTEN, { typing: step === "write", done: !cleared, speed: 34 });

  // A line counts once it's finished.
  const rules = typed.split(";").length - 1;
  const has = rule => rules >= rule || undefined;
  const added = step === "added" || step === "select" || step === "clear";

  return (
    <Stage mode={mode}>
      <CanvasUI className={styles.scene}>
        <div className={styles.editor}>
          <div className={styles.bar}>
            <div className={styles.tabs}>
              <Tabs tabs={["index.jsx", "index.css"]} active="index.css" />
            </div>
            <div className={styles.add} data-added={added || undefined}>
              <Button pressed={step === "press"}>Add to components</Button>
              <Button variant="soft" icon="check">
                In your components
              </Button>
            </div>
          </div>
          <div data-px="" className={styles.code} data-selected={step === "select" || undefined}>
            <CodeBlock
              code={CSS}
              language="css"
              draft={{ from: 0, count: LINES.length, ...upTo(typed.length) }}
              typing={step === "write"}
            />
          </div>
        </div>

        <div className={styles.preview}>
          <div
            className={styles.trip}
            data-background={has(1)}
            data-colour={has(2)}
            data-padding={has(3)}
            data-round={has(4)}
            data-font={has(5)}
            data-arch={has(6)}
            data-size={has(7)}
          >
            <div className={styles.photo}>
              <Photo name="boat" width={420} />
            </div>
            <div className={styles.words}>
              <h4>
                <span>Slow boats</span>
                <span>Slow boats</span>
              </h4>
              <p>
                <span>Three islands and no plans.</span>
                <span>Three islands and no plans.</span>
              </p>
            </div>
          </div>
        </div>
      </CanvasUI>
    </Stage>
  );
}
