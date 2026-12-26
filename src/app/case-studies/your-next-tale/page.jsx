import YourNextTale from "@/work/your-next-tale/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Your Next Tale",
  description:
    "A web app that keeps your whole reading life on one bookcase: what you’re reading, what’s next and what you’ve finished.",
  image: "your-next-tale",
});

export default function Page() {
  return <YourNextTale />;
}
