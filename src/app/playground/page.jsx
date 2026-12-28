import { CaseStudy, Index } from "@/components/CaseStudy/CaseStudy";
import Toys from "@/components/Playground/Toys";
import { describe } from "@/lib/metadata";

const ABOUT =
  "These are small things I’ve made for fun. They all do something, so have a go on them.";

export const metadata = describe({ title: "Playground", description: ABOUT });

export default function Playground() {
  return (
    <CaseStudy>
      <Index title="Playground" text={ABOUT}>
        <Toys />
      </Index>
    </CaseStudy>
  );
}
