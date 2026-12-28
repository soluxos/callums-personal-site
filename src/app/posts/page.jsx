import { CaseStudy, Index } from "@/components/CaseStudy/CaseStudy";
import Blank from "@/components/Posts/Blank";
import PostList from "@/components/Posts/PostList";
import { describe } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";

const ABOUT = "Notes on designing and building things for the web.";

export const metadata = describe({ title: "Posts", description: ABOUT });

export default function Posts() {
  const posts = getPosts();
  return (
    <CaseStudy>
      <Index title="Posts" text={ABOUT}>
        {posts.length ? <PostList posts={posts} /> : <Blank />}
      </Index>
    </CaseStudy>
  );
}
