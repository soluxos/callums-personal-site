import { IconButton, Tile } from "../ui";
import Photo from "./Photo";
import styles from "./prospects.module.css";
import { prospectFonts } from "./siteFonts";

const foot = { is: "foot", h: 56 };

/*
 * Three invented prospects, and the three pages each of them gets. A page is 320 by 540 of its own
 * pixels: a header of 44, then four sections that fill the rest.
 */
export const PROSPECTS = [
  {
    brand: "northfold",
    name: "Northfold",
    nav: ["Projects", "Studio"],
    pages: [
      [
        { is: "cover", h: 240, photo: "tower", title: "Offices, schools and homes" },
        { is: "words", h: 78, text: "We’re a small architecture practice in Bristol." },
        {
          is: "grid",
          h: 122,
          items: [
            ["facade", "Wharf Street"],
            ["city", "Corn Exchange"],
          ],
        },
        foot,
      ],
      [
        { is: "words", h: 72, title: "Projects" },
        {
          is: "rows",
          h: 228,
          items: [
            ["Wharf Street", "Offices", "facade"],
            ["Corn Exchange", "Offices", "city"],
            ["Orchard Terrace", "Homes", "terrace"],
            ["Mill Lane", "Homes", "brick"],
          ],
        },
        { is: "cover", h: 140, photo: "terrace" },
        foot,
      ],
      [
        { is: "cover", h: 176, photo: "brick" },
        {
          is: "words",
          h: 124,
          title: "Studio",
          text: "There are nine of us in an old printworks.",
        },
        { is: "band", h: 140, title: "Come and see us", text: "14 Wharf Street, Bristol" },
        foot,
      ],
    ],
  },
  {
    brand: "nursery",
    name: "Hollow Nursery",
    nav: ["Plants", "Visit"],
    pages: [
      [
        { is: "cover", h: 218, photo: "rhododendron", title: "We grow everything we sell" },
        {
          is: "grid",
          h: 152,
          items: [
            ["lily", "Lilies"],
            ["azalea", "Azaleas"],
            ["hollow", "Climbers"],
          ],
        },
        { is: "band", h: 70, text: "We’re closed on Mondays" },
        foot,
      ],
      [
        { is: "words", h: 100, title: "For the shade", text: "These all grow well under trees." },
        {
          is: "grid",
          h: 170,
          items: [
            ["hollow", "Ivy"],
            ["rhododendron", "Rhododendron"],
          ],
        },
        {
          is: "grid",
          h: 170,
          items: [
            ["azalea", "Azalea"],
            ["lily", "Lily"],
          ],
        },
        foot,
      ],
      [
        { is: "cover", h: 212, photo: "hollow", title: "Visit" },
        {
          is: "rows",
          h: 158,
          items: [
            ["Tuesday to Friday", "9 to 5"],
            ["Saturday", "9 to 6"],
            ["Sunday", "10 to 4"],
          ],
        },
        { is: "band", h: 70, text: "Dogs are welcome" },
        foot,
      ],
    ],
  },
  {
    brand: "farm",
    name: "Marsh Farm",
    nav: ["Shop", "Stay"],
    pages: [
      [
        { is: "band", h: 132, title: "Visit the farm, or stay the night" },
        { is: "cover", h: 196, photo: "cows" },
        {
          is: "grid",
          h: 112,
          items: [
            ["field", "Stay"],
            ["lane", "Walk"],
          ],
        },
        foot,
      ],
      [
        { is: "words", h: 104, title: "The shop", text: "We close when it’s all gone." },
        {
          is: "rows",
          h: 192,
          items: [
            ["Whole milk", "£1.80"],
            ["Butter", "£3.20"],
            ["Farmhouse Cheddar", "£6.50"],
            ["Yoghurt", "£2.40"],
          ],
        },
        { is: "cover", h: 144, photo: "lane" },
        foot,
      ],
      [
        { is: "cover", h: 232, photo: "field", title: "Sleep in the field" },
        { is: "words", h: 82, text: "We have three pitches and a hut, and there’s a hot shower." },
        {
          is: "grid",
          h: 126,
          items: [
            ["marsh", "Pitches"],
            ["sky", "The hut"],
          ],
        },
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
          <Photo name={photo} width={400} />
          {words}
        </>
      );
    case "grid":
      return items.map(([picture, label]) => (
        <figure key={label}>
          <div>
            <Photo name={picture} width={200} />
          </div>
          <figcaption>{label}</figcaption>
        </figure>
      ));
    case "rows":
      return items.map(([label, detail, picture]) => (
        <div key={label} className={styles.line}>
          {picture ? (
            <i>
              <Photo name={picture} width={80} />
            </i>
          ) : null}
          <b>{label}</b>
          <span>{detail}</span>
        </div>
      ));
    case "foot":
      return <b>{name}</b>;
    default:
      return words;
  }
}

/**
 * One page of a prospect's site. `down` is how many of its sections have been put on it, and `live`
 * is whether that's happening now.
 */
export function ProspectPage({ prospect, page, down, live }) {
  const { brand, name, nav, pages } = prospect;
  return (
    <article
      className={`${styles.page} ${prospectFonts}`}
      data-brand={brand}
      data-begun={down > 0 || undefined}
    >
      <span className={styles.empty}>
        <IconButton icon="plus" label="Elements" kind="primary" />
      </span>
      <header className={styles.header}>
        <b>{name}</b>
        {nav.map((item, index) => (
          <span key={item} data-here={index === page - 1 || undefined}>
            {item}
          </span>
        ))}
      </header>
      {pages[page].map((section, index) => (
        <section
          key={index}
          className={styles.section}
          data-is={section.is}
          data-down={index < down || undefined}
          data-fresh={(live && index < down && index >= down - 2) || undefined}
          style={{ "--h": section.h, "--count": section.items?.length }}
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
