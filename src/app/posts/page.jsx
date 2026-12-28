import Blank from "@/components/Posts/Blank";
import { Column, Heading } from "@/components/Posts/Column";
import PostList from "@/components/Posts/PostList";
import { describe } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";

const ABOUT = "Notes on designing and building things for the web.";

export const metadata = describe({ title: "Posts", description: ABOUT });

export default function Posts() {
  const posts = getPosts();
  return (
    <Column>
      <Heading title="Posts" text={ABOUT} />
      {posts.length ? <PostList posts={posts} /> : <Blank />}
    </Column>
  );
}
