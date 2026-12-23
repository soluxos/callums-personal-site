"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Button, Icon, Logo, Message, MessageBox, SourceUI } from "../ui";
import styles from "./FirstVersion.module.css";

// It starts on what it's about, and comes back to it.
const STEPS = [
  ["open", 1600],
  ["insights", 1900],
  ["back", 650],
  ["ask", 1100],
  ["build", 1300],
  ["land", 1500],
  ["open", 1700],
];

const RAIL = ["spark", "dashboard", "ai", "globe", "folder", "assets"];

const SITES = [
  ["Moltens US", "www.moltens.com", "milk"],
  ["Moltens UK", "www.moltens.co.uk", "dark"],
  ["Moltens Australia", "www.moltens.co.au", "caramel"],
  ["Moltens France", "www.moltens.fr", "white"],
  ["Moltens Spain", "www.moltens.es", "dark"],
];

const IDEAS = [
  "Create a new marketing website",
  "Design a landing page for our product",
  "Build a promotional campaign site",
];

const TOTALS = [
  ["Total visits", "28.0K"],
  ["Page views", "56.0K"],
];

function Site({ name, url, place, isNew, children }) {
  return (
    <div className={styles.slot} style={{ "--place": place }}>
      <article className={styles.site} data-new={isNew || undefined}>
        <div className={styles.cover}>{children}</div>
        <h4>{name}</h4>
        <p>{url}</p>
        <small>Public</small>
        <footer>
          <Button variant="outline" size="small" icon="edit">
            Edit site
          </Button>
          <Icon name="dots" size={15} />
        </footer>
      </article>
    </div>
  );
}

const Sweets = () => (
  <ul>
    {["gold", "red", "green"].map(tone => (
      <li key={tone} data-tone={tone}>
        <i />
      </li>
    ))}
  </ul>
);

/** What their other sites look like, the rest of the year. */
const Everyday = ({ flavour }) => (
  <div className={styles.moltens} data-flavour={flavour}>
    <header>MOLTENS</header>
    <Sweets />
  </div>
);

/** The site it makes. A card has room for the top of it. */
const Moltens = () => (
  <div className={styles.moltens}>
    <header>MOLTENS</header>
    <h5>Celebrate Valentine’s Day with Moltens Chocolate</h5>
    <b>SHOP NOW</b>
    <Sweets />
  </div>
);

/**
 * Command Center, the first version of Source. Somebody asks its AI panel for a site, it turns up
 * at the front of their list, and it opens. While they're on another page, the list goes back to
 * how it was.
 */
export default function FirstVersion({ mode }) {
  const { step } = useLoop(STEPS, { mode, rest: "open" });
  const away = step === "insights";
  const open = step === "open";
  const made = step === "build" || step === "land" || open;
  const asked = made || step === "ask";

  return (
    <Stage mode={mode}>
      <SourceUI className={styles.scene} data-step={step}>
        <div className={styles.rail}>
          <Logo drop size={25} />
          {RAIL.map(name => (
            <Icon key={name} name={name} size={16} data-on={name === "globe" || undefined} />
          ))}
          <b>M</b>
          <Icon name="administration" size={16} />
        </div>

        <div className={styles.panel}>
          <header>
            <b>AI</b>
            <div>
              <strong>Acquia AI</strong>
              <small>AI Assistant</small>
            </div>
            <Button variant="outline" size="small">
              New chat
            </Button>
          </header>
          <div className={styles.thread}>
            <div className={styles.ideas} data-shown={!asked || undefined}>
              <h4>Get started</h4>
              {IDEAS.map(idea => (
                <p key={idea}>{idea}</p>
              ))}
            </div>
            <div className={styles.roll} data-gone={!asked || undefined}>
              <div className={styles.turn} data-shown={asked || undefined}>
                <Message from="you" time="09:16">
                  I’d like to create a new Moltens marketing website for Valentine’s Day with
                  romantic themes and special offers.
                </Message>
              </div>
              <span
                className={styles.dots}
                data-shown={step === "build" || step === "land" || undefined}
              >
                <i />
                <i />
                <i />
              </span>
              <div className={styles.turn} data-shown={open || undefined}>
                <Message time="09:17">
                  Perfect! I’ve created your new Moltens Valentine’s Day marketing website. The site
                  has been built with romantic themes, special Valentine’s offers, and is now
                  available in your sites list.
                  <span className={styles.answers}>
                    <Button variant="outline">View in sites list</Button>
                    <Button variant="outline">Preview site</Button>
                  </span>
                </Message>
              </div>
            </div>
          </div>
          <MessageBox />
        </div>

        <div className={styles.main}>
          <p className={styles.crumbs}>
            <b>Sites</b>
            <i />
            <span>
              <em data-shown={(!away && !open) || undefined}>All sites</em>
              <em data-shown={open || undefined}>Site preview</em>
              <em data-shown={away || undefined}>Insights</em>
            </span>
          </p>

          <section
            className={styles.sites}
            data-shown={(!away && !open) || undefined}
            data-behind={open || undefined}
            data-made={made || undefined}
            data-painted={step === "land" || open || undefined}
          >
            <header>
              <h3>All sites</h3>
              <Button>Create site</Button>
            </header>
            <div className={styles.list}>
              <Site name="Moltens Valentine’s Day" url="www.moltens.com" place={0} isNew>
                <Moltens />
              </Site>
              {SITES.map(([name, url, flavour], at) => (
                <Site key={name} name={name} url={url} place={made ? at + 1 : at}>
                  <Everyday flavour={flavour} />
                </Site>
              ))}
            </div>
          </section>

          <div className={styles.preview} data-open={open || undefined}>
            <Moltens />
          </div>

          <section className={styles.insights} data-shown={away || undefined}>
            <header>
              <h3>Site insights</h3>
            </header>
            <ul>
              {TOTALS.map(([name, value]) => (
                <li key={name}>
                  {name}
                  <b>{value}</b>
                </li>
              ))}
            </ul>
            <div className={styles.traffic}>
              <h4>Traffic overview</h4>
              <svg viewBox="0 0 460 200" preserveAspectRatio="none">
                <path d="M0 150C40 140 60 96 100 100s60 44 100 34 60-84 104-82 56 50 92 44 44-50 64-56V200H0Z" />
                <path d="M0 150C40 140 60 96 100 100s60 44 100 34 60-84 104-82 56 50 92 44 44-50 64-56" />
              </svg>
            </div>
          </section>
        </div>
      </SourceUI>
    </Stage>
  );
}
