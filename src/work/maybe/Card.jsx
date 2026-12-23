"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import styles from "./Card.module.css";
import { Agency, Drink, Heading, MaybeUI, NavBar, PostCard, ProductCard } from "./ui";

const STEPS = [
  ["agency", 2700],
  ["post", 2500],
  ["top", 1050],
  ["pour", 4300],
];

function Page({ place, drink, ready }) {
  return (
    <div className={styles.page} style={{ "--place": place }}>
      <NavBar links={["Home", "About", "Blog", "Contact"]} current="Home" />
      <Heading>I’m Mike Wazowski. Product designer & developer</Heading>
      <ProductCard name="Super" price={49}>
        <Drink id={`maybe-drink-${place}`} state={drink} />
      </ProductCard>
      <ProductCard name="Super" price={49}>
        <Agency />
      </ProductCard>
      <PostCard
        title="Starting and growing a career in web design"
        src="/images/photos/lily.webp"
        focus="50% 50%"
        ready={ready}
      />
    </div>
  );
}

/**
 * The template's home page on a card shaped like the phone you'd read it on. It scrolls down past its
 * own end, where the next one starts, and a drink gets poured. That's where it waits, on the work.
 */
export default function Card({ mode }) {
  const { step, index, lap } = useLoop(STEPS, { mode, rest: "pour" });
  // From here on it's the next page along, though that lap hasn't been counted yet.
  const top = lap + (index >= 2 ? 1 : 0);

  return (
    <Stage mode={mode}>
      <MaybeUI className={styles.scene} data-step={step}>
        <div className={styles.strip} style={{ "--lap": top }}>
          {[lap, lap + 1].map(place => (
            <Page
              key={place}
              place={place}
              ready={mode === "rest" || mode === "play"}
              drink={place === lap ? "full" : step === "pour" && index === 3 ? "pouring" : "empty"}
            />
          ))}
        </div>
      </MaybeUI>
    </Stage>
  );
}
