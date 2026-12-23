"use client";

import Image from "next/image";
import { createContext, use } from "react";

/**
 * When the pictures in a scene should load: "now" once it's within a screen of being seen (see
 * `useStage`), "later" until then, and "first" if it's what the page opens on.
 */
export const LoadContext = createContext("later");

/** The value for it. */
export const whenToLoad = (near, first) => (near ? "now" : first ? "first" : "later");

/**
 * A picture inside a scene. It waits until the scene is nearly on screen, then loads straight away,
 * even if it's faded out or off to one side. Pictures that load from the start hold up the scripts,
 * and nothing on the page moves until those are in.
 *
 * The one that a scene opens on takes `priority`, which only counts when the page opens on the scene.
 */
export default function ScenePhoto({ priority, ...props }) {
  const when = use(LoadContext);
  const first = priority && when !== "later";
  return (
    <Image
      alt=""
      draggable={false}
      loading={first || when === "now" ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      {...props}
    />
  );
}
