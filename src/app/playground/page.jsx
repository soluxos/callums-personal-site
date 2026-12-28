import { CaseStudy, Index } from "@/components/CaseStudy/CaseStudy";
import Toys from "@/components/Playground/Toys";
import { describe } from "@/lib/metadata";

const ABOUT = "Little things made for the fun of it. Have a go on them.";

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
