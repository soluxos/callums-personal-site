"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./icons";
import { Logo } from "./Logo";
import styles from "./nav.module.css";
import { ORGANISATIONS, SECTIONS, stack } from "./sections";
import ui from "./ui.module.css";

// Rows sit in lists and menus, so their focus ring goes inside.
const row = (...names) => [ui.control, ui.inset, ...names].filter(Boolean).join(" ");

/** Moves focus along `items` with the arrow keys. Returns true when it did. */
function step(event, items) {
  const by = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (!by) return false;
  event.preventDefault();
  const at = items.indexOf(document.activeElement);
  items[(at + by + items.length) % items.length]?.focus({ focusVisible: true });
  return true;
}

const OrganisationTile = ({ name, size = 18 }) => (
  <span
    style={{
      display: "grid",
      placeItems: "center",
      flex: "none",
      width: `calc(${size} * var(--px))`,
      height: `calc(${size} * var(--px))`,
      borderRadius: "calc(4 * var(--px))",
      background: "var(--primary-800)",
      fontSize: `calc(${size * 0.6} * var(--px))`,
      fontWeight: 600,
      lineHeight: 1,
      color: "#ffffff",
    }}
  >
    {name.replace("The ", "")[0]}
  </span>
);

/** The menu of organisations, for people running several brands from one account. */
function Organisations({ shown, current, hovered, onChoose, onClose }) {
  const menu = useRef(null);
  useEffect(() => {
    if (!shown || !onChoose) return;
    // Only follows the keyboard in: a mouse stays where it is.
    if (!document.activeElement?.matches?.(":focus-visible")) return;
    menu.current.querySelector("[aria-checked='true']")?.focus({ focusVisible: true });
  }, [shown, onChoose]);

  return (
    <div
      ref={menu}
      role="menu"
      aria-label="Organisations"
      className={styles.menu}
      data-shown={shown || undefined}
      onKeyDown={event => {
        step(event, [...menu.current.querySelectorAll("button")]);
        if (event.key === "Escape" || event.key === "Tab") onClose?.(event.key === "Escape");
      }}
    >
      <p>ORGANIZATIONS</p>
      {ORGANISATIONS.map(name => (
        <button
          key={name}
          type="button"
          role="menuitemradio"
          aria-checked={name === current}
          tabIndex={-1}
          className={row(styles.choice)}
          data-org={name}
          data-hover={name === hovered || undefined}
          onClick={() => onChoose?.(name)}
        >
          <OrganisationTile name={name} />
          {name}
          {name === current ? <Icon name="check" size={14} /> : null}
        </button>
      ))}
    </div>
  );
}

const PageList = ({ section, pages, current, hovered, menu, onGo }) => (
  <ul role={menu ? "none" : undefined}>
    {pages.map(page => (
      <li key={page} role={menu ? "none" : undefined}>
        <button
          type="button"
          role={menu ? "menuitem" : undefined}
          tabIndex={menu ? -1 : undefined}
          className={row(styles.page)}
          aria-current={page === current ? "page" : undefined}
          data-page={`${section}/${page}`}
          data-hover={page === hovered || undefined}
          onClick={event => onGo?.(section, page, event)}
        >
          {page}
        </button>
      </li>
    ))}
  </ul>
);

/**
 * The navigation every product sits in.
 *
 * section, page  where you are
 * collapsed      down to icons
 * over           floats above the page when it's open, as on a tablet
 * mark           leave it out when something else is drawing the drop
 * peek           the section being pointed at: its pages pop out beside it, or its name does
 * high, sub      how tall a section's row is and a page's, for somewhere they need to be easier to hit
 *
 * Everything can be used when given `onGo`, `onPeek`, `onCollapse`, `onOrganisation` and `onMenu`.
 */
export function SideNav({
  section,
  page,
  collapsed,
  over,
  mark = true,
  peek,
  hovered,
  organisation = ORGANISATIONS[0],
  menuShown,
  high = 40,
  sub = 32,
  style,
  onGo,
  onPeek,
  onCollapse,
  onOrganisation,
  onMenu,
  className = "",
  ...props
}) {
  const root = useRef(null);
  const timer = useRef(null);
  const quiet = useRef(false);
  const { rows, height } = stack(collapsed ? null : section, { row: high, sub });
  const nested = SECTIONS.find(({ id }) => id === section)?.pages;

  useEffect(() => () => clearTimeout(timer.current), []);

  // Brings the open section into view. Only the list scrolls, never the page around it.
  useEffect(() => {
    if (!onGo) return;
    const list = root.current.querySelector("nav");
    const px = list.firstElementChild.offsetHeight / height || 1;
    const { y, inside } = rows[section];
    const end = (y + high + (collapsed ? 0 : inside)) * px + 24;
    const top = Math.max(0, Math.min(y * px, end - list.clientHeight));
    if (end > list.scrollTop + list.clientHeight || y * px < list.scrollTop) {
      list.scrollTo({ top, behavior: "smooth" });
    }
    // Only when the place changes, not on every row of a new layout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section, collapsed]);

  /** A moment's grace, so the pointer can cut a corner on its way to a pop-out. */
  const point = (next, wait) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => onPeek(next), wait);
  };
  const mouse = action => event => event.pointerType === "mouse" && action(event);
  const pops = ({ id, pages }) => pages && (collapsed || id !== section);
  const rowOf = section => root.current?.querySelector(`[data-section="${section}"]`);

  /** Choosing from a pop-out closes it, so focus moves to the same page in the navigation. */
  const goFromPopout = (section, page, event) => {
    if (!onGo) return;
    onGo(section, page);
    const focusVisible = event.detail === 0;
    requestAnimationFrame(() => {
      const nested = root.current?.querySelector(`li [data-page="${section}/${page}"]`);
      quiet.current = true;
      (collapsed ? rowOf(section) : nested)?.focus({ preventScroll: true, focusVisible });
      quiet.current = false;
    });
  };

  const onRowKey = (event, item) => {
    if (step(event, [...root.current.querySelectorAll("[data-section]")])) return;
    if (event.key === "Escape") onPeek(null);
    if (event.key === "ArrowRight" && pops(item)) {
      event.preventDefault();
      onPeek(item.id);
      // It has to be showing before anything in it can be focused.
      requestAnimationFrame(() => {
        root.current
          ?.querySelector(`[data-popout="${item.id}"] button`)
          ?.focus({ focusVisible: true });
      });
    }
  };

  return (
    <div
      ref={root}
      className={`${styles.nav} ${className}`}
      data-collapsed={collapsed || undefined}
      data-over={over || undefined}
      style={{ "--row": high, "--sub": sub, ...style }}
      onPointerLeave={onPeek && mouse(() => point(null, 140))}
      onBlur={event => {
        if (onPeek && !root.current.contains(event.relatedTarget)) point(null, 0);
      }}
      {...props}
    >
      <div className={styles.plate}>
        <div className={styles.inner}>
          <Logo mark={mark} className={styles.brand} />
          <nav
            aria-label="Acquia Source"
            className={styles.scroller}
            onScroll={event =>
              root.current?.style.setProperty("--scrolled", `${event.currentTarget.scrollTop}px`)
            }
          >
            <ul className={styles.list} style={{ "--height": height }}>
              {SECTIONS.map(item => {
                const current = item.id === section;
                const open = current && !collapsed && Boolean(item.pages);
                return (
                  <li
                    key={item.id}
                    className={styles.section}
                    style={{
                      "--y": rows[item.id].y,
                      "--inside": rows[item.id].inside,
                    }}
                    data-current={current || undefined}
                    data-open={open || undefined}
                  >
                    <button
                      type="button"
                      className={row(styles.row)}
                      aria-label={item.label}
                      aria-current={current ? (nested ? "true" : "page") : undefined}
                      aria-haspopup={pops(item) ? "menu" : undefined}
                      aria-expanded={pops(item) ? peek === item.id : undefined}
                      data-section={item.id}
                      data-hover={peek === item.id || undefined}
                      onClick={() => onGo?.(item.id)}
                      onPointerEnter={
                        onPeek && mouse(() => (peek ? point(item.id, 90) : point(item.id, 30)))
                      }
                      onFocus={event =>
                        onPeek &&
                        !quiet.current &&
                        event.target.matches(":focus-visible") &&
                        point(item.id, 0)
                      }
                      onKeyDown={onPeek && (event => onRowKey(event, item))}
                    >
                      <Icon name={item.id} />
                      <span className={styles.label}>{item.label}</span>
                      {item.pages ? (
                        <Icon name="chevron" size={10} className={styles.chevron} />
                      ) : null}
                    </button>
                    {item.extra ? (
                      <button
                        type="button"
                        aria-label={item.extra.label}
                        className={row(styles.extra)}
                        data-boxed={item.extra.boxed || undefined}
                        onClick={() => onGo?.(item.id, item.extra.page)}
                      >
                        <Icon name={item.extra.icon} size={14} />
                      </button>
                    ) : null}
                    {item.pages ? (
                      <div
                        className={styles.pages}
                        style={{ "--page": Math.max(0, current ? item.pages.indexOf(page) : 0) }}
                      >
                        <PageList
                          section={item.id}
                          pages={item.pages}
                          current={current ? page : null}
                          hovered={current ? hovered : null}
                          onGo={onGo}
                        />
                      </div>
                    ) : null}
                  </li>
                );
              })}
              <i aria-hidden="true" className={styles.accent} style={{ "--at": rows[section].y }} />
            </ul>
          </nav>

          <div className={styles.foot} data-foot>
            <button
              type="button"
              className={row(styles.row, styles.organisation)}
              aria-label={`${organisation}. Switch organisation`}
              aria-haspopup="menu"
              aria-expanded={Boolean(menuShown)}
              data-demo="organisation"
              data-hover={hovered === "organisation" || undefined}
              onClick={() => onMenu?.(!menuShown)}
              onPointerEnter={onPeek && mouse(() => point(null, 90))}
            >
              <OrganisationTile name={organisation} />
              <span className={`${styles.label} ${styles.name}`}>
                <span key={organisation}>{organisation}</span>
              </span>
              <Icon name="chevron" size={10} className={styles.chevron} />
            </button>
            <button
              type="button"
              className={row(styles.row, styles.collapse)}
              aria-label={collapsed ? "Expand the navigation" : "Collapse the navigation"}
              aria-expanded={!collapsed}
              data-demo="collapse"
              data-hover={hovered === "collapse" || undefined}
              onClick={() => onCollapse?.(!collapsed)}
              onPointerEnter={onPeek && mouse(() => point(null, 90))}
            >
              <Icon name="collapse" />
              <span className={styles.label}>Collapse</span>
            </button>
          </div>
        </div>
      </div>

      {SECTIONS.map(item =>
        item.pages ? (
          <div
            key={item.id}
            role="menu"
            aria-label={item.label}
            className={styles.popout}
            data-popout={item.id}
            data-shown={(peek === item.id && pops(item)) || undefined}
            style={{ "--y": rows[item.id].y, "--tall": item.pages.length * (sub + 4) + 12 }}
            onPointerEnter={onPeek && mouse(() => clearTimeout(timer.current))}
            onKeyDown={event => {
              const pages = [...event.currentTarget.querySelectorAll("button")];
              if (step(event, pages)) return;
              if (event.key === "ArrowLeft" || event.key === "Escape") {
                event.preventDefault();
                rowOf(item.id).focus({ focusVisible: true });
              }
            }}
          >
            <PageList
              menu
              section={item.id}
              pages={item.pages}
              current={item.id === section ? page : null}
              hovered={peek === item.id ? hovered : null}
              onGo={goFromPopout}
            />
          </div>
        ) : (
          <span
            key={item.id}
            aria-hidden="true"
            className={styles.tooltip}
            data-shown={(collapsed && peek === item.id) || undefined}
            style={{ "--y": rows[item.id].y }}
          >
            {item.label}
          </span>
        )
      )}

      <Organisations
        shown={menuShown}
        current={organisation}
        hovered={hovered}
        onChoose={onOrganisation}
        onClose={refocus => {
          onMenu?.(false);
          if (refocus) {
            root.current.querySelector("[data-demo='organisation']").focus({ focusVisible: true });
          }
        }}
      />
    </div>
  );
}

/**
 * The same navigation on a phone: it moves behind a menu button, and sections open in place. The
 * first link in each goes to that section's landing page.
 */
export function MenuSheet({
  shown,
  section,
  page,
  opened,
  organisation = ORGANISATIONS[0],
  menuShown,
  onGo,
  onOpen,
  onOrganisation,
  onMenu,
}) {
  const { rows, height } = stack(opened, { row: 48, sub: 40, pad: 5 });
  return (
    <div
      className={styles.sheet}
      data-shown={shown || undefined}
      data-sheet=""
      style={{ "--row": 48, "--sub": 40 }}
    >
      <button
        type="button"
        className={row(styles.row, styles.organisation)}
        aria-label={`${organisation}. Switch organisation`}
        aria-haspopup="menu"
        aria-expanded={Boolean(menuShown)}
        data-demo="organisation"
        onClick={() => onMenu?.(!menuShown)}
      >
        <OrganisationTile name={organisation} size={22} />
        <span className={styles.name}>
          <span>{organisation}</span>
        </span>
        <Icon name="chevron" size={11} className={styles.chevron} />
      </button>
      <nav aria-label="Acquia Source">
        <ul className={styles.list} style={{ "--height": height }}>
          {SECTIONS.map(item => {
            const current = item.id === section;
            const open = item.id === opened && Boolean(item.pages);
            return (
              <li
                key={item.id}
                className={styles.section}
                style={{ "--y": rows[item.id].y, "--inside": rows[item.id].inside }}
                data-current={current || undefined}
                data-open={open || undefined}
              >
                <button
                  type="button"
                  className={row(styles.row)}
                  aria-expanded={item.pages ? open : undefined}
                  aria-current={current && !item.pages ? "page" : undefined}
                  data-section={item.id}
                  onClick={event =>
                    item.pages ? onOpen?.(open ? null : item.id) : onGo?.(item.id, undefined, event)
                  }
                >
                  <Icon name={item.id} />
                  <span>{item.label}</span>
                  {item.pages ? <Icon name="chevron" size={11} className={styles.chevron} /> : null}
                </button>
                {item.pages ? (
                  <div
                    className={styles.pages}
                    style={{ "--page": Math.max(0, item.pages.indexOf(current ? page : null)) }}
                    data-elsewhere={!current || undefined}
                  >
                    <PageList
                      section={item.id}
                      pages={item.pages}
                      current={current ? page : null}
                      onGo={onGo}
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
          <i aria-hidden="true" className={styles.accent} style={{ "--at": rows[section].y }} />
        </ul>
      </nav>
      <Organisations
        shown={menuShown}
        current={organisation}
        onChoose={onOrganisation}
        onClose={() => onMenu?.(false)}
      />
    </div>
  );
}
