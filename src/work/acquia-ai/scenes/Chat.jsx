"use client";

import { useEffect, useId, useRef, useState } from "react";
import Stage from "@/components/Stage/Stage";
import {
  AcquiaUI,
  ActivityRow,
  Composer,
  Notice,
  Pointer,
  ProjectCard,
  ProjectPicker,
  Suggestion,
} from "../ui";
import styles from "./Chat.module.css";
import { NAMES, PROJECTS, PROMPTS } from "./signal";
import Thread from "./Thread";
import { ago, readAnswer, understand, useChat } from "./useChat";
import { useDemo } from "./useDemo";

/** Everything that has happened, newest first. Rows keep their place and move down as more arrive. */
function Log({ entries, clock }) {
  return (
    <section className={styles.log} aria-label="Activity">
      <header>
        <b>Activity</b>
        <small>Org-wide AI activity.</small>
      </header>
      <ol>
        {entries.map(({ id, at, target, time = ago(at, clock), ...entry }, index) => (
          <li key={id} style={{ "--place": index }} data-new={at === undefined ? undefined : true}>
            {/* What wasn't done to something goes without its name, so the line fits. */}
            <ActivityRow
              entry={{ ...entry, time, target: entry.action === "agent declined" ? null : target }}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Types into the composer, then sends. Only ever one thing at a time. */
function useTypist() {
  const [draft, setDraft] = useState("");
  const [state, setState] = useState("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const type = (text, send) => {
    setState("typing");
    let count = 0;
    const next = () => {
      count = Math.min(count + 2, text.length);
      setDraft(text.slice(0, count));
      if (count < text.length) timer.current = setTimeout(next, 24);
      else {
        timer.current = setTimeout(() => {
          setState("sending");
          timer.current = setTimeout(() => {
            setState("idle");
            setDraft("");
            send();
          }, 170);
        }, 260);
      }
    };
    next();
  };
  const stop = () => {
    clearTimeout(timer.current);
    setState("idle");
    setDraft("");
  };
  return { draft, setDraft, state, type, stop };
}

/**
 * Acquia AI, small and working. It opens with an approval waiting, and shows itself off until a
 * pointer arrives; from the first click, key press or tap it belongs to whoever is using it.
 */
export default function Chat({ mode }) {
  const { state, ask, answer, choose } = useChat();
  const { project, threads, requests, busy, suggested, log, clock } = state;
  const typist = useTypist();
  const [menu, setMenu] = useState(false);
  const [lost, setLost] = useState(false);
  const [moved, setMoved] = useState(false);
  const stage = useRef(null);
  const byKeyboard = useRef(false);
  const group = useId();

  const request = requests[project];
  const waiting = Boolean(busy[project] || request || typist.state !== "idle");
  const still = mode === "still";

  const go = name => {
    if (name === project) return;
    typist.stop();
    setLost(false);
    setMoved(true);
    choose(name);
  };
  const send = (prompt, place = project) => {
    setLost(false);
    typist.type(prompt.said, () => ask(place, prompt));
  };
  const respond = (approved, event) => {
    answer(project, request, approved);
    typist.stop();
    setLost(false);
    byKeyboard.current = event?.detail === 0;
  };
  // Answered from the keyboard, so there is a place to carry on from once the buttons have gone.
  useEffect(() => {
    if (request || !byKeyboard.current) return;
    byKeyboard.current = false;
    if (document.activeElement === document.body) {
      stage.current.querySelector("form input").focus();
    }
  }, [request]);

  const submit = () => {
    const text = typist.draft.trim();
    if (!text || busy[project] || typist.state !== "idle") return;
    if (request) {
      const approved = readAnswer(text);
      setLost(approved === null);
      if (approved === null) return;
      typist.setDraft("");
      return respond(approved);
    }
    const meant = understand(text, project);
    setLost(!meant);
    if (!meant) return;
    typist.setDraft("");
    if (meant.place !== project) go(meant.place);
    if (!busy[meant.place] && !requests[meant.place]) ask(meant.place, meant.prompt, text);
  };

  const demo = useDemo({
    stage,
    mode,
    act: {
      choose: go,
      openMenu: setMenu,
      ask: id => send(PROMPTS[project].find(prompt => prompt.id === id)),
      answer: approved => request && !request.answer && respond(approved),
    },
  });

  const latest = threads[project].at(-1);
  const news = request
    ? `${request.title}. ${request.body} ${request.resource.value}`
    : latest.settled
      ? ""
      : (latest.title ?? latest.prompt?.text ?? "");

  return (
    <Stage mode={mode}>
      <AcquiaUI className={styles.scene} ref={stage} {...demo.handlers}>
        <div
          className={styles.glow}
          data-tone={request ? (request.danger ? "danger" : "waiting") : undefined}
        />

        <div className={styles.projects} role="radiogroup" aria-label="Project">
          {PROJECTS.map(each => (
            <ProjectCard
              key={each.name}
              project={each}
              group={group}
              selected={each.name === project}
              hinted={each.name === suggested}
              onSelect={() => go(each.name)}
              data-demo={each.name}
            />
          ))}
        </div>

        <div className={styles.chat}>
          <Notice>This conversation is visible to all members of this project.</Notice>
          <div className={styles.threads}>
            {NAMES.map((name, index) => (
              <Thread
                key={name}
                name={name}
                className={styles.conversation}
                away={Math.sign(index - NAMES.indexOf(project))}
                messages={threads[name]}
                request={requests[name]}
                still={still}
                onAnswer={respond}
              />
            ))}
          </div>
          <div className={styles.foot}>
            <Composer
              value={typist.draft}
              busy={Boolean(busy[project])}
              pressed={typist.state === "sending"}
              onChange={text => {
                if (typist.state !== "idle") return;
                setLost(false);
                typist.setDraft(text);
              }}
              onSubmit={submit}
            >
              <ProjectPicker
                projects={NAMES}
                active={project}
                open={menu}
                onOpen={setMenu}
                onChange={go}
              />
            </Composer>
            <div key={project} className={styles.suggestions} data-new={moved || undefined}>
              <span data-lost={lost || undefined}>
                {lost ? (request ? "Yes or no?" : "I only know:") : "Try"}
              </span>
              {PROMPTS[project].map((prompt, index) => (
                <span key={prompt.id} style={{ "--index": index }}>
                  <Suggestion
                    data-demo={prompt.id}
                    aria-disabled={waiting}
                    onClick={() => waiting || send(prompt)}
                  >
                    {prompt.label}
                  </Suggestion>
                </span>
              ))}
            </div>
          </div>
        </div>

        <Log entries={log} clock={clock} />

        <div className={styles.pointer}>
          <Pointer at={demo.at} pressed={demo.pressed} hidden={!demo.running || !demo.at} />
        </div>
        <p className="sr-only" role="status">
          {news}
        </p>
      </AcquiaUI>
    </Stage>
  );
}
