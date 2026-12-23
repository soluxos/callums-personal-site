import styles from "./pages.module.css";
import Photo from "./Photo";

/*
 * Two pages to measure, which keep to rules that no fixed grid would guess. They are drawn in their
 * own pixels (--k is one of them), so every gap listed is really there. `at` is where a gap starts, and
 * `down` marks the ones that run down the page. `own` is the rule a page keeps to, and `odd` is the
 * one value that breaks it.
 */

const At = ({ x, y, w, h, as: As = "div", className = "", ...props }) => (
  <As
    className={`${styles.at} ${className}`}
    style={{ "--x": x, "--y": y, "--w": w, "--h": h }}
    {...props}
  />
);

const TRACKS = [
  ["Harbour, 6am", "Live", "marina", 162, 73],
  ["Before the rain", "New", "sky", 216, 78],
  ["Under the bridge", "Live", "hollow", 272, 90],
  ["Long grass", "Live", "lane", 326, 57],
  ["Late ferry", "New", "boat", 380, 54],
  ["Market day", "Live", "street", 434, 60],
];

function Sounds() {
  return (
    <div className={styles.sounds}>
      <At x={30} y={36} w={84} h={84} className={styles.cover}>
        <Photo name="sunset" width={250} position="35% 50%" />
      </At>
      <At x={138} y={37} w={122} h={13} as="small">
        Field recordings
      </At>
      <At x={138} y={52} w={122} h={24} as="h5">
        Quiet places
      </At>
      <At x={138} y={90} w={30} h={30} className={styles.play}>
        <svg viewBox="0 0 30 30" aria-hidden="true">
          <path d="M12 9.6v10.8c0 .5.5.8.9.5l8.3-5.4c.4-.2.4-.8 0-1l-8.3-5.4c-.4-.3-.9 0-.9.5z" />
        </svg>
      </At>
      {TRACKS.map(([name, tag, photo, y, w], index) => (
        <div key={name}>
          <At x={30} y={y} w={36} h={36} className={styles.cover}>
            <Photo name={photo} width={90} />
          </At>
          <At x={78} y={y} w={w} h={36} as="b">
            {name}
          </At>
          <At x={78 + w + 6} y={y + 11} w={30} h={14} as="em">
            {tag}
          </At>
          <At x={226} y={y} w={30} h={36} as="span">
            {["4:12", "7:30", "5:48", "3:20", "6:06", "2:54"][index]}
          </At>
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  ["Slap the mint, gently", 190],
  ["Fill the glass with ice", 222],
  ["Pour, then top with soda", 255],
];

function Recipe() {
  return (
    <div className={styles.recipe}>
      <At x={20} y={20} w={112} h={150} className={styles.glass}>
        <Photo name="spritz" width={280} />
      </At>
      <At x={146} y={22} w={120} h={24} as="h5">
        Mint spritz
      </At>
      <At x={146} y={56} w={120} h={12} as="small">
        Serves 2 · 5 minutes
      </At>
      <At x={146} y={82} w={118} h={45} as="p">
        Cold, sharp and mostly mint. For the first warm evening.
      </At>
      <At x={146} y={150} w={38} h={20} as="em">
        Easy
      </At>
      <At x={188} y={150} w={38} h={20} as="em">
        Cold
      </At>
      {STEPS.map(([text, y], index) => (
        <div key={text}>
          <At x={20} y={y} w={22} h={22} as="i">
            {index + 1}
          </At>
          <At x={48} y={y} w={200} h={22} as="b">
            {text}
          </At>
        </div>
      ))}
      <At x={20} y={309} w={240} h={1} className={styles.rule} />
      <At x={20} y={323} w={240} h={14} as="small">
        Good with salted almonds
      </At>
      <At x={20} y={357} w={240} h={160} className={styles.glass}>
        <Photo name="drinks" width={480} />
      </At>
    </div>
  );
}

export const PAGES = [
  {
    address: "localhost:3000",
    Page: Sounds,
    ink: "#ffffff",
    own: 6,
    odd: { from: 20, to: 18, box: [30, 272, 230, 36], tag: "li.track · margin-top: 20px" },
    gaps: [
      { value: 6, at: [156, 234] },
      { value: 12, at: [66, 180] },
      { value: 18, at: [48, 198], down: true },
      { value: 20, at: [48, 252], down: true },
      { value: 24, at: [114, 64] },
      { value: 30, at: [0, 78] },
      { value: 36, at: [72, 0], down: true },
      { value: 42, at: [48, 120], down: true },
    ],
  },
  {
    address: "spritz.html",
    Page: Recipe,
    ink: "#17281d",
    own: [4, 6, 10, 14, 20],
    odd: { from: 11, to: 10, box: [20, 255, 226, 22], tag: "li.step · margin-top: 11px" },
    gaps: [
      { value: 4, at: [184, 160] },
      { value: 6, at: [42, 201] },
      { value: 10, at: [160, 46], down: true },
      { value: 11, at: [31, 244], down: true },
      { value: 14, at: [132, 34] },
      { value: 20, at: [0, 95] },
    ],
  },
];
