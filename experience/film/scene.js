import * as THREE from 'three';

export function startScene({ root, film, scenes, LAST, MARK, $, clamp01, canFilm, read, paint, setMode, on }) {
const B = MARK.blue, A = MARK.amber, N = B + A, TAU = Math.PI * 2, V = (...a) => new THREE.Vector3(...a), E = (...a) => new THREE.Euler(...a);
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, j = k => (rnd() - .5) * k, clamp = clamp01;
const hex = h => new THREE.Color(h).convertLinearToSRGB().toArray(), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * clamp(t));
const C = { deep: hex('#0a3fb8'), blue: hex('#0a6cff'), cyan: hex('#01bef5'), ice: hex('#cfeaff'), amber: hex('#fdb001'), pale: hex('#ffe7b0'), orange: hex('#ff6924'), red: hex('#e03a2a'), dark: hex('#4a1422') };

// A form is two lists of triangles: blue (engineering) and amber (imagination). Each list is padded to the same count and
// runs in the same order along its length, so the arrow's tip triangles are the serpent's jaw triangles.
const T = [];
const tri = (a, b, c, k, diag = -1) => T.push([a, b, c, k, undefined, diag]), quad = (a, b, c, d, k) => { tri(a, b, c, k, 1); tri(a, c, d, k, 2) }; // diag: the edge a wireframe should not draw
const box = (x, y, z, w, h, d, k, q) => {
  const p = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(o => { const v = V(o[0] * w / 2, o[1] * h / 2, o[2] * d / 2); if (q) v.applyEuler(q); return [v.x + x, v.y + y, v.z + z] });
  for (const f of [[4, 5, 6, 7], [1, 0, 3, 2], [3, 7, 6, 2], [0, 1, 5, 4], [1, 2, 6, 5], [0, 4, 7, 3]]) quad(p[f[0]], p[f[1]], p[f[2]], p[f[3]], k);
};
const take = (count, build) => {
  T.length = 0; build(count); if (T.length > count) console.warn('form overflow', T.length, count);
  const out = T.slice(0, count), n = out.length;
  while (out.length < count) { const s = out[(out.length * 7) % n], g = [0, 1, 2].map(i => (s[0][i] + s[1][i] + s[2][i]) / 3); out.push([g, g, g, s[3]]) } // spare plates rest inside the shape
  return out;
};
// A faceted skin, u running head to tail. f(u, v, true) returns the colour.
const skin = (count, around, f) => {
  const rows = Math.floor(count / 2 / around);
  for (let r = 0; r < rows; r++) for (let k = 0; k < around; k++) {
    const u0 = r / rows, u1 = (r + 1) / rows, o = r % 2 ? .5 : 0, q = .5 - o, a = f(u0, (k + o) / around), b = f(u1, (k + q) / around), c = f(u1, (k + 1 + q) / around), d = f(u0, (k + 1 + o) / around), col = f(u0 + .5 / rows, (k + .5) / around, true);
    if (o) { tri(a, c, b, col); tri(a, d, c, col) } else { tri(a, d, b, col); tri(b, d, c, col) }
  }
};

// The logo itself, at any place and size.
const mark = (from, n, at = p => p) => { for (let i = from; i < from + n; i++) { const v = [0, 1, 2].map(k => at([0, 1, 2].map(q => MARK.p[i * 9 + k * 3 + q] / 1000))); tri(v[0], v[1], v[2], [0, 1, 2].map(q => MARK.c[i * 3 + q] / 255)) } };

// Bakunawa along any curve: jaws, teeth, eyes, mane, fins, body.
const body = (curve, up, open) => n => {
  const L = 700, pts = Array.from({ length: L + 1 }, (_, i) => curve(i / L));
  const at = u => { const x = clamp(u) * L, i = Math.min(L - 1, Math.floor(x)); return pts[i].clone().lerp(pts[i + 1], x - i) };
  const frame = u => { const P = at(u), D = at(Math.min(1, u + .004)).sub(at(Math.max(0, u - .004))).normalize(), U = up(u, D).clone(); U.addScaledVector(D, -U.dot(D)).normalize(); return [P, D, U, D.clone().cross(U)] };
  const put = (P, U, S, a, b) => P.clone().addScaledVector(U, a).addScaledVector(S, b).toArray(), jaw = Math.floor(n * .1);
  for (const s of [1, -1]) {
    skin(jaw, 10, (u, v, c) => {
      if (c) return s > 0 ? (v > .12 && v < .38 ? mix(C.cyan, C.blue, u) : mix(C.blue, C.deep, u)) : mix(C.deep, C.blue, u);
      const [P, , U, S] = frame(u * .15), g = 1 - u, a = v * TAU, w = .1 + .3 * Math.pow(u, .6), h = s > 0 ? .1 + .25 * Math.pow(u, .7) : .07 + .15 * Math.pow(u, .7);
      return put(P, U, S, s * (open * g + .13 * (1 - g * .6)) + Math.sin(a) * h + (s > 0 ? Math.sin(u * Math.PI) * .1 : 0), Math.cos(a) * w);
    });
    for (let k = 0; k < 7; k++) for (const side of [1, -1]) { const t = .004 + k * .016, [P, , U, S] = frame(t), [Q] = frame(t + .011), o = s * (open * (1 - t / .15) + .04), x = side * (.12 + .2 * Math.pow(t / .15, .6)); tri(put(P, U, S, o, x), put(Q, U, S, o, x), put(P.clone().lerp(Q, .4), U, S, o - s * .17, x * .93), C.ice) }
  }
  for (const side of [1, -1]) {
    const [P, D, U, S] = frame(.095), e = (a, b, c) => P.clone().addScaledVector(D, a).addScaledVector(U, b).addScaledVector(S, side * c).toArray(), eye = [[-.1, 0], [0, .07], [.1, 0], [0, -.06]];
    eye.forEach((p, i) => { const q = eye[(i + 1) % 4]; tri(e(0, .33, .39), e(p[0], .33 + p[1], .33), e(q[0], .33 + q[1], .33), C.pale) });
    for (let k = 0; k < 5; k++) { const a = -.1 + k * .2; tri(e(.12, .1 + a * .4, .3), e(.3, .2 + a * .4, .3), e(.95 + k * .06, .25 + a * .9, .62 + k * .04), k % 2 ? C.cyan : C.ice) }
  }
  for (let k = 0; k < 130; k++) { const u = .13 + k / 130 * .83, [P, D, U, S] = frame(u), [Q] = frame(u + .012), r = .4 * Math.pow(1 - u, .55), tip = Q.clone().addScaledVector(U, r * 1.75 + .03).addScaledVector(D, .1).toArray(); tri(put(P, U, S, r * .95, .03), put(Q, U, S, r * .95, -.03), tip, mix(C.cyan, C.ice, k % 3 / 2)); tri(put(Q, U, S, r * .95, .03), put(P, U, S, r * .95, -.03), tip, C.cyan) }
  skin(n - T.length, 11, (u, v, c) => {
    if (c) return v > .62 && v < .88 ? mix(C.ice, C.cyan, .35 + u * .5) : mix(mix(C.cyan, C.deep, .25 + u * .55), C.blue, (Math.sin(v * 70 + u * 311) + 1) * .28);
    const t = .14 + u * .86, [P, , U, S] = frame(t), a = v * TAU, r = .4 * Math.pow(1 - t, .55) + .004; return put(P, U, S, Math.sin(a) * r, Math.cos(a) * r);
  });
};
const globe = (cx, cy, cz, R, sy, col) => n => skin(n, 24, (u, v, c) => { const a = v * TAU, p = u * Math.PI; if (c) return col(u, v); const r = R * (1 + .035 * Math.sin(a * 5 + u * 23) * Math.sin(u * 17)); return [cx + Math.sin(p) * Math.cos(a) * r, cy + Math.cos(p) * r * sy, cz + Math.sin(p) * Math.sin(a) * r] });
const lunar = (u, v) => mix(C.amber, C.pale, .5 + .5 * Math.sin(v * 19 + u * 7) * Math.sin(u * 17 - v * 5)), blood = (u, v) => mix(C.dark, C.red, .25 + .4 * Math.sin(v * 17 + u * 9));
const coil = new THREE.CatmullRomCurve3([[1.5, 1.15, .3], [.75, 1.3, .35], [-.1, 1.5, .3], [-1.1, 1.3, .1], [-1.95, .5, -.1], [-2, -.6, -.1], [-1.2, -1.5, .2], [.1, -1.75, .45], [1.3, -1.35, .4], [1.75, -.5, .1], [1.2, .1, -.3], [.3, .05, -.5], [-.4, -.4, -.4], [-.2, -1, -.1], [.45, -.95, .1], [.75, -.6, .1]].map(p => V(...p)));
const coilAt = t => coil.getPointAt(t), planar = (u, d) => V(d.y, -d.x, 0), Y = V(0, 1, 0), upright = () => Y;
const swim = t => V(2.9 - t * 7.2, .3 + Math.sin(t * 9) * .35 * t, Math.cos(t * 7) * .25 * t);
const comet = n => skin(n, 12, (u, v, c) => { const r = .5 * Math.pow(Math.sin(u * Math.PI), .7); return c ? mix(C.orange, C.pale, u) : [3.9 - u * 2.6, 1.1 + Math.sin(v * TAU) * r, Math.cos(v * TAU) * r] });
const ring = t => { const a = t * TAU * .97; return V(Math.sin(a) * 2.35, Math.sin(t * 12) * .12, -Math.cos(a) * 2.2) };

// The world: a floating archipelago, with the Bakunawa circling it and water falling off its edges.
C.leaf = hex('#12a594'); C.rock = hex('#8c2f2a'); C.dusk = hex('#4b1d5c');
const orbit = t => { const a = 2.35 + t * TAU * .93, z = -Math.cos(a) * 2.45; return V(Math.sin(a) * 2.8, -.45 - z * .4 + Math.sin(a * 3) * .12 + .45 * Math.pow(1 - t, 12), z) };
const isle = (cx, cy, cz, R, around, peak, deep) => {
  const big = peak > .4, TOP = big ? 5 : 3, LOW = big ? 7 : 5, ragged = k => 1 + .13 * Math.sin(k * 2.4 + cx * 5) + .09 * Math.sin(k * 5.1 + cz * 7);
  const top = (q, k) => { const a = k / around * TAU, e = R * q * ragged(k % around); return [cx + Math.cos(a) * e, cy + peak * Math.pow(1 - q, 2.2) + .05 * Math.sin(k % around * 3 + q * 9) * (1 - q), cz + Math.sin(a) * e] };
  const under = (q, k) => { const m = k % around, a = k / around * TAU + q * .25, e = R * Math.pow(1 - q, .75) * ragged(m) * (1 + .14 * Math.sin(q * 11 + m * 2) * Math.min(1, q * 5)); return [cx + Math.cos(a) * e, cy - .02 - deep * q - .1 * Math.sin(m * 4.4) * Math.sin(q * Math.PI), cz + Math.sin(a) * e] };
  for (let k = 0; k < around; k++) {
    for (let q = 0; q < TOP; q++) quad(top(q / TOP, k), top(q / TOP, k + 1), top((q + 1) / TOP, k + 1), top((q + 1) / TOP, k), q < TOP * .35 && big ? mix(C.pale, C.amber, rnd()) : q < TOP - 1 ? mix(C.leaf, C.amber, .15 + rnd() * .5) : mix(C.leaf, C.cyan, rnd() * .35));
    for (let q = 0; q < LOW; q++) quad(under(q / LOW, k), under(q / LOW, k + 1), under((q + 1) / LOW, k + 1), under((q + 1) / LOW, k), mix(mix(C.orange, C.rock, q / 3 + rnd() * .3), C.dusk, q / LOW));
  }
};
const cone = (x, y, z, w, h, n, k) => { for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU; tri([x + Math.cos(a) * w, y, z + Math.sin(a) * w], [x + Math.cos(b) * w, y, z + Math.sin(b) * w], [x, y + h, z], mix(k, C.pale, i % 3 * .12)) } };
const gem = (x, y, z, w, h, k) => { cone(x, y, z, w, h, 4, k); cone(x, y, z, w, -h * .6, 4, k) };
const sites = [[-1.75, .42, .1], [1.75, .75, -.25], [.35, -.5, 1.6]];
const fall = (x, y, z, w, len) => { for (let q = 0; q < 18; q++) { const a = q / 18, b = (q + 1) / 18, f = t => [x + x * t * .1 + Math.sin(t * 9) * .02, y - len * t, z + z * t * .1], p = f(a), s = f(b), u = w * (1 - a * .5), v = w * (1 - b * .5); quad([p[0] - u, p[1], p[2]], [p[0] + u, p[1], p[2]], [s[0] + v, s[1], s[2]], [s[0] - v, s[1], s[2]], mix(C.ice, C.cyan, a + rnd() * .3)) } };
const sky = [n => { body(orbit, upright, .14)(n - 108); fall(.2, 0, 1.12, .12, 1.5); fall(-1.15, .02, .25, .08, 1.2); fall(1.02, 0, .5, .07, 1.3) },
  n => {
    const site = (id, fn) => { const s = T.length; fn(...sites[id]); for (let i = s; i < T.length; i++) T[i][4] = id };
    isle(0, 0, 0, 1.15, 22, .95, 1.5); isle(...sites[0], .62, 14, .06, .8); isle(...sites[1], .6, 14, .06, .75); isle(...sites[2], .62, 14, .05, .7);
    site(0, (x, y, z) => { for (let k = 0; k < 13; k++) { const a = k / 12 * Math.PI; box(x + Math.cos(a) * .32, y + .1 + Math.sin(a) * .58, z, .11, .1, .12, k % 2 ? C.cyan : C.ice, E(0, 0, a)) } gem(x, y + .34, z, .1, .2, C.pale) });
    site(1, (x, y, z) => { for (let k = 0; k < 5; k++) box(x, y + .12 + k * .14, z, .26 - k * .012, .13, .26 - k * .012, k === 3 ? C.orange : C.pale); cone(x, y + .78, z, .18, .28, 6, C.red); for (let k = 0; k < 4; k++) { const a = k * 1.5 + .5; box(x + Math.cos(a) * .38, y + .1, z + Math.sin(a) * .38, .16, .12, .16, C.pale); cone(x + Math.cos(a) * .38, y + .16, z + Math.sin(a) * .38, .15, .13, 4, C.red) } });
    site(2, (x, y, z) => { for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; box(x + Math.cos(a) * .36, y + .16 + k % 2 * .06, z + Math.sin(a) * .36, .09, .26 + k % 2 * .12, .09, k % 2 ? C.pale : C.red, E(0, -a, 0)) } gem(x, y + .25, z, .09, .26, C.amber) });
    for (let k = 0; k < 9; k++) { const a = k * .7 + .3, q = 1.15 * (.55 + k % 3 * .13), x = Math.cos(a) * q, z = Math.sin(a) * q; box(x, .16, z, .03, .2, .03, C.rock); cone(x, .2, z, .12, .34, 5, k % 4 ? C.leaf : C.cyan) }
    for (let k = 0; k < 8; k++) gem(Math.cos(k * 2.4) * .3, .62 + k % 3 * .14, Math.sin(k * 2.4) * .28, .07, .22 + k % 3 * .08, k % 2 ? C.pale : C.ice);
    for (let k = 0; T.length < n - 8 && k < 24; k++) gem(Math.cos(k * 2.4) * (1.5 + k % 5 * .22), -.75 + k * .07, Math.sin(k * 2.4) * (1.3 + k % 4 * .2), .06 + k % 3 * .03, .13, k % 2 ? C.rock : C.orange);
  }];

// IT act: not a building, but a signal. Noise, then a graph, a wireframe, a processor and a guarded network.
const noise = cols => n => { for (let i = Math.floor(n / 12); i--;) { const a = rnd() * TAU, y = j(2), q = Math.sqrt(1 - y * y / 1.02), r = .6 + Math.pow(rnd(), .6) * 2.3, w = .12 + rnd() * .2; box(Math.cos(a) * q * r, y * r * .75, Math.sin(a) * q * r * .8, w, w, w, cols[Math.floor(rnd() * cols.length)], E(rnd() * 6, rnd() * 6, rnd() * 6)) } };
const rod = (a, b, w, k) => { const d = V(...b).sub(V(...a)), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(1, 0, 0), d.normalize()); box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, L, w, w, k, E().setFromQuaternion(q)) };
const layer = [[-2.2, 5, .95], [-.75, 9, 1.45], [.75, 9, 1.45], [2.2, 5, .95]].map(([x, m, R]) => Array.from({ length: m }, (_, i) => { const a = i / m * TAU + x; return [x, Math.sin(a) * R, Math.cos(a) * R * .75] }));
const graph = [() => { layer.flat().forEach((p, i) => gem(...p, .13, .16, i % 3 ? C.cyan : C.ice)); for (let l = 0; l < 3; l++) layer[l].forEach((p, i) => layer[l + 1].forEach((q, k) => { if ((i * 2 + k + l) % 3 === 0) rod(p, q, .014, mix(C.blue, C.cyan, (i + k) / 12)) })) },
  () => { const hot = [layer[0][1], layer[1][3], layer[2][5], layer[3][2]]; hot.forEach(p => { gem(...p, .24, .28, C.amber); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; box(p[0], p[1] + Math.sin(a) * .42, p[2] + Math.cos(a) * .42, .03, .12, .03, C.orange, E(-a, 0, 0)) } }); for (let k = 0; k < 3; k++) for (let i = 0; i < 12; i++) { const t = i / 12, a = hot[k], b = hot[k + 1]; box(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, .07, .07, .07, mix(C.orange, C.pale, t)) } for (let k = 0; k < 40; k++) gem(j(5), j(3.2), j(2.2), .025, .03, C.amber) }];
const sheet = (cx, cy, cz, w, h, nx, ny, yaw, f, k) => { const at = (a, b) => { const x = (a / nx - .5) * w, y = (b / ny - .5) * h, v = V(x, y, f(x, y)).applyEuler(E(0, yaw, 0)); return [cx + v.x, cy + v.y, cz + v.z] }; for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) quad(at(a, b), at(a + 1, b), at(a + 1, b + 1), at(a, b + 1), k(a / nx, b / ny)) };
const bar = (cx, cy, cz, x, y, w, h, yaw, k, z = .1) => { const v = V(x, y, z).applyEuler(E(0, yaw, 0)); box(cx + v.x, cy + v.y, cz + v.z, w, h, .05, k, E(0, yaw, 0)) };
const edges = (cx, cy, cz, w, h, yaw, k) => { for (const [a, b, x, y] of [[w, .05, 0, h / 2], [w, .05, 0, -h / 2], [.05, h, -w / 2, 0], [.05, h, w / 2, 0]]) bar(cx, cy, cz, x, y, a, b, yaw, k, 0) };
const wire = [n => { sheet(-.35, .15, -.4, 4, 2.5, 20, 12, .22, (x, y) => .16 * Math.exp(-((x - .7) ** 2 + y * y) * 1.6) + .05 * Math.sin(x * 4) * Math.cos(y * 5), (a, b) => b > .9 ? C.ice : mix(C.blue, C.cyan, .5 + .5 * Math.sin(a * 9 + b * 7))); edges(-.35, .15, -.4, 4.1, 2.6, .22, C.ice); for (let k = 0; k < 5; k++) bar(-.35, .15, -.4, -1.62, .75 - k * .36, .5, .2, .22, C.cyan); for (let k = 0; T.length < n - 12 && k < 24; k++) bar(-.35, .15, -.4, -.8 + k % 6 * .46, -.95 + Math.floor(k / 6) * .28, .34, .12, .22, k % 5 ? C.blue : C.ice, .28) },
  () => { sheet(1.75, -.25, .9, 1.15, 2.2, 6, 11, -.2, () => 0, (a, b) => b > .88 ? C.pale : mix(C.red, C.amber, b)); edges(1.75, -.25, .9, 1.25, 2.3, -.2, C.amber); for (let k = 0; k < 4; k++) bar(1.75, -.25, .9, 0, .45 - k * .36, .88, .24, -.2, k ? C.orange : C.pale); for (const [x, y] of [[.6, .25], [1.1, -.25], [.15, -.5], [1.4, .55]]) { const v = V(x, y, .4).applyEuler(E(0, .22, 0)); gem(-.35 + v.x, .15 + v.y, -.4 + v.z, .1, -.28, C.amber) } }];
const traces = []; for (let s = 0; s < 4; s++) for (let k = 0; k < 9; k++) { const o = -.8 + k * .2, bend = 1.25 + Math.abs(k - 4) * .12, out = o * 1.9, end = Math.min(2.5, bend + Math.abs(out - o) + .05), turn = (x, z) => { for (let i = 0; i < s; i++) [x, z] = [-z, x]; return [x, 0, z] }; traces.push([turn(1, o), turn(bend, o)], [turn(bend, o), turn(end, out)], [turn(end, out), turn(2.62, out)]) }
const chip = [() => { for (let x = 0; x < 8; x++) for (let z = 0; z < 8; z++) { const h = .1 + .16 * ((x * 5 + z * 3) % 4) / 3; box(-.79 + x * .226, h / 2 + .05, -.79 + z * .226, .205, h, .205, mix(C.deep, C.cyan, (x * 3 + z * 5) % 7 / 6)) } box(0, 0, 0, 2.05, .1, 2.05, C.deep); traces.forEach(([a, b], i) => rod([a[0], -.02, a[2]], [b[0], -.02, b[2]], .035, i % 5 ? C.blue : C.cyan)) },
  () => { for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) box(-.28 + x * .28, .55 + y * .28, -.28 + z * .28, .23, .23, .23, mix(C.red, C.pale, (x + y + z) / 6)); traces.forEach(([a, b], i) => { if (i % 3 === 1 || i % 6 === 2) for (const t of [.25, .75]) box(a[0] + (b[0] - a[0]) * t, .02, a[2] + (b[2] - a[2]) * t, .09, .06, .09, C.amber) }); for (let s = 0; s < 4; s++) for (let k = 0; k < 9; k++) { let x = 2.66, z = (-.8 + k * .2) * 1.9; for (let i = 0; i < s; i++) [x, z] = [-z, x]; gem(x, .02, z, .07, .09, k % 2 ? C.orange : C.amber) } }];
const surge = (R, amp, c1, c2) => n => skin(n, 44, (u, v, c) => { const p = u * Math.PI, a = v * TAU, k = R + amp * Math.sin(a * 3 + u * 9) * Math.sin(u * 13 + a * 2); return c ? mix(c1, c2, .5 + .5 * Math.sin(a * 2 + u * 5)) : [Math.sin(p) * Math.cos(a) * k, Math.cos(p) * k, Math.sin(p) * Math.sin(a) * k] });
const guard = [surge(1.78, .12, C.blue, C.cyan), n => { for (const [R, tx, tz] of [[2.25, .35, .2], [2.5, -.45, .5]]) for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, v = V(Math.cos(a) * R, 0, Math.sin(a) * R).applyEuler(E(tx, 0, tz)); k % 8 ? tri([v.x, v.y, v.z], [v.x + .05, v.y + .09, v.z], [v.x + .09, v.y, v.z + .05], C.amber) : gem(v.x, v.y, v.z, .14, .2, C.pale) } const cap = n - T.length; skin(cap, 30, (u, v, c) => { const p = u * 1.35, a = v * TAU, k = 1.9 + .2 * Math.sin(a * 3 + u * 6) * Math.sin(u * 7 + a * 2); return c ? mix(C.red, C.amber, u) : [Math.sin(p) * Math.cos(a) * k, Math.cos(p) * k, Math.sin(p) * Math.sin(a) * k] }) }];

// Projects. TALA is Tagalog for star, BetterMarinduque gathers the six towns of the province, OffCams is a live map.
const ledger = () => { for (let k = 0; k < 5; k++) { for (let i = 0; i < 12; i++) { const a = -1.1 + i * .2 + k * .09, h = .12 + .5 * ((i * 7 + k * 3) % 5) / 4; box(Math.sin(a) * (2.23 + k * .11), -1.45 + k * .62 + h / 2, -Math.cos(a) * 1.1 - .3, .2, h, .05, mix(C.deep, C.cyan, (i + k) % 6 / 5), E(0, -a * .6, 0)) } rod([-2.3, -1.45 + k * .62, -1], [2.3, -1.45 + k * .62, -1], .02, C.blue) } sheet(0, 0, -1.75, 5, 3.4, 30, 20, 0, x => -.06 * x * x, (a, b) => mix(C.deep, C.blue, (a + b) / 2)) };
const split = (a, b, c, d, k) => { if (!d) return tri(a, b, c, k); const m = (p, q) => p.map((v, i) => (v + q[i]) / 2), x = m(a, b), y = m(b, c), z = m(c, a); split(a, x, z, d - 1, k); split(x, b, y, d - 1, k); split(z, y, c, d - 1, k); split(x, y, z, d - 1, k) };
const star = () => { const pt = k => { const a = k / 10 * TAU + Math.PI / 2, R = k % 2 ? .62 : 1.5; return [Math.cos(a) * R, Math.sin(a) * R, 0] }; for (let k = 0; k < 10; k++) for (const s of [.42, -.42]) split(pt(k), pt(k + 1), [0, 0, s], 2, mix(k % 2 ? C.amber : C.pale, C.orange, k % 4 * .13)); for (let k = 0; k < 56; k++) { const a = k / 56 * TAU; box(Math.cos(a) * 2.1, Math.sin(a) * .5, Math.sin(a) * 2.1, .1, .06, .06, [C.amber, C.orange, C.red, C.cyan][k % 4], E(0, -a, 0)) } };
const towns = ['Boac', 'Mogpog', 'Santa Cruz', 'Torrijos', 'Buenavista', 'Gasan'].map((n, i) => [n, Math.cos(2.9 + i * TAU / 6) * 1.75, Math.sin(2.9 + i * TAU / 6) * 1.3]);
const civic = [() => { skin(1500, 44, (u, v, c) => { const a = v * TAU, R = (1 - u) * 2.35 * (1 + .07 * Math.sin(a * 5) + .05 * Math.sin(a * 9 + 1)); return c ? mix(C.cyan, C.deep, u + .2 * Math.sin(a * 7)) : [Math.cos(a) * R, -.35 + .42 * Math.pow(u, 1.5) + .06 * Math.sin(a * 6 + u * 14) * (1 - u), Math.sin(a) * R * .78] }); towns.forEach(([, x, z], i) => { const [, X, Z] = towns[(i + 1) % 6]; rod([x, .12, z], [X, .12, Z], .03, C.ice); rod([x, .12, z], [0, .75, 0], .022, C.cyan) }); for (let k = 0; k < 40; k++) { const a = k / 40 * TAU; box(Math.cos(a) * 2.6, -.4, Math.sin(a) * 2.05, .22, .03, .05, k % 5 ? C.blue : C.ice, E(0, -a, 0)) } },
  () => { towns.forEach(([, x, z]) => { for (let k = 0; k < 6; k++) box(x, .02 + k * .13, z, .26, .105, .26, mix(C.orange, C.pale, k / 6)); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; box(x + Math.cos(a) * .32, -.02, z + Math.sin(a) * .32, .12, .03, .03, C.amber, E(0, -a + Math.PI / 2, 0)) } }); for (let y = 0; y < 5; y++) for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + y * .2; box(Math.cos(a) * .34, .4 + y * .19, Math.sin(a) * .34, .2, .15, .05, (k + y) % 3 ? C.amber : C.pale, E(0, -a + Math.PI / 2, 0)) } gem(0, 1.55, 0, .2, .32, C.pale) }];
const route = [[-1.9, .75], [-1, .1], [-.2, .5], [.6, -.3], [1.3, .2], [1.95, -.75]];
const field = [n => { const G = (a, b) => { const x = -2.4 + a * 4.8 / 34, z = -1.6 + b * 3.2 / 22; return [x, .16 * Math.sin(x * 1.7) * Math.cos(z * 2.3) - .05, z] }; for (let a = 0; a < 34; a++) for (let b = 0; b < 22; b++) quad(G(a, b), G(a, b + 1), G(a + 1, b + 1), G(a + 1, b), a % 6 === 0 || b % 6 === 0 ? C.ice : mix(C.blue, C.cyan, (a * 7 + b * 5) % 9 / 12)); for (let k = 0; T.length < n - 12 && k < 160; k++) { const a = Math.floor(k * 7.3) % 33, b = k * 5 % 21, p = G(a, b), h = .06 + k % 5 * .05; if (a % 6 && b % 6) box(p[0] + .07, p[1] + h / 2, p[2] + .07, .1, h, .1, k % 3 ? C.deep : C.cyan) } },
  () => { route.forEach(([x, z], i) => { const y = .28, R = .24; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, b = (k + 1) / 10 * TAU, at = (q, e, h) => [x + Math.cos(q) * e, y + h, z + Math.sin(q) * e], c = mix(i === 5 ? C.red : C.orange, C.amber, k % 3 * .3); tri(at(a, 0, -.2), at(a, R, .32), at(b, R, .32), c); tri(at(a, R, .32), at(a, R * .7, .5), at(b, R, .32), c); tri(at(b, R, .32), at(a, R * .7, .5), at(b, R * .7, .5), c); tri(at(a, R * .7, .5), at(0, 0, .56), at(b, R * .7, .5), C.pale) } for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; box(x + Math.cos(a) * .36, .12, z + Math.sin(a) * .36, .12, .03, .03, C.amber, E(0, -a + Math.PI / 2, 0)) } if (i < 5) for (let k = 0; k < 8; k++) { const t = (k + .5) / 8, q = route[i + 1]; box(x + (q[0] - x) * t, .16 + .22 * Math.sin(t * Math.PI), z + (q[1] - z) * t, .09, .05, .05, C.red, E(0, -Math.atan2(q[1] - z, q[0] - x), 0)) } }) }];
const spear = [n => skin(n, 10, (u, v, c) => { const r = u < .18 ? u / .18 * .42 : .2; return c ? mix(C.cyan, C.deep, u) : [3 - u * 4.4, .15 + Math.sin(v * TAU + u * 9) * r, Math.cos(v * TAU + u * 9) * r] }), n => skin(n, 8, (u, v, c) => { const r = .2 * (1 - u); return c ? mix(C.red, C.amber, u) : [-1.4 - u * 2, .15 + Math.sin(v * TAU + u * 9) * r, Math.cos(v * TAU + u * 9) * r] })];
const path = t => [.9 - t * 5.2, .75 - t * 2.2 + Math.sin(t * 4.2) * .5, -t * .8], stops = [.28, .5, .72, .95], small = p => [p[0] * .5 + 1.9, p[1] * .5 + .95, p[2] * .5];
const flight = [() => mark(0, B, small), n => { const plate = (x, y, z, w, h, a, k) => { const c = Math.cos(a), q = Math.sin(a), at = (u, v) => [x + u * w * c - v * h * q, y + u * w * q + v * h * c, z]; quad(at(-.5, -.5), at(.5, -.5), at(.5, .5), at(-.5, .5), k) }; mark(B, n - 2 * (48 + 26), small); for (const t of stops) { const [x, y, z] = path(t); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; plate(x + Math.cos(a) * .18, y + Math.sin(a) * .18, z, .09, .055, a + Math.PI / 2, k % 2 ? C.amber : C.orange) } } for (let k = 0; k < 26; k++) { const [x, y, z] = path(.06 + k / 26 * .94); plate(x, y, z, .12, .04, .4, mix(C.red, C.amber, k / 20)) } }];
const logo = [() => mark(0, B), () => mark(B, A)];

const KEYS = [logo, [body(swim, upright, .12), comet], [body(coilAt, planar, .3), globe(2.65, 1.2, .3, .82, 1, lunar)], [body(coilAt, planar, .52), globe(1.85, 1.17, .3, .56, 1, blood)], [body(ring, upright, .1), globe(0, .35, 0, 1.25, .5, lunar)], sky,
  [noise([C.blue, C.cyan, C.deep, C.ice]), noise([C.amber, C.orange, C.red, C.pale])], graph, wire, chip, guard, [ledger, star], civic, field, spear, flight, logo].map(([b, a], K) => {
  const list = [...take(B, b), ...take(A, a)], p = new Float32Array(N * 9), c = new Float32Array(N * 9), g = new Float32Array(N * 9), id = new Float32Array(N * 3).fill(-1), w = new Float32Array(N * 9);
  list.forEach((t, i) => { for (let k = 0; k < 3; k++) { p.set(t[k], i * 9 + k * 3); c.set(t[3], i * 9 + k * 3); for (let q = 0; q < 3; q++) g[i * 9 + k * 3 + q] = (t[0][q] + t[1][q] + t[2][q]) / 3; if (t[4] !== undefined) id[i * 3 + k] = t[4]; for (let q = 0; q < 3; q++) w[i * 9 + k * 3 + q] = +(q === k || q === t[5]) } });
  console.assert(list.length === N && p.every(Number.isFinite) && c.every(Number.isFinite), 'form ' + K + ' must place every triangle');
  const at = (d, s) => new THREE.BufferAttribute(d, s); return { p: at(p, 3), c: at(c, 3), g: at(g, 3), id: at(id, 1), w: at(w, 3) };
});
// Scene to key pose. Poses in between are passed through, which is what makes each change readable.
const keyOf = [0, 2, 3, 5, 5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16];
const WIRE = { 8: 1, 10: .9 }, GLOW = { 6: .16, 7: .7, 8: .9, 9: .5, 10: .55 }; // holographic and emissive looks, by pose
console.assert(keyOf.length === scenes.length, 'every scene needs a pose');
// x (share of width), y, dolly, rotation x y z, scale
const shots = [[.25, -.05, 0, .1, -.32, 0, 1], [-.25, -.05, 0, .1, .35, 0, .98], [.02, .3, 4.2, .05, .4, 0, 1], [.22, .15, 2, .3, .4, 0, .8], [.2, 0, 3, .24, -.5, 0, .8], [.2, .35, 3, .36, -.05, 0, .8],
  [-.22, .1, 1.6, .1, .4, 0, .84], [-.23, 0, 1.6, .12, -.4, 0, .88], [-.24, .05, 2, .06, .3, 0, .9], [-.25, -.2, 1, .72, -.6, 0, .84], [-.25, 0, 1.2, .25, .4, 0, .95], [.24, 0, 0, .12, -.35, 0, .86], [.24, -.15, 0, .55, .3, 0, .88], [.235, -.05, .8, .66, -.35, 0, .96], [.22, 0, 0, .05, -.3, 0, .92], [.09, .55, 1.5, .12, .62, .1, .74]];
const via = { 0: [.02, 0, 2.2, .1, -.5, .1, .95], 2: [.02, 0, 1.5, .4, .4, 0, 1], 10: [0, 0, 7.5, .1, .9, 0, 1.1], 13: [0, .2, 3.5, .1, -.6, .2, 1] };
const labels = [[0, 'Imagination', [-2.2, -1.2, 0]], [0, 'Engineering', [1.5, .85, .2]], [1, 'Bakunawa', [-1.95, .5, 0]], [1, 'The moon', [2.65, 1.9, .3]], [3, 'Babaylan shrine', [-1.75, 1.2, .1]], [4, 'The belfry', [1.75, 1.75, -.25]], [5, 'The arena', [.35, .1, 1.6]],
  [6, 'A group chat', [-1.2, 1.1, 1]], [6, 'A paper log', [-.4, -1.3, 1.3]], [6, 'A spreadsheet', [.5, .5, 1.6]], [7, 'Student', layer[0][1]], [7, 'Check-in', layer[1][3]], [7, 'Live record', layer[2][5]], [7, 'Staff', layer[3][2]], [8, 'Monitoring console', [-1.6, 1.45, 0]], [8, 'Delegate app', [1.6, 1.0, 1]], [9, 'Rules', [0, 1.4, 0]], [9, 'Data', [-.7, .3, .7]], [9, 'Connections', [2.4, 0, .7]], [10, 'Backups', [-1.2, 1.6, 1]], [10, 'Access control', [1.0, -1.4, 1.2]],
  ...towns.map(([n, x, z]) => [12, n, [x, 1.0, z]]), [13, 'Checked in', [-1.9, .85, .75]], [13, 'On the way', [.6, .85, -.3]],
  ...['Cyber Craft PH', 'PROPEL', 'Level Up 3.0', 'Level Up 2.0'].map((n, i) => [14, n, path(stops[i])])].map(([at, text, p]) => { const el = document.createElement('span'); el.textContent = text; $('#labels').append(el); return { at, el, p: V(...p), w: 0 } });

const canvas = document.createElement('canvas'); canvas.id = 'stage'; canvas.setAttribute('aria-hidden', 'true'); canvas.dataset.testid = 'experience-canvas-container'; root.prepend(canvas);
let dead = false;
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
const world = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .1, 80), geo = new THREE.BufferGeometry(), meta = new Float32Array(N * 12);
for (let i = 0; i < N; i++) { const r = [rnd(), i < B ? i / B : (i - B) / A, rnd(), +(i >= B)]; for (let k = 0; k < 3; k++) meta.set(r, (i * 3 + k) * 4) }
geo.setAttribute('meta', new THREE.BufferAttribute(meta, 4));
let cutA = -1;
const cut = a => { if (a === cutA) return; cutA = a; for (const [k, f] of [['A', KEYS[a]], ['B', KEYS[a + 1]]]) { geo.setAttribute('p' + k, f.p); geo.setAttribute('c' + k, f.c); geo.setAttribute('g' + k, f.g); geo.setAttribute('f' + k, f.id); geo.setAttribute('w' + k, f.w) } geo.setAttribute('position', KEYS[a].p) };
cut(0);
const v2 = (x = 0, y = 0) => ({ value: new THREE.Vector2(x, y) }), num = value => ({ value });
const U = { uF: num(0), uT: num(0), uIn: num(film.reduce ? 1 : 0), uDay: num(0), uDim: num(0), uFoc: num(V()), uIsl: v2(), uLoose: v2(), uPart: v2(1, 1), uMouse: num(V(99, 99, 0)), uSize: num(1), uTouch: num(0), uWire: v2(), uGlow: v2() };
const shared = `
  attribute vec3 pA,pB,cA,cB,gA,gB,wA,wB; attribute float fA,fB; attribute vec4 meta; uniform float uF,uT,uIn,uTouch; uniform vec2 uIsl,uLoose,uPart; uniform vec3 uFoc,uMouse;
  varying vec3 vC,vP,vB; varying float vW; float foc(float id){return id<-.5?0.:id<.5?uFoc.x:id<1.5?uFoc.y:uFoc.z;}
  mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t);vec3 n=normalize(a);return mat3(c)+s*mat3(0.,n.z,-n.y,-n.z,0.,n.x,n.y,-n.x,0.)+(1.-c)*outerProduct(n,n);}
  vec3 place(out float mid){
    float lag=meta.y*.45+meta.x*.05,w=smoothstep(lag,lag+.5,uF); mid=w*(1.-w)*4.;
    vW=w; vB=mix(wA,wB,w); vec3 g=mix(gA,gB,w),l=mix(pA-gA,pB-gB,w); // each triangle moves as a plate around its own centre
    l=rot(vec3(meta.x-.5,meta.z-.5,.35),mid*2.2*(meta.x-.5))*l*(1.+mid*.35);
    vec3 d=gB-gA; g+=cross(normalize(d+1e-3),vec3(0.,.25,1.))*mid*min(length(d),2.2)*.13*(meta.w>.5?-1.:1.);
    g+=mix(uLoose.x,uLoose.y,w)*vec3(sin(uT*.5+floor(meta.y*40.)),cos(uT*.6+floor(meta.y*40.)*2.),0.)*.07;
    float a=foc(fA)*uIsl.x*(1.-w)+foc(fB)*uIsl.y*w; g.y+=a*.1;
    vec2 m=g.xy-uMouse.xy; float r=(1.-smoothstep(0.,.75,length(m)))*uTouch; // the surface lifts away under the pointer
    g+=vec3(normalize(m+1e-4)*.18,.55)*r*(.3+meta.x); l=rot(vec3(m.y,-m.x,.2)+1e-3,r*1.1*(meta.z-.2))*l;
    float e=smoothstep(meta.x*.35,.6+meta.x*.4,uIn); g+=vec3(sin(meta.z*31.),cos(meta.x*37.),sin(meta.x*53.))*6.*(1.-e); l*=smoothstep(.55,1.,uIn);
    vC=mix(cA,cB,w)*mix(uPart.x,uPart.y,meta.w)*(1.+a*.35); return g+l; }`;
const solid = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
  vertexShader: shared + 'void main(){float m;vec4 q=modelViewMatrix*vec4(place(m),1.);vP=q.xyz;gl_Position=projectionMatrix*q;}',
  fragmentShader: `varying vec3 vC,vP,vB; varying float vW; uniform float uDay,uDim; uniform vec2 uWire,uGlow;
    void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))),v=normalize(-vP); if(dot(n,v)<0.)n=-n;
      vec3 k=normalize(vec3(.45,.8,.65)),b=normalize(vec3(-.8,-.15,-.35)); float d=max(dot(n,k),0.),f=pow(1.-max(dot(n,v),0.),3.),s=pow(max(dot(n,normalize(k+v)),0.),42.);
      vec3 c=vC*(.66+.4*d)+vC*vec3(.2,.25,.4)*max(n.y*.5+.5,0.)*.3; c+=vC*.16*uDay; c+=mix(vec3(.1,.5,1.),vec3(.2,.4,.8),uDay)*f*mix(.55,.18,uDay); c+=vec3(1.,.55,.2)*max(dot(n,b),0.)*.5*(1.-uDay); c+=vec3(1.)*s*.3; float wire=mix(uWire.x,uWire.y,vW),glow=mix(uGlow.x,uGlow.y,vW); vec3 e3=vB/max(fwidth(vB),1e-5)+step(fwidth(vB),vec3(1e-5))*9.; float edge=1.-smoothstep(.6,1.5,min(e3.x,min(e3.y,e3.z))); if(edge<wire*.5&&wire>.45)discard; c+=vC*glow*(.28+edge*.55+f*.5);
      gl_FragColor=vec4(mix(c,c*vec3(.75,.28,.3),uDim),1.); }` });
// Particles shed from the plates: they draw the logo first, then stream off it whenever it changes shape.
const dust = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
  vertexShader: shared + 'uniform float uSize; varying float vA; void main(){float mid;vec3 p=place(mid);float h=fract(meta.x*91.7+position.x*13.1+position.y*7.7);p+=vec3(sin(h*40.+uT*.4),cos(h*57.+uT*.5),sin(h*23.))*(.04+mid*.5)*h;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;float raw=1.-smoothstep(.6,1.,uIn);vA=step(.72*(1.-raw),h)*max(mid*.8,max(raw,.22));gl_PointSize=uSize*(.5+h)/-q.z;}',
  fragmentShader: 'varying vec3 vC,vP,vB;varying float vW,vA;void main(){float r=length(gl_PointCoord-.5);if(r>.5||vA<.02)discard;gl_FragColor=vec4(vC*1.1,vA*smoothstep(.5,.1,r));}' });
const group = new THREE.Group(), mesh = new THREE.Mesh(geo, solid), sparks = new THREE.Points(geo, dust);
mesh.frustumCulled = sparks.frustumCulled = false; group.add(mesh, sparks); world.add(group);
// Air: dust around the camera that streams past as you travel, so scrolling feels like moving through a place.
const AIR = innerWidth < 901 ? 350 : 900, ap = new Float32Array(AIR * 3); for (let i = 0; i < AIR; i++) ap.set([j(26), j(16), rnd() * 24], i * 3);
const airG = new THREE.BufferGeometry(); airG.setAttribute('position', new THREE.BufferAttribute(ap, 3));
const UA = { uS: num(0), uV: num(0), uDay: U.uDay, uSize: U.uSize, uT: U.uT };
const air = new THREE.Points(airG, new THREE.ShaderMaterial({ uniforms: UA, transparent: true, depthWrite: false, vertexShader: 'uniform float uS,uSize,uT,uV;varying float a;void main(){vec3 p=position;p.z=mod(p.z+uS*9.+uT*.12,24.)-10.;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;a=smoothstep(-25.,-12.,q.z)*smoothstep(-.5,-4.,q.z);gl_PointSize=min(uSize*(.45+uV*.5)/-q.z,9.);}', fragmentShader: 'varying float a;uniform float uDay;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(mix(vec3(.8,.9,1.),vec3(.1,.3,.85),uDay),a*smoothstep(.5,.1,r)*mix(.75,.4,uDay));}' }));
air.frustumCulled = false; world.add(air);
// Launch pad: four gates that light with the visitor's answers, and an engine plume that grows with them.
const pad = new THREE.Group(), ringG = new THREE.TorusGeometry(1.75, .035, 8, 72).rotateY(Math.PI / 2), thinG = new THREE.TorusGeometry(2, .012, 4, 72).rotateY(Math.PI / 2), cleat = new THREE.BoxGeometry(.12, .2, .06);
const gates = [0, 1, 2, 3].map(i => {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }); g.add(new THREE.Mesh(ringG, m), new THREE.Mesh(thinG, m));
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, b = new THREE.Mesh(cleat, m); b.position.set(0, Math.sin(a) * 1.75, Math.cos(a) * 1.75); b.rotation.x = -a + Math.PI / 2; g.add(b) }
  g.position.set(3.7 + i * 2.5, .62 + i * .28, 0); g.userData = { m, on: 0 }; pad.add(g); return g;
});
pad.visible = false; world.add(pad);
const unlit = new THREE.Color('#31408f'), litA = new THREE.Color('#01bef5'), litB = new THREE.Color('#fdb001'), tint = new THREE.Color();
const JET = innerWidth < 901 ? 500 : 1400, jp = new Float32Array(JET * 3); for (let i = 0; i < JET; i++) jp.set([rnd(), rnd(), rnd()], i * 3);
const jetG = new THREE.BufferGeometry(); jetG.setAttribute('position', new THREE.BufferAttribute(jp, 3));
const jet = new THREE.Points(jetG, new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uSize: U.uSize, uP: num(0), uL: num(0) }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: 'uniform float uT,uSize,uP,uL;varying float a,h;void main(){vec3 r=position;float t=fract(r.x+uT*.8),k=floor(r.y*4.),c=r.z*6.283,w=(.1+.34*t)*sqrt(fract(r.y*4.));vec3 p=vec3(-1.2-.3*k-t*(1.6+uP*3.2+uL*7.),.1-k*.28-t*(.7+k*.2),0.)+vec3(0.,sin(c),cos(c))*w;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;a=(1.-t)*smoothstep(0.,.1,t)*uP;h=t;gl_PointSize=uSize*(.6+r.z*1.3)*(1.2-t*.6)/-q.z;}',
  fragmentShader: 'varying float a,h;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(mix(vec3(1.,.8,.35),vec3(1.,.2,.04),smoothstep(0.,.55,h)),a*smoothstep(.5,0.,r)*.75);}' }));
jet.frustumCulled = false; group.add(jet);
// A soft two-colour light behind the technology scenes.
const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { uA: num(0) }, transparent: true, depthWrite: false, depthTest: false, vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float uA;void main(){float d=1.-smoothstep(0.,.5,length(v));gl_FragColor=vec4(mix(vec3(.95,.22,.12),vec3(.02,.3,1.),smoothstep(-.25,.25,v.x-v.y*.6)),d*d*uA*.42);}' })); halo.renderOrder = -1; world.add(halo);

const ray = new THREE.Raycaster(), plane = new THREE.Plane(V(0, 0, 1), 0), mouse = new THREE.Vector2(9, 9), look = new THREE.Vector2(), hit = V(), tmp = V(), ss = t => t * t * (3 - 2 * t);
let W = 1, HH = 1, wide = true, vw = 1, vh = 1, base = 1, s = film.s, raf = 0, last = performance.now(), born, vel = 0, touch = 0, leap = null, charge = 0;
film.warp = (i, go) => { if (leap) return go(i); born = performance.now() - 9999; leap = { i, go, t: performance.now() }; root.classList.add('warp'); film.wake() }; // born: the intro runs on wall clock, so dropped frames cannot strand it
const size = () => {
  W = innerWidth; HH = canvas.clientHeight || innerHeight; wide = W > 900; const dpr = Math.min(devicePixelRatio, 1.75);
  renderer.setPixelRatio(dpr); renderer.setSize(W, HH, false); cam.aspect = W / HH; cam.updateProjectionMatrix();
  vh = 28 * Math.tan(Math.PI * 17 / 180); vw = vh * cam.aspect; base = wide ? Math.min(vw * .4 / 5.8, 1.35) : Math.min(vw * .86 / 5.8, vh * .33 / 4.2);
  U.uSize.value = dpr * (wide ? 46 : 34); read();
};
function frame(now) {
  raf = 0; const dt = Math.min((now - last) / 1000, .05), still = film.reduce || film.paused, ease = still ? 1 : 1 - Math.exp(-dt * 5.5); last = now;
  if (!still) { U.uT.value += dt; born ??= now; U.uIn.value = Math.min(1, (now - born) / 2600) } else U.uIn.value = 1;
  if (leap) {
    const t = now - leap.t;
    if (t < 420) U.uIn.value = 1 - t / 420;
    else { if (!leap.done) { leap.done = true; leap.go(leap.i); read(); s = film.s } const k = (t - 420) / 900; U.uIn.value = Math.min(1, k); if (k > .45) root.classList.remove('warp'); if (k >= 1) leap = null }
  }
  const before = s; s += ((film.reduce ? Math.round(film.s) : film.s) - s) * ease; if (Math.abs(film.s - s) < 4e-4) s = film.s;
  vel += (Math.min(2, Math.abs(s - before) / Math.max(dt, .004)) - vel) * .12; paint(s);
  const i = Math.min(LAST - 1, Math.floor(s)), f = s - i, k = keyOf[i] + f * (keyOf[i + 1] - keyOf[i]), K = Math.min(KEYS.length - 2, Math.floor(k));
  cut(K); U.uF.value = k - K;
  const a = shots[i], b = shots[i + 1], v = via[i], L = q => v ? (f < .5 ? a[q] + (v[q] - a[q]) * ss(f * 2) : v[q] + (b[q] - v[q]) * ss(f * 2 - 1)) : a[q] + (b[q] - a[q]) * ss(f), near = n => clamp(1 - Math.abs(s - n));
  U.uFoc.value.set(near(3), near(4), near(5)); U.uIsl.value.set(+(K === 5), +(K === 4)); U.uLoose.value.set(+(K === 6), +(K === 5));
  U.uWire.value.set(WIRE[K] || 0, WIRE[K + 1] || 0); U.uGlow.value.set(GLOW[K] || 0, GLOW[K + 1] || 0);
  U.uDay.value = film.night ? 0 : clamp((s - 10.3) / .4) * (1 - clamp((s - 14.3) / .4)); U.uDim.value = clamp(1 - Math.abs(s - 2) * 1.6) * .55;
  U.uPart.value.x += ((film.part === 1 ? .3 : 1) - U.uPart.value.x) * ease; U.uPart.value.y += ((film.part === 0 ? .3 : 1) - U.uPart.value.y) * ease;
  const free = !still && mouse.x < 2; look.x += ((free ? mouse.x : 0) - look.x) * ease * .6; look.y += ((free ? mouse.y : 0) - look.y) * ease * .6;
  cam.position.set(look.x * .7, look.y * .4, 14); cam.lookAt(0, 0, 0);
  group.position.set(wide ? vw * L(0) : near(15) * -vw * .12, wide ? L(1) : vh * (.21 + .09 * near(15)), L(2) * (wide ? 1 : .35));
  group.rotation.set(L(3), L(4) + (still ? 0 : Math.sin(U.uT.value * .4) * .07), L(5)); group.scale.setScalar(base * L(6)); group.updateMatrixWorld();
  // At the pad, answers drive the scene: gates, engine, a tremble, and a slight turn toward the kind of project.
  const at15 = clamp(1 - Math.abs(s - 15) * 1.6), boost = Math.max(0, film.launch); charge += (film.lit.filter(Boolean).length / 4 - charge) * ease * .6;
  pad.visible = at15 > .01;
  if (pad.visible) {
    pad.position.copy(group.position); pad.rotation.copy(group.rotation); pad.scale.copy(group.scale);
    gates.forEach((g, i) => { const u = g.userData; u.on += ((film.lit[i] ? 1 : 0) - u.on) * ease; u.m.color.copy(unlit).lerp(tint.copy(litA).lerp(litB, i / 3), u.on); u.m.opacity = at15 * (.3 + u.on * .7); g.rotation.x = still ? 0 : U.uT.value * .12 * (i % 2 ? -1 : 1); g.scale.setScalar(1 + u.on * .06) });
    const shake = still ? 0 : charge * .012 + boost * .03;
    group.rotation.z += film.aim < 0 ? 0 : [.1, -.06, -.02, .04][film.aim] * at15;
    group.position.x += Math.sin(now * .07) * shake; group.position.y += Math.cos(now * .09) * shake;
    group.position.add(tmp.set(1, .11, 0).applyEuler(pad.rotation).multiplyScalar(film.launch * 24 * pad.scale.x)); group.updateMatrixWorld();
    cam.position.z -= boost * 2.2; cam.position.x += boost * 1.2; cam.updateMatrixWorld();
    U.uGlow.value.set(at15 * charge * .3, at15 * charge * .3);
  }
  jet.material.uniforms.uP.value = Math.max(clamp(1 - s * 3) * .28, at15 * (.15 + charge * .85)); jet.material.uniforms.uL.value = boost;
  halo.material.uniforms.uA.value = U.uGlow.value.x * (1 - U.uF.value) + U.uGlow.value.y * U.uF.value; halo.position.copy(group.position).setZ(group.position.z - 3); halo.scale.setScalar(base * 9);
  ray.setFromCamera(mouse, cam); plane.constant = -group.position.z;
  if (!free || !ray.ray.intersectPlane(plane, hit)) U.uMouse.value.set(99, 99, 0); else U.uMouse.value.copy(group.worldToLocal(hit));
  touch *= Math.exp(-dt * 1.6); U.uTouch.value += (Math.min(1, touch) - U.uTouch.value) * ease;
  UA.uS.value = s + (still ? 0 : boost * boost * 1.5); UA.uV.value = still ? 0 : vel + boost * 1.6; renderer.render(world, cam);
  for (const l of labels) {
    const show = U.uIn.value < 1 || film.launch ? 0 : clamp(1 - Math.abs(l.at - s) * 5); if (!show && !l.w) continue; l.w = show;
    group.localToWorld(tmp.copy(l.p)).project(cam);
    const x = (tmp.x * .5 + .5) * W, y = (.5 - tmp.y * .5) * HH, room = wide && scenes[l.at].classList.contains('right') ? W * .53 : W - (wide ? 96 : 6);
    l.el.style.opacity = x < 4 || x + 42 + l.el.offsetWidth > room || y < 78 || y > HH * (wide ? .97 : .42) ? 0 : show; l.el.style.transform = `translate(${x + 42}px,${y - 13}px)`;
  }
  if (!still) film.wake();
}
film.wake = () => { if (!raf && !dead && canFilm()) raf = requestAnimationFrame(frame) };
on(window, 'pointermove', e => { if (e.pointerType === 'mouse') touch = Math.min(1.2, touch + .06), mouse.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2) }, { passive: true });
on(document.documentElement, 'pointerleave', () => mouse.set(9, 9));
on(canvas, 'webglcontextlost', e => { e.preventDefault(); film.lost = true; setMode() });
on(canvas, 'webglcontextrestored', () => { film.lost = false; setMode(); film.wake() });
const ro = new ResizeObserver(size); ro.observe(canvas); size(); s = film.s;
return () => {
  dead = true; cancelAnimationFrame(raf); ro.disconnect(); $('#labels').replaceChildren();
  world.traverse(o => { o.geometry?.dispose(); o.material?.dispose() }); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
};
}
