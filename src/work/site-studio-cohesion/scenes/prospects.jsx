import { Tile } from "../ui";
import Photo from "./Photo";
import { prospectFonts } from "./siteFonts";
import styles from "./prospects.module.css";

/** A page's own size, in site pixels (--u). */
export const PAGE = { width: 600, height: 1000 };

const foot = { is: "foot", h: 104 };

/*
 * Three invented prospects and the four pages each of them gets. A page is a list of sections that
 * add up to its height, less the 60 its header takes.
 */
export const PROSPECTS = [
  {
    brand: "northfold",
    name: "Northfold",
    nav: ["Projects", "Studio", "Contact"],
    pages: [
      [
        { is: "cover", h: 440, photo: "tower", title: "Offices, schools and homes" },
        { is: "words", h: 146, text: "We’re a small practice in Bristol, designing for light." },
        {
          is: "grid",
          h: 250,
          items: [
            ["facade", "Wharf Street"],
            ["city", "Corn Exchange"],
          ],
        },
        foot,
      ],
      [
        { is: "words", h: 146, title: "Projects" },
        {
          is: "rows",
          h: 340,
          items: [
            ["Wharf Street", "Offices", "facade"],
            ["Corn Exchange", "Offices", "city"],
            ["Orchard Terrace", "Homes", "terrace"],
            ["Mill Lane", "Homes", "brick"],
          ],
        },
        { is: "cover", h: 350, photo: "terrace" },
        foot,
      ],
      [
        { is: "cover", h: 330, photo: "brick" },
        { is: "words", h: 256, title: "Studio", text: "Nine of us, in an old printworks." },
        {
          is: "grid",
          h: 250,
          items: [
            ["terrace", "Models"],
            ["facade", "Drawings"],
          ],
        },
        foot,
      ],
      [
        { is: "band", h: 420, title: "Come and see us", text: "14 Wharf Street, Bristol" },
        { is: "cover", h: 416, photo: "city" },
        foot,
      ],
    ],
  },
  {
    brand: "nursery",
    name: "Hollow Nursery",
    nav: ["Plants", "Visit", "Advice"],
    pages: [
      [
        { is: "cover", h: 400, photo: "rhododendron", title: "Grown here, sold here" },
        {
          is: "grid",
          h: 290,
          items: [
            ["lily", "Lilies"],
            ["azalea", "Azaleas"],
            ["hollow", "Climbers"],
          ],
        },
        { is: "band", h: 146, text: "Open every day but Monday" },
        foot,
      ],
      [
        { is: "words", h: 176, title: "Plants for shade", text: "Happy under trees and by walls." },
        {
          is: "grid",
          h: 330,
          items: [
            ["hollow", "Ivy"],
            ["rhododendron", "Rhododendron"],
          ],
        },
        {
          is: "grid",
          h: 330,
          items: [
            ["azalea", "Azalea"],
            ["lily", "Lily"],
          ],
        },
        foot,
      ],
      [
        { is: "cover", h: 380, photo: "hollow", title: "Visit" },
        {
          is: "rows",
          h: 310,
          items: [
            ["Tuesday to Friday", "9 to 5"],
            ["Saturday", "9 to 6"],
            ["Sunday", "10 to 4"],
          ],
        },
        { is: "band", h: 146, text: "Dogs are welcome" },
        foot,
      ],
      [
        { is: "band", h: 250, title: "Ask us anything" },
        { is: "words", h: 236, title: "When to prune", text: "After it flowers, and not before." },
        { is: "cover", h: 350, photo: "azalea" },
        foot,
      ],
    ],
  },
  {
    brand: "farm",
    name: "Marsh Farm",
    nav: ["Shop", "Stay", "Walks"],
    pages: [
      [
        { is: "band", h: 226, title: "Milk, meadows and a place to stay" },
        { is: "cover", h: 390, photo: "cows" },
        {
          is: "grid",
          h: 220,
          items: [
            ["field", "Stay"],
            ["lane", "Walk"],
          ],
        },
        foot,
      ],
      [
        { is: "words", h: 170, title: "The shop", text: "Open until it’s all gone." },
        {
          is: "rows",
          h: 356,
          items: [
            ["Whole milk", "£1.80"],
            ["Butter", "£3.20"],
            ["Farmhouse Cheddar", "£6.50"],
            ["Yoghurt", "£2.40"],
          ],
        },
        { is: "cover", h: 310, photo: "sky" },
        foot,
      ],
      [
        { is: "cover", h: 430, photo: "field", title: "Sleep in the field" },
        { is: "words", h: 176, text: "Three pitches, one hut and a good hot shower." },
        {
          is: "grid",
          h: 230,
          items: [
            ["marsh", "Pitches"],
            ["sky", "The hut"],
          ],
        },
        foot,
      ],
      [
        { is: "cover", h: 360, photo: "marsh", title: "Walks" },
        {
          is: "rows",
          h: 296,
          items: [
            ["River loop", "2 miles"],
            ["Marsh and back", "4 miles"],
            ["The long way", "7 miles"],
          ],
        },
        { is: "cover", h: 180, photo: "lane" },
        foot,
      ],
    ],
  },
];

function Section({ is, title, text, photo, items, name }) {
  const words =
    title || text ? (
      <div className={styles.text}>
        {title ? <h4>{title}</h4> : null}
        {text ? <p>{text}</p> : null}
      </div>
    ) : null;
  switch (is) {
    case "cover":
      return (
        <>
          <Photo name={photo} width={620} />
          {words}
        </>
      );
    case "grid":
      return items.map(([name, label]) => (
        <figure key={label}>
          <div>
            <Photo name={name} width={300} />
          </div>
          <figcaption>{label}</figcaption>
        </figure>
      ));
    case "rows":
      return items.map(([label, detail, picture]) => (
        <div key={label} className={styles.line}>
          {picture ? (
            <i>
              <Photo name={picture} width={90} />
            </i>
          ) : null}
          <b>{label}</b>
          <span>{detail}</span>
        </div>
      ));
    case "foot":
      return (
        <>
          <b>{name}</b>
          <span>Made in Site Studio</span>
        </>
      );
    default:
      return words;
  }
}

/** One page of a prospect's site. `down` is how many of its sections have been put on it. */
export function ProspectPage({ prospect, page, down }) {
  const { brand, name, nav, pages } = prospect;
  return (
    <article className={`${styles.page} ${prospectFonts}`} data-brand={brand}>
      <header className={styles.header} data-down={down > 0 || undefined}>
        <b>{name}</b>
        {nav.map(item => (
          <span key={item}>{item}</span>
        ))}
      </header>
      {pages[page].map((section, index) => (
        <section
          key={index}
          className={styles.section}
          data-is={section.is}
          data-down={index < down || undefined}
          style={{ "--h": section.h, "--i": index, "--count": section.items?.length }}
        >
          <div className={styles.inside}>
            <Section {...section} name={name} />
          </div>
          <span className={styles.placed}>
            <Tile type={section.is === "grid" ? "row" : "container"} />
          </span>
        </section>
      ))}
    </article>
  );
}
