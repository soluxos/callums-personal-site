import { notFound } from "next/navigation";
import Toy from "@/components/Playground/Toy";
import { describe } from "@/lib/metadata";
import { toys } from "@/playground/registry";

export const dynamicParams = false;

export const generateStaticParams = () => toys.map(({ slug }) => ({ slug }));

const find = async params => {
  const { slug } = await params;
  return toys.find(toy => toy.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }) {
  const { title, about } = await find(params);
  return describe({ title, description: about });
}

export default async function Page({ params }) {
  const { slug } = await find(params);
  return <Toy slug={slug} />;
}
