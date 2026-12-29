import Everything from "@/components/About/Everything";
import { getFilms } from "@/lib/letterboxd";
import { describe } from "@/lib/metadata";
import { getBooks } from "@/lib/yourNextTale";

export const metadata = describe({
  title: "About",
  description:
    "I’m a product designer and design engineer in Brighton. This page is about the books, films, games and places I like.",
});

/** The homepage's layout, with what Callum is into and none of the work. */
export default async function About() {
  const [films, books] = await Promise.all([getFilms(), getBooks()]);
  return (
    <main className="px-gutter pb-gutter">
      <Everything films={films} books={books} />
    </main>
  );
}
