"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { FEEDBACK, QUESTIONS, recommend, summarize, type Answers, type Feedback, type Solution } from "@/lib/guide";

const label = (q: number, id: string | undefined) => QUESTIONS[q]?.options.find((o) => o.id === id)?.label ?? "";

/** A short guided conversation. Rules decide, nothing is sent, and the visitor can disagree. */
export function Guide({ onChoose }: { onChoose: (s: Solution, message: string) => void }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const [words, setWords] = useState("");
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [pick, setPick] = useState(0);
  const log = useRef<HTMLDivElement>(null), next = useRef<HTMLDivElement>(null), moved = useRef(false);
  const n = QUESTIONS.length, done = step > n;
  const ranked = useMemo(() => recommend(answers, words, feedback), [answers, words, feedback]);
  const options = ranked.slice(0, 3), best = options[pick] ?? options[0]!;

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("avx:guide", { detail: { lit: Math.min(4, Math.round((step / (n + 1)) * 4)), kind: done ? best.solution.kind : "" } }));
    log.current?.scrollTo({ top: log.current.scrollHeight });
    if (moved.current) next.current?.querySelector<HTMLElement>("button, textarea")?.focus({ preventScroll: true });
  }, [step, done, best.solution.kind, feedback.length, n]);

  const go = (to: number) => { moved.current = true; setStep(to) };
  const answer = (id: string) => { setAnswers({ ...answers, [QUESTIONS[step]!.id]: id }); setPick(0); go(step + 1) };
  const react = (id: string) => { moved.current = true; setFeedback([...feedback, { about: best.solution.id, id }]); setPick(0) };
  const restart = () => { setAnswers({}); setWords(""); setFeedback([]); setPick(0); go(0) };
  const tried = feedback.at(-1), said = tried && FEEDBACK.find((f) => f.id === tried.id)?.label;

  return (
    <div className="guide">
      <p className="note">A rule-based guide, not a person or an AI. Your answers stay on this page until you send them.</p>
      <div className="chat" ref={log} role="log" aria-label="Conversation with the project guide" tabIndex={0}>
        <p className="it">No idea what you need yet? That is a fine place to start. Five quick questions.</p>
        {QUESTIONS.slice(0, Math.min(step, n)).map((q, i) => (
          <React.Fragment key={q.id}><p className="it">{q.ask}</p><p className="me">{label(i, answers[q.id])}</p></React.Fragment>
        ))}
        {step < n && <p className="it">{QUESTIONS[step]!.ask}</p>}
        {step >= n && <p className="it">Anything you want to add, in your own words? English or Filipino is fine.</p>}
        {done && <p className="me">{words.trim() || "Nothing to add"}</p>}
        {done && said && <><p className="me">{said}</p><p className="it">Thank you, that helps. {tried!.about === best.solution.id ? "I still think this fits best, and here is why." : "Here is what I would suggest instead."}</p></>}
        {done && (
          <article className="card">
            <h3>{best.solution.title}</h3>
            <p>{best.solution.what}</p>
            <ul>{best.because.map((b) => <li key={b}>{b}</li>)}</ul>
            <p><strong>A good first step:</strong> {best.solution.first}</p>
            {best.solution.example && <a href={best.solution.example.href}>{best.solution.example.label}</a>}
          </article>
        )}
      </div>
      <div className="reply" ref={next}>
        {step < n && <div className="chips" role="group" aria-label={QUESTIONS[step]!.ask}>{QUESTIONS[step]!.options.map((o) => <button key={o.id} type="button" onClick={() => answer(o.id)}>{o.label}</button>)}</div>}
        {step === n && (
          <div className="own">
            <label htmlFor="guide-words">In your words, optional</label>
            <textarea id="guide-words" rows={2} maxLength={600} value={words} onChange={(e) => setWords(e.target.value)} />
            <div className="chips"><button type="button" className="solid" onClick={() => go(n + 1)}>Show my recommendation</button></div>
          </div>
        )}
        {done && (
          <>
            <div className="chips" role="group" aria-label="Use this recommendation">
              <button type="button" className="solid" onClick={() => onChoose(best.solution, summarize(answers, words, best.solution))}>This fits, write my message</button>
              {options.map((o, i) => (o.solution.id === best.solution.id ? null : <button key={o.solution.id} type="button" onClick={() => { moved.current = true; setPick(i) }}>See: {o.solution.title}</button>))}
            </div>
            <div className="chips quiet" role="group" aria-label="Tell the guide what is off"><span>Not quite?</span>{FEEDBACK.map((f) => <button key={f.id} type="button" onClick={() => react(f.id)}>{f.label}</button>)}</div>
          </>
        )}
        {step > 0 && <p className="chips quiet"><button type="button" onClick={() => { setFeedback([]); setPick(0); go(step - 1) }}>Back</button><button type="button" onClick={restart}>Start over</button></p>}
      </div>
    </div>
  );
}
