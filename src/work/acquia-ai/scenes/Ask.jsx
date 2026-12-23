"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop, useTyping } from "@/components/Stage/useSequence";
import { AcquiaUI, Composer, Pointer, ProjectPicker } from "../ui";
import styles from "./Ask.module.css";
import { PUBLISH } from "./signal";
import Thread from "./Thread";

// Starts with the pointer, so hovering is answered straight away, and ends on the card at rest.
const STEPS = [
  ["reach", 1000],
  ["press", 190],
  ["approved", 1000],
  ["answered", 620],
  ["publishing", 1150],
  ["published", 2300],
  ["typing", 1250],
  ["send", 220],
  ["asked", 480],
  ["working", 1500],
  ["reply", 750],
  ["request", 900],
  ["waiting", 1300],
];
const AT = Object.fromEntries(STEPS.map(([name], index) => [name, index]));

const page = (name, path, said, sources) => ({
  said,
  reply: {
    seconds: 20,
    sources,
    text: "The new site page is ready. It needs your approval first.",
  },
  // The note about going public is left to the hero, which has the room for it.
  request: {
    ...PUBLISH,
    note: null,
    resource: { ...PUBLISH.resource, value: `signaluk.example/${path}` },
  },
  text: `Published. The ${name} page is live on Signal UK.`,
});
const PAGES = [
  page("Summer Campaign", "summer-campaign", "Publish the campaign page.", [
    ["Accessibility Policy"],
  ]),
  page("Pricing", "pricing", "Publish the pricing page.", [["Regulated claims.md"]]),
];
const pageOn = lap => PAGES[((lap % PAGES.length) + PAGES.length) % PAGES.length];

/** Everything said about one page, as far as the approval, and then from there. */
const before = (lap, settled) => [
  { id: `${lap} said`, kind: "said", text: pageOn(lap).said, settled },
  { id: `${lap} reply`, kind: "reply", prompt: pageOn(lap).reply, settled },
];
const after = (lap, settled) => [
  {
    id: `${lap} resolved`,
    kind: "resolved",
    title: PUBLISH.approved.title,
    approved: true,
    time: "Today, 05:58 pm",
    resource: pageOn(lap).request.resource,
    settled,
  },
  { id: `${lap} answer`, kind: "said", text: PUBLISH.approved.said, settled },
  { id: `${lap} done`, kind: "reply", prompt: { text: pageOn(lap).text }, settled },
];

/** The conversation so far. It only ever gets longer, so there's nothing to rewind. */
function conversation(lap, index) {
  const [resolved, answer, done] = after(lap);
  const [said, reply] = before(lap + 1);
  const from = name => index >= AT[name];
  const working = id => ({ id: `${lap} ${id}`, kind: "working" });
  return [
    ...before(lap - 1, lap === 0),
    ...after(lap - 1, lap === 0),
    ...before(lap, lap === 0),
    from("approved") && resolved,
    from("answered") && answer,
    from("publishing") && !from("published") && working("publishing"),
    from("published") && done,
    from("asked") && said,
    from("working") && !from("reply") && working("working"),
    from("reply") && reply,
  ]
    .filter(Boolean)
    .slice(-8);
}

/** Homepage card: someone asks, the agent gets as far as it's allowed to, and a person decides. */
export default function Ask({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "waiting" });
  const next = pageOn(lap + 1).said;
  const draft = useTyping(next, { typing: step === "typing", done: step === "send", speed: 38 });

  const waiting = index < AT.approved ? lap : index >= AT.request ? lap + 1 : null;
  const request = waiting === null ? null : { ...pageOn(waiting).request, id: waiting };

  return (
    <Stage mode={mode}>
      <AcquiaUI className={styles.scene}>
        <div className={styles.glow} data-lit={request ? true : undefined} />
        <Thread
          name="Signal BAU"
          className={styles.thread}
          messages={conversation(lap, index)}
          request={request && { ...request, settled: waiting === 0 }}
          pressed={step === "press" ? "approve" : null}
          still={mode === "still"}
        />
        <div className={styles.composer}>
          <Composer
            value={draft}
            typing={step === "typing" || step === "send"}
            pressed={step === "send"}
          >
            <ProjectPicker projects={["Signal BAU"]} active="Signal BAU" />
          </Composer>
        </div>
        <Pointer className={styles.pointer} pressed={step === "press"} />
        <i hidden data-step={step} />
      </AcquiaUI>
    </Stage>
  );
}
