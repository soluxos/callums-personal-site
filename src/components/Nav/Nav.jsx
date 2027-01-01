"use client";

import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { arriveAt } from "@/components/Stage/opened";
import ThemeSwitch from "@/components/Theme/ThemeSwitch";
import { studies } from "@/work/registry";
import styles from "./Nav.module.css";

// To add a page to the navigation, add it here. `under` is where the pages that are part of it are.
const PAGES = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work", under: "/case-studies/" },
  { label: "Posts", href: "/posts", under: "/posts/" },
  { label: "Playground", href: "/playground", under: "/playground/" },
  { label: "About", href: "/about" },
];

const ELSEWHERE = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/callumharrod/",
    Icon: LinkedInLogoIcon,
  },
  { label: "GitHub", href: "https://github.com/soluxos", Icon: GitHubLogoIcon },
];

const isCurrent = ({ href, under }, pathname) =>
  pathname === href || Boolean(under && pathname.startsWith(under));

/** `all` lists every case study too: on a phone there's a whole screen for it. */
function Links({ pathname, onFollow, all }) {
  return (
    <div className={styles.links}>
      <ul className={styles.pages}>
        {PAGES.map(page => (
          <li key={page.href}>
            <Link
              href={page.href}
              aria-current={isCurrent(page, pathname) ? "page" : undefined}
              onClick={onFollow}
            >
              {page.label}
            </Link>
          </li>
        ))}
      </ul>
      {all ? (
        <ul className={styles.studies} aria-label="Case studies">
          {studies.map(({ slug, title, href }) => (
            <li key={slug}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={onFollow}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <ul className={styles.elsewhere}>
        {ELSEWHERE.map(({ label, href, Icon }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
              <Icon aria-hidden="true" />
            </a>
          </li>
        ))}
        {all ? null : (
          <li>
            <ThemeSwitch />
          </li>
        )}
      </ul>
    </div>
  );
}

/** Set on the same columns as the cards. On phones the links move into a sheet, and the light switch stays out. */
export default function Nav() {
  const pathname = usePathname();
  const header = useRef(null);
  const toggle = useRef(null);
  const [openOn, setOpenOn] = useState(null);
  // Tied to the page it was opened on, so following a link closes it.
  const open = openOn === pathname;

  useEffect(() => arriveAt(pathname), [pathname]);

  useEffect(() => {
    const look = () => header.current?.toggleAttribute("data-top", window.scrollY <= 0);
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = event => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggle.current.focus();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={styles.header}
      data-open={open || undefined}
      // Inline because CSS modules would rename it, and globals.css refers to it.
      style={{ viewTransitionName: "nav" }}
    >
      <nav aria-label="Main">
        <div className={styles.bar}>
          <Link href="/" className={styles.name}>
            Callum Harrod
          </Link>
          <Links pathname={pathname} />
          <div className={styles.controls}>
            <ThemeSwitch className={styles.lights} />
            <button
              ref={toggle}
              type="button"
              className={styles.toggle}
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpenOn(open ? null : pathname)}
            >
              <i />
              <i />
            </button>
          </div>
        </div>
        <div id="menu" className={styles.menu} inert={!open}>
          <div>
            <Links all pathname={pathname} onFollow={() => setOpenOn(null)} />
          </div>
        </div>
      </nav>
    </header>
  );
}
