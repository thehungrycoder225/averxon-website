import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FilmRuntime } from "./FilmRuntime";

/** Home page content. It is complete without JavaScript; FilmRuntime turns it into one continuous 3D shot. */
export function FilmHome() {
  return (
    <FilmRuntime>
<a className="skip" href="#launch">Skip to the project form</a>
<header role="banner">
  <a className="brand" href="#idea"><Image src="/assets/film/mark.png" alt="" width={50} height={28} /><span className="wordmark" translate="no">AVERXON<small>Studios and IT Solutions</small></span></a>
  <nav aria-label="Main"><a href="#myth">Studios</a><a href="#mess">IT solutions</a><a href="#tala">Work</a><a href="#record">Recognition</a><Link href="/news">News</Link></nav>
  <a className="btn go pill" id="start" href="#launch"><span>Start a project</span><i aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></i></a>
  <details className="menu"><summary>Menu</summary><div><a href="#myth">Studios</a><a href="#mess">IT solutions</a><a href="#tala">Work</a><a href="#record">Recognition</a><Link href="/news">News</Link><a className="btn go pill" href="#launch"><span>Start a project</span><i aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></i></a></div></details>
</header>


<main id="main-content"><div id="film"><div id="view">
<div id="labels" aria-hidden="true"></div>

<section className="scene night" id="idea"><div className="copy">
  <h1>We build worlds, and the systems that run them.</h1>
  <p className="lead">AVERXON is a Filipino team from Marinduque. Imagination is the fire. Engineering is the arrow.</p>
  <div className="pair"><a href="#myth" data-part="1" style={{ "--c": "var(--amber)" } as React.CSSProperties}><strong>Studios</strong><span>Games, 3D and interactive storytelling</span></a><a href="#mess" data-part="0" style={{ "--c": "var(--cyan)" } as React.CSSProperties}><strong>IT Solutions</strong><span>How we tackle a project</span></a></div>
</div></section>

<section className="scene night right" id="myth"><div className="copy">
  <h2>Every world we make starts with a story.</h2>
  <p className="lead">In Philippine myth, the Bakunawa rises from the deep to swallow the moon. AVERXON Studios starts there: folklore first, researched and treated with respect.</p>
</div></section>

<section className="scene night low" id="eclipse"><div className="copy">
  <h2>Then we hand you a way to bring the moon back.</h2>
  <p className="lead">A myth becomes a game when you have something to do. We design the rule, the risk and the reward, then build it in real-time 3D.</p>
</div></section>

<section className="scene night" id="bakunawa"><div className="copy">
  <h2>Legend of Bakunawa: Chronicles of Babaylan</h2>
  <Image src="/assets/games/chronicles-of-babaylan/posters/card-cover.png" className="shot" alt="The Bakunawa rising open-jawed behind a Babaylan warrior." width={800} height={500} sizes="(max-width: 900px) 60vw, 560px" />
  <p className="lead"><strong>Action-adventure.</strong> A journey through pre-colonial mythology, beneath the shadow of the moon-eating serpent.</p>
  <Link className="link" href="/games/chronicles-of-babaylan">View Legend of Bakunawa</Link>
</div></section>

<section className="scene night" id="habulan"><div className="copy">
  <h2>Habulan: The Curse of the 5th Bell</h2>
  <Image src="/assets/games/habulan/posters/card-cover.png" className="shot whole" alt="Habulan key art with characters fleeing a hooded spirit." width={800} height={500} sizes="(max-width: 900px) 60vw, 560px" />
  <p className="lead"><strong>Folklore survival.</strong> A chase through a heritage town, where a forbidden bell wakes what hunts at night.</p>
  <Link className="link" href="/games/habulan">View Habulan</Link>
</div></section>

<section className="scene night" id="mayhem"><div className="copy">
  <h2>Myth Mayhem</h2>
  <Image src="/assets/games/myth-mayhem/posters/card-cover.png" className="shot whole" alt="Manananggal entity card beside the winged character." width={800} height={500} sizes="(max-width: 900px) 60vw, 560px" />
  <p className="lead"><strong>Card and arena battle.</strong> Creatures, guardians and heroes of Philippine myth meet in a fast strategic clash.</p>
  <Link className="link" href="/games/myth-mayhem">View Myth Mayhem</Link>
</div></section>

<section className="scene night phase right" id="mess"><div className="copy">
  <h2>Hot take: software comes last.</h2>
  <p className="lead">First we find the signal in the noise: chats, spreadsheets, paper, and the one person who knows how it all works.</p>
  <div className="get"><div><h3>What we do</h3><p>Follow one request from start to finish and mark where it gets lost.</p></div><div><h3>What you receive</h3><p>A problem statement in plain language. If software is not the fix, it says so.</p></div></div>
  <p className="case"><b>OffCams</b><span>The noise: keeping track of off-campus trips in a group chat.</span></p>
</div></section>

<section className="scene night phase right" id="map"><div className="copy">
  <h2>If we can connect it, we can build it.</h2>
  <p className="lead">People, actions and records become nodes. Handoffs become links. The path that matters lights up.</p>
  <div className="get"><div><h3>What we do</h3><p>Model the workflow, the data and who may see it.</p></div><div><h3>What you receive</h3><p>A system map, an agreed scope, and a list of what we will not build.</p></div></div>
  <p className="case"><b>OffCams</b><span>One path: student, check-in, live record, staff.</span></p>
</div></section>

<section className="scene night phase right" id="prototype"><div className="copy">
  <h2>Touch it before it exists.</h2>
  <p className="lead">A wireframe you can use. Change your mind here, while it is only light.</p>
  <div className="get"><div><h3>What we do</h3><p>Make clickable screens and playtest them with the people who will use them.</p></div><div><h3>What you receive</h3><p>A prototype your team has tried, and the changes they asked for.</p></div></div>
  <p className="case"><b>OffCams</b><span>Two sides: a delegate app for students, a monitoring console for VPSAS staff.</span></p>
</div></section>

<section className="scene night phase right" id="build"><div className="copy">
  <h2>Then we wire the core.</h2>
  <p className="lead">Rules, data and connections, switched on one circuit at a time, each tested before the next.</p>
  <div className="get"><div><h3>What we do</h3><p>Build in short stages, with backups and access set up from the start.</p></div><div><h3>What you receive</h3><p>A working piece at the end of every stage. Your data stays yours.</p></div></div>
  <p className="case"><b>OffCams</b><span>GPS check-ins with accuracy, photos time-stamped on capture, and a console that updates as students check in.</span></p>
</div></section>

<section className="scene night phase right" id="care"><div className="copy">
  <h2>Now we guard the signal.</h2>
  <p className="lead">A live system is a living one. We watch it, protect it and keep improving what people use.</p>
  <div className="get"><div><h3>What we do</h3><p>Train each role, monitor, back up and patch.</p></div><div><h3>What you receive</h3><p>Guides in plain language, a named person to call, and a system that keeps running.</p></div></div>
  <p className="case"><b>OffCams</b><span>Next: OffCams is still in progress, with a live preview online.</span></p>
</div></section>

<section className="scene day" id="tala"><div className="copy">
  <p className="status">In progress</p>
  <h2>TALA, a ledger students can read.</h2>
  <p className="lead">Transparent Academic Ledger &amp; Analytics. Students sign in with a Student ID and access code to see every recorded score, their final grade and the rubric behind it.</p>
  <div className="ui" role="group" aria-label="Concept view of TALA"><p>Concept view</p><div className="row"><span>Rubric scored by</span><span>Anonymous evaluators <i style={{ background: "#0a5cf0" }}></i><i style={{ background: "#ff6924" }}></i><i style={{ background: "#12a594" }}></i></span></div><div className="row"><span>Final grade</span><span className="chips"><span className="ok">PASSED</span><span>INC</span><span>FAILED</span><span>IN PROGRESS</span></span></div></div>
  <ul className="facts"><li>Executive summary</li><li>Avatar and badges</li><li>Light, dark and Tala themes</li></ul>
</div></section>

<section className="scene day" id="bettermarinduque"><div className="copy">
  <p className="status">In progress</p>
  <h2>BetterMarinduque, a province in the open.</h2>
  <p className="lead">A community-run civic information and transparency portal for the Province of Marinduque, built by volunteers as part of the BetterGov.ph Better LGU movement.</p>
  <ul className="facts"><li>Civic information</li><li>Public transparency</li><li>Volunteer-built</li><li>Six towns, one portal</li></ul>
</div></section>

<section className="scene day" id="offcams"><div className="copy">
  <p className="status">In progress, live preview</p>
  <h2>OffCams, every delegate on one live map.</h2>
  <Image src="/assets/film/offcams.jpg" className="snap" alt="OffCams home page: know where every delegate is, without the group chat." width={608} height={424} sizes="(max-width: 900px) 60vw, 560px" />
  <p className="lead">Students log their itinerary and check in with GPS and a photo. VPSAS staff see every check-in on one console.</p>
  <a className="link" href="https://project-offcams-76oe.vercel.app/">Open OffCams</a>
</div></section>

<section className="scene day" id="record"><div className="copy">
  <h2>It has flown before.</h2>
  <ul className="list"><li><strong>Level Up 2.0</strong><span>Finalist for cultural storytelling and original game design</span></li><li><strong>Level Up 3.0</strong><span>Finalist, professional and student categories</span></li><li><strong>PROPEL, DOST Region IV-B</strong><span>Participating creative-technology organization</span></li><li><strong>Cyber Craft PH</strong><span>Community and technical craft partner</span></li></ul>
</div></section>

<section className="scene night" id="launch"><div className="copy">
  <form id="brief" noValidate>
    <h2>Contact us</h2>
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
  <address id="info"><i aria-hidden="true"></i><div>
    <h3>Contact information</h3>
    <p>Barangay Bantad<br />Boac, Marinduque<br />Philippines</p>
    <p>Call us: <a href="tel:+639074527117">0907-452-7117</a></p>
    <p><a href="mailto:averxonstudioassociation@gmail.com">averxonstudioassociation@gmail.com</a></p>
  </div></address>
</div></section>
</div></div></main>

<nav id="steps" aria-label="How we tackle a project"><a href="#mess">1. Listen</a><a href="#map">2. Map</a><a href="#prototype">3. Prototype</a><a href="#build">4. Build</a><a href="#care">5. Care</a></nav>
<nav id="rail" aria-label="Story"><a href="#idea"><span>Idea</span></a><a href="#myth"><span>Myth</span></a><a href="#bakunawa"><span>Worlds</span></a><a href="#mess"><span>Method</span></a><a href="#tala"><span>Work</span></a><a href="#record"><span>Record</span></a><a href="#launch"><span>Launch</span></a></nav>
<button id="motion" type="button"><span>Pause motion</span></button>

    </FilmRuntime>
  );
}
