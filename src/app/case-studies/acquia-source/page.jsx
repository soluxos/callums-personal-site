import AcquiaSource from "@/work/acquia-source/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Acquia Source",
  description:
    "Acquia Source brings all of Acquia’s products together in one place. I lead its design, and built the prototype the product team uses for demos.",
  image: "acquia-source",
});

export default function Page() {
  return <AcquiaSource />;
}
