"use client";

import { useLayoutEffect, useRef } from "react";
import {
  ActionCard,
  ActionTag,
  Approval,
  Bubble,
  loose,
  Processing,
  Provenance,
  Resolved,
  Stream,
} from "../ui";
import styles from "./Thread.module.css";

function Message({ message, project }) {
  const { kind, prompt, settled } = message;
  switch (kind) {
    case "greeting":
      return (
        <p className={`${styles.greeting} ${loose}`}>
          Hi, Wendy. How can I help you today?
          <br />
          I’d also like to point out that I can perform some actions, such as:{" "}
          <ActionTag>Create site</ActionTag>, <ActionTag>Publish</ActionTag>,{" "}
          <ActionTag>Deploy</ActionTag>, <ActionTag danger>Delete site</ActionTag>. But I’ll need
          explicit permission before I do any of these for you.
        </p>
      );
    case "said":
      return <Bubble>{message.text}</Bubble>;
    case "working":
      return <Processing />;
    case "resolved":
      return (
        <Resolved
          title={message.title}
          approved={message.approved}
          time={message.time}
          resource={message.resource}
        />
      );
    default:
      return (
        <div className={styles.reply}>
          {prompt.seconds ? (
            <Provenance seconds={prompt.seconds} sources={prompt.sources} live />
          ) : null}
          <Stream text={prompt.text} shown={settled} className={loose} />
          {prompt.card ? (
            <ActionCard {...prompt.card} project={project} className={styles.record} />
          ) : null}
        </div>
      );
  }
}

/**
 * Keeps a conversation in one piece as it changes. Everything moves up together when something
 * arrives underneath, and an approval that has been answered turns into its record on the way.
 */
function useRise(root, order, still) {
  const last = useRef(null);
  useLayoutEffect(() => {
    const measure = () => {
      const places = new Map();
      for (const node of root.current.querySelectorAll("[data-id]")) {
        const list = node.offsetParent;
        places.set(node.dataset.id, { node, top: node.offsetTop + list.offsetTop });
      }
      return { places, request: root.current.querySelector("[data-request]") };
    };
    const before = last.current;
    const now = (last.current = measure());
    const onResize = () => (last.current = measure());
    window.addEventListener("resize", onResize);
    const forget = () => window.removeEventListener("resize", onResize);
    if (!before || still) return forget;

    const easing = getComputedStyle(document.documentElement).getPropertyValue("--spring-glide");
    for (const [id, { top }] of now.places) {
      if (!before.places.has(id)) continue;
      const by = before.places.get(id).top - top;
      if (by) {
        root.current
          .querySelector("ol")
          .animate(
            { transform: [`translateY(${by}px)`, "none"] },
            { duration: 850, easing, composite: "add" }
          );
      }
      break;
    }

    // React has let go of the approval, so it is laid over its record and folds up to uncover it.
    if (before.request && !now.request) {
      const { node } = [...now.places.values()].at(-1);
      const left = before.request;
      delete left.dataset.request;
      left.inert = true;
      left.style.cssText = "position: absolute; inset: 0 0 auto; padding: 0; animation: none";
      node.append(left);
      const folding = left.animate(
        { clipPath: ["inset(0 0 0 0 round 8px)", "inset(0 0 100% 0 round 8px)"] },
        { duration: 520, easing: "cubic-bezier(0.5, 0, 0.1, 1)", fill: "forwards" }
      );
      folding.onfinish = () => left.remove();
    }
    return forget;
  }, [root, order, still]);
}

/**
 * One conversation, resting on whatever is below it: messages, and an approval when one is waiting.
 *
 * messages  [{ id, kind, settled, … }], where `settled` ones were here before anyone was looking
 * away      -1 or 1 when another conversation is in front, and which side this one waits on
 */
export default function Thread({
  name,
  away = 0,
  messages,
  request,
  hovered,
  pressed,
  still,
  onAnswer,
  className = "",
}) {
  const root = useRef(null);
  const order = `${messages.map(({ id }) => id).join()}|${request?.id ?? request?.title ?? ""}`;
  useRise(root, order, still);
  return (
    <div
      ref={root}
      className={`${styles.thread} ${className}`}
      data-away={away || undefined}
      style={{ "--away": away }}
      inert={away !== 0}
      aria-label={`${name} conversation`}
      role="group"
    >
      <div className={styles.window}>
        <ol>
          {messages.map(message => (
            <li
              key={message.id}
              data-id={message.id}
              data-kind={message.kind}
              data-settled={message.settled}
            >
              <Message message={message} project={name} />
            </li>
          ))}
        </ol>
      </div>
      {request ? (
        <div
          key={request.id ?? request.title}
          data-request
          className={styles.request}
          data-settled={request.settled}
        >
          <Approval
            request={request}
            hovered={hovered}
            pressed={pressed}
            answer={request.answer}
            done={request.done}
            onApprove={onAnswer && (event => onAnswer(true, event))}
            onReject={onAnswer && (event => onAnswer(false, event))}
          />
        </div>
      ) : null}
    </div>
  );
}
