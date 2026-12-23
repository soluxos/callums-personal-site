"use client";

import { useEffect, useState } from "react";
import Swatches from "@/components/CaseStudy/Swatches";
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
  LevelFilter,
  Message,
  MetricCard,
  ORGANISATIONS,
  Outline,
  Select,
  SideNav,
  SiteCard,
  SourceUI,
  SplitButton,
  Tag,
  Toggle,
  Used,
  landing,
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

function Navigation() {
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

function Buttons() {
  const [published, setPublished] = useMoment(false, 1600);
  return (
    <div className={styles.row}>
      <Button icon={published ? "check" : "publish"} onClick={() => setPublished(true)}>
        {published ? "Published" : "Publish"}
      </Button>
      <SplitButton>Overview</SplitButton>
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
      <div className={styles.switches}>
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

const COLOURS = [
  ["Action", "#036bb5"],
  ["Accent", "#26a3dd"],
  ["Text", "#111827"],
  ["Icon", "#668499"],
  ["Navigation", "#f0f3f5"],
  ["Custom", "#d9580d"],
];

const Colours = () => <Swatches colours={COLOURS} />;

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

const PEOPLE = ["All users", "Wendy Cho", "Priya Nair", "Victor Lindqvist"];

function Filter() {
  const [person, setPerson] = useState(PEOPLE[0]);
  return (
    <div className={styles.row}>
      <Select label="User" value={person} options={PEOPLE} onChange={setPerson} />
    </div>
  );
}

function View() {
  const [active, setActive] = useState("All");
  return (
    <Choice
      label="Show"
      options={["All", "Critical", "Opportunity"]}
      active={active}
      onChange={setActive}
    />
  );
}

const ICONS = [
  ...["dashboard", "ai", "sites", "assets", "codebases", "insights"],
  ...["integrations", "administration", "bell", "help", "globe", "search"],
  ...["publish", "edit", "star", "users", "filter", "work"],
];

const Icons = () => (
  <div className={styles.icons}>
    {ICONS.map(name => (
      <span key={name}>
        <Icon name={name} size={20} />
      </span>
    ))}
  </div>
);

const Type = () => (
  <div className={styles.type}>
    <span>Aa</span>
    <p>
      <b>Page title</b> 23 semibold
    </p>
    <p>
      <span>Body and controls</span> 13.5 regular
    </p>
    <p>
      <small>Tag</small> 11.5 medium
    </p>
  </div>
);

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

/** Sizes are columns by rows, as on the homepage. */
const PIECES = [
  ["Navigation", "One for every product", { 4: "2x4", 1: "1x3" }, Navigation],
  ["Button", "One main thing to do", "1x1", Buttons],
  ["Insight", "Fix it or dismiss it", "1x2", Insights],
  ["Severity", "How much it matters", "1x1", Levels],
  ["Site", "Star the ones you use most", "1x2", Site],
  ["Icon", "One set, everywhere", "1x2", Icons],
  ["Ask bar", "Acquia AI, from anywhere", { 4: "2x1", 1: "1x1" }, Ask],
  ["Designer tools", "Blue means it’s GEL", { 4: "2x2", 1: "1x2" }, DesignerTools],
  ["Colour", "Click one to copy it", { 4: "2x1", 1: "1x1" }, Colours],
  ["Filter", "Says what it’s set to", "1x1", Filter],
  ["Type", "Proxima Nova", "1x2", Type],
  ["Metrics", "Always with the change", "1x2", Metrics],
  ["Answer", "Shows what it used", "1x2", Answer],
  ["Choice", "For one of a few", "1x1", View],
];

export default function Library() {
  const cells = arrange(PIECES.map(([, , size]) => size));
  return (
    <Masonry fit>
      {PIECES.map(([name, use, , Piece], index) => (
        <div key={name} {...cells[index]}>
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
