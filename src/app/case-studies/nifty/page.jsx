import Nifty from "@/work/nifty/CaseStudy";
import { describe } from "@/lib/metadata";

export const metadata = describe({
  title: "Nifty",
  description: "A free Framer template that makes selling products online easier.",
  image: "nifty",
});

export default function Page() {
  return <Nifty />;
}
