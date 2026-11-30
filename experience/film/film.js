// Home page behaviour. Film mode needs WebGL2, room for the copy (560px tall, 720px on phones) and no reduced-motion preference;
// otherwise the page stays an ordinary stacked document. Returns its own cleanup.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startContact } from './contact.js';

export function startFilm(root) {
const $$ = s => [...root.querySelectorAll(s)], $ = s => root.querySelector(s);
const ac = new AbortController(), on = (t, e, fn, o) => t.addEventListener(e, fn, { ...o, signal: ac.signal });
const scenes = $$('.scene'), LAST = scenes.length - 1;
const film = { s: 0, part: -1, launch: 0, paused: false, reduce: matchMedia('(prefers-reduced-motion: reduce)').matches, wake() {} };
const gl = (() => { try { const c = document.createElement('canvas').getContext('webgl2'); c?.getExtension('WEBGL_lose_context')?.loseContext(); return !!c } catch { return false } })();
const tall = matchMedia('(min-width: 901px) and (min-height: 560px), (min-height: 720px)'), still = matchMedia('(prefers-reduced-motion: reduce)'), canFilm = () => gl && tall.matches && !film.lost && !still.matches; // reduced motion gets the static page
const was = { awakening: 'idea', heritage: 'myth', 'four-worlds': 'bakunawa', creation: 'mess', milestones: 'record', future: 'launch', 'connect-inquiry': 'launch' }; // links to the previous home page keep working
const index = id => scenes.findIndex(s => s.id === (was[id] || id)), step = () => ($('#film').offsetHeight - innerHeight) / LAST;
const rail = [...$('#rail').children], steps = [...$('#steps').children], lo = [3, 2, 55], hi = [244, 247, 253];
const clamp01 = t => Math.max(0, Math.min(1, t));

// Copy follows the damped position the scene is actually showing, so words and object always agree.
function paint(s) {
  const now = Math.round(s), d = clamp01((s - 10.3) / .4) * (1 - clamp01((s - 14.3) / .4)), night = d < .5;
  root.style.backgroundColor = `rgb(${lo.map((v, i) => Math.round(v + (hi[i] - v) * d))})`;
  root.classList.toggle('night', night); root.classList.toggle('day', !night);
  scenes.forEach((el, i) => {
    const o = clamp01(1.55 - Math.abs(s - i) * 4.6);
    el.style.opacity = o; el.classList.toggle('on', o > .6);
    el.firstElementChild.style.transform = `translateY(${Math.max(-1, Math.min(1, i - s)) * 36}px)`;
  });
  rail.forEach((a, i) => {
    const k = index(a.hash.slice(1)), n = rail[i + 1] ? index(rail[i + 1].hash.slice(1)) : 99;
    now >= k && now < n ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current');
  });
  const ask = s > .6 && s < 5.6 ? 'Start a game' : s > 5.6 && s < 10.6 ? 'Start a system' : 'Start a project', start = $('#start span');
  if (start.textContent !== ask) start.textContent = ask;
  $('#steps').classList.toggle('on', s > 5.7 && s < 10.4);
  steps.forEach((a, i) => { a.style.setProperty('--p', clamp01(s - 5.5 - i)); now === 6 + i ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current') });
}
function read() {
  const x = Math.max(0, Math.min(LAST, scrollY / step())), i = Math.min(LAST - 1, Math.floor(x)), f = clamp01((x - i - .22) / .56); // hold, travel, hold
  film.s = i + f * f * (3 - 2 * f); film.wake();
  root.classList.toggle('past', scrollY > LAST * step() + 64); // the clear header steps aside for the footer
}
const goTo = i => scrollTo({ top: i * step(), behavior: 'instant' });
// Far jumps warp: the scene bursts into particles and reassembles at the destination, instead of rewinding the whole film.
const travel = i => { if (Math.abs(i - film.s) < 1.6 || film.reduce || film.paused || !film.warp) goTo(i); else film.warp(i, goTo) };
function setMode() {
  const go = canFilm(); root.classList.toggle('js', go); root.dataset.qualityResolved = go ? 'HIGH' : 'STATIC';
  if (go) { const k = index(location.hash.slice(1)); if (k > 0) goTo(k); read(); paint(film.s) }
  else { scenes.forEach(s => { s.style.opacity = ''; s.firstElementChild.style.transform = '' }); root.style.backgroundColor = ''; root.classList.remove('warp', 'day'); root.classList.add('night'); const k = index(location.hash.slice(1)); if (k > 0) scenes[k].scrollIntoView() }
}
film.lit = [false, false, false, false]; film.aim = -1;
setMode(); on(tall, 'change', setMode); on(still, 'change', setMode);
// A panel that has to scroll must be reachable by keyboard (large text, unusual windows).
const reach = () => $$('.scene, .scene > .copy').forEach(el => { if (canFilm() && el.scrollHeight > el.clientHeight + 1) el.tabIndex = 0; else el.removeAttribute('tabindex') });
reach(); on(window, 'resize', reach); document.fonts.ready.then(reach);
gsap.registerPlugin(ScrollTrigger);
const trigger = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: read, onRefresh: read });

on(window, 'click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || !canFilm() || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const k = index(a.hash.slice(1)); if (k < 0) return;
  e.preventDefault(); history.pushState(null, '', a.hash);
  if (a.classList.contains('skip')) { goTo(k); $('#name').focus({ preventScroll: true }); return }
  if (a.classList.contains('go')) suggest();
  travel(k);
});
on(window, 'popstate', () => { if (canFilm()) goTo(Math.max(0, index(location.hash.slice(1)))) });
// Keyboard users can tab into any scene and the film follows.
scenes.forEach((s, i) => s.addEventListener('focusin', e => { if (canFilm() && Math.round(film.s) !== i && e.target.matches(':focus-visible')) { $('#view').scrollTop = 0; goTo(i) } }));

const emphasise = v => () => { film.part = v; film.wake() };
$$('.pair a').forEach(a => {
  const on = emphasise(+a.dataset.part), off = emphasise(-1);
  a.addEventListener('pointerenter', e => e.pointerType === 'mouse' && on()); a.addEventListener('pointerleave', off);
  a.addEventListener('focus', () => a.matches(':focus-visible') && on()); a.addEventListener('blur', off); a.addEventListener('click', off);
});
const menu = $('.menu');
menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false });
menu.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.open = false; menu.firstElementChild.focus() } });
$('#motion').addEventListener('click', e => {
  film.paused = !film.paused; e.currentTarget.classList.toggle('paused', film.paused);
  e.currentTarget.firstChild.textContent = film.paused ? 'Play motion' : 'Pause motion'; film.wake();
});

const desk = startContact({ root, film, on, canFilm });
// Coming from Studios or IT, the first choice is made for you. It never overrides your own.
const suggest = () => desk.suggest({ 'Start a game': 'a game', 'Start a system': 'a system' }[$('#start span').textContent]);

// The 3D scene loads after the page is usable. If it fails, the page falls back to the static document.
let stop = () => {};
const load = () => {
  if (!canFilm() || film.loading) return; film.loading = true;
  Promise.all([import('./scene.js'), import('./mark.json')])
    .then(([{ startScene }, mark]) => { if (!ac.signal.aborted) stop = startScene({ root, film, scenes, LAST, MARK: mark.default, $, clamp01, canFilm, read, paint, setMode, on }) })
    .catch(e => { console.error('3D scene failed to start', e); film.lost = true; setMode() });
};
load(); on(still, 'change', load); on(tall, 'change', load);
return () => { ac.abort(); trigger.kill(); desk.stop(); film.wake = () => {}; stop() };
}
