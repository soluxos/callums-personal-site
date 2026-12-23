import SiteStudio from "@/work/site-studio-cohesion/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Site Studio",
  description:
    "A low-code site builder for Drupal. I taught it, helped sell it, then rebuilt the whole app in React with one other engineer.",
  image: "site-studio-cohesion",
});

export default function Page() {
  return <SiteStudio />;
}
