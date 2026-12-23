"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  Button,
  Counts,
  Cursor,
  EvenUI,
  Frame,
  Icon,
  Mark,
  NavItem,
  Outline,
  PageCard,
  ScoreRing,
} from "../ui";
import Photo from "./Photo";
import styles from "./Sidebar.module.css";

const STEPS = [
  ["over", 900],
  ["bar", 1100],
  ["side", 1300],
  ["black", 1500],
  ["press", 180],
  ["open", 3600],
];
const LAST = STEPS.length - 1;
const WALK = { title: "Slow walks", path: "walks.html", score: 91, counts: [0, 2, 1] };

/**
 * An early build has a bar across the top and violet buttons, like a website. What's in the bar goes
 * down the side, the violet goes black, and then opening a report folds the sidebar to a rail. The
 * next one comes down over it.
 */
export default function Sidebar({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "open" });
  const now = lap + (index < 0 ? 0 : 1);
  const at = index < 0 ? LAST : index;

  return (
    <Stage mode={mode}>
      <EvenUI data-legible="" className={styles.scene} data-step={step}>
        {(index === 0 ? [now - 1, now] : [now]).map(run => (
          <App key={run} at={run < now ? LAST : at} arriving={run === now && index === 0} />
        ))}
        <Cursor
          x={at > 2 ? 322 : 420}
          y={at > 2 ? 268 : 420}
          pressed={step === "press"}
          hidden={at !== 3 && at !== 4}
        />
      </EvenUI>
    </Stage>
  );
}

function App({ at, arriving }) {
  const open = at === LAST;
  const folded = open || undefined;
  return (
    <div
      className={styles.app}
      data-nav={at < 2 ? "bar" : open ? "rail" : "side"}
      data-black={at > 2 || undefined}
      data-arriving={arriving || undefined}
    >
      <div className={styles.bar} />
      <div className={styles.brand}>
        <Mark size={22} />
        <b>EvenUI</b>
      </div>
      <div className={styles.item} data-item="scans">
        <NavItem icon="grid" label="Scans" active folded={folded} />
      </div>
      <div className={styles.item} data-item="systems">
        <NavItem icon="layers" label="Design systems" folded={folded} />
      </div>
      <div className={styles.item} data-item="claude">
        <NavItem icon="spark" label="Claude Code" folded={folded} />
      </div>
      <div className={styles.item} data-item="new">
        <NavItem icon="plus" label="New scan" solid folded={folded} />
      </div>

      <div className={styles.panel} />
      <div className={styles.home}>
        <h4>Scans</h4>
        <div className={styles.address}>
          <Icon name="globe" size={16} />
          <span>localhost:3000 or ./page.html</span>
          <Button variant="solid">Scan page</Button>
        </div>
        <div className={styles.cards}>
          <PageCard {...WALK}>
            <Photo name="lane" width={240} />
          </PageCard>
          <PageCard title="Night swims" path="swims.html" score={78} counts={[4, 2, 1]}>
            <Photo name="hollow" width={240} />
          </PageCard>
          <PageCard title="Hill farms" path="hills.html" score={96} counts={[0, 1, 2]}>
            <Photo name="field" width={240} />
          </PageCard>
          <PageCard title="Big skies" path="skies.html" score={88} counts={[1, 3, 2]}>
            <Photo name="sky" width={240} />
          </PageCard>
        </div>
      </div>
      <Report open={open} />
    </div>
  );
}

/* What the page gets once the sidebar's out of the way. */
function Report({ open }) {
  return (
    <div className={styles.report} data-open={open || undefined}>
      <header>
        <ScoreRing value={WALK.score} size={44} still />
        <p>
          <b>Good</b>
          <span>3 issues</span>
        </p>
        <Counts counts={WALK.counts} />
      </header>
      <Frame address={WALK.path} className={styles.frame}>
        <Photo name="lane" width={640} />
        <div className={styles.words}>
          <h5>
            Slow walks
            <Outline
              level="medium"
              number={1}
              tag="h1 · 62px"
              side="right"
              state={open ? "selected" : undefined}
            />
          </h5>
          <div>
            Get the map
            <Outline level="medium" number={2} index={1} state={open ? "selected" : undefined} />
          </div>
        </div>
      </Frame>
    </div>
  );
}
