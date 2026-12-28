import PostCards from "@/components/Posts/PostCards";
import { getPreviews } from "@/components/Posts/previews";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Posts",
  description: "Posts I’ve written about designing and building things for the web.",
});

/** The homepage's layout, with only posts in it. */
export default function Posts() {
  return (
    <main className="px-gutter pb-gutter">
      <h1 className="sr-only">Posts</h1>
      <PostCards posts={getPreviews()} />
    </main>
  );
}
