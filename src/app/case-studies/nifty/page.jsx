import Nifty from "@/work/nifty/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Nifty",
  description: "Nifty is a free Framer template for people who want to sell things online.",
  image: "nifty",
});

export default function Page() {
  return <Nifty />;
}
