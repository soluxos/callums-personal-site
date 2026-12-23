"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence, useTyping } from "@/components/Stage/useSequence";
import { Button, CanvasUI, CodeBlock, Panel, Tabs } from "../ui";
import styles from "./WriteCode.module.css";

const STEPS = [
  ["clear", 1000],
  ["write", 5000],
  ["open css", 900],
  ["style", 3000],
  ["press", 320],
  ["added", 3600],
];
const ORDER = STEPS.map(([name]) => name);

// The lines that get written, and the file they are written into.
const MARKUP = `    <form action="/submit" method="post">
      <h2>Letters from the road</h2>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" />
      <button>Sign up</button>
    </form>`;
const JSX = `export default function SignUp() {
  return (
${MARKUP}
  );
}`;
const RULES = `  border-radius: 24px;
  background: #b9653c;
  color: #ffffff;`;
const CSS = `.sign-up button {
  padding: 12px 20px;
${RULES}
}`;

const lines = text => text.split("\n").length;

/** A component written in the browser, taking shape as it is typed. */
export default function WriteCode({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "added" });
  const at = ORDER.indexOf(step);
  const markup = useTyping(MARKUP, { typing: step === "write", done: at > 1, speed: 21 });
  const rules = useTyping(RULES, { typing: step === "style", done: at > 3, speed: 34 });

  // How many lines are finished, and so can be seen in the preview.
  const built = at > 1 ? 9 : lines(markup) - 1 + (markup.endsWith(">") ? 1 : 0);
  const styled = lines(rules) - 1 + (rules.endsWith(";") ? 1 : 0);
  const css = at > 1;
  const added = step === "added";

  return (
    <Stage mode={mode}>
      <CanvasUI className={styles.scene}>
        <div className={styles.editor}>
          <Panel>
            <div className={styles.tabs}>
              <Tabs tabs={["index.jsx", "index.css"]} active={css ? "index.css" : "index.jsx"} />
            </div>
            <div data-px="" className={styles.files} data-css={css || undefined}>
              <CodeBlock
                code={JSX}
                draft={{ from: 2, count: lines(MARKUP), text: markup }}
                typing={step === "write"}
              />
              <CodeBlock
                code={CSS}
                language="css"
                draft={{ from: 2, count: lines(RULES), text: rules }}
                typing={step === "style"}
              />
            </div>
          </Panel>
        </div>

        <div className={styles.preview}>
          <Panel title="Preview" icon="eye">
            <div className={styles.canvas}>
              <div
                className={styles.form}
                data-built={built > 0 || undefined}
                data-round={styled > 0 || undefined}
                data-colour={styled > 1 || undefined}
                data-text={styled > 2 || undefined}
              >
                <h4 data-in={built > 1 || undefined}>Letters from the road</h4>
                <span data-in={built > 2 || undefined}>Email</span>
                <i data-in={built > 3 || undefined} />
                <b data-in={built > 4 || undefined}>Sign up</b>
              </div>
            </div>
            <div className={styles.add} data-added={added || undefined}>
              <Button pressed={step === "press"}>Add to components</Button>
              <Button variant="soft" icon="check">
                In your components
              </Button>
            </div>
          </Panel>
        </div>
      </CanvasUI>
    </Stage>
  );
}
