"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { arrange, Masonry } from "@/components/Masonry/Masonry";
import { picture } from "@/components/Stage/picture";
import styles from "./Library.module.css";
import { AEO, INSIGHTS, PROJECTS, SEO, TRAFFIC } from "./scenes/pages";
import { SITES, SiteCover } from "./scenes/Signal";
import {
  AskBar,
  Button,
  Card,
  Choice,
  Icon,
  InsightCard,
  landing,
  LevelFilter,
  loose,
  Message,
  MetricCard,
  ORGANISATIONS,
  Outline,
  SideNav,
  SiteCard,
  SourceUI,
  Tag,
  Toggle,
  Used,
} from "./ui";

/** Goes back to `resting` a while after it was last changed. */
function useMoment(resting, ms) {
  const [value, setValue] = useState(resting);
  useEffect(() => {
    if (value === resting) return;
    const timer = setTimeout(() => setValue(resting), ms);
    return () => clearTimeout(timer);
  }, [value, resting, ms]);
  return [value, setValue];
}

const PHONE = "(width < 672px)";
const watch = onChange => {
  const phone = matchMedia(PHONE);
  phone.addEventListener("change", onChange);
  return () => phone.removeEventListener("change", onChange);
};
const usePhone = () =>
  useSyncExternalStore(
    watch,
    () => matchMedia(PHONE).matches,
    () => false
  );

function Navigation() {
  // Rows a thumb can't miss, on a phone. They're 0.92 of this once it's fitted in.
  const phone = usePhone();
  const [{ section, page }, setPlace] = useState({ section: "ai", page: "Projects" });
  const [collapsed, setCollapsed] = useState(false);
  const [peek, setPeek] = useState(null);
  const [organisation, setOrganisation] = useState(ORGANISATIONS[0]);
  const [menu, setMenu] = useState(false);
  return (
    <div className={styles.navigation} data-collapsed={collapsed || undefined}>
      <SideNav
        section={section}
        page={page}
        collapsed={collapsed}
        peek={peek}
        organisation={organisation}
        menuShown={menu}
        high={phone ? 44 : 40}
        sub={phone ? 44 : 32}
        onGo={(section, page = landing(section)) => {
          setPlace({ section, page });
          setPeek(null);
        }}
        onPeek={setPeek}
        onCollapse={() => {
          setCollapsed(!collapsed);
          setPeek(null);
        }}
        onMenu={shown => {
          setMenu(shown);
          setPeek(null);
        }}
        onOrganisation={name => {
          setOrganisation(name);
          setMenu(false);
        }}
      />
    </div>
  );
}

function Insights() {
  const [at, setAt] = useState(2);
  const next = () => setAt((at + 1) % INSIGHTS.length);
  const { level, title, affects } = INSIGHTS[at];
  return (
    <div key={at} className={styles.lands}>
      <InsightCard level={level} title={title} affects={affects} onFix={next} onDismiss={next} />
    </div>
  );
}

function Levels() {
  const [active, setActive] = useState("All");
  return (
    <div className={styles.levels}>
      <LevelFilter active={active} onChange={setActive} />
    </div>
  );
}

function DesignerTools() {
  const [system, setSystem] = useState(true);
  const [custom, setCustom] = useState(true);
  return (
    <div className={styles.designer}>
      <Card className={styles.outlined}>
        <header>
          <span>
            <Tag tone="green">Opportunity</Tag>
            <Outline name="GelTag" shown={system} />
          </span>
          <span>
            <Icon name="star" size={17} />
            <Outline kind="custom" name="FavouriteStar" shown={custom} />
          </span>
        </header>
        <h4>{INSIGHTS[2].title}</h4>
        <span>
          <Button icon="ai" {...picture}>
            Fix with AI
          </Button>
          <Outline name="GelButton" shown={system} />
        </span>
        <Outline name="GelCard" shown={system} />
      </Card>
      <div className={`${styles.switches} ${loose}`}>
        <Toggle
          label="GEL components"
          on={system}
          count={3}
          tone="var(--system)"
          onChange={setSystem}
        />
        <Toggle
          label="Custom components"
          on={custom}
          count={1}
          tone="var(--custom)"
          onChange={setCustom}
        />
      </div>
    </div>
  );
}

function Site() {
  const [starred, setStarred] = useState(true);
  const { name, url, kind } = SITES.uk;
  return (
    <SiteCard
      name={name}
      url={url}
      kind={kind}
      starred={starred}
      onStar={() => setStarred(!starred)}
      cover={<SiteCover site="uk" width={360} />}
    />
  );
}

function Ask() {
  const [value, setValue] = useState("");
  const [project, setProject] = useState(PROJECTS[1]);
  const [sent, setSent] = useMoment(false, 1800);
  return (
    <div className={styles.askBar}>
      <AskBar
        value={value}
        placeholder={sent ? "Sent" : undefined}
        project={project}
        projects={PROJECTS}
        onProject={setProject}
        onChange={setValue}
        onSend={() => {
          if (!value.trim()) return;
          setValue("");
          setSent(true);
        }}
      />
    </div>
  );
}

const METRICS = { Traffic: TRAFFIC, SEO, AEO };

function Metrics() {
  const [shown, setShown] = useState("Traffic");
  const { title, metrics } = METRICS[shown];
  return (
    <div className={styles.metrics}>
      <Choice
        label="Metrics"
        options={Object.keys(METRICS)}
        active={shown}
        onChange={setShown}
        even
      />
      <MetricCard title={title} metrics={metrics} />
    </div>
  );
}

/** Traffic's bounce rate and AEO's mentions: both went down, and only one of them is bad news. */
const CHANGES = [TRAFFIC.metrics[2], AEO.metrics[0]];

const Change = () => (
  <dl className={`${styles.change} ${loose}`}>
    {CHANGES.map(([label, , change, verdict]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>
          <Tag tone={verdict === "bad" ? "red" : "green"}>{change}</Tag>
        </dd>
      </div>
    ))}
  </dl>
);

const Answer = () => (
  <div className={styles.answer}>
    <Message from="me">Publish Signal UK. The new homepage is ready to go live.</Message>
    <Used time="14s">Signal UK</Used>
    <Card>
      <Icon name="publish" size={17} />
      <div>
        <b>publish · Signal UK</b>
        <small>via Signal BAU</small>
      </div>
      <Tag tone="green">Done</Tag>
    </Card>
  </div>
);

/** Sizes are columns by rows, as on the homepage. The last two are small enough to share a row on a phone. */
const PIECES = [
  ["Navigation", "Every product shares it", { 4: "2x4", 1: "1x3" }, Navigation],
  ["Insight", "You can fix it or dismiss it", "1x2", Insights],
  ["Site", "You can star your favourites", "1x2", Site],
  ["Designer tools", "Blue means it’s from GEL", { 4: "2x2", 1: "1x2" }, DesignerTools],
  ["Answer", "It shows you what it used", "1x2", Answer],
  ["Metrics", "You see what’s changed", "1x2", Metrics],
  ["Ask bar", "You can ask from anywhere", { 4: "2x1", 1: "1x1" }, Ask],
  ["Severity", "It says how much it matters", "1x1", Levels, true],
  ["Change", "Going down can be good", "1x1", Change, true],
];

export default function Library() {
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece, half], index) => (
        <div key={name} {...cells[index]} data-half={half}>
          <article className={styles.piece}>
            <SourceUI className={styles.stand}>
              <Piece />
            </SourceUI>
            <h3>
              {name} <span>{use}</span>
            </h3>
          </article>
        </div>
      ))}
    </Masonry>
  );
}
