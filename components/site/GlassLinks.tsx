"use client";

import React, { useState } from "react";
import { CONTACT, SOCIAL, type SocialName } from "@/content/social";

/** Two 56x56 layers: a solid shape, and frosted glass over it. Each kind has its own hover motion in film.css. */
const CARD = "M11 16H45a5 5 0 0 1 5 5V43a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V21a5 5 0 0 1 5-5Z";
const DISC = "M6 28a22 22 0 1 0 44 0a22 22 0 1 0-44 0Z";
const ICONS: Record<"mail" | "copy" | "call" | "pin" | SocialName, [back: string, glass: string]> = {
  mail: [CARD, "M10 9H46a2.5 2.5 0 0 1 1.8 4.2L31 32.5a4 4 0 0 1-6 0L8.2 13.2A2.5 2.5 0 0 1 10 9Z"],
  copy: ["M12 19H32a5 5 0 0 1 5 5V46a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V24a5 5 0 0 1 5-5Z", "M23 6H44a5 5 0 0 1 5 5V36a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5Z"],
  call: ["M15 6h6a3 3 0 0 1 2.9 2.3l2 8a3 3 0 0 1-.9 2.9l-4.2 3.8a27 27 0 0 0 12.2 12.2l3.8-4.2a3 3 0 0 1 2.9-.9l8 2a3 3 0 0 1 2.3 2.9v6a6 6 0 0 1-6 6C23 47 9 33 9 12a6 6 0 0 1 6-6Z", "M26 19a13 13 0 1 1 26 0a13 13 0 1 1-26 0Z"],
  pin: ["M4 43a24 8.500 0 1 0 48 0a24 8.500 0 1 0-48 0Z", "M28 4a15 15 0 0 1 15 15c0 9-8 17.500-12.200 24a3.300 3.300 0 0 1-5.600 0C21 36.500 13 28 13 19A15 15 0 0 1 28 4ZM28 14a5 5 0 1 0 0 10a5 5 0 1 0 0-10Z"],
  Facebook: [DISC, "M25 54V36h-6V27h6V21c0-7.500 4.500-11 11-11h5v9h-3.500c-2.500 0-3.500 1-3.500 3.500V27h7l-1.500 9H34V54Z"],
  Instagram: [DISC, "M20 10H42a6 6 0 0 1 6 6V40a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6ZM31 20a8 8 0 1 0 0 16a8 8 0 1 0 0-16Z"],
  TikTok: [DISC, "M29 6h8c.5 6 4 10 10 10.500v8.500c-4 0-7.500-1.200-10-3V38a14 14 0 1 1-11-13.700V33a5.500 5.500 0 1 0 3 5Z"],
  YouTube: [CARD, "M24 12.500 47 29a3.500 3.500 0 0 1 0 6L24 50a3.500 3.500 0 0 1-5-3V15.500a3.500 3.500 0 0 1 5-3Z"],
  LinkedIn: ["M12 8H38a5 5 0 0 1 5 5V39a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5Z", "M17 17a5 5 0 1 1 10 0a5 5 0 1 1-10 0ZM18 25h8v25h-8ZM30 25h7.500v3.500c1.800-2.800 4.500-4 7.500-4 6 0 8 4 8 10V50h-8V36.500c0-3.500-1-5-3.500-5S38 33 38 36.500V50h-8Z"],
};

function Icon({ name }: { name: keyof typeof ICONS }) {
  const [back, glass] = ICONS[name];
  return (
    <span className="art" data-icon={name} aria-hidden="true">
      <i className="back" style={{ clipPath: `path("${back}")` }} />
      <i className="move"><i className="front" style={{ clipPath: `path(evenodd, "${glass}")` }} /></i>
    </span>
  );
}

/** Social accounts appear once they have a link in content/social.ts. */
export function GlassLinks() {
  const [told, setTold] = useState("");
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); setTold("Email address copied.") }
    catch { setTold(`Copying was blocked. The address is ${CONTACT.email}`) }
  };
  const out = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <div className="glasses">
      <ul>
        <li><a className="glass" href={`mailto:${CONTACT.email}`}><Icon name="mail" /><span>Email</span></a></li>
        <li><button className="glass" type="button" onClick={copy}><Icon name="copy" /><span>Copy email</span></button></li>
        <li><a className="glass" href={`tel:${CONTACT.tel}`}><Icon name="call" /><span>Call</span></a></li>
        <li><a className="glass" {...out} href={CONTACT.map}><Icon name="pin" /><span>Directions</span></a></li>
        {SOCIAL.filter((s) => s.url).map((s) => <li key={s.name}><a className="glass" {...out} href={s.url}><Icon name={s.name} /><span>{s.name}</span></a></li>)}
      </ul>
      <p role="status">{told}</p>
    </div>
  );
}
