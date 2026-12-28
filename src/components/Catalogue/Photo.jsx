import Image from "next/image";
import Link from "next/link";
import styles from "./Photo.module.css";

// The photos are 3:2 and a card is upright, so each is drawn about 1.7 times as wide as the card it fills.
const SIZES = "(width >= 1712px) 42vw, (width >= 1032px) 56vw, (width >= 672px) 84vw, 160vw";

/** One of Callum's photos, filling a card to its edges. It goes to About, where the rest of them are. */
export default function Photo({ src, alt, focus }) {
  return (
    <Link href="/about" className={styles.photo}>
      <Image src={src} alt={alt} fill sizes={SIZES} style={{ objectPosition: focus }} />
      <span className="sr-only">. More of my photos are on the About page</span>
    </Link>
  );
}
