import { Glyph, Icon, Tile } from "../ui";
import Photo from "./Photo";
import { wrenfieldFont } from "./siteFonts";
import styles from "./Wrenfield.module.css";

/** How far along the page is. */
export const STAGES = ["layout", "plain", "branded", "finished"];

const LINKS = ["Our medicines", "Health topics", "Research", "Careers"];

const Mark = () => (
  <svg viewBox="0 0 40 40" className={styles.mark} aria-hidden="true">
    <path d="M3 3h13c8 0 13 5 13 13v13H16C8 29 3 24 3 16Z" fill="currentColor" />
    <path d="M37 37H27c-5 0-8-3-8-8v-9h9c6 0 9 3 9 9Z" fill="var(--apricot)" />
  </svg>
);

/** Every element on the page: what Site Studio calls it, and what it becomes. */
const PARTS = [
  { id: "header", type: "container", name: "Container - Header" },
  {
    id: "logo",
    type: "image",
    is: (
      <>
        <Mark />
        <b>Wrenfield</b>
      </>
    ),
  },
  { id: "links", type: "row", is: LINKS.map(link => <span key={link}>{link}</span>) },
  { id: "hero", type: "container", name: "Container - Hero" },
  { id: "title", type: "heading", is: "Health, in plain words" },
  {
    id: "intro",
    type: "paragraph",
    is: "Clear answers about medicines, conditions and looking after yourself.",
  },
  { id: "first", type: "button", is: "Find a medicine" },
  { id: "second", type: "button", is: "Health topics" },
  { id: "photo", type: "image", photo: true, is: <Photo name="azalea" width={620} /> },
  { id: "other", type: "image", photo: true, is: <Photo name="lily" width={620} /> },
  { id: "card", type: "container", name: "Container - Search" },
  { id: "ask", type: "heading", is: "What are you looking for?" },
  {
    id: "search",
    type: "link",
    name: "Form",
    is: (
      <>
        <span>Search by name</span>
        <Icon name="search" />
      </>
    ),
  },
];

const NAMES = {
  image: "Image",
  row: "Row for columns",
  heading: "Heading",
  paragraph: "Paragraph",
  button: "Button",
};

/**
 * The home page of a made-up health company, at one stage of being built. Everything sits in the
 * same place at every stage, so any two can be laid over each other. Set --u on or above it.
 */
export default function Wrenfield({ stage }) {
  return (
    <div className={`${styles.page} ${wrenfieldFont}`} data-stage={stage}>
      {PARTS.map(({ id, type, name, photo, is }) => (
        <div
          key={id}
          className={styles.part}
          data-part={id}
          data-photo={photo}
          data-holds={!is || undefined}
        >
          {stage === "layout" ? (
            <div className={styles.box}>
              <Tile type={type} />
              <span>{name ?? NAMES[type]}</span>
            </div>
          ) : (
            <div className={styles.real}>
              {!photo || stage === "finished" ? (
                is
              ) : stage === "plain" ? (
                <Glyph type="image" />
              ) : (
                <>
                  <i />
                  <i />
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
