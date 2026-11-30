// The contact form: fields light gates, the guide can fill it in, and sending hands a finished message to the visitor.
import { gsap } from 'gsap';

export function startContact({ root, film, on, canFilm }) {
const $ = s => root.querySelector(s);
// Launch: each completed answer lights a gate and fuels the arrow.
const form = $('#brief'), fields = ['name', 'email', 'kind', 'msg'];
const why = { name: 'Add your name so we know who to answer.', email: 'Add an email like name@example.com so we can reply.', kind: 'Choose what you are building.', msg: 'Tell us what you need, even in one line.' };
const value = k => (new FormData(form).get(k) || '').trim();
const ok = k => !!value(k) && (k !== 'email' || form.elements.email.validity.valid);
const error = (k, text) => { $('#e-' + k).textContent = text; const el = form.elements[k]; for (const x of el.tagName ? [el] : el) text ? x.setAttribute('aria-invalid', 'true') : x.removeAttribute('aria-invalid') };
function fuel() {
  film.lit = fields.map(ok); film.aim = ['a game', 'a website', 'a system', 'something new'].indexOf(value('kind'));
  const n = film.lit.filter(Boolean).length, text = n === 4 ? 'All gates lit. Ready to launch.' : n + ' of 4 gates lit';
  if ($('#fuel').textContent !== text) $('#fuel').textContent = text;
  film.wake();
}
form.addEventListener('input', e => { if (fields.includes(e.target.name) && ok(e.target.name)) error(e.target.name, ''); fuel() });
form.addEventListener('submit', e => {
  e.preventDefault();
  const missing = fields.filter(k => !ok(k)); fields.forEach(k => error(k, missing.includes(k) ? why[k] : ''));
  if (missing.length) { const el = form.elements[missing[0]]; (el.tagName ? el : el[0]).focus({ preventScroll: true }); return }
  const q = encodeURIComponent, to = 'averxonstudioassociation@gmail.com', subject = `Quotation request: ${value('kind')}`;
  const text = `Hi AVERXON,\n\nI would like a quotation for ${value('kind')}.\n\n${value('msg')}\n\n${[value('name'), value('email'), value('phone')].filter(Boolean).join('\n')}`;
  $('#words').textContent = text;
  $('#by-gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${q(subject)}&body=${q(text)}`;
  $('#by-mail').href = `mailto:${to}?subject=${q(subject)}&body=${q(text)}`;
  const show = () => { form.hidden = true; $('#ticket').hidden = false; if ($('#launch')) $('#launch').scrollTop = 0; $('#ticket h2').focus({ preventScroll: true }) };
  if (!canFilm() || film.paused || !film.warp) return show();
  gsap.killTweensOf([film, form]); gsap.to(film, { launch: 1, duration: 1.7, ease: 'power3.in' }); gsap.to(form, { opacity: 0, duration: .5, onComplete: show });
});
$('#by-copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#words').textContent); $('#sent').textContent = 'Copied. Paste it into a message to averxonstudioassociation@gmail.com.' }
  catch { getSelection().selectAllChildren($('#words')); $('#sent').textContent = 'Copying was blocked. The message is selected: press Ctrl+C or Command+C.' }
});
$('#edit').addEventListener('click', () => {
  $('#ticket').hidden = true; form.hidden = false; form.style.opacity = '';
  gsap.killTweensOf([film, form]); if (film.launch) gsap.fromTo(film, { launch: -.45 }, { launch: 0, duration: 1.2, ease: 'power3.out' });
  $('#name').focus({ preventScroll: true }); film.wake();
});
fuel();
// The guide lights gates as its questions are answered, then writes the message for the visitor to edit.
on(window, 'avx:guide', e => { if (!guiding()) return; film.lit = [0, 1, 2, 3].map(i => i < e.detail.lit); film.aim = ['a game', 'a website', 'a system', 'something new'].indexOf(e.detail.kind); film.wake() });
on(window, 'avx:desk', e => {
  const { mode, kind, message } = e.detail;
  if (message) { form.elements.kind.value = kind; form.elements.msg.value = message; error('kind', ''); error('msg', '') }
  if (mode === 'write') { fuel(); requestAnimationFrame(() => (value('name') ? form.elements.msg : form.elements.name).focus({ preventScroll: true })) }
});
function guiding() { return !!form.closest('[hidden]') }
const suggest = k => { if (k && !value('kind')) { form.elements.kind.value = k; error('kind', ''); fuel() } };
return { suggest, stop: () => gsap.killTweensOf([film, form]) };
}
