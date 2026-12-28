import Catalogue from "@/components/Catalogue/Catalogue";
import { getOpening } from "@/components/Posts/Markdown";
import { getPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPosts().map(({ slug, title, day, draft, body }) => ({
    slug,
    title,
    day,
    draft,
    opening: getOpening(body),
  }));
  return (
    <main className="px-gutter pb-gutter">
      <Catalogue posts={posts} />
    </main>
  );
}
