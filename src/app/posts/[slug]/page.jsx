import { CaseStudy, Chapter, Index } from "@/components/CaseStudy/CaseStudy";
import Markdown from "@/components/Posts/Markdown";
import PostList from "@/components/Posts/PostList";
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
  const facts = [
    [
      draft ? "Draft" : "Posted",
      <time key="date" dateTime={date}>
        {day}
      </time>,
    ],
    ["Takes", minutes === 1 ? "A minute to read" : `${minutes} minutes to read`],
  ];
  return (
    <CaseStudy>
      <Index as="article" title={title} text={summary} facts={facts}>
        <Markdown slug={slug}>{body}</Markdown>
      </Index>
      {more.length ? (
        <Chapter title="More posts">
          <PostList posts={more} level="h3" />
        </Chapter>
      ) : null}
    </CaseStudy>
  );
}
