import Link from "next/link";
import Greeting from "@/components/Catalogue/Greeting";
import { describe } from "@/lib/metadata";
import styles from "./not-found.module.css";

export const metadata = describe({ title: "Page not found" });

const LINES = ["404"];
const ROUTE = [
  [2, 0.1, 0.34],
  [1, 0.05, 0.05],
  [0, 0, 0.3],
];

/** The homepage's first card, with nowhere to go. */
export default function NotFound() {
  return (
    <main className={styles.page}>
      <Greeting lines={LINES} route={ROUTE} name="Callum" shape="page">
        <h1>Sorry, I haven&rsquo;t made this page.</h1>
        <p>
          <Link href="/" className={styles.back}>
            Here are the ones I have made
          </Link>
        </p>
      </Greeting>
    </main>
  );
}
