import { Icon } from "./icons";
import styles from "./product.module.css";

/**
 * The products as they were: each with its own idea of what a navigation is. These stand in for the
 * real ones. What they hold is what ended up in Source.
 */
export const PRODUCTS = {
  hosting: {
    name: "Hosting",
    kind: "side",
    items: [
      { label: "Codebases", icon: "codebases" },
      { label: "Security and CDN", icon: "cloud" },
      { label: "Users", icon: "users" },
    ],
  },
  building: {
    name: "Site building",
    kind: "tabs",
    items: [
      { label: "Sites", icon: "sites" },
      { label: "Users", icon: "users" },
    ],
  },
  dam: {
    name: "DAM",
    kind: "rail",
    items: [
      { label: "Assets", icon: "assets" },
      { label: "Portals", icon: "folder" },
      { label: "Workflow", icon: "branch" },
      { label: "Users", icon: "users" },
    ],
  },
  governance: {
    name: "Web Governance",
    kind: "bar",
    items: [
      { label: "Insights", icon: "insights" },
      { label: "Compliance", icon: "governance" },
      { label: "Users", icon: "users" },
    ],
  },
};

const MARKS = {
  hosting: <path d="M4 5h12v4H4zM4 11h12v4H4z" />,
  building: <path d="M3 3h6v14H3zM11 3h6v6h-6zM11 11h6v6h-6z" />,
  dam: <path d="M10 2l8 8-8 8-8-8z" />,
  governance: (
    <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z" />
  ),
};

export function ProductMark({ product }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      {MARKS[product]}
    </svg>
  );
}

/** The product's own navigation. */
export function ProductNav({ product }) {
  const { name, kind, items } = PRODUCTS[product];
  return (
    <div className={styles.nav} data-product={product} data-kind={kind}>
      <header>
        <ProductMark product={product} />
        <b>{name}</b>
      </header>
      <ul>
        {items.map(({ label, icon }, index) => (
          <li key={label} data-active={index === 0 || undefined}>
            <Icon name={icon} size={kind === "rail" ? 18 : 15} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
