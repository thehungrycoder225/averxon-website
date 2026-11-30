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
  <a className="btn go" id="start" href="#launch"><Image src="/assets/film/mark.png" alt="" width={34} height={19} /><span>Start a project</span></a>
  <details className="menu"><summary>Menu</summary><div><a href="#myth">Studios</a><a href="#mess">IT solutions</a><a href="#tala">Work</a><a href="#record">Recognition</a><Link href="/news">News</Link><a className="btn go" href="#launch"><Image src="/assets/film/mark.png" alt="" width={34} height={19} /><span>Start a project</span></a></div></details>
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
    <h2>Fuel it with your idea.</h2>
    <div className="say">
      <p><label htmlFor="name">My name is</label> <input id="name" name="name" autoComplete="name" required placeholder="your name…" aria-describedby="e-name" /><span className="err" id="e-name"></span></p>
      <div className="kind" role="radiogroup" aria-labelledby="l-kind" aria-describedby="e-kind"><span id="l-kind">and I want to build</span>
        <label><input type="radio" name="kind" value="a game" required /><b>a game</b></label><label><input type="radio" name="kind" value="a website" /><b>a website</b></label><label><input type="radio" name="kind" value="a system" /><b>a system</b></label><label><input type="radio" name="kind" value="something new" /><b>something new</b></label><span className="err" id="e-kind"></span></div>
      <p><label htmlFor="who">for</label> <select id="who" name="who" required aria-describedby="e-who"><option value="">choose who…</option><option>my school</option><option>my business</option><option>our local government</option><option>our community</option><option>myself</option></select><span className="err" id="e-who"></span></p>
      <p><label htmlFor="msg">because right now</label> <textarea id="msg" name="msg" rows={2} required placeholder="our bookings live in a group chat…" aria-describedby="e-msg"></textarea><span className="err" id="e-msg"></span></p>
    </div>
    <div className="fire"><button className="btn go" type="submit"><Image src="/assets/film/mark.png" alt="" width={34} height={19} /><span>Launch my brief</span></button><p id="fuel" role="status">0 of 4 gates lit</p></div>
    <p className="reach">Barangay Bantad, Boac, Marinduque. <a href="tel:+639074527117">0907-452-7117</a></p>
  </form>
  <div id="ticket" hidden>
    <h2 tabIndex={-1}>Your brief is in the air.</h2>
    <p className="lead">One last step: choose how to send it to AVERXON. Nothing has been sent yet.</p>
    <blockquote id="words" tabIndex={0} aria-label="Your brief"></blockquote>
    <div className="ways"><a className="btn go" id="by-gmail" target="_blank" rel="noopener"><span>Send with Gmail</span></a><a className="btn alt" id="by-mail">Use my email app</a><button className="btn alt" id="by-copy" type="button">Copy the brief</button></div>
    <p id="sent" role="status">Or write to averxonstudioassociation@gmail.com, or call 0907-452-7117.</p>
    <button className="plain" id="edit" type="button">Edit my brief</button>
  </div>
</div></section>
</div></div></main>

<nav id="steps" aria-label="How we tackle a project"><a href="#mess">1. Listen</a><a href="#map">2. Map</a><a href="#prototype">3. Prototype</a><a href="#build">4. Build</a><a href="#care">5. Care</a></nav>
<nav id="rail" aria-label="Story"><a href="#idea"><span>Idea</span></a><a href="#myth"><span>Myth</span></a><a href="#bakunawa"><span>Worlds</span></a><a href="#mess"><span>Method</span></a><a href="#tala"><span>Work</span></a><a href="#record"><span>Record</span></a><a href="#launch"><span>Launch</span></a></nav>
<button id="motion" type="button"><span>Pause motion</span></button>

    </FilmRuntime>
  );
}
