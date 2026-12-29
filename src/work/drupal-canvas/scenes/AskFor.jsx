"use client";

import Stage from "@/components/Stage/Stage";
import { useSequence, useTyping } from "@/components/Stage/useSequence";
import { CanvasUI, Cursor, PromptBar, SelectionOutline } from "../ui";
import styles from "./AskFor.module.css";
import Photo from "./Photo";
import { COMPONENTS } from "./sections";
import { SiteHeader } from "./TravelSite";

const STEPS = [
  ["clear", 1100],
  ["ask", 1900],
  ["send", 320],
  ["build", 1700],
  ["built", 1500],
  ["reach", 900],
  ["pick", 500],
  ["type", 1500],
  ["edited", 3600],
];
const ORDER = STEPS.map(([name]) => name);

const REQUEST = "Plan three days by the sea";
const DAYS = [
  ["Day one", "Get lost in the old streets", "street"],
  ["Day two", "Take a slow boat out", "boat"],
  ["Day three", "Find the gardens", "flowers"],
];
const REWRITTEN = "Miss the last boat back";

/** One request becomes a new section of the page. Then a person makes it theirs. */
export default function AskFor({ mode }) {
  const step = useSequence(STEPS, { mode, rest: "edited" });
  const at = ORDER.indexOf(step);
  const asked = useTyping(REQUEST, { typing: step === "ask" || step === "send" });
  // It's put back as it was once nobody can see it.
  const rewritten = useTyping(REWRITTEN, {
    typing: step === "type",
    done: step === "edited" || step === "clear",
  });

  const open = at >= ORDER.indexOf("build");
  const ready = at >= ORDER.indexOf("built") || step === "clear";
  const picked = at >= ORDER.indexOf("pick");
  const reached = at >= ORDER.indexOf("reach");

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
                <div data-px="" className={styles.days}>
                  {DAYS.map(([day, title, photo], index) => (
                    <div key={day} className={styles.day} style={{ "--index": index }}>
                      <div className={styles.photo}>
                        <Photo name={photo} width={130} />
                      </div>
                      <div>
                        <span>{day}</span>
                        <p>
                          {index === 1 && (rewritten || step === "type") ? rewritten : title}
                          {index === 1 && step === "type" ? <i /> : null}
                        </p>
                      </div>
                      {index === 1 ? <SelectionOutline label="Day" visible={picked} /> : null}
                    </div>
                  ))}
                </div>
                <div className={styles.building} />
                <SelectionOutline label="Itinerary" visible={ready && open && !picked} />
              </div>
            </div>
            <div className={styles.hand}>
              <Cursor
                x={reached ? 300 : 470}
                y={reached ? 164 : 260}
                pressed={step === "pick"}
                hidden={!reached}
              />
            </div>
          </div>
          <div className={styles.site}>
            {COMPONENTS["Image + text"].draw(COMPONENTS["Image + text"].starts)}
            {COMPONENTS["Logo band"].draw(COMPONENTS["Logo band"].starts)}
          </div>
        </div>
        {/* Once it's been answered, it's out of the way until the next one. */}
        <div className={styles.prompt} data-away={(ready && open) || undefined}>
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
