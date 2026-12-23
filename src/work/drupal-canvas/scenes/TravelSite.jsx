import Photo from "./Photo";
import styles from "./TravelSite.module.css";

/** Wander Together, the site being edited in the original Canvas designs. */
export function SiteHeader() {
  return (
    <div className={styles.header}>
      <span className={styles.logo}>Wander Together</span>
      <span>Destinations</span>
      <span>Planning</span>
      <span>Journal</span>
    </div>
  );
}

export const HERO_PHOTOS = ["sunset", "drinks", "marina"];

/** The hero component. Every photo up to `photo` is uncovered, so choosing the next one wipes it in. */
export function Hero({ photo, heading, caret, shade = 50, align = 0, width = 480 }) {
  return (
    <div className={styles.hero} style={{ "--shade": shade / 100, "--align": align / 2 }}>
      {HERO_PHOTOS.map((name, index) => (
        <div key={name} className={styles.photo} data-shown={index <= photo || undefined}>
          <div>
            <Photo name={name} width={width} priority={index === 0} />
          </div>
        </div>
      ))}
      <div className={styles.shade} />
      <p className={styles.heading}>
        <span>{heading}</span>
        {caret ? <i /> : null}
      </p>
    </div>
  );
}

export function Gallery({ title, items, large }) {
  return (
    <div className={styles.places} data-large={large || undefined}>
      <p>{title}</p>
      <div>
        {items.map(({ name, photo }) => (
          <figure key={photo}>
            <span>
              <Photo name={photo} width={large ? 220 : 140} />
            </span>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** The page under the hero. It is longer than most cards show, so tall cards still fill. */
export function Places() {
  return (
    <>
      <Gallery
        title="Places we’d go back to"
        items={[
          { name: "Old streets", photo: "street" },
          { name: "Slow boats", photo: "boat" },
          { name: "Gardens", photo: "flowers" },
        ]}
      />
      <Gallery
        large
        title="From the journal"
        items={[
          { name: "A week in the marina", photo: "marina" },
          { name: "Two drinks, no plans", photo: "drinks" },
        ]}
      />
    </>
  );
}

/** What each palette component makes, in miniature. */
export const MINIATURES = {
  Hero: <Photo name="sunset" />,
  "Image + text": (
    <span className={styles.miniSplit}>
      <span>
        <Photo name="boat" />
      </span>
      <b />
      <b />
      <b />
    </span>
  ),
  Cards: (
    <span className={styles.miniCards}>
      {["street", "marina", "flowers"].map(name => (
        <span key={name}>
          <Photo name={name} />
        </span>
      ))}
    </span>
  ),
  Quote: (
    <span className={styles.miniQuote}>
      <em>&ldquo;</em>
      <b />
      <b />
    </span>
  ),
  Callout: (
    <span className={styles.miniCallout}>
      <b />
      <b />
    </span>
  ),
  "Logo band": (
    <span className={styles.miniLogos}>
      <b />
      <b />
      <b />
      <b />
    </span>
  ),
};
