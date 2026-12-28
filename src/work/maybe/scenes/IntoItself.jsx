"use client";

import { useRef } from "react";
import Stage from "@/components/Stage/Stage";
import { Heading, HeyYou, MaybeUI, NavBar, NipAndTuck, ProductCard } from "../ui";
import styles from "./IntoItself.module.css";
import { useZoom } from "./useZoom";

// Pages inside pages. By the last of them there is nothing left to see.
const DEPTH = 5;

function Page({ depth }) {
  return (
    <div className={styles.page}>
      <div className={styles.nav}>
        <NavBar links={["Home", "About", "Blog"]} current="Home" />
      </div>
      <div className={styles.heading}>
        <Heading>
          I’m Mike Wazowski. <span>Product designer & developer</span>
        </Heading>
      </div>
      <div className={styles.products}>
        <ProductCard name="Hey you" price={49}>
          <HeyYou />
        </ProductCard>
        <ProductCard name="Maybe" price={20}>
          {depth ? (
            <div className={styles.inside}>
              <Page depth={depth - 1} />
            </div>
          ) : null}
        </ProductCard>
        <ProductCard name="Nip and Tuck" price={49}>
          <NipAndTuck />
        </ProductCard>
      </div>
    </div>
  );
}

/** The template's home page sells the template, so its own picture is on it. Into which we go. */
export default function IntoItself({ mode }) {
  const zoom = useRef(null);
  useZoom(zoom, mode);

  return (
    <Stage mode={mode}>
      <MaybeUI className={styles.scene}>
        <div ref={zoom} className={styles.zoom}>
          <Page depth={DEPTH} />
        </div>
      </MaybeUI>
    </Stage>
  );
}
