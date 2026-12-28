import styles from "./Mat.module.css";

/** A craft knife, with the point of its blade at the bottom left. */
export default function Knife({ ref }) {
  return (
    <div ref={ref} className={styles.knife} aria-hidden="true">
      <svg viewBox="0 0 150 14">
        {/* The blade, and the edge that's been ground onto it. */}
        <path d="M0 8.4 27 2.2h7v8.6H8.2z" fill="#dfe3e6" />
        <path d="M0 8.4 8.2 10.8H34V9H7.4z" fill="#b4bbc0" />
        {/* The collar that grips it, with its slot. */}
        <path d="M33 2.6 40 1.4h6v11.2h-6l-7-1.2z" fill="#aeb5ba" />
        <path d="M33 6.3h9v1.4h-9z" fill="#6f777d" />
        {/* The grip. */}
        <path d="M46 1h30v12H46z" fill="#c5cbcf" />
        <path
          d="M48.5 1v12M51.5 1v12M54.5 1v12M57.5 1v12M60.5 1v12M63.5 1v12M66.5 1v12M69.5 1v12M72.5 1v12"
          stroke="#8b9398"
        />
        {/* And the barrel. */}
        <path d="M76 1.6h69a5 5 0 0 1 5 5v.8a5 5 0 0 1-5 5H76z" fill="#d6dadd" />
        <path d="M76 1.6h69a5 5 0 0 1 4.6 3.1H76z" fill="#f1f3f4" />
        <path d="M76 9.8h73.4a5 5 0 0 1-4.4 2.6H76z" fill="#b2b9be" />
      </svg>
    </div>
  );
}
