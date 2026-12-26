import Crisp from "@/work/crisp/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Crisp",
  description: "A dark Framer template for portfolios, where the photos are as big as they’ll go.",
  image: "crisp",
});

export default function Page() {
  return <Crisp />;
}
