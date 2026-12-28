import DrupalCanvas from "@/work/drupal-canvas/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Drupal Canvas",
  description:
    "I joined Drupal Canvas as a front-end engineer, and ended up building its design system and redesigning the whole product.",
  image: "drupal-canvas",
});

export default function Page() {
  return <DrupalCanvas />;
}
