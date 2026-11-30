"use client";

import React, { useEffect, useRef } from "react";
import { startFilm } from "@/experience/film/film";

export function FilmRuntime({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startFilm(root.current), []);
  return (
    // film.js owns this element's class and data attributes after mount
    <div ref={root} className="avx-film night" data-quality-resolved="STATIC" suppressHydrationWarning>
      {children}
    </div>
  );
}
