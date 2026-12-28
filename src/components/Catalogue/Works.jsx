"use client";

import { registry } from "@/work/registry";
import Cards from "./Cards";

/** Every piece of work there is, and nothing else. */
export default function Works() {
  return <Cards cards={registry} />;
}
