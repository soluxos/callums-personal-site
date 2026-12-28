import Crisp from "@/work/crisp/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Crisp",
  description:
    "Crisp is a dark portfolio template for Framer. I made the photos as big as they’d go.",
  image: "crisp",
});

export default function Page() {
  return <Crisp />;
}
