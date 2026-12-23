import AcquiaSource from "@/work/acquia-source/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Acquia Source",
  description:
    "One platform for every Acquia product. I lead its design, and built the prototype the product team demos from.",
  image: "acquia-source",
});

export default function Page() {
  return <AcquiaSource />;
}
