import Link from "next/link";
import styles from "./Posts.module.css";

/** Posts as a list. The whole of each one is its link. */
export default function PostList({ posts, level: Heading = "h2" }) {
  return (
    <ul className={styles.list}>
      {posts.map(({ slug, title, date, day, summary, draft }) => (
        <li key={slug} className={styles.row}>
          <div>
            <Heading>
              <Link href={`/posts/${slug}`}>
                {title}
                <span aria-hidden="true">→</span>
              </Link>
            </Heading>
            {summary ? <p>{summary}</p> : null}
          </div>
          <p className={styles.when}>
            {draft ? <span>Draft</span> : null}
            <time dateTime={date}>{day}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}
