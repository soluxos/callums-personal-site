import { CaseStudy, Index } from "@/components/CaseStudy/CaseStudy";
import Works from "@/components/Catalogue/Works";
import { describe } from "@/lib/metadata";

const ABOUT = "Products and websites, for work and for myself.";

export const metadata = describe({ title: "Work", description: ABOUT });

export default function Work() {
  return (
    <CaseStudy>
      <Index title="Work" text={ABOUT}>
        <Works />
      </Index>
    </CaseStudy>
  );
}
