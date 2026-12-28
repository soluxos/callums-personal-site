import { ArrowRightIcon } from "@radix-ui/react-icons";
import { picture } from "@/components/Stage/picture";
import ScenePhoto from "@/components/Stage/ScenePhoto";
import { fontVariables } from "./fonts";
import styles from "./ui.module.css";

const cx = (...names) => names.filter(Boolean).join(" ");

/** Wraps anything built from this library: supplies its tokens and type. */
export function CrispUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

export function Logo() {
  return (
    <svg viewBox="0 0 24 24" className={styles.logo} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M4.5 15.500c4-.2 3-5 6.500-5.300s2.500-4.200 5.500-5M8.500 20.500c4-.2 3-5 6.500-5.300s2.500-4.200 5.500-5" />
      </g>
    </svg>
  );
}

export function NavBar({ links, current }) {
  return (
    <nav className={styles.nav}>
      <span>
        <Logo />
        Crisp
      </span>
      <ul>
        {links.map(link => (
          <li key={link} data-current={link === current || undefined}>
            {link}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The menu, afloat over everything. `onPick` makes it work. */
export function FloatingNav({ links, current, onPick, className }) {
  const Item = onPick ? "button" : "span";
  return (
    <div className={cx(styles.floating, className)}>
      {links.map(link => (
        <Item
          key={link}
          data-current={link === current || undefined}
          {...(onPick && {
            type: "button",
            "aria-pressed": link === current,
            onClick: () => onPick(link),
          })}
        >
          {link}
        </Item>
      ))}
    </div>
  );
}

/** The latest from the blog, a line each. */
export function Posts({ title, posts, className }) {
  return (
    <div className={cx(styles.posts, className)}>
      <p>{title}</p>
      {posts.map(post => (
        <button key={post} type="button" {...picture}>
          {post}
          <span>
            <ArrowRightIcon />
          </span>
        </button>
      ))}
    </div>
  );
}

/**
 * A project, as large as the space allows. `src` is a public photo and `focus` the part to keep in
 * view; the photo is a little taller than its frame, so `shift` can move it as the page does.
 */
export function Project({ title, src, focus, sizes, className }) {
  return (
    <figure className={cx(styles.project, className)}>
      <div>
        <ScenePhoto src={src} fill sizes={sizes} style={{ objectPosition: focus }} />
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

export function Greeting({ children, className }) {
  return <p className={cx(styles.greeting, className)}>{children}</p>;
}

/** A pendant lamp, hung by its cord from a point: whatever holds it can swing it. */
export function Lamp({ className }) {
  return (
    <svg viewBox="-130 0 260 150" className={cx(styles.lamp, className)} aria-hidden="true">
      <defs>
        <linearGradient id="crisp-shade" x1="0" x2="1">
          <stop offset="0" stopColor="#0c0c0d" />
          <stop offset=".17" stopColor="#3c3b3d" />
          <stop offset=".3" stopColor="#58575a" />
          <stop offset=".46" stopColor="#232224" />
          <stop offset=".8" stopColor="#151416" />
          <stop offset=".95" stopColor="#2f2d2e" />
          <stop offset="1" stopColor="#0c0c0d" />
        </linearGradient>
        <linearGradient id="crisp-fall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".5" />
          <stop offset=".55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#ffb765" stopOpacity=".16" />
        </linearGradient>
        <linearGradient id="crisp-brass" x1="0" x2="1">
          <stop offset="0" stopColor="#4d3d22" />
          <stop offset=".32" stopColor="#d8b878" />
          <stop offset=".6" stopColor="#8d7142" />
          <stop offset="1" stopColor="#3f311a" />
        </linearGradient>
        <radialGradient id="crisp-inside" cx=".5" cy=".62" r=".52">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset=".4" stopColor="#ffeec7" />
          <stop offset="1" stopColor="#f0b560" />
        </radialGradient>
      </defs>
      <path d="M-5 0h10v14H-5Z" fill="#1d1c1d" />
      <path d="M-11 13h22l3 17h-28Z" fill="url(#crisp-brass)" />
      <path d="M-15 29.500h30v4h-30Z" fill="#241d11" />
      {["url(#crisp-shade)", "url(#crisp-fall)"].map(fill => (
        <path
          key={fill}
          d="M-20 33.500h40c6 9 18 13 36 20 40 15 66 38 70 70h-252c4-32 30-55 70-70 18-7 30-11 36-20Z"
          fill={fill}
        />
      ))}
      <ellipse cy="123.500" rx="126" ry="15.500" fill="#0d0c0c" />
      <ellipse cy="124.500" rx="122" ry="13.500" fill="url(#crisp-inside)" />
      <path
        d="M-126 123.500a126 15.500 0 0 0 252 0"
        fill="none"
        stroke="#ffd79a"
        strokeOpacity=".75"
        strokeWidth="1.2"
      />
    </svg>
  );
}
