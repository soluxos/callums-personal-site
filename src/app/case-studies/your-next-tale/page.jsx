import YourNextTale from "@/work/your-next-tale/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Your Next Tale",
  description:
    "Your Next Tale is a web app that keeps track of what you’re reading, what you’ve finished and what you want to read next.",
  image: "your-next-tale",
});

export default function Page() {
  return <YourNextTale />;
}
