import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { picture } from "@/components/Stage/picture";
import { fontVariables } from "./fonts";
import { BeanIcon, BREWS, Icon } from "./icons";
import { Logo, Mark } from "./Logo";
import { Swap } from "./Swap";
import styles from "./ui.module.css";

export { Bag, BagLabel } from "./Bag";
export { COFFEES, MORE_COFFEES, VERDE_ALTO } from "./coffees";
export { BeanIcon, BREWS, Icon, Logo, Mark, Swap };

const cx = (...names) => names.filter(Boolean).join(" ");
const IMAGES = "/images/work/union-roasted";

/** Wraps anything built from this library: supplies its tokens and type. */
export function UnionUI({ className, ...props }) {
  return <div className={cx(styles.root, fontVariables, className)} {...props} />;
}

/** The brand's own photographs and cut-outs. `width` is how wide it's shown, in CSS pixels. */
export function Photo({ name, width = 400, fit = "cover", position, ...props }) {
  return (
    <Image
      src={`${IMAGES}/${name}.webp`}
      alt=""
      fill
      sizes={`${width}px`}
      draggable={false}
      style={{ objectFit: fit, objectPosition: position }}
      {...props}
    />
  );
}

/**
 * What everything that can be pressed is made of: see "States" in the stylesheet. It's live with
 * `onClick` or as a {...picture}, and only looks the part otherwise.
 *
 * solid   has a colour of its own, which a shade rises over
 * inside  wears its ring inside its edges, for things that fill whatever they're in
 */
export function Control({ solid, inside, className, ...props }) {
  const live = props.onClick || props.tabIndex !== undefined;
  const Tag = live ? "button" : "span";
  return (
    <Tag
      type={live ? "button" : undefined}
      className={cx(styles.control, solid && styles.shade, inside && styles.inside, className)}
      {...props}
    />
  );
}

/** Square, solid and spaced out. */
export function Button({ children, className, ...props }) {
  return (
    <Control solid className={cx(styles.button, className)} {...props}>
      <span className={styles.face}>{children}</span>
    </Control>
  );
}

function IconButton({ name, size, ...props }) {
  return (
    <Control className={styles.iconButton} {...props}>
      <Icon name={name} size={size} className={styles.face} />
    </Control>
  );
}

/** Back and forward, joined together. `shown` says which picture they've reached. */
export function Arrows({ shown, onBack, onNext, className }) {
  return (
    <div className={cx(styles.arrows, className)} role={onNext ? "group" : undefined}>
      <Control
        solid
        inside
        aria-label={onNext && "Previous picture"}
        title={shown}
        onClick={onBack}
        data-demo="back"
      >
        <Icon name="left" size={15} className={styles.face} />
      </Control>
      <Control
        solid
        inside
        aria-label={onNext && "Next picture"}
        title={shown}
        onClick={onNext}
        data-demo="next"
      >
        <Icon name="right" size={15} className={styles.face} />
      </Control>
    </div>
  );
}

/** A choice of one, with real radio buttons behind it when given `onChange`. */
function Choices({ className, label, options, active, onChange, demo }) {
  const name = useId();
  const Choice = onChange ? "label" : "span";
  return (
    <div className={className} role={onChange ? "radiogroup" : undefined} aria-label={label}>
      {options.map(({ value, text, face }) => (
        <Choice
          key={value}
          className={styles.control}
          data-active={value === active || undefined}
          data-demo={demo ? `${demo}-${value}` : undefined}
        >
          {onChange ? (
            <input
              type="radio"
              name={name}
              aria-label={text}
              checked={value === active}
              onChange={() => onChange(value)}
            />
          ) : null}
          {face}
        </Choice>
      ))}
    </div>
  );
}

/** The price is the button: `sizes` are { price, label } and `active` is the label of one. */
export function SizePicker({ sizes, ...props }) {
  const options = sizes.map(({ price, label }) => ({
    value: label,
    text: `${label}, ${price}`,
    face: (
      <>
        <b className={styles.face}>{price}</b>
        <small>{label}</small>
      </>
    ),
  }));
  return <Choices className={styles.sizes} label="Size" demo="size" options={options} {...props} />;
}

const GRINDS = {
  wholebean: "Wholebean",
  cafetiere: "Cafetiere",
  filter: "Filter",
  espresso: "Espresso",
};

export function GrindPicker(props) {
  const options = BREWS.map(name => ({
    value: name,
    text: GRINDS[name],
    face: (
      <>
        <Icon name={name} size={36} className={styles.face} />
        <small>{GRINDS[name]}</small>
      </>
    ),
  }));
  return (
    <Choices
      className={styles.grinds}
      label="Grind style"
      demo="grind"
      options={options}
      {...props}
    />
  );
}

const MOST = 5;

/** How many. Uses the browser's own menu, with the number rolling over underneath. */
export function Quantity({ value, onChange }) {
  return (
    <div className={cx(styles.control, styles.quantity)} data-demo="quantity">
      <span aria-hidden="true">Qty:</span>
      <span className={styles.roller} aria-hidden="true">
        <span style={{ "--value": value - 1 }}>
          {Array.from({ length: MOST }, (_, index) => (
            <i key={index}>{index + 1}</i>
          ))}
        </span>
      </span>
      <Icon name="down" size={14} />
      {onChange ? (
        <select
          aria-label="Quantity"
          value={value}
          onChange={event => onChange(Number(event.target.value))}
        >
          {Array.from({ length: MOST }, (_, index) => (
            <option key={index}>{index + 1}</option>
          ))}
        </select>
      ) : null}
    </div>
  );
}

/**
 * The two halves of buying something, sharing one outline.
 *
 * state  "adding" fills the button with coffee, and "added" says that it's in the basket. It can be
 *        pressed again all the while.
 */
export function AddToBasket({ quantity, onQuantity, onAdd, state }) {
  return (
    <div className={styles.buy}>
      <Button
        onClick={onAdd}
        aria-label={onAdd && "Add to basket"}
        data-state={state}
        data-demo="add"
      >
        <Swap on={state}>
          {state === "added" ? (
            <span className={styles.added}>
              <Icon name="tick" size={15} />
              Added
            </span>
          ) : state === "adding" ? (
            "Adding"
          ) : (
            "Add to basket"
          )}
        </Swap>
      </Button>
      <Quantity value={quantity} onChange={onQuantity} />
    </div>
  );
}

/** A coffee's name, the way it's printed on its bag. */
export function NameBanner({ coffee, as: Tag = "p", className }) {
  return (
    <div className={cx(styles.shade, styles.banner, className)}>
      <Swap on={coffee.name}>
        <Tag className={styles.name}>{coffee.name}</Tag>
        <small>{coffee.origin}</small>
      </Swap>
    </div>
  );
}

const LEVELS = ["Light", "Medium", "Dark"];

/** One bean for light, three for dark. Works when given `onChange`. */
export function Roast({ level, onChange, className }) {
  const beans = LEVELS.map((name, index) => ({
    value: index,
    text: name,
    face: <BeanIcon className={styles.face} />,
  }));
  return (
    <div className={cx(styles.roast, className)} style={{ "--level": level }}>
      <Choices label="Roast" options={beans} active={level} onChange={onChange} />
    </div>
  );
}

/** Written by hand, as if by whoever tasted it. */
export const Score = ({ children }) => <span className={styles.score}>{children}</span>;

/** The band of facts under a coffee. `shown` brings them in one after another. */
export function Facts({ coffee, shown = true }) {
  const facts = [
    ["Roast", <Roast key="roast" level={coffee.roast} />],
    ["Quality score", <Score key="score">{coffee.score}</Score>],
    ["Best brewed as", ["pot", "espresso", "kettle"].map(name => <Icon key={name} name={name} />)],
    ["Processing method", <Icon key="honey" name="honey" size={17} />],
  ];
  return (
    <dl className={cx(styles.shade, styles.facts)} data-shown={shown || undefined}>
      {facts.map(([name, value], index) => (
        <div key={name} style={{ "--index": index }}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export const Ribbon = ({ children }) => <span className={styles.ribbon}>{children}</span>;

export const Price = ({ children }) => <span className={styles.price}>{children}</span>;

export function Notes({ coffee }) {
  return (
    <div className={styles.notes}>
      <em>Notes of</em>
      <Swap on={coffee.notes}>
        <b>{coffee.notes}</b>
      </Swap>
    </div>
  );
}

/** A coffee in a list of them. `children` stand in front of its photograph. */
export function ProductCard({ coffee, width = 360, className, children, ...props }) {
  const Tag = props.onClick ? "button" : "article";
  return (
    <Tag
      type={props.onClick ? "button" : undefined}
      className={cx(styles.control, styles.product, className)}
      {...props}
    >
      <div className={styles.productPhoto}>
        <Swap on={coffee.id} move="open">
          <Photo name={coffee.id} width={width} />
        </Swap>
        {children}
        <Ribbon>Limited parcel</Ribbon>
        <Price>
          <Swap on={coffee.price}>{coffee.price}</Swap>
        </Price>
      </div>
      <NameBanner coffee={coffee} />
      <div className={styles.productText}>
        <Notes coffee={coffee} />
        <p>
          <Swap on={coffee.line}>{coffee.line}</Swap>
        </p>
        <div className={styles.productFacts}>
          <span>
            Quality score: <Score>{coffee.score}</Score>
          </span>
          <span>
            Roast: <Roast level={coffee.roast} />
          </span>
        </div>
      </div>
    </Tag>
  );
}

const MOVES = {
  // Takes the weight of whatever landed in it.
  catch: [
    {},
    { translate: "0 9%", rotate: "2deg", offset: 0.16 },
    { translate: "0 -9%", rotate: "-7deg", offset: 0.42 },
    { translate: "0 1%", rotate: "3deg", offset: 0.7 },
    {},
  ],
  // Pours away from its handle.
  tip: [
    {},
    { translate: "9% -4%", rotate: "-42deg", offset: 0.3 },
    { translate: "9% -4%", rotate: "-42deg", offset: 0.5 },
    { rotate: "5deg", offset: 0.8 },
    {},
  ],
};

/** The basket is a mug. It fills up, and pours out again when it's emptied. */
export function Mug({ count = 0, onClick }) {
  const id = useId();
  const mug = useRef(null);
  const moving = useRef(null);
  const move = name => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    moving.current?.cancel();
    moving.current = mug.current.animate(MOVES[name], { duration: 760, easing: "ease-in-out" });
  };

  const before = useRef(count);
  useEffect(() => {
    if (count !== before.current) move(count > before.current ? "catch" : "tip");
    before.current = count;
  }, [count]);

  // The last number stays on its badge while that goes.
  const [last, setLast] = useState(count);
  if (count && count !== last) setLast(count);

  return (
    <Control
      className={cx(styles.iconButton, styles.mug)}
      data-demo="mug"
      style={{ "--level": Math.min(1, count / 5) }}
      aria-label={onClick && (count ? `Basket, ${count} in it. Empty it` : "Basket, empty")}
      onClick={
        onClick &&
        (() => {
          if (!count) move("tip"); // Nothing comes out.
          onClick();
        })
      }
    >
      <svg ref={mug} viewBox="0 0 40 40" className={styles.face} aria-hidden="true">
        <clipPath id={`${id}mug`}>
          <path d="M7.500 7.5h21v22a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3z" />
        </clipPath>
        <g clipPath={`url(#${id}mug)`}>
          <g className={styles.coffee}>
            <path d="M-24 6c5.300 0 5.3-3 10.6-3S-8.1 6-2.8 6 2.5 3 7.8 3s5.300 3 10.6 3S23.700 3 29 3s5.300 3 10.6 3S44.900 3 50.2 3 55.5 6 60.8 6v44H-24z" />
          </g>
        </g>
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
          d="M6 6h24v24a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4zM30 11.5h2.500a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H30"
        />
      </svg>
      <b key={last} data-gone={!count || undefined}>
        {last || null}
      </b>
    </Control>
  );
}

const LINKS = ["Coffee", "Subscriptions", "Gifts", "Quiz", "Wholesale", "Learn", "Impact", "About"];

export const Announcement = ({ children = "Free delivery on orders over £30" }) => (
  <p className={styles.announcement}>{children}</p>
);

/** Words that draw a line under themselves, as the logo does. */
const Underlined = ({ children }) => <span className={styles.underlined}>{children}</span>;

/**
 * The top of every page. `links` is how many of the site's sections there's room for. The basket
 * works when given `onBasket`. The rest has nowhere to go, but answers all the same.
 */
export function Header({ count, onBasket, links = LINKS.length }) {
  const live = onBasket ? picture : null;
  return (
    <div className={styles.header}>
      <Control className={styles.headerLogo} {...live}>
        <Logo />
      </Control>
      <div className={styles.links}>
        {LINKS.slice(0, links).map(link => (
          <Control key={link} className={styles.link} {...live}>
            <Underlined>{link}</Underlined>
          </Control>
        ))}
      </div>
      <div className={styles.tools}>
        <IconButton name="search" size={19} {...live} />
        <IconButton name="person" size={20} {...live} />
        <Mug count={count} onClick={onBasket} />
      </div>
    </div>
  );
}

/** Where the site points you on to more. */
export function MoreLink({ title, children, ...props }) {
  return (
    <Control className={cx(styles.link, styles.moreLink)} {...props}>
      <small>{title}</small>
      <b>
        <Underlined>{children}</Underlined>
        <Icon name="right" size={13} />
      </b>
    </Control>
  );
}

/** Shown by a demonstration, never by a real pointer. */
export function Cursor({ x, y, pressed, hidden }) {
  return (
    <div
      className={styles.cursor}
      style={{ transform: `translate(${x}px, ${y}px)` }}
      data-pressed={pressed || undefined}
      data-hidden={hidden || undefined}
      aria-hidden="true"
    >
      <svg viewBox="0 0 22 24" width="22" height="24">
        <path
          fill="#17120f"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
          d="M2.500 2.2v16.400l4.400-4 2.9 6.6 3-1.3-2.8-6.4h6z"
        />
      </svg>
    </div>
  );
}
