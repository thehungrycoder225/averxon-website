"use client";

import React, { useEffect, useRef } from "react";
import { startContact } from "@/experience/film/contact";

/** The home page's 3D world behind another page. Scrolling the page travels from scene `from` to scene `to`. */
export function PageStage({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!, ac = new AbortController();
    const on = (t: EventTarget, e: string, fn: EventListener, o?: object) => t.addEventListener(e, fn, { ...o, signal: ac.signal });
    const still = matchMedia("(prefers-reduced-motion: reduce)"), clamp01 = (t: number) => Math.max(0, Math.min(1, t));
    const film = { s: from, part: -1, launch: 0, paused: false, reduce: false, lost: false, night: true, lit: [false, false, false, false], aim: -1, wake() {} } as Record<string, unknown> & { wake: () => void; s: number; lost: boolean };
    const canFilm = () => !still.matches && !film.lost;
    const read = () => { const room = document.documentElement.scrollHeight - innerHeight; film.s = from + (to - from) * clamp01(scrollY / Math.max(1, Math.min(room, innerHeight * 2.2))); film.wake() };
    const setMode = () => { root.classList.toggle("js", canFilm()) };
    const $ = (q: string) => root.querySelector(q);
    const desk = document.querySelector("#brief") ? startContact({ root: document.body, film, on, canFilm }) : null;
    const scenes = Array.from({ length: 16 }, () => ({ classList: { contains: () => false } }));
    let stop = () => {}, loading = false;
    const load = () => {
      if (!canFilm() || loading) return; loading = true;
      Promise.all([import("@/experience/film/scene"), import("@/experience/film/mark.json")])
        .then(([{ startScene }, mark]) => { if (!ac.signal.aborted) { setMode(); stop = startScene({ root, film, scenes, LAST: 15, MARK: mark.default, $, clamp01, canFilm, read, paint() {}, setMode, on }) } })
        .catch((e) => { console.error("3D stage failed to start", e); film.lost = true; setMode() });
    };
    load(); on(still, "change", () => { setMode(); load() }); on(window, "scroll", read, { passive: true });
    return () => { ac.abort(); film.wake = () => {}; desk?.stop(); stop() };
  }, [from, to]);
  return <div ref={ref} className="avx-film avx-stage night" aria-hidden="true"><div id="labels" /></div>;
}
