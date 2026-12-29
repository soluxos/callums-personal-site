/*
 * Light or dark, as `data-theme` on <html>. It's whatever the visitor's computer is set to until they press the
 * switch, and then it's what they chose. The colours are in globals.css.
 */

/** Sets it. This also goes in the page as it is, to run before anything's drawn, so it can't use anything outside itself. */
export function applyTheme() {
  let theme;
  try {
    theme = localStorage.getItem("theme");
  } catch {
    // Some browsers don't let a page remember anything.
  }
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
}

export const isDark = () => document.documentElement.dataset.theme === "dark";

/** Calls `listener` whenever it changes. Returns what stops it. */
export function onTheme(listener) {
  const watch = new MutationObserver(listener);
  watch.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => watch.disconnect();
}

/** Keeps up with the computer's own setting, and with the site in another tab. */
export function followTheme() {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const onStorage = ({ key }) => key === "theme" && applyTheme();
  applyTheme();
  system.addEventListener("change", applyTheme);
  addEventListener("storage", onStorage);
  return () => {
    system.removeEventListener("change", applyTheme);
    removeEventListener("storage", onStorage);
  };
}

let fade;

/** The other one. The whole page fades across at once, where the browser can. */
export function switchTheme() {
  const root = document.documentElement;
  const theme = isDark() ? "light" : "dark";
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Then it's only for this page.
  }
  const change = () => (root.dataset.theme = theme);
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    change();
    return;
  }
  root.dataset.switching = "";
  const mine = (fade = document.startViewTransition(change));
  mine.finished.finally(() => {
    // Unless it's been pressed again since.
    if (fade === mine) delete root.dataset.switching;
  });
}
