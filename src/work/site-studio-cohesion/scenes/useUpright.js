import { useLayoutEffect, useRef, useState } from "react";

/**
 * Whether a scene is taller than it is wide, as it is on a phone. The same question its stylesheet
 * asks with `@container (max-aspect-ratio: 1)`, for scenes that tell their story differently there.
 *
 *   const [scene, upright] = useUpright();
 */
export function useUpright() {
  const scene = useRef(null);
  const [upright, setUpright] = useState(false);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) =>
      setUpright(contentRect.width <= contentRect.height)
    );
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);
  return [scene, upright];
}
