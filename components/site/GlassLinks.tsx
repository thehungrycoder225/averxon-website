"use client";

import React, { useState } from "react";
import { CONTACT, SOCIAL, type SocialName } from "@/content/social";

/** 24x24 open-stroke icons. Each is drawn in one or two lines that redraw on hover (film.css). */
const ICONS: Record<"mail" | "copy" | "call" | "pin" | SocialName, string[]> = {
  mail: ["M3 10V17.500A2 2 0 0 0 5 19.500H19A2 2 0 0 0 21 17.500V6.500A2 2 0 0 0 19 4.500H5A2 2 0 0 0 3.200 5.700", "M6.500 8.500 12 12.500 18 8"],
  copy: ["M15 8V5A2 2 0 0 0 13 3H5A2 2 0 0 0 3 5V13A2 2 0 0 0 5 15H8", "M11 9H19A2 2 0 0 1 21 11V19A2 2 0 0 1 19 21H11A2 2 0 0 1 9 19V12"],
  call: ["M4 6A3 3 0 0 1 7 3.500L8.500 3.700A1.500 1.500 0 0 1 9.700 4.900L10.200 7.300A1.500 1.500 0 0 1 9.600 8.800L8.300 9.800A13 13 0 0 0 14.200 15.700L15.200 14.400A1.500 1.500 0 0 1 16.700 13.800L19.100 14.300A1.500 1.500 0 0 1 20.300 15.500L20.500 17A3 3 0 0 1 17.500 20.200C11 19.500 5.500 14.500 4.200 9"],
  pin: ["M12 21C9 18 5 13.800 5 10A7 7 0 0 1 12 3A7 7 0 0 1 19 10C19 12.500 17.200 15.200 15.200 17.600", "M12 8A2 2 0 1 1 11.990 8"],
  Facebook: ["M14 21V13H17L17.500 10H14V8A1.500 1.500 0 0 1 15.500 6.500H17.500V3.500H15A4 4 0 0 0 11 7.500V10H8V13H11V21"],
  Instagram: ["M3.500 12V8A4.500 4.500 0 0 1 8 3.500H16A4.500 4.500 0 0 1 20.500 8V16A4.500 4.500 0 0 1 16 20.500H8A4.500 4.500 0 0 1 3.600 16", "M12 8.200A3.800 3.800 0 1 1 8.500 10.500M16.800 7.200H16.810"],
  TikTok: ["M14 3V15.500A4 4 0 1 1 10 11.500", "M14 4A5.500 5.500 0 0 0 19 9"],
  YouTube: ["M3 9.500V8.500A3 3 0 0 1 6 5.500H18A3 3 0 0 1 21 8.500V15.500A3 3 0 0 1 18 18.500H6A3 3 0 0 1 3 15.500V13", "M10.500 9.500V14.500L15 12Z"],
  LinkedIn: ["M5 10V20M5 5.500H5.010", "M10 20V10M10 14A4 4 0 0 1 18.500 14V20"],
};

function Icon({ name }: { name: keyof typeof ICONS }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name].map((d) => <path key={d} d={d} pathLength={1} />)}</svg>;
}

/** Icon-only links: each has an accessible name and a tooltip. Social accounts appear once linked in content/social.ts. */
export function GlassLinks() {
  const [told, setTold] = useState("");
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); setTold("Email address copied.") }
    catch { setTold(`Copying was blocked. The address is ${CONTACT.email}`) }
  };
  const named = (name: string) => ({ className: "mini", "aria-label": name, title: name });
  const out = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <div className="minis">
      <ul>
        <li><a {...named("Email us")} href={`mailto:${CONTACT.email}`}><Icon name="mail" /></a></li>
        <li><button {...named("Copy our email address")} type="button" onClick={copy}><Icon name="copy" /></button></li>
        <li><a {...named("Call us")} href={`tel:${CONTACT.tel}`}><Icon name="call" /></a></li>
        <li><a {...named("Get directions")} {...out} href={CONTACT.map}><Icon name="pin" /></a></li>
        {SOCIAL.filter((s) => s.url).map((s) => <li key={s.name}><a {...named(s.name)} {...out} href={s.url}><Icon name={s.name} /></a></li>)}
      </ul>
      <p role="status">{told}</p>
    </div>
  );
}
