"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import { Icon, PRODUCTS, ProductMark, SideNav, SourceUI, TopBar, findSection, stack } from "../ui";
import { Page } from "./pages";
import styles from "./Together.module.css";

const STEPS = [
  ["part", 1000],
  ["apart", 1500],
  ["fold", 1650],
  ["one", 2800],
];

const OPEN = "administration";
const { rows } = stack(OPEN);

// Where everything in the old menus ended up. A page is in the section that's open.
const PLACES = {
  "hosting/Codebases": { section: "codebases" },
  "hosting/Security and CDN": { page: "Security and CDN" },
  "building/Sites": { section: "sites" },
  "dam/Assets": { section: "assets" },
  "dam/Portals": { section: "assets", extra: true },
  "dam/Workflow": { section: "assets", extra: true },
  "governance/Insights": { section: "insights" },
  "governance/Compliance": { page: "Compliance" },
};
const USERS = { page: "Users and teams" };

/** How far down the navigation somewhere is, in design pixels. */
const depth = ({ section, page }) =>
  section
    ? 52 + rows[section].y
    : 52 + rows[OPEN].y + 40 + findSection(OPEN).pages.indexOf(page) * 36;

const MENUS = Object.entries(PRODUCTS).map(([product, { name, items }], column) => ({
  product,
  name,
  column,
  items: items.map((item, row) => {
    const place = PLACES[`${product}/${item.label}`] ?? USERS;
    return {
      ...item,
      row,
      place,
      name: place.page ?? findSection(place.section).label,
      to: depth(place),
      order: column * 1.6 + row,
    };
  }),
}));

/**
 * Four products, four menus, and a list of users in every one. Everything in them has a place in
 * Source's navigation, so that's where it goes.
 */
export default function Together({ mode }) {
  const { step } = useLoop(STEPS, { mode, rest: "one" });
  return (
    <Stage mode={mode}>
      <SourceUI className={styles.scene} data-step={step}>
        <div className={styles.window}>
          <SideNav section={OPEN} page={USERS.page} />
          <TopBar className={styles.top} section="Administration" page={USERS.page} />
          <div className={styles.page}>
            <Page section={OPEN} page={USERS.page} />
          </div>
        </div>

        {MENUS.map(({ product, name, column, items }) => (
          <div
            key={product}
            className={styles.menu}
            data-product={product}
            style={{
              "--column": column,
              "--pair": column % 2,
              "--line": Math.floor(column / 2),
              "--rows": items.length,
            }}
          >
            <div className={styles.plate}>
              <ProductMark product={product} />
              <b>{name}</b>
              <i />
            </div>
            {items.map(({ label, icon, row, place, name, to, order }) => (
              <div
                key={label}
                className={styles.row}
                data-active={row === 0 || undefined}
                data-page={place.page ? "" : undefined}
                data-current={place === USERS || undefined}
                data-extra={place.extra}
                style={{ "--row": row, "--to": to, "--order": order }}
              >
                <span className={styles.was}>
                  <Icon name={icon} />
                  {label}
                </span>
                <span className={styles.is}>
                  <Icon name={place.section ?? icon} />
                  {name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </SourceUI>
    </Stage>
  );
}
