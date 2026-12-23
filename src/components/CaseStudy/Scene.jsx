"use client";

import { LoadContext, whenToLoad } from "@/components/Stage/ScenePhoto";
import { LapContext } from "@/components/Stage/turns";
import { useStage } from "@/components/Stage/useStage";
import styles from "./CaseStudy.module.css";

/**
 * A grey card holding one animation. The one nearest the middle of the screen plays; the rest wait.
 * Two side by side take turns.
 *
 * shape  "hero" for the first one, which fits the screen. Leave it out for the rest: the chapter's
 *        layout decides how large they are.
 * phone  how tall it is on a phone, in pixels, when what it shows needs less (or more) than usual.
 * label  says what the animation shows. Leave it out when the scene is made of real controls.
 */
export default function Scene({ shape, phone, label, children: Animation, ...props }) {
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
          style={phone ? { "--phone": `${phone}px` } : undefined}
          role={label ? "img" : undefined}
          aria-label={label}
        >
          {label ? (
            <div inert className={styles.picture}>
              <Animation mode={mode} />
            </div>
          ) : (
            <Animation mode={mode} />
          )}
        </div>
      </LapContext>
    </LoadContext>
  );
}
