import UnionRoasted from "@/work/union-roasted/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Union Roasted",
  description:
    "Union roast coffee, and they didn’t want a typical Shopify site. I designed every page and built the whole thing.",
  image: "union-roasted",
});

export default function Page() {
  return <UnionRoasted />;
}
