import AcquiaAI from "@/work/acquia-ai/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Acquia AI",
  description:
    "How I designed AI agents that can publish and delete across a company’s sites, with a person always in charge.",
  image: "acquia-ai",
});

export default function Page() {
  return <AcquiaAI />;
}
