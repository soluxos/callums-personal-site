import styles from "./Halcyon.module.css";

/*
 * Halcyon, the demo site in EvenUI's screenshots, rebuilt with the same kinds of mistake in it. They
 * are real ones: the stylesheet has a 22px padding beside two of 24px, a button at #2463eb, and so on.
 */

/** Every issue on the home page. `at` finds the element, and `css` is what to paste. */
export const ISSUES = [
  {
    id: "spacing",
    level: "high",
    category: "spacing",
    title: "22px spacing is off the 4px grid",
    text: "Used as padding on 1 element. Every other card uses 24px.",
    from: "22px",
    to: "24px",
    note: "2px away",
    css: "padding: 24px;",
    tag: "article.card · padding: 22px",
    element: 'article.card "Insights"',
    path: "section.features › div.grid",
    values: [["padding", "22px"]],
    side: "right",
  },
  {
    id: "colour",
    level: "high",
    category: "colour",
    title: "#2463eb is a near-duplicate of #2563eb",
    text: "Used as background, border on 1 element. It is visually almost identical to #2563eb.",
    from: "#2463eb",
    to: "#2563eb",
    swatch: "#2463eb",
    swatches: ["#2463eb", "#2563eb"],
    token: "var(--brand)",
    note: "ΔE 0.1",
    css: "background-color: var(--brand);\nborder-color: var(--brand);",
    tag: "a.btn.primary · #2463eb",
    element: 'a.btn.primary "Start free"',
    path: "section.hero › div.ctas",
    values: [
      ["background-color", "#2463eb"],
      ["border-color", "#2463eb"],
    ],
  },
  {
    id: "contrast",
    level: "high",
    category: "colour",
    title: "#94a3b8 on #ffffff is hard to read (2.5:1)",
    text: "Used as text on 1 element. It needs a contrast of 4.5:1.",
    from: "#94a3b8",
    to: "#64748b",
    swatch: "#94a3b8",
    swatches: ["#94a3b8", "#64748b"],
    token: "var(--muted)",
    note: "4.8:1",
    css: "color: var(--muted);",
    tag: "p.note · color: #94a3b8",
    element: "p.note",
    path: "section.hero",
    values: [["color", "#94a3b8"]],
    side: "middle",
  },
  {
    id: "radius",
    level: "high",
    category: "radius",
    title: "Radius 7px is 1px off the common 8px",
    text: "Used on 1 element. Every other button uses 8px.",
    from: "7px",
    to: "8px",
    note: "1px away",
    css: "border-radius: 8px;",
    tag: "a.btn · border-radius: 7px",
    element: 'a.btn "Book a demo"',
    path: "section.hero › div.ctas",
    values: [["border-radius", "7px"]],
    side: "middle",
  },
  {
    id: "section",
    level: "medium",
    category: "spacing",
    title: "52px spacing is 4px off the common 48px",
    text: "Used as padding on 1 element. The sections either side use 48px.",
    from: "52px",
    to: "48px",
    note: "4px away",
    css: "padding-block: 48px;",
    tag: "section.logos · padding: 52px",
    element: "section.logos",
    path: "main",
    values: [["padding-block", "52px"]],
    side: "across",
  },
  {
    id: "gap",
    level: "medium",
    category: "spacing",
    title: "18px spacing is off the 4px grid",
    text: "Used as a gap on 1 element. The other grid uses 16px.",
    from: "18px",
    to: "16px",
    note: "2px away",
    css: "gap: 16px;",
    tag: "div.plans · gap: 18px",
    element: "div.plans",
    path: "section.pricing",
    values: [["gap", "18px"]],
    side: "middle",
  },
  {
    id: "once",
    level: "low",
    category: "spacing",
    title: "96px spacing is used only once",
    text: "Used as padding on 1 element, and nowhere else on the page.",
    tag: "section.pricing · padding-bottom: 96px",
    element: "section.pricing",
    path: "main",
    values: [["padding-bottom", "96px"]],
    side: "across",
  },
];

const BOARD = [
  [
    "Next",
    ["Onboarding checklist", "Design · Mia"],
    ["SSO for the Team plan", "Engineering · Sam"],
  ],
  [
    "In progress",
    ["Billing migration", "Engineering · Priya"],
    ["Mobile board view", "Design · Leo"],
  ],
  ["Shipped", ["Release notes, written for you", "Product · Ana"]],
];

const FEATURES = [
  ["Roadmaps", "Drag ideas onto a timeline everyone can read, and see what moved."],
  ["Cycles", "Two-week cycles with scope, owners and a gentle nudge when things slip."],
  ["Insights", "Cycle time, throughput and the work that keeps coming back."],
];

const PLANS = [
  ["Starter", "$0", "up to 10 people"],
  ["Pro", "$12", "per person per month"],
  ["Team", "$24", "per person per month"],
];

export function Nav() {
  return (
    <div className={styles.nav}>
      <i className={styles.logo} />
      <b>Halcyon</b>
      <div>
        <span>Product</span>
        <span>Pricing</span>
        <span>Customers</span>
        <span>Docs</span>
      </div>
      <span className={styles.btn}>Sign in</span>
      <span className={styles.btn} data-primary>
        Start free
      </span>
    </div>
  );
}

/**
 * The home page. `device` is how wide it's laid out: "tablet", "mobile", "desktop", "laptop", or
 * "auto" to follow the card. `mark` draws whatever belongs over the element with an issue.
 */
export function Home({ device = "auto", mark = () => null }) {
  return (
    <div className={styles.page} data-device={device}>
      <Nav />
      <div className={styles.hero}>
        <span className={styles.pill}>New · Roadmaps that write themselves</span>
        <h5>Plan, ship and learn together.</h5>
        <p>
          Halcyon keeps product, design and engineering on one calm board, from the first idea to
          the release notes.
        </p>
        <div className={styles.ctas}>
          <span className={styles.btn} data-primary="off">
            Start free
            {mark("colour")}
          </span>
          <span className={styles.btn} data-round="off">
            Book a demo
            {mark("radius")}
          </span>
        </div>
        <small>
          Free for teams of up to 10. No credit card needed.
          {mark("contrast")}
        </small>
        <Board />
      </div>
      <>
        <div className={styles.logos}>
          <span>Trusted by 4,000 product teams</span>
          <div>
            <b>Northwind</b>
            <b>Lumen</b>
            <b>Acme</b>
            <b>Globex</b>
            <b>Initech</b>
          </div>
          {mark("section")}
        </div>
        <div className={styles.section}>
          <h6>Everything in one calm place</h6>
          <p>
            Stop stitching tools together. Halcyon brings plans, work and results into one view.
          </p>
          <div className={styles.features}>
            {FEATURES.map(([title, text]) => (
              <div key={title} className={styles.card} data-off={title === "Insights" || undefined}>
                <i />
                <b>{title}</b>
                <p>{text}</p>
                {title === "Insights" ? mark("spacing") : null}
              </div>
            ))}
          </div>
        </div>
        <div className={styles.section} data-last>
          <h6>Simple pricing</h6>
          <p>Start free. Upgrade when your team grows.</p>
          <div className={styles.plans}>
            {PLANS.map(plan => (
              <Plan key={plan[0]} plan={plan} />
            ))}
            {mark("gap")}
          </div>
          {mark("once")}
        </div>
      </>
    </div>
  );
}

export function Board() {
  return (
    <div className={styles.board}>
      <header>
        <i />
        <i />
        <i />
      </header>
      <aside>
        <span>Roadmap</span>
        <span>Inbox</span>
        <span>Cycles</span>
        <span>Releases</span>
        <span>Insights</span>
      </aside>
      <div>
        {BOARD.map(([title, ...items]) => (
          <div key={title}>
            <span>{title}</span>
            {items.map(([name, who]) => (
              <div key={name}>
                {name}
                <small>{who}</small>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Plan({ plan: [name, price, per] }) {
  return (
    <div className={styles.card} data-plan={name}>
      <b>
        {name}
        {name === "Pro" ? <em>Popular</em> : null}
      </b>
      <strong>{price}</strong>
      <small>{per}</small>
    </div>
  );
}
