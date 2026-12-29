/**
 * A phone takes a canvas's WebGL away when it's short of memory, or when the browser has been in the background
 * for a while, and the canvas stays empty from then on. This calls `again` when that happens to `canvas`, once
 * there's someone there to see it. Returns a way to stop.
 */
export function whenLost(canvas, again) {
  const tryAgain = () => {
    if (document.hidden) return;
    stop();
    again();
  };
  const onLost = () => {
    document.addEventListener("visibilitychange", tryAgain);
    tryAgain();
  };
  const stop = () => {
    canvas.removeEventListener("webglcontextlost", onLost);
    document.removeEventListener("visibilitychange", tryAgain);
  };
  canvas.addEventListener("webglcontextlost", onLost);
  return stop;
}
