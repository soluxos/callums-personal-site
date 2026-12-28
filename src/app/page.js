import Catalogue from "@/components/Catalogue/Catalogue";
import { getPreviews } from "@/components/Posts/previews";

export default function Home() {
  return (
    <main className="px-gutter pb-gutter">
      <Catalogue posts={getPreviews()} />
    </main>
  );
}
