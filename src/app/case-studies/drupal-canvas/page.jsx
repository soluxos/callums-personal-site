import DrupalCanvas from "@/work/drupal-canvas/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Drupal Canvas",
  description: "How I redesigned the way people build and edit websites with Drupal.",
  image: "drupal-canvas",
});

export default function Page() {
  return <DrupalCanvas />;
}
