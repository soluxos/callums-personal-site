import Image from "next/image";
import { Logo } from "./Logo";
import styles from "./Bag.module.css";

const IMAGES = "/images/work/union-roasted";

/*
 * A bag of Union coffee. The paper is the real bag, cut out of the photograph on the site. What's
 * printed on it is redrawn over the top, in the photograph's own coordinates, so it stays crisp.
 *
 * Every bag defines the same gradients and curves under the same ids, so whichever one the browser
 * finds first is right for all of them.
 */

/** Which box each grind ticks on the front of the bag, as [x, y]. */
const BOXES = {
  wholebean: [100, 707],
  cafetiere: [202.5, 707],
  espresso: [299, 707],
  filter: [100, 731.5],
};

function Print({ grind }) {
  const [x, y] = BOXES[grind] ?? [];
  return (
    <svg viewBox="0 0 492 782" className={styles.print} aria-hidden="true">
      <defs>
        <linearGradient id="union-foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9ac6e" />
          <stop offset=".3" stopColor="#8a5423" />
          <stop offset=".52" stopColor="#f6dcae" />
          <stop offset=".74" stopColor="#8f5826" />
          <stop offset="1" stopColor="#6d3f17" />
        </linearGradient>
      </defs>
      <g stroke="url(#union-foil)" fill="none" strokeWidth="2.6">
        <path d="M217 224a33 33 0 0 1 48-42.6M275 194a33 33 0 0 1-48 42.8" />
      </g>
      <g fill="url(#union-foil)" className={styles.caps}>
        <path d="m261.5 176.5 10.5 7.8-12.5 3.2zM230.5 241.2l-10.5-7.8 12.5-3.2z" />
        <text x="246" y="201.5" fontSize="11.5" textLength="37">
          UNION
        </text>
        <text x="246" y="213" fontSize="11.5" textLength="38">
          DIRECT
        </text>
        <text x="246" y="224.5" fontSize="11.5" textLength="36">
          TRADE
        </text>
      </g>
      <g fill="none" stroke="#33201c" strokeWidth="1.1" opacity=".88">
        <path d="M100 707h291v47.7H100zM100 731.5h291M122.5 707v47.7M202.5 707v24.5M224.3 707v24.5M299 707v24.5M321 707v24.5" />
      </g>
      <g className={styles.boxes}>
        <text x="129" y="723.6">
          WHOLEBEAN
        </text>
        <text x="231" y="723.6">
          CAFETIÈRE
        </text>
        <text x="327.5" y="723.6">
          ESPRESSO
        </text>
        <text x="129" y="747.4">
          STOVETOP / FILTER / AEROPRESS
        </text>
      </g>
      {grind ? (
        <path
          key={grind}
          className={styles.tick}
          d={`M${x + 4.5} ${y + 13.5}c2.4 1.2 4.3 3.5 5.5 6.5 3.4-8.7 8.3-15.6 15-21.5`}
        />
      ) : null}
    </svg>
  );
}

const ROASTS = ["Light", "Medium", "Dark"];

/** The sticker that says which coffee it is. */
export function BagLabel({ coffee, ...props }) {
  const { name, origin, notes, roast, rows, label, nameSize = 27 } = coffee;
  // Longer names start closer to the stamp.
  const middle = name.length > 11 ? 211 : 189;
  return (
    <svg viewBox="0 0 367 250" className={styles.label} aria-hidden="true" {...props}>
      <path fill="#f6f5f7" d="M0 0h367v250H0z" />
      <path fill="#a04510" d="M0 0h367v92.5H0z" />
      <g transform="translate(45.5 44)">
        <path id="union-stamp" fill="none" d="M-21.5 0a21.5 21.5 0 1 1 0 .1" />
        <text className={styles.ring} fill="#f6e3d3" fontSize="7.3">
          <textPath href="#union-stamp" textLength="131">
            MICROLOT • ESTATE SELECTION •
          </textPath>
        </text>
        <g className={styles.stamp} transform="rotate(-21)">
          <text y="-1">LIMITED</text>
          <text y="7.5">PARCEL</text>
        </g>
      </g>
      <text className={styles.name} x={middle} y="54.5" fontSize={nameSize}>
        {name}
      </text>
      <text className={styles.origin} x={middle} y="71.8">
        {origin}
      </text>
      <text className={styles.notesOf} x="187.5" y="109.5">
        Notes of
      </text>
      <text className={styles.notes} x="187.5" y="125.3">
        {notes}
      </text>
      <path fill="none" stroke="#c79a72" strokeWidth=".9" d="M18.5 132.5h339M187.5 132.5V224" />
      {rows.map(([key, value], index) => (
        <g key={key} className={styles.row} transform={`translate(0 ${149 + index * 11.4})`}>
          <text x="92" textAnchor="end">
            {key}
          </text>
          <text x="94.5">:</text>
          <text x="99">{value}</text>
        </g>
      ))}
      {label?.map((text, index) => (
        <text key={text} className={styles.row} x="103" y={150 + index * 11.4} textAnchor="middle">
          {text}
        </text>
      ))}
      <g transform="translate(213 148)">
        {ROASTS.map((level, index) => (
          <circle
            key={level}
            cx={index * 17.7}
            r="6.9"
            fill={index === roast ? "#2b1b33" : "none"}
            stroke="#2b1b33"
            strokeWidth=".9"
          />
        ))}
        <path
          fill="#f6f5f7"
          transform={`translate(${roast * 17.7} .4)`}
          d="M0-4.8C2.2-2.4 3.9-.7 3.9 1.3 3.9 2.5 3 3.3 2 3.3 1 3.3 .4 2.7 0 1.9-.4 2.7-1 3.3-2 3.3-3 3.3-3.9 2.5-3.9 1.3-3.9-.7-2.2-2.4 0-4.8Z"
        />
      </g>
      <text className={styles.roast} x="230.5" y="165.8">
        {ROASTS[roast]} roast
      </text>
      <g transform="translate(230.5 199)">
        <path id="union-hands" fill="none" d="M-19 0a19 19 0 1 1 0 .1" />
        <text className={styles.ring} fill="#a8693a" fontSize="7">
          <textPath href="#union-hands" textLength="116">
            HAND-ROASTED • HAND-PACKED •
          </textPath>
        </text>
      </g>
      <g transform="translate(317.5 0)" className={styles.corp}>
        <text y="179">Certified</text>
        <circle cy="197" r="14.3" fill="none" stroke="#1d1a1f" strokeWidth="2" />
        <text y="203.8" fontSize="19.5" fontWeight="600">
          B
        </text>
        <path stroke="#1d1a1f" strokeWidth="2" d="M-15 216.3h30" />
        <text y="225">Corporation</text>
      </g>
      <path fill="url(#union-light)" d="M0 0h367v250H0z" />
      <linearGradient id="union-light" x1="0" y1="0" x2="1" y2=".35">
        <stop offset="0" stopColor="#4a2a10" stopOpacity=".16" />
        <stop offset=".34" stopColor="#ffffff" stopOpacity=".07" />
        <stop offset=".62" stopColor="#4a2a10" stopOpacity=".02" />
        <stop offset="1" stopColor="#4a2a10" stopOpacity=".12" />
      </linearGradient>
    </svg>
  );
}

/**
 * grind   ticks its box on the front
 * width   roughly how wide it's shown, in CSS pixels
 * children take the label's place, for scenes that change it
 */
export function Bag({ coffee, grind, width = 340, className = "", children, ...props }) {
  return (
    <div className={`${styles.bag} ${className}`} {...props}>
      <Image
        src={`${IMAGES}/bag.webp`}
        alt=""
        width={984}
        height={1564}
        sizes={`${width}px`}
        loading="eager"
        draggable={false}
      />
      <Logo className={styles.logo} />
      <Print grind={grind} />
      <div className={styles.sticker}>{children ?? <BagLabel coffee={coffee} />}</div>
    </div>
  );
}
