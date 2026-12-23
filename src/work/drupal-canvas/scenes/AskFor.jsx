"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop, useTyping } from "@/components/Stage/useSequence";
import { CanvasUI, PromptBar, SelectionOutline } from "../ui";
import styles from "./AskFor.module.css";
import { COMPONENTS } from "./sections";
import { SiteHeader } from "./TravelSite";

const STEPS = [
  ["clear", 1100],
  ["ask", 2100],
  ["send", 320],
  ["build", 1900],
  ["built", 3800],
];

const REQUESTS = [
  ["Add a quote from our journal", "Quote"],
  ["Show the places we loved most", "Cards"],
  ["Ask where people are going next", "Callout"],
];

/** Ask for something and it becomes part of the page. A different request each time round. */
export default function AskFor({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "built" });

  // Until the last request has been cleared away, it is still the one on the page.
  const turn = index <= 0 ? lap + REQUESTS.length - 1 : lap;
  const [request, type] = REQUESTS[turn % REQUESTS.length];
  const [next] = REQUESTS[lap % REQUESTS.length];
  const asked = useTyping(next, { typing: step === "ask" || step === "send" });

  // While the space is shut, the next section waits behind its placeholder.
  const open = step === "build" || step === "built";
  const ready = step === "built" || step === "clear";
  const { draw, starts } = COMPONENTS[type];

  return (
    <Stage mode={mode}>
      <CanvasUI className={styles.scene}>
        <div className={styles.page}>
          <div className={styles.site}>
            <SiteHeader />
            {COMPONENTS.Hero.draw({ ...COMPONENTS.Hero.starts, heading: "Go somewhere new" })}
          </div>
          <div className={styles.space} data-open={open || undefined}>
            <div>
              <div className={styles.section} data-built={ready || undefined}>
                <div className={styles.site} key={request}>
                  {draw(starts)}
                </div>
                <div className={styles.building} />
                <SelectionOutline label={type} visible={step === "built"} />
              </div>
            </div>
          </div>
          <div className={styles.site}>
            {COMPONENTS["Image + text"].draw(COMPONENTS["Image + text"].starts)}
            <div className={styles.more}>
              {COMPONENTS["Logo band"].draw(COMPONENTS["Logo band"].starts)}
            </div>
          </div>
        </div>
        <div className={styles.prompt}>
          <PromptBar
            placeholder="How can I help you today?"
            value={asked}
            pressed={step === "send"}
            busy={step === "build"}
          />
        </div>
      </CanvasUI>
    </Stage>
  );
}
