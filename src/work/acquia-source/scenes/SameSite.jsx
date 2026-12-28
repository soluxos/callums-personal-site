"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  AskBar,
  Avatar,
  Card,
  Icon,
  InsightCard,
  Message,
  MetricCard,
  SiteCard,
  SourceUI,
  Tag,
  TopBar,
  Used,
} from "../ui";
import { COMET, TRAFFIC } from "./pages";
import styles from "./SameSite.module.css";
import { SITES, SiteCover } from "./Signal";

const STEPS = [
  ["move", 1000],
  ["there", 2200],
];

/** The site, wherever it is. */
const Found = ({ children }) => (
  <span className={styles.found}>
    {children}
    <i />
  </span>
);

const Site = ({ id, found }) => {
  const { name, url, kind } = SITES[id];
  return (
    <SiteCard
      name={found ? <Found>{name}</Found> : name}
      label={name}
      url={url}
      kind={kind}
      starred={found}
      cover={<SiteCover site={id} width={420} />}
    />
  );
};

const Dashboard = () => (
  <>
    <TopBar section="Dashboard" page="General" />
    <div className={styles.dashboard}>
      <AskBar />
      <h3>Performance across all sites</h3>
      <InsightCard {...COMET} affects={<Found>{COMET.affects}</Found>} />
      <div className={styles.side}>
        <MetricCard {...TRAFFIC} />
      </div>
    </div>
  </>
);

const Sites = () => (
  <>
    <TopBar section="Sites" />
    <div className={styles.sites}>
      <div className={styles.side}>
        <Site id="us" />
      </div>
      <Site id="uk" found />
      <div className={styles.side}>
        <Site id="france" />
      </div>
    </div>
  </>
);

const Chat = () => (
  <>
    <TopBar section="AI" page="Chats" />
    <header className={styles.chatBar}>
      <Icon name="chevron" size={10} />
      <Avatar name="A" />
      <b>Acquia AI</b>
      Publish Signal UK
    </header>
    <div className={styles.chat}>
      <p className={styles.shared}>
        <Icon name="users" size={15} />
        This conversation is visible to all members of this project.
      </p>
      <Message from="me">Publish Signal UK. The new homepage is ready to go live.</Message>
      <Used time="14s">
        <Found>Signal UK</Found>
      </Used>
      <Card className={styles.result}>
        <Icon name="publish" size={17} />
        <div>
          <b>publish · Signal UK</b>
          <small>via Signal BAU</small>
        </div>
        <Tag tone="green">Done</Tag>
      </Card>
      <AskBar project="Signal BAU" />
    </div>
  </>
);

// Twice round, so whatever comes back on the right has long since left on the left.
const VIEWS = [Dashboard, Sites, Chat, Dashboard, Sites, Chat];
const NAMES = ["dashboard", "sites", "chat"];

/** One site, in three parts of the prototype. It stays where it is and the product moves. */
export default function SameSite({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "there" });
  const now = lap + (index < 0 ? 0 : 1);
  return (
    <Stage mode={mode}>
      <SourceUI className={styles.scene} data-step={step}>
        {VIEWS.map((View, at) => {
          const place = ((((at - now + 2) % 6) + 6) % 6) - 2;
          return (
            <div
              key={at}
              className={styles.window}
              data-view={NAMES[at % 3]}
              data-here={place === 0 || undefined}
              data-away={Math.abs(place) > 1 || undefined}
              style={{ "--place": place }}
            >
              <View />
            </div>
          );
        })}
      </SourceUI>
    </Stage>
  );
}
