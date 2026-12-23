"use client";

import { useEffect, useReducer, useRef } from "react";
import { ANSWERING } from "../ui";
import { HISTORY, NAMES, PROMPTS, PUBLISH } from "./signal";

const YOU = "Wendy Cho";
const EMAIL = "wendy@signalmedia.example";
// Older messages have scrolled away for good by the time there are this many.
const KEPT = 8;

// Every project has been used before, so none of them starts empty.
const EARLIER = {
  "Signal Relaunch": "headlines",
  "Signal BAU": "publish",
  "Signal DAM Ops": "alt",
  "Signal Platform": "footer",
};
const START_THREADS = Object.entries(EARLIER).map(([name, id]) => {
  const prompt = PROMPTS[name].find(each => each.id === id);
  const messages = [
    { id: "greeting", kind: "greeting" },
    { id: "said", kind: "said", text: prompt.said },
    { id: "reply", kind: "reply", prompt },
  ];
  return [name, messages.map(message => ({ ...message, settled: true }))];
});

// It opens at the moment that matters: something is ready, and it's waiting for a person.
const START = {
  project: "Signal BAU",
  threads: Object.fromEntries(START_THREADS),
  requests: { "Signal BAU": { ...PUBLISH, settled: true } },
  busy: {},
  suggested: null,
  log: HISTORY.map((entry, index) => ({ ...entry, id: `h${index}` })),
  // Minutes past 12:00, going up as things happen.
  clock: 358,
};
const clockTime = minutes => {
  const [hours, rest] = [Math.floor(minutes / 60) % 12 || 12, minutes % 60];
  return `Today, ${String(hours).padStart(2, "0")}:${String(rest).padStart(2, "0")} pm`;
};

function reduce(state, action) {
  const { project } = action;
  const thread = state.threads[project];
  const write = (messages, next) => ({
    ...state,
    threads: { ...state.threads, [project]: messages.slice(-KEPT) },
    ...next,
  });
  const logged = entry =>
    entry
      ? [
          { id: action.id, person: YOU, project, at: state.clock + 1, ...entry },
          ...state.log.slice(0, 11),
        ]
      : state.log;

  switch (action.do) {
    case "choose":
      return { ...state, project, suggested: null };
    case "say":
      return write([...thread, { id: action.id, kind: "said", text: action.text }], {
        busy: { ...state.busy, [project]: true },
        suggested: null,
      });
    case "work":
      return write([...thread, { id: action.id, kind: "working" }]);
    case "reply": {
      const { prompt } = action;
      return write(
        [
          ...thread.filter(({ kind }) => kind !== "working"),
          { id: action.id, kind: "reply", prompt },
        ],
        {
          busy: { ...state.busy, [project]: false },
          requests: { ...state.requests, [project]: prompt.request },
          suggested: prompt.suggests ?? null,
          log: logged(prompt.entry),
          clock: state.clock + 1,
        }
      );
    }
    case "decide": {
      const { answer, done } = action;
      return {
        ...state,
        busy: { ...state.busy, [project]: true },
        requests: { ...state.requests, [project]: { ...state.requests[project], answer, done } },
      };
    }
    case "answer": {
      const { approved, request } = action;
      const { title } = approved ? request.approved : request.rejected;
      const time = `${clockTime(state.clock)} ${EMAIL}`;
      const { resource } = request;
      return write(
        [...thread, { id: action.id, kind: "resolved", title, approved, time, resource }],
        {
          busy: { ...state.busy, [project]: true },
          requests: { ...state.requests, [project]: undefined },
          log: logged(approved && request.approved.entry),
        }
      );
    }
  }
}

/** The conversations, one to a project, and everything that can happen in them. */
export function useChat() {
  const [state, act] = useReducer(reduce, START);
  const timers = useRef(new Set());
  const count = useRef(0);
  useEffect(() => {
    const running = timers.current;
    return () => running.forEach(clearTimeout);
  }, []);

  // Each step of an exchange, some time after the one before it.
  const play = steps => {
    let at = 0;
    for (const [wait, step] of steps) {
      at += wait;
      const timer = setTimeout(() => {
        timers.current.delete(timer);
        count.current += 1;
        act({ id: `m${count.current}`, ...step });
      }, at);
      timers.current.add(timer);
    }
  };

  const ask = (project, prompt, text = prompt.said) =>
    play([
      [0, { do: "say", project, text }],
      [420, { do: "work", project }],
      [1500, { do: "reply", project, prompt }],
    ]);

  const answer = (project, request, approved) => {
    const { said, text, next } = approved ? request.approved : request.rejected;
    const answer = approved ? "approve" : "reject";
    play([
      [0, { do: "decide", project, answer }],
      [ANSWERING.working, { do: "decide", project, answer, done: true }],
      [ANSWERING.done, { do: "answer", project, request, approved }],
      [650, { do: "say", project, text: said }],
      [420, { do: "work", project }],
      [1150, { do: "reply", project, prompt: { text, request: next } }],
    ]);
  };

  return { state, ask, answer, choose: project => act({ do: "choose", project }) };
}

/**
 * What someone typing for themselves most likely means: whatever has the most of its words in it. The
 * project they're in is looked at first, so it wins a draw.
 */
export function understand(text, project) {
  const wanted = text.toLowerCase();
  let best = null;
  let most = 0;
  for (const place of [project, ...NAMES.filter(name => name !== project)]) {
    for (const prompt of PROMPTS[place]) {
      const found = new Set(wanted.match(new RegExp(prompt.words, "g"))).size;
      if (found > most) [best, most] = [{ place, prompt }, found];
    }
  }
  return best;
}

/** Whether a typed reply says yes or no. The product reads them the same way. */
export function readAnswer(text) {
  const reply = text.trim().toLowerCase();
  if (/^(y|yes|yep|yeah|ok|okay|approved?|confirm(ed)?|go ahead|do it|proceed)\b/.test(reply)) {
    return true;
  }
  return /^(n|no|nope|cancel|reject|stop|don.?t|do not|never ?mind)\b/.test(reply) ? false : null;
}

/** "just now", then minutes ago, as the clock moves on. */
export const ago = (at, clock) => (clock - at < 1 ? "just now" : `${clock - at}m ago`);
