import {
  ArrowUpIcon,
  CheckIcon,
  ChevronRightIcon,
  EnvelopeClosedIcon,
  MixerHorizontalIcon,
  PlusIcon,
} from "@radix-ui/react-icons";
import { picture } from "@/components/Stage/picture";
import { fontVariables } from "./fonts";
import styles from "./first.module.css";

const cx = (...names) => names.filter(Boolean).join(" ");

/** Wraps anything built from this library: supplies its tokens and type. */
export function FirstUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

export function Logo({ wordmark = true }) {
  return (
    <span className={styles.logo}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#3e63dd" />
        <circle cx="20" cy="18" r="14" fill="#fff" />
        <circle cx="24" cy="18" r="9" fill="#3e63dd" />
      </svg>
      {wordmark ? <span>Prospero</span> : null}
    </span>
  );
}

// Everyone's portrait, side by side in one image.
const PEOPLE = ["ada", "leo", "zora", "sam", "ben", "iris", "raj", "phil", "prospero"];
export const TEAMMATES = PEOPLE.slice(0, 7);
export const EVERYONE = PEOPLE.slice(0, 8);

/** `name` is a teammate or an agent. Anything else is shown as an initial: a person signed in. */
export function Avatar({ name, size = 32, className }) {
  const index = PEOPLE.indexOf(name);
  return (
    <span
      className={cx(styles.avatar, className)}
      style={{
        "--size": size,
        backgroundPosition: index < 0 ? undefined : `${(index / (PEOPLE.length - 1)) * 100}% 0`,
      }}
      data-initial={index < 0 || undefined}
    >
      {index < 0 ? name[0].toUpperCase() : null}
    </span>
  );
}

/**
 * Someone on the home screen, ready to be given a job, which they answer to when they're `pressable`.
 * Without a `name` it's only the outline.
 */
export function Teammate({ avatar, name, role, tools = 3, pressable, className, ...props }) {
  const Card = pressable ? "button" : "div";
  return (
    <Card
      type={pressable ? "button" : undefined}
      className={cx(styles.control, styles.teammate, className)}
      {...props}
    >
      <Avatar name={avatar} size={52} />
      {name ? <strong>{name}</strong> : <i style={{ "--width": 0.5 }} />}
      {role ? <span>{role}</span> : <i data-faint style={{ "--width": 0.74 }} />}
      <span className={styles.tools}>
        {Array.from({ length: tools }, (_, index) => (
          <b key={index} />
        ))}
      </span>
    </Card>
  );
}

/** One turn in a conversation. `tone` boxes it in an agent's colour. */
export function Message({ avatar, name, role, time, tone, className, children, ...props }) {
  return (
    <article className={cx(styles.message, className)} data-tone={tone} {...props}>
      <Avatar name={avatar} />
      <div className={styles.body}>
        <header>
          <strong>
            {name}
            {role ? ` • ${role}` : null}
          </strong>
          <time>{time}</time>
        </header>
        {children}
      </div>
    </article>
  );
}

/**
 * Names a teammate inside a sentence. While `picking`, everyone's portrait runs past and stops on
 * them; the name then opens out from the portrait it stopped on. A button when given `onClick`.
 */
export function AgentChip({ avatar, name, role, picking, open = true, onClick, ...props }) {
  const reel = [...TEAMMATES, ...TEAMMATES, ...TEAMMATES];
  const Chip = onClick ? "button" : "span";
  return (
    <Chip
      type={onClick ? "button" : undefined}
      className={cx(styles.control, styles.chip)}
      aria-busy={(onClick && picking) || undefined}
      onClick={picking ? undefined : onClick}
      data-picking={picking || undefined}
      data-open={open || undefined}
      style={{ "--stops": reel.length }}
      {...props}
    >
      <span className={styles.reel}>
        <span>
          {reel.map((person, index) => (
            <Avatar key={index} name={person} size={20} />
          ))}
          <Avatar name={avatar} size={20} />
        </span>
      </span>
      <span className={styles.chipName}>
        {name} • {role}
      </span>
    </Chip>
  );
}

/** Shows an agent's working. It shimmers while `active`. */
export function Thought({ active, children }) {
  return (
    <span className={styles.thought} data-active={active || undefined}>
      <span>Thinking</span>
      <span>{children}</span>
      <i aria-hidden="true">
        <ChevronRightIcon />
      </i>
    </span>
  );
}

/** Text that arrives a word at a time, each word in its final place so nothing reflows. */
export function Stream({ text, shown, pace = 55 }) {
  return (
    <p className={styles.stream} data-shown={shown || undefined}>
      {text.split(" ").map((word, index) => (
        <span key={index} style={{ transitionDelay: shown ? `${index * pace}ms` : "0ms" }}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}

const SEVERITY = { critical: "Critical", high: "High", low: "Low" };

/** Rows that find their own order: give each a `rank` and they move to it. */
export function Ranking({ rows, state }) {
  return (
    <ol className={styles.ranking} style={{ "--rows": rows.length }} data-state={state}>
      {rows.map(({ label, severity, amount, rank }, index) => (
        <li
          key={label}
          data-severity={severity}
          style={{ "--place": state === "ranked" ? rank : index, "--index": index }}
        >
          <span>{label}</span>
          <i style={{ "--amount": amount }} />
          <b>{SEVERITY[severity]}</b>
        </li>
      ))}
    </ol>
  );
}

export function Done({ children }) {
  return (
    <span className={styles.done}>
      <EnvelopeClosedIcon aria-hidden="true" />
      <span>{children}</span>
      <CheckIcon aria-hidden="true" />
    </span>
  );
}

/** The box you ask in. Send turns blue once there is something to send. */
export function Composer({ placeholder, value, typing, pressed, className, ...props }) {
  return (
    <div className={cx(styles.composer, className)} {...props}>
      <p data-empty={!value || undefined}>
        {value || placeholder}
        {typing ? <i className={styles.caret} /> : null}
      </p>
      <footer>
        <button type="button" className={cx(styles.control, styles.tool)} {...picture}>
          <PlusIcon />
        </button>
        <button type="button" className={cx(styles.control, styles.tool)} {...picture}>
          <MixerHorizontalIcon />
        </button>
        <button
          type="button"
          aria-label="Send"
          aria-disabled={!value}
          className={cx(styles.control, styles.send)}
          data-pressed={pressed || undefined}
        >
          <ArrowUpIcon />
        </button>
      </footer>
    </div>
  );
}
