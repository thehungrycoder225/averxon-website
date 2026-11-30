"use client";

import React, { useState } from "react";
import { CONTACT } from "@/content/social";
import type { Solution } from "@/lib/guide";
import { GlassLinks } from "./GlassLinks";
import { Guide } from "./Guide";

/** Contact: write directly, or let the guide work out what to ask for. contact.js drives the form itself. */
export function ContactDesk({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const [mode, setMode] = useState<"write" | "guide">("write");
  const open = (next: "write" | "guide", solution?: Solution, message?: string) => {
    setMode(next);
    window.dispatchEvent(new CustomEvent("avx:desk", { detail: { mode: next, kind: solution?.kind, message } }));
  };
  return (
    <>
      <div className="desk">
        <Heading className="title">Contact us</Heading>
        <div className="tabs" role="group" aria-label="How would you like to start?">
          <button type="button" aria-pressed={mode === "write"} onClick={() => open("write")}>I know what I need</button>
          <button type="button" aria-pressed={mode === "guide"} onClick={() => open("guide")}>Help me decide</button>
        </div>
        <div hidden={mode !== "guide"}><Guide onChoose={(s, m) => open("write", s, m)} /></div>
        <div hidden={mode !== "write"}>
  <form id="brief" noValidate>
    <p className="lead">Ask us for a quotation.</p>
    <div className="lines">
      <div className="line"><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" required aria-describedby="e-name" /><span className="err" id="e-name"></span></div>
      <div className="line"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" spellCheck={false} required aria-describedby="e-email" /><span className="err" id="e-email"></span></div>
      <div className="line"><label htmlFor="phone">Phone, optional</label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
      <div className="line"><label htmlFor="kind">What are you building?</label><select id="kind" name="kind" required aria-describedby="e-kind" defaultValue=""><option value="">Choose one…</option><option value="a game">A game</option><option value="a website">A website</option><option value="a system">A system</option><option value="something new">Something new</option></select><span className="err" id="e-kind"></span></div>
      <div className="line"><label htmlFor="msg">Your message</label><textarea id="msg" name="msg" rows={2} required aria-describedby="e-msg"></textarea><span className="err" id="e-msg"></span></div>
    </div>
    <div className="fire"><button className="btn go pill" type="submit"><span>Send</span><i aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></i></button><p id="fuel" role="status">0 of 4 gates lit</p></div>
  </form>
  <div id="ticket" hidden>
    <h2 tabIndex={-1}>Your message is on the pad.</h2>
    <p className="lead">One last step: choose how to send it to AVERXON. Nothing has been sent yet.</p>
    <blockquote id="words" tabIndex={0} aria-label="Your message"></blockquote>
    <div className="ways"><a className="btn go" id="by-gmail" target="_blank" rel="noopener"><span>Send with Gmail</span></a><a className="btn alt" id="by-mail">Use my email app</a><button className="btn alt" id="by-copy" type="button">Copy the message</button></div>
    <p id="sent" role="status"></p>
    <button className="plain" id="edit" type="button">Edit my message</button>
  </div>
        </div>
      </div>
      <address id="info"><i aria-hidden="true"></i><div>
        <h3>Contact information</h3>
        <p>Barangay Bantad<br />Boac, Marinduque<br />Philippines</p>
        <p><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
        {CONTACT.hours && <p>{CONTACT.hours}</p>}
        <GlassLinks />
      </div></address>
    </>
  );
}
