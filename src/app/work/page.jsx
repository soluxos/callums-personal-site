import Works from "@/components/Catalogue/Works";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Work",
  description: "Products and websites, for work and for myself.",
});

/** The homepage's layout, with only work in it. */
export default function Work() {
  return (
    <main className="px-gutter pb-gutter">
      <h1 className="sr-only">Work</h1>
      <Works />
    </main>
  );
}
