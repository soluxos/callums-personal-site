"use client";

import { useEffect, useState } from "react";
import { picture } from "@/components/Stage/picture";
import Stage from "@/components/Stage/Stage";
import { Agency, Drink, Heading, MaybeUI, NavBar, PostCard, ProductCard } from "../ui";
import styles from "./Home.module.css";

// What the glass does next, and when: a full one waits to be asked, or for its turn.
const NEXT = { draining: ["pouring", 1000], pouring: ["full", 3200], full: ["draining", 2800] };

/** The template's home page. The drink gets poured now and then, or whenever someone presses it. */
export default function Home({ mode }) {
  const [drink, setDrink] = useState("full");
  const moving = mode === "play" || mode === "rest";
  const waiting = drink === "full" && mode !== "play";

  useEffect(() => {
    if (!moving || waiting) return;
    const [next, wait] = NEXT[drink];
    const timer = setTimeout(() => setDrink(next), wait);
    return () => clearTimeout(timer);
  }, [moving, waiting, drink]);

  return (
    <Stage mode={mode}>
      <MaybeUI className={styles.scene} role="group" aria-label="Maybe’s home page">
        <div className={styles.nav}>
          <NavBar links={["Home", "About", "Blog"]} current="Home" />
        </div>
        <div className={styles.hello}>
          <Heading>I’m Mike Wazowski. Product designer & developer</Heading>
          <p>
            Developer by day, designer by night, I spend my time making beautiful digital
            experiences.
          </p>
        </div>
        <div className={styles.products}>
          <ProductCard
            name="Super"
            price={49}
            press={{
              "aria-label": "Pour another drink",
              onClick: () => mode !== "still" && drink === "full" && setDrink("draining"),
            }}
          >
            <Drink id="maybe-home-drink" state={drink} />
          </ProductCard>
          <ProductCard name="Super" price={49} press={picture}>
            <div className={styles.smaller}>
              <Agency />
            </div>
          </ProductCard>
          <PostCard
            title="Starting and growing a career in web design"
            src="/images/photos/lily.webp"
            focus="50% 50%"
            press={picture}
          />
        </div>
        <div className={styles.about}>
          <p>
            I became a designer so that I could make some lovely products, that are a joy to use.
          </p>
          <p>
            I’m a designer & developer based in the South East of the UK. As well as creating
            products for clients, I also work on side projects for other designers and developers on
            the web.
          </p>
        </div>
      </MaybeUI>
    </Stage>
  );
}
