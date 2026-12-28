import SiteStudio from "@/work/site-studio-cohesion/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Site Studio",
  description:
    "Site Studio lets people build Drupal websites without writing much code. I taught it and demoed it, then rebuilt the whole app in React with one other engineer.",
  image: "site-studio-cohesion",
});

export default function Page() {
  return <SiteStudio />;
}
