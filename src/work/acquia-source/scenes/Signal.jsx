import { Archivo } from "next/font/google";
import Image from "next/image";
import styles from "./Signal.module.css";

/*
 * The Signal, the made-up media group whose sites fill the prototype. Its sites and headlines are
 * the prototype's; the pictures were drawn for this page.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--signal-font",
  preload: false,
});

export const SITES = {
  uk: {
    name: "The Signal UK",
    url: "www.signal.co.uk",
    kind: "Managed",
    headline: "Leading the space race",
    picture: "comet",
  },
  us: {
    name: "The Signal US",
    url: "www.signal.com",
    kind: "Managed",
    headline: "Exploring the cosmos",
    picture: "nebula",
  },
  france: {
    name: "The Signal France",
    url: "www.signal.fr",
    kind: "Managed",
    headline: "Explorer l’univers",
    picture: "saturn",
  },
  germany: {
    name: "The Signal Germany",
    url: "www.signal.de",
    kind: "Managed",
    headline: "Den Kosmos erforschen",
    picture: "jupiter",
  },
  australia: {
    name: "The Signal Australia",
    url: "www.signal.com.au",
    kind: "Managed",
    headline: "Discovering deep space",
    picture: "galaxy",
  },
  spain: {
    name: "The Signal Spain",
    url: "www.signal.es",
    kind: "Managed",
    headline: "Explorando el cosmos",
    picture: "earth",
  },
  careers: {
    name: "Careers",
    url: "careers.signal.com",
    kind: "Custom",
    headline: "Build your future. Reach for the stars.",
    picture: "eclipse",
  },
  finance: {
    name: "Finance",
    url: "finance.signal.io",
    kind: "Custom",
    headline: "Navigate the orbital economy.",
    picture: "moon",
  },
  shop: {
    name: "Signal Shop",
    url: "shop.signal.com",
    kind: "Custom",
    headline: "Gear up for the cosmos.",
    picture: "mars",
  },
};

/** One of the pictures. Fills its (positioned) parent; `width` is roughly how wide it's shown. */
export function Space({ name, width = 320, position = "50% 50%", zoom = 1, flip }) {
  return (
    <Image
      src={`/images/work/acquia-source/${name}.webp`}
      alt=""
      fill
      sizes={`${Math.round(width * zoom)}px`}
      draggable={false}
      loading="eager"
      style={{
        objectFit: "cover",
        objectPosition: position,
        scale: `${flip ? -zoom : zoom} ${zoom}`,
        transformOrigin: position,
      }}
    />
  );
}

const Mark = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="4" cy="16" r="2.4" fill="currentColor" />
    <path
      d="M3 9.2A7.8 7.8 0 0 1 10.8 17M3 3.6A13.4 13.4 0 0 1 16.4 17"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

/** A site's home page. Everything in it is sized from its width, so it holds at any size. */
export function SiteCover({ site, width }) {
  const { name, headline, picture } = SITES[site];
  return (
    <div className={`${styles.cover} ${archivo.variable}`} data-picture={picture}>
      <div className={styles.page}>
        <Space name={picture} width={width} />
        <header>
          <Mark />
          {name.startsWith("The") ? "The Signal" : name}
        </header>
        <p>{headline}</p>
      </div>
    </div>
  );
}
