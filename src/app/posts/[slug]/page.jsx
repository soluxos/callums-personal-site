import { Column, Heading } from "@/components/Posts/Column";
import Markdown from "@/components/Posts/Markdown";
import PostList from "@/components/Posts/PostList";
import styles from "@/components/Posts/Posts.module.css";
import { describe } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";

// Anything that isn't a post is a page that doesn't exist.
export const dynamicParams = false;

export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

async function find(params) {
  const { slug } = await params;
  const posts = getPosts();
  const at = posts.findIndex(post => post.slug === slug);
  return { post: posts[at], posts, at };
}

export async function generateMetadata({ params }) {
  const { post } = await find(params);
  return describe({ title: post.title, description: post.summary });
}

export default async function Post({ params }) {
  const { post, posts, at } = await find(params);
  const { slug, title, date, day, summary, draft, minutes, body } = post;
  // The next two back from this one, and round to the newest again.
  const more = [...posts.slice(at + 1), ...posts.slice(0, at)].slice(0, 2);
  return (
    <Column>
      <article>
        <Heading
          title={title}
          text={summary}
          details={[
            draft && "Draft",
            <time key="date" dateTime={date}>
              {day}
            </time>,
            minutes === 1 ? "A minute to read" : `${minutes} minutes to read`,
          ]}
        />
        <Markdown slug={slug}>{body}</Markdown>
      </article>
      {more.length ? (
        <section className={styles.more}>
          <h2>More posts</h2>
          <PostList posts={more} level="h3" />
        </section>
      ) : null}
    </Column>
  );
}
