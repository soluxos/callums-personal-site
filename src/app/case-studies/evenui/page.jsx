import EvenUI from "@/work/evenui/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "EvenUI",
  description:
    "A desktop app that checks any web page for inconsistent UI and points to the fix. I designed, built and launched it.",
  image: "evenui",
});

export default function Page() {
  return <EvenUI />;
}
