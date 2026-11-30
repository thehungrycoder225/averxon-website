"use client";

import React, { useState } from "react";
import { Copy, Facebook, Instagram, Linkedin, Mail, MapPin, Music2, Phone, Youtube } from "lucide-react";
import { CONTACT, SOCIAL, type SocialName } from "@/content/social";

const ICON: Record<SocialName, React.ElementType> = { Facebook, Instagram, TikTok: Music2, YouTube: Youtube, LinkedIn: Linkedin };

/** Glass buttons that tilt toward the pointer. Social accounts appear once they have a link in content/social.ts. */
export function GlassLinks() {
  const [told, setTold] = useState("");
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    e.currentTarget.style.cssText = `--x:${x};--y:${y}`;
  };
  const rest = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.cssText = "" };
  const glass = { className: "glass", onPointerMove: tilt, onPointerLeave: rest };
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); setTold("Email address copied.") }
    catch { setTold(`Copying was blocked. The address is ${CONTACT.email}`) }
  };
  const out = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <div className="glasses">
      <ul>
        <li><a {...glass} href={`mailto:${CONTACT.email}`}><Mail aria-hidden="true" /><span>Email</span></a></li>
        <li><button {...glass} type="button" onClick={copy}><Copy aria-hidden="true" /><span>Copy email</span></button></li>
        <li><a {...glass} href={`tel:${CONTACT.tel}`}><Phone aria-hidden="true" /><span>Call</span></a></li>
        <li><a {...glass} {...out} href={CONTACT.map}><MapPin aria-hidden="true" /><span>Directions</span></a></li>
        {SOCIAL.filter((s) => s.url).map((s) => { const I = ICON[s.name]; return <li key={s.name}><a {...glass} {...out} href={s.url}><I aria-hidden="true" /><span>{s.name}</span></a></li> })}
      </ul>
      <p role="status">{told}</p>
    </div>
  );
}
