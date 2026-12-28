import { Gallery, Hero, HERO_PHOTOS } from "./TravelSite";
import Photo from "./Photo";
import styles from "./sections.module.css";

export const PLACE_PHOTOS = ["boat", "street", "flowers"];
export const COLOURS = [
  { name: "Harbour", value: "#26406f" },
  { name: "Terracotta", value: "#b9653c" },
  { name: "Pine", value: "#2f6b57" },
];

function ImageText({ heading, photo, side }) {
  return (
    <div className={styles.split} data-side={side ? "right" : "left"}>
      <div className={styles.splitPhotos}>
        {PLACE_PHOTOS.map((name, index) => (
          <span key={name} data-shown={index === photo || undefined}>
            <Photo name={name} width={430} />
          </span>
        ))}
      </div>
      <div className={styles.splitText}>
        <h3>{heading}</h3>
        <p>
          We had a late breakfast and walked along the harbour until we found somewhere for lunch.
        </p>
      </div>
    </div>
  );
}

function Quote({ heading, align }) {
  return (
    <blockquote className={styles.quote} data-align={align}>
      <p>{heading}</p>
      <footer>From the journal</footer>
    </blockquote>
  );
}

function Callout({ heading, colour }) {
  return (
    <div className={styles.callout} style={{ background: COLOURS[colour].value }}>
      <h3>{heading}</h3>
      <span>Start planning</span>
    </div>
  );
}

const MARKS = [
  "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  "M12 2 22 20H2Z",
  "M2 12A10 10 0 0 1 12 2v10h10A10 10 0 0 1 2 12Z",
  "M7 2h10a5 5 0 0 1 0 10 5 5 0 0 1 0 10H7a5 5 0 0 1 0-10A5 5 0 0 1 7 2Z",
  "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z",
];

function LogoBand({ spacing }) {
  return (
    <div className={styles.logos} style={{ gap: `calc(${12 + spacing * 0.42} * var(--px))` }}>
      {MARKS.map(d => (
        <svg key={d} viewBox="0 0 24 24" aria-hidden="true">
          <path d={d} fillRule="evenodd" />
        </svg>
      ))}
    </div>
  );
}

const PLACES = [
  { name: "Old streets", photo: "street" },
  { name: "Slow boats", photo: "boat" },
  { name: "Gardens", photo: "flowers" },
];

/**
 * Every component in the editor's palette: what it starts out as, what can be changed about it,
 * and how to draw it. `fields` are [property, control, label].
 */
export const COMPONENTS = {
  Hero: {
    starts: { heading: "Go somewhere new", photo: 2, shade: 50, align: 0 },
    fields: [
      ["heading", "text", "Heading", 22],
      ["photo", "heroPhoto", "Photo"],
      ["shade", "percent", "Shade"],
      ["align", "align", "Align"],
    ],
    draw: props => (
      <div className={styles.hero}>
        <Hero {...props} width={860} />
      </div>
    ),
  },
  "Image + text": {
    starts: { heading: "A slow boat to lunch", photo: 0, side: 0 },
    fields: [
      ["heading", "text", "Heading", 40],
      ["photo", "placePhoto", "Photo"],
      ["side", "side", "Photo side"],
    ],
    draw: props => <ImageText {...props} />,
  },
  Cards: {
    starts: { heading: "Places we’d go back to", columns: 1 },
    fields: [
      ["heading", "text", "Heading", 40],
      ["columns", "columns", "Cards"],
    ],
    draw: ({ heading, columns }) => (
      <div className={styles.cards}>
        <Gallery title={heading} items={PLACES.slice(0, columns + 2)} />
      </div>
    ),
  },
  Quote: {
    starts: { heading: "We missed the last boat, so we stayed another night.", align: 1 },
    fields: [
      ["heading", "text", "Quote", 90],
      ["align", "align", "Align"],
    ],
    draw: props => <Quote {...props} />,
  },
  Callout: {
    starts: { heading: "Where to next?", colour: 0 },
    fields: [
      ["heading", "text", "Heading", 30],
      ["colour", "colour", "Colour"],
    ],
    draw: props => <Callout {...props} />,
  },
  "Logo band": {
    starts: { spacing: 50 },
    fields: [["spacing", "percent", "Spacing"]],
    draw: props => <LogoBand {...props} />,
  },
};

export { HERO_PHOTOS };
