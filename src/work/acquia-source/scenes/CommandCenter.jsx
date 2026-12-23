"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop, useTyping } from "@/components/Stage/useSequence";
import { Button, Icon, Logo, Message, MessageBox, PixelImage, SourceUI } from "../ui";
import styles from "./CommandCenter.module.css";

const STEPS = [
  ["clear", 1000],
  ["type", 2950],
  ["send", 420],
  ["build", 2100],
  ["reply", 3200],
];

const PROMPT =
  "I’d like to create a new Moltens marketing website for Valentine’s Day with romantic themes and special offers.";

const RAIL = ["spark", "dashboard", "ai", "globe", "folder", "assets", "work"];

const Opening = () => (
  <div className={styles.opening}>
    <Message from="you" time="09:15">
      Hi! I’d like to create a new landing page for our product launch.
    </Message>
    <Message time="09:15">
      Great! I can help you build a landing page. What’s your product about and what sections would
      you like to include?
    </Message>
  </div>
);

/**
 * Command Center, the first version of Source: its AI panel builds a site from a prompt. The
 * conversation scrolls on to an identical start, so it can begin again without going back.
 */
export default function CommandCenter({ mode }) {
  const { step, index } = useLoop(STEPS, { mode, rest: "reply" });
  const typing = step === "type";
  const typed = useTyping(PROMPT, { typing, done: false, speed: 24 });
  const built = step === "build" || step === "reply";
  const sent = step === "send" || built;

  return (
    <Stage mode={mode}>
      <SourceUI className={styles.scene} data-step={step}>
        <div className={styles.window}>
          <div className={styles.rail}>
            <Logo drop size={27} />
            {RAIL.map(name => (
              <Icon key={name} name={name} size={16} />
            ))}
            <b>M</b>
            <Icon name="administration" size={16} />
          </div>

          <div className={styles.preview}>
            <header className={styles.crumbs}>
              <b>Sites</b>
              <i />
              <span>All sites</span>
              <em>/</em>
              <span>Moltens.com</span>
              <em>/</em>
              <span>Site preview</span>
            </header>
            <div className={styles.bar}>
              <Button variant="outline">
                <Icon name="chevron" size={10} className={styles.back} />
                Back to Sites
              </Button>
              <h4>Moltens Valentine’s Day</h4>
              <Button variant="outline">Edit</Button>
              <Button>Publish</Button>
            </div>
            <div className={styles.site}>
              <PixelImage
                src="/images/work/acquia-source/moltens.webp"
                width={1200}
                height={757}
                sharp={built}
                still={index < 0}
              />
            </div>
          </div>

          <div className={styles.panel}>
            <header>
              <b>AI</b>
              <div>
                <strong>Acquia AI</strong>
                <small>AI Assistant</small>
              </div>
              <Button variant="outline" size="small">
                New chat
              </Button>
            </header>
            <div className={styles.thread}>
              <div className={styles.roll}>
                <div className={styles.conversation}>
                  <Opening />
                  <div className={styles.turn} data-shown={sent || step === "clear" || undefined}>
                    <Message from="you" time="09:16">
                      {PROMPT}
                    </Message>
                  </div>
                  <div
                    className={styles.turn}
                    data-shown={step === "reply" || step === "clear" || undefined}
                  >
                    <Message time="09:17">
                      Perfect! I’ve created your new Moltens Valentine’s Day marketing website. The
                      site has been built with romantic themes, special Valentine’s offers, and is
                      now available in your sites list.
                      <span className={styles.answers}>
                        <Button variant="outline">View in sites list</Button>
                        <Button variant="outline">Preview site</Button>
                      </span>
                    </Message>
                  </div>
                </div>
                <Opening />
              </div>
            </div>
            <MessageBox
              value={step === "send" ? "" : typed}
              focused={typing}
              pressed={step === "send"}
            />
          </div>
        </div>
      </SourceUI>
    </Stage>
  );
}
