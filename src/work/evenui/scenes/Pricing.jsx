import { Outline } from "../ui";
import styles from "./Pricing.module.css";

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    per: "up to 10 people",
    lines: ["Unlimited boards", "Community support"],
    action: "Get started",
  },
  {
    name: "Pro",
    price: "$12",
    per: "per person per month",
    lines: ["Everything in Starter", "Cycles and insights"],
    action: "Start a trial",
  },
  {
    name: "Team",
    price: "$24",
    per: "per person per month",
    lines: ["Everything in Pro", "SSO and audit log"],
    action: "Talk to sales",
  },
];

const TABLE = [
  ["Boards and roadmaps", "Unlimited", "Unlimited", "Unlimited"],
  ["Cycles", "", "Yes", "Yes"],
  ["Insights", "", "Yes", "Yes"],
  ["SSO and audit log", "", "", "Yes"],
  ["Support", "Community", "Email", "Priority"],
];

/**
 * The page the agent builds. `built` puts it together, `marked` shows what a scan of it found, and
 * `fixed` is how many of those have been dealt with, each showing as it is. Give it --frame-w, how
 * wide it's shown.
 */
export default function Pricing({ built, marked, fixed = 0 }) {
  const state = (order, last) => {
    if (fixed > order) return fixed === order + 1 ? "fixed" : undefined;
    if (!marked) return undefined;
    return last ? "selected" : "marked";
  };

  return (
    <div className={styles.page} data-built={built || undefined}>
      <header>
        <i />
        <b>Halcyon</b>
        <span>Product</span>
        <span>Pricing</span>
        <span>Customers</span>
        <span>Docs</span>
        <em>Start free</em>
      </header>
      <h3>Simple pricing that grows with you</h3>
      <p>Start free. Upgrade when your team grows.</p>
      <div className={styles.plans}>
        {PLANS.map(({ name, price, per, lines, action }, index) => (
          <article key={name}>
            <h4>{name}</h4>
            <strong data-fixed={fixed > 0 || undefined}>
              <span>{price}</span>
              <Outline level="high" number={index ? null : 1} state={state(0, !index)} />
            </strong>
            <small>{per}</small>
            {lines.map(line => (
              <p key={line}>{line}</p>
            ))}
            <div data-fixed={fixed > 1 || undefined}>
              {action}
              {index ? (
                <Outline
                  level={index === 1 ? "high" : "medium"}
                  number={index + 1}
                  state={state(index, true)}
                />
              ) : null}
            </div>
          </article>
        ))}
      </div>
      <div className={styles.table}>
        <h4>Compare plans</h4>
        {TABLE.map(([feature, ...plans]) => (
          <p key={feature}>
            <span>{feature}</span>
            {plans.map((plan, index) => (
              <span key={index}>{plan}</span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
