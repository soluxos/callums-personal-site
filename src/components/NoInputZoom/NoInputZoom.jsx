"use client";

import { useEffect } from "react";

/**
 * iPhones zoom the page in when you tap a field with small text in it, and never zoom back out. The
 * libraries' fields are true to their products, so they're small. On iOS a maximum scale stops that
 * and still lets you pinch; anywhere else it would stop the pinching too, so they're left alone.
 */
export default function NoInputZoom() {
  useEffect(() => {
    const { userAgent, platform, maxTouchPoints } = navigator;
    const ios =
      /iPhone|iPad|iPod/.test(userAgent) || (platform === "MacIntel" && maxTouchPoints > 1);
    const viewport = document.querySelector('meta[name="viewport"]');
    if (!ios || !viewport || viewport.content.includes("maximum-scale")) return;
    viewport.content += ", maximum-scale=1";
  }, []);
  return null;
}
