"use client";

import Stage from "@/components/Stage/Stage";
import Water from "./Water";

/** A small round pond. More falls in it when it's its turn. */
export default function Card({ mode }) {
  return (
    <Stage mode={mode}>
      <Water mode={mode} />
    </Stage>
  );
}
