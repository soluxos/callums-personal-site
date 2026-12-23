import styles from "./pages.module.css";

/*
 * Three pages to measure: a live site, a local server and a single file. They are drawn in their own
 * pixels (--k is one of them), so every gap listed is really there. `at` is where a gap starts, and
 * `down` marks the ones that run down the page. `tries` ends with the rule the page keeps to,
 * and `lift` scrolls it a little where there's less room.
 */

const At = ({ x, y, w, h, as: As = "div", className = "", ...props }) => (
  <As
    className={`${styles.at} ${className}`}
    style={{ "--x": x, "--y": y, "--w": w, "--h": h }}
    {...props}
  />
);

function Halcyon() {
  return (
    <div className={styles.halcyon}>
      <At x={24} y={40} w={232} h={22} as="h5">
        Everything in one calm place
      </At>
      <At x={24} y={74} w={232} h={14} as="p">
        Plans, work and results in one view.
      </At>
      <At x={24} y={120} w={138} h={92} className={styles.card} />
      <At x={46} y={142} w={28} h={28} className={styles.icon} />
      <At x={82} y={142} w={70} h={14} as="b">
        Insights
      </At>
      <At x={82} y={160} w={76} h={10} as="small">
        Cycle time
      </At>
      <At x={46} y={182} w={94} h={6} className={styles.bone} />
      <At x={46} y={194} w={66} h={6} className={styles.bone} />
      <At x={178} y={120} w={138} h={92} className={styles.card} />
      <At x={202} y={144} w={28} h={28} className={styles.icon} />
      <At x={202} y={184} w={90} h={6} className={styles.bone} />
      <At x={202} y={196} w={60} h={6} className={styles.bone} />
      <At x={0} y={252} w={320} h={1} className={styles.rule} />
      <At x={24} y={292} w={232} h={22} as="h5">
        Simple pricing
      </At>
      <At x={24} y={326} w={232} h={14} as="p">
        Start free. Upgrade when you grow.
      </At>
      <At x={24} y={372} w={138} h={92} className={styles.card} />
      <At x={178} y={372} w={138} h={92} className={styles.card} />
    </div>
  );
}

const PEOPLE = [
  ["Priya", "Owner", 80, "#7dd3a8"],
  ["Sam", "Editor", 122, "#e8b86d"],
  ["Leo", "Editor", 166, "#9db2f5"],
];

function Members() {
  return (
    <div className={styles.members}>
      <At x={30} y={36} w={120} h={20} as="h5">
        Members
      </At>
      <At x={148} y={36} w={42} h={20} className={styles.invite}>
        Invite
      </At>
      {PEOPLE.map(([name, role, y, colour]) => (
        <div key={name}>
          <At x={30} y={y} w={24} h={24} className={styles.avatar}>
            <i style={{ background: colour }}>{name[0]}</i>
          </At>
          <At x={66} y={y} w={32} h={24} as="b">
            {name}
          </At>
          <At x={104} y={y + 4} w={42} h={16} as="small">
            {role}
          </At>
        </div>
      ))}
      <At x={30} y={208} w={160} h={24} className={styles.field} />
      <At x={30} y={268} w={120} h={20} as="h5">
        Teams
      </At>
      {[312, 354, 396].map(y => (
        <div key={y}>
          <At x={30} y={y} w={24} h={24} className={styles.team} />
          <At x={66} y={y + 9} w={y === 354 ? 88 : 62} h={6} className={styles.bone} />
        </div>
      ))}
      <At x={232} y={36} w={80} h={420} className={styles.panel} />
      <At x={250} y={54} w={60} h={12} as="b">
        Roles
      </At>
      <At x={250} y={84} w={60} h={6} className={styles.bone} />
      <At x={250} y={102} w={60} h={6} className={styles.bone} />
      <At x={250} y={120} w={60} h={6} className={styles.bone} />
    </div>
  );
}

function Recipe() {
  return (
    <div className={styles.recipe}>
      <At x={20} y={20} w={96} h={104} className={styles.dish}>
        <i />
      </At>
      <At x={130} y={24} w={140} h={20} as="h5">
        Tomato soup
      </At>
      <At x={130} y={50} w={140} h={12} as="small">
        Serves 4 · 35 minutes
      </At>
      <At x={130} y={72} w={132} h={26} as="p">
        Roast everything on one tray, then blend.
      </At>
      <At x={130} y={106} w={40} h={18} as="em">
        Easy
      </At>
      <At x={174} y={106} w={48} h={18} as="em">
        Vegan
      </At>
      {[
        ["1", "Halve the tomatoes", 144],
        ["2", "Roast for 25 minutes", 174],
        ["3", "Blend until smooth", 205],
      ].map(([number, text, y]) => (
        <div key={number}>
          <At x={20} y={y} w={20} h={20} as="i">
            {number}
          </At>
          <At x={50} y={y} w={200} h={20} as="b">
            {text}
          </At>
        </div>
      ))}
      <At x={20} y={245} w={240} h={1} className={styles.rule} />
      <At x={20} y={265} w={200} h={20} as="h5">
        To serve
      </At>
      <At x={20} y={291} w={236} h={27} as="p">
        A spoon of yoghurt and plenty of black pepper. Toast on the side.
      </At>
      <At x={20} y={338} w={240} h={120} className={styles.dish} />
    </div>
  );
}

export const PAGES = [
  {
    address: "halcyon.app",
    Page: Halcyon,
    lift: 34,
    tries: [12, 8, 4],
    odd: { from: 22, to: 24, box: [24, 120, 138, 92], tag: "article.card · padding: 22px" },
    gaps: [
      { value: 4, at: [96, 156], down: true },
      { value: 8, at: [74, 156] },
      { value: 12, at: [140, 62], down: true },
      { value: 16, at: [162, 166] },
      { value: 22, at: [24, 156] },
      { value: 24, at: [0, 51] },
      { value: 32, at: [140, 88], down: true },
      { value: 40, at: [140, 0], down: true },
    ],
  },
  {
    address: "localhost:3000",
    Page: Members,
    lift: 6,
    tries: [12, 8, 6],
    odd: { from: 20, to: 18, box: [30, 166, 160, 24], tag: "li.member · margin-top: 20px" },
    gaps: [
      { value: 6, at: [98, 92] },
      { value: 12, at: [54, 92] },
      { value: 18, at: [42, 104], down: true },
      { value: 20, at: [42, 146], down: true },
      { value: 24, at: [42, 56], down: true },
      { value: 30, at: [0, 134] },
      { value: 36, at: [80, 0], down: true },
      { value: 42, at: [190, 46] },
    ],
  },
  {
    address: "page.html",
    Page: Recipe,
    lift: 41,
    tries: [12, 4, [4, 6, 10, 14, 20]],
    odd: { from: 11, to: 10, box: [20, 205, 230, 20], tag: "li.step · margin-top: 11px" },
    gaps: [
      { value: 4, at: [170, 115] },
      { value: 6, at: [160, 44], down: true },
      { value: 10, at: [40, 154] },
      { value: 11, at: [30, 194], down: true },
      { value: 14, at: [116, 85] },
      { value: 20, at: [0, 72] },
    ],
  },
];
