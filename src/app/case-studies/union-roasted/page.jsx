import UnionRoasted from "@/work/union-roasted/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Union Roasted",
  description:
    "A Shopify site for one of the UK’s best-known specialty coffee roasters. I designed every page and built it.",
  image: "union-roasted",
});

export default function Page() {
  return <UnionRoasted />;
}
