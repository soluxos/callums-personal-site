import styles from "./Stage.module.css";

/** The space a scene is drawn in. It fills the card, and scenes size themselves with cqi and cqb. */
export default function Stage({ mode, className = "", ...props }) {
  return <div className={`${styles.stage} ${className}`} data-mode={mode} {...props} />;
}
