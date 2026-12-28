import AcquiaAI from "@/work/acquia-ai/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Acquia AI",
  description:
    "I designed how people work with AI agents that can publish and delete across a company’s websites, and how they stay in charge of them.",
  image: "acquia-ai",
});

export default function Page() {
  return <AcquiaAI />;
}
