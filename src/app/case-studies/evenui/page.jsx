import EvenUI from "@/work/evenui/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "EvenUI",
  description:
    "EvenUI is a desktop app that checks a web page for inconsistent design and shows you where to fix it. I designed, built and released it.",
  image: "evenui",
});

export default function Page() {
  return <EvenUI />;
}
