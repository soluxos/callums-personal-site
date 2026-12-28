import Link from "next/link";
import styles from "./Posts.module.css";

/** What to read next, at the end of a post. The whole of each one is its link. */
export default function PostList({ posts }) {
  return (
    <ul className={styles.list}>
      {posts.map(({ slug, title, date, day, summary, draft }) => (
        <li key={slug} className={styles.row}>
          <div>
            <h3>
              <Link href={`/posts/${slug}`}>
                {title}
                <span aria-hidden="true">→</span>
              </Link>
            </h3>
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
