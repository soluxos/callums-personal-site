"use client";

import { memo } from "react";
import { LoadContext, whenToLoad } from "@/components/Stage/ScenePhoto";
import { LapContext } from "@/components/Stage/turns";
import { useStage } from "@/components/Stage/useStage";
import styles from "./CaseStudy.module.css";

// The scene round it changes as the page moves. What's drawn only does when it starts or stops.
const Picture = memo(function Picture({ of: Animation, mode }) {
  return <Animation mode={mode} />;
});

/**
 * A grey card with one small animation in the middle of it. The one nearest the middle of the screen plays; the rest wait.
 * Two side by side take turns.
 *
 * shape  "hero" for the first one, which is as tall as the screen, "tall" for something that runs
 *        down, and "wide" for the best moment on the page. Leave it out for the rest.
 * half   takes one of the chapter's two columns.
 * box    [width over height, how much of the card's height it takes], for a picture that's a shape of its
 *        own, once there's room.
 * phone  how tall it is on a phone, in pixels, when what it shows needs less (or more) than usual.
 * window for a scene with a colour of its own behind it, which would otherwise run on past its edges.
 *        A hero is always one unless it says otherwise, so there it's for a scene that doesn't leave any grey
 *        round itself on a phone.
 * label  says what the animation shows. Leave it out when the scene is made of real controls.
 */
export default function Scene({
  shape,
  half,
  phone,
  label,
  window,
  box,
  children: Animation,
  ...props
}) {
  const { ref, mode, near, onLap, handlers } = useStage({ autoplay: true });
  return (
    <LoadContext value={whenToLoad(near, shape === "hero")}>
      <LapContext value={onLap}>
        <div
          ref={ref}
          {...handlers}
          {...props}
          className={styles.scene}
          data-shape={shape}
          data-half={half || undefined}
          data-window={window ? "inset" : shape === "hero" && window !== false ? "" : undefined}
          style={{
            ...(phone && { "--phone": `${phone}px` }),
            ...(box && { "--shape": box[0], "--fill": box[1] }),
          }}
          role={label ? "img" : undefined}
          aria-label={label}
        >
          <div inert={Boolean(label)} className={styles.picture}>
            <Picture of={Animation} mode={mode} />
          </div>
        </div>
      </LapContext>
    </LoadContext>
  );
}
