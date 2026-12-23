"use client";

import Stage from "@/components/Stage/Stage";
import { StudioUI, Tile } from "../ui";
import styles from "./Migration.module.css";
import Photo from "./Photo";
import { wrenfieldFont } from "./siteFonts";

/** Invented websites, all belonging to one invented company: a name, a headline and a photo. */
const ROWS = [
  [
    ["Sleep Well", "Rest easier tonight", "sky"],
    ["Our Labs", "Where the work happens", "facade"],
    ["Hay Fever Map", "What’s in the air today", "azalea"],
    ["Nurses’ Hub", "Notes for your next shift", "terrace"],
    ["Healthy Backs", "Sit, stand, stretch", "lane"],
    ["Press Room", "The latest from us", "city"],
  ],
  [
    ["Careers", "Come and work with us", "tower"],
    ["Skin Deep", "Get to know your skin", "lily"],
    ["Travel Health", "Before you set off", "marsh"],
    ["First Aid", "What to do first", "hollow"],
    ["Investors", "Results and reports", "facade"],
    ["Ageing Well", "Keep moving, keep well", "field"],
  ],
  [
    ["Winter Colds", "Stay in and keep warm", "brick"],
    ["Pharmacists", "Guides for your counter", "city"],
    ["Open Air", "Walks near you", "lane"],
    ["Allergy Diary", "Spot the pattern", "rhododendron"],
    ["Annual Report", "Our year in numbers", "tower"],
    ["Food First", "Eat well, simply", "cows"],
  ],
  [
    ["Eye to Eye", "Rest your eyes", "sky"],
    ["Clinics", "Find one near you", "terrace"],
    ["Healthy Teeth", "Two minutes, twice a day", "lily"],
    ["Research", "Papers and people", "facade"],
    ["Family Health", "For every age", "field"],
    ["Events", "Where to find us", "city"],
  ],
  [
    ["Good Habits", "Start with one", "marsh"],
    ["Our History", "How we got here", "brick"],
    ["Quiet Minds", "Take a moment", "hollow"],
    ["Suppliers", "Working with us", "tower"],
    ["Spring Guide", "It’s nearly here", "azalea"],
    ["Contact", "Talk to a person", "terrace"],
  ],
];
const LINES = [
  "Read our guides and find help near you.",
  "News, advice and answers to common questions.",
  "Everything we know, all in one place.",
];
const LOOKS = 5;

/** One small website, before, during or after. Its parts keep their places throughout. */
function Site({ site: [name, title, photo], number, skin }) {
  return (
    <article className={styles.site} data-look={number % LOOKS} data-tone={(number * 3) % 4}>
      {skin === "boxes" ? (
        <>
          <div className={styles.head} />
          <div className={styles.picture}>
            <Tile type="image" />
          </div>
          <div className={styles.title}>
            <Tile type="heading" />
          </div>
          <div className={styles.line}>
            <Tile type="paragraph" />
          </div>
          <div className={styles.action}>
            <Tile type="button" />
          </div>
        </>
      ) : (
        <>
          <div className={styles.head}>
            <b>{name}</b>
            <i />
            <i />
            <i />
          </div>
          <div className={styles.picture}>
            <Photo name={photo} width={150} />
          </div>
          <h5 className={styles.title}>{title}</h5>
          <p className={styles.line}>{LINES[number % LINES.length]}</p>
          <span className={styles.action}>Read more</span>
        </>
      )}
    </article>
  );
}

function Wall({ skin }) {
  return (
    <div className={`${styles.wall} ${wrenfieldFont}`} data-skin={skin}>
      {ROWS.map((row, index) => (
        <div key={index} className={styles.row} style={{ "--row": index }}>
          {[0, 1].map(copy =>
            row.map((site, place) => (
              <Site key={`${copy}${site[0]}`} site={site} number={index * 7 + place} skin={skin} />
            ))
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Websites stream across the card. The same wall is drawn three times, and each copy only shows
 * through its own part of the card: as they were, as boxes in Site Studio, and as they came out.
 */
export default function Migration({ mode }) {
  return (
    <Stage mode={mode}>
      <StudioUI className={styles.scene}>
        {["old", "boxes", "new"].map(skin => (
          <div key={skin} className={styles.window} data-skin={skin}>
            <div>
              <Wall skin={skin} />
            </div>
          </div>
        ))}
      </StudioUI>
    </Stage>
  );
}
