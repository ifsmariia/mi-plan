/* Mi plan · vista previa funcional */
{
const D = window.DATA, MS = window.MASCOT;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nf = n => Math.round(n).toLocaleString('es-CO');
const money = n => '$' + Math.round(n).toLocaleString('es-CO');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = window.gsap && !RM && !window.__noanim ? window.gsap : null;
const ic = (k, c = '') => k && k[0] === '#' ? `<svg class="${c}"><use href="${k}"/></svg>` : `<img class="${c}" src="img/${k}.png" alt="" loading="lazy">`;
const pad = n => String(n).padStart(2, '0');
const dkey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DSEM = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const DCORTO = ['L','M','M','J','V','S','D'];
const REC = Object.fromEntries(D.R.map(r => [r.id, r]));
const rnd = (a, b) => a + Math.random() * (b - a);
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };

/* ================= Estado y guardado ================= */
const DEF = () => ({
 v: 1, onb: false,
 perfil: {nombre: '', estatura: 160, edad: 25, peso: 70, metaI: 65, fechaI: '2027-12', metaF: 60, piernas: true, noFrutas: []},
 metas: {desc: 2100, casa: 2300, gym: 2500, u: 2300}, prot: 110,
 day: '', tipo: null, desdeU: false, acts: null, plan: null, eaten: {}, extras: [], water: 0, pasos: 0, supTom: {}, dulces: 0, compVisto: false,
 pantry: Object.fromEntries(Object.keys(D.I).map(k => [k, D.NO.includes(k) ? 'no' : D.POCO.includes(k) ? 'poco' : 'hay'])),
 ut: {af: 1, lic: 1, hor: 1, mic: 1, sar: 1, olla: 1, sw: 1, nev: 1},
 favs: {}, nogusta: {}, notas: {}, custom: [],
 compras: D.COMPRAS.map(c => ({n: c[0], t: c[1], p: c[2], q: c[3], g: c[4], img: c[5], ok: !!c[6]})),
 inicialOk: {}, suple: D.SUPLE.map(s => ({...s})),
 album: [], chequeos: [], semana: [...D.SEMANA], exLog: {}, exDone: {}, informe: {}, notasDia: {}, videos: {}, vids: null, ia: {url: '', buscar: false}, chatH: [], rutinaDesde: '2026-10-19',
 compPlan: null, antojoGrande: false, ayuno: {on: true, esc: 0, cierre: '20:00'},
 hist: {}, histEj: true, snd: true, mus: false, vol: .85, mvol: .5,
 cocTab: 'desp', antF: '', antQ: '', prodT: 'dul', entDia: null, mercado: false, recF: {m: '', s: '', kmax: 700, pmin: 0, t: 60, ut: '', hay: false, fav: false},
});
let S = DEF();
const DB = (() => {
 let db = null, tried = false;
 const open = () => new Promise(res => { setTimeout(() => res(null), 1000); try { const r = indexedDB.open('miplan', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => { db = r.result; res(db); }; r.onerror = () => res(null); } catch (e) { res(null); } });
 return {
  async get(k) { if (!db && !tried) { tried = true; await open(); } if (!db) { try { return JSON.parse(localStorage.getItem('miplan-' + k)); } catch (e) { return null; } }
   return new Promise(res => { try { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result ?? null); q.onerror = () => res(null); } catch (e) { res(null); } }); },
  async set(k, v) { if (!db && !tried) { tried = true; await open(); } if (!db) { try { localStorage.setItem('miplan-' + k, JSON.stringify(v)); } catch (e) {} return; }
   try { db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch (e) {} },
 };
})();
let saveT;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => DB.set('state', JSON.parse(JSON.stringify(S))), 250); };

/* ================= Sonido (WAV sintetizado, suena aunque el celular esté en silencio) ================= */
const SR = 22050, TAU = Math.PI * 2;
const Snd = (() => {
 const urls = {}; let music = null, musicUrl = null;
 function wav(f) { const n = f.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b); const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, SR, true); v.setUint32(28, SR * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, f[i])) * 32767, true);
  return URL.createObjectURL(new Blob([b], {type: 'audio/wav'})); }
 const gen = (dur, fn) => { const n = dur * SR | 0, f = new Float32Array(n); for (let i = 0; i < n; i++) f[i] = fn(i / SR, i); return f; };
 const hp = (f, a = .9) => { let y = 0, xp = 0; for (let i = 0; i < f.length; i++) { const x = f[i]; y = a * (y + x - xp); xp = x; f[i] = y; } return f; };
 const bell = (fr, t, d) => Math.exp(-t * d) * (Math.sin(TAU * fr * t) + .35 * Math.sin(TAU * fr * 2.76 * t) * Math.exp(-t * 6) + .15 * Math.sin(TAU * fr * 5.4 * t) * Math.exp(-t * 12));
 const MAKE = {
  pop: () => { let ph = 0; return gen(.16, t => { const fr = 420 + 1500 * (1 - Math.exp(-t * 55)); ph += TAU * fr / SR; return Math.sin(ph) * Math.min(1, t * 500) * Math.exp(-t * 30) * .85; }); },
  tick: () => hp(gen(.1, t => (Math.random() * 2 - 1) * Math.exp(-t * 60) * ((t < .006 || (t > .035 && t < .041)) ? 1 : .35) * .8), .7),
  rip: () => hp(gen(.34, t => (Math.random() * 2 - 1) * Math.min(1, t * 80) * Math.exp(-t * 7) * (Math.random() < .28 ? 1 : .22) * .75), .88),
  chime: () => gen(1.2, t => { let s = 0; [1047, 1319, 1568].forEach((f, i) => { const tt = t - i * .085; if (tt > 0) s += bell(f, tt, 3.2) * .3; }); return s; }),
  sparkle: () => gen(.9, t => { let s = 0; [1568, 1976, 2349, 2637, 3136, 3951].forEach((f, i) => { const tt = t - i * .055; if (tt > 0) s += Math.sin(TAU * f * tt) * Math.exp(-tt * 9) * .16; }); return s; }),
  swish: () => { let lp = 0, bp = 0; return gen(.3, t => { const x = Math.random() * 2 - 1, fc = 300 + 5000 * (t / .3), F = 2 * Math.sin(Math.PI * fc / SR), env = Math.sin(Math.PI * t / .3); lp += F * bp; const hpv = x - lp - .6 * bp; bp += F * hpv; return bp * env * .45; }); },
  boing: () => { let ph = 0; return gen(.38, t => { const fr = 260 + 140 * Math.sin(t * 34) * Math.exp(-t * 7); ph += TAU * fr / SR; return Math.sin(ph) * Math.exp(-t * 6) * .6; }); },
  water: () => { let ph = 0; return gen(.22, t => { const fr = 600 + 900 * t / .22; ph += TAU * fr / SR; return Math.sin(ph) * Math.sin(Math.PI * t / .22) * .5; }); },
 };
 function genMusic() {
  const beat = 60 / 92, bars = 8, n = bars * 4 * beat * SR | 0, f = new Float32Array(n);
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const add = (start, len, fn) => { const s = start * SR | 0, e = (start + len) * SR | 0; for (let i = s; i < e; i++) f[i % n] += fn((i - s) / SR); };
  const ch = [[53, 57, 60], [50, 53, 57], [46, 50, 53], [48, 52, 55]];
  const mel = [72, 74, 76, 79, 77, 76, 74, 72, 74, 72, 69, 72, 74, 76, 74, null, 72, 74, 76, 79, 81, 79, 77, 76, 77, 76, 74, 72, 72, null, 67, null];
  for (let b = 0; b < bars; b++) {
   const c = ch[b % 4], t0 = b * 4 * beat;
   c.forEach(m => { const fr = hz(m), L = 4 * beat + .4; add(t0, L, t => .04 * Math.min(1, t / .7) * Math.min(1, (L - t) / .6) * (Math.sin(TAU * fr * t) + .3 * Math.sin(TAU * fr * 2 * t + 1))); });
   [0, 2].forEach(k => { const fr = hz(c[0] - 12); add(t0 + k * beat, beat * 1.9, t => .12 * Math.exp(-t * 2.2) * Math.sin(TAU * fr * t) * Math.min(1, t * 200)); });
   for (let k = 0; k < 8; k++) { const fr = hz(c[k % 3] + 12 + (k >= 6 ? 12 : 0)); add(t0 + k * beat / 2, 1, t => .055 * Math.exp(-t * 6) * Math.min(1, t * 400) * (Math.sin(TAU * fr * t) + .25 * Math.sin(TAU * fr * 3 * t))); }
   for (let k = 0; k < 4; k++) { const m = mel[b * 4 + k]; if (m == null) continue; const fr = hz(m); add(t0 + k * beat, 1.6, t => .11 * Math.exp(-t * 3) * Math.min(1, t * 300) * (Math.sin(TAU * fr * t) + .3 * Math.sin(TAU * fr * 4 * t) * Math.exp(-t * 14))); }
   for (let k = 1; k < 8; k += 2) add(t0 + k * beat / 2, .07, t => .028 * (Math.random() * 2 - 1) * Math.exp(-t * 55));
  }
  for (let i = 0; i < n; i++) f[i] = Math.tanh(f[i] * 1.3) * .8;
  return f;
 }
 try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
 return {
  play(name) { if (!S.snd) return; try { if (!urls[name]) urls[name] = wav(MAKE[name]()); const a = new Audio(urls[name]); a.volume = S.vol; a.play().catch(() => {}); } catch (e) {} },
  music(on) { try { if (on) { if (!musicUrl) musicUrl = wav(genMusic()); if (!music) { music = new Audio(musicUrl); music.loop = true; } music.volume = S.mvol; return music.play().catch(() => {}); } else if (music) music.pause(); } catch (e) {} },
  mvol() { if (music) music.volume = S.mvol; },
 };
})();
const sfx = n => Snd.play(n);

/* ================= Efectos ================= */
function confetti(x, y, n = 36, big = false) {
 if (!G) return; const fx = $('#fx');
 const cols = ['#f4a7bf', '#ffe27a', '#9cc9ec', '#dccbf0', '#bfe6cd', '#fbd6c0', '#ffffff', '#ff8fb3'];
 const stk = ['sparkles', 'pink_heart', 'cherry_blossom', 'star', 'two_hearts', 'glowing_star', 'ribbon', 'strawberry'];
 for (let i = 0; i < n; i++) {
  let el;
  if (i % 5 === 0) { el = document.createElement('img'); el.src = 'img/' + stk[(i / 5 | 0) % stk.length] + '.png'; el.className = 'die'; el.style.width = rnd(22, 38) + 'px'; }
  else { el = document.createElement('i'); const w = rnd(7, 16); el.style.cssText = `width:${w}px;height:${w * rnd(.5, 1.3)}px;background:${cols[i % cols.length]};clip-path:polygon(0 ${rnd(0, 30)}%,100% 0,${rnd(70, 100)}% 100%,${rnd(0, 20)}% ${rnd(70, 100)}%);box-shadow:0 0 0 1px #4a2c3f22`; }
  el.style.left = x + 'px'; el.style.top = y + 'px'; fx.appendChild(el);
  const a = rnd(0, TAU), v = (big ? 200 : 110) + rnd(0, big ? 220 : 130);
  G.timeline({onComplete: () => el.remove()})
   .to(el, {x: Math.cos(a) * v, y: Math.sin(a) * v - 90, rotation: rnd(-360, 360), duration: .65, ease: 'power3.out'})
   .to(el, {y: '+=' + rnd(280, 560), x: '+=' + rnd(-60, 60), rotation: '+=' + rnd(-300, 300), opacity: 0, duration: rnd(1.3, 2.2), ease: 'power1.in'});
 }
}
const centerOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
function count(el, to, fmt = nf) {
 if (!el) return; const from = +el.dataset.v || 0; el.dataset.v = to;
 if (!G || from === to) { el.textContent = fmt(to); return; }
 const o = {v: from}; G.to(o, {v: to, duration: .9, ease: 'power2.out', onUpdate: () => el.textContent = fmt(o.v)});
}
function ransom(root = document) {
 $$('.rn:not([data-r])', root).forEach(h => { h.dataset.r = 1; const t = h.textContent.trim(); h.setAttribute('aria-label', t); let n = 0;
  h.innerHTML = t.split(' ').map(w => `<span class="w" aria-hidden="true">${[...w].map(c => `<i style="${n++ % 3 === 1 ? 'translate:0 2px' : ''}">${esc(c)}</i>`).join('')}</span>`).join(''); });
}
function enter(root) {
 ransom(root); MS.animate(root, RM);
 if (!G) return;
 const items = $$('.card,.pola,.photo,.meal,.prod,.logro', root).filter(e => e.offsetParent).slice(0, 26);
 G.fromTo(items, {y: 28, opacity: 0, scale: .93, rotation: () => rnd(-5, 5)}, {y: 0, opacity: 1, scale: 1, rotation: 0, duration: .6, ease: 'back.out(1.7)', stagger: .04, clearProps: 'transform,opacity'});
 const st = $$('.st', root).filter(e => e.offsetParent);
 G.fromTo(st, {scale: 0, rotation: -50}, {scale: 1, rotation: 0, duration: .8, ease: 'elastic.out(1,.5)', stagger: .05, delay: .25, onComplete: () => float(st)});
 const rk = $$('.mascot', root).filter(e => e.offsetParent);
 G.fromTo(rk, {scale: .6, y: 20}, {scale: 1, y: 0, duration: .9, ease: 'elastic.out(1,.55)', delay: .1});
 // seguro: si el celular frena la animación, todo queda visible igual
 setTimeout(() => { items.forEach(el => { if (+getComputedStyle(el).opacity < 1) G.set(el, {clearProps: 'transform,opacity'}); }); st.forEach(el => { if (el._gsap && el._gsap.scaleX < 1) G.set(el, {scale: 1, rotation: 0}); }); }, 2600);
}
function float(els) {
 if (!G) return;
 els.forEach(el => { if (el.dataset.fl) return; el.dataset.fl = 1; G.to(el, {y: '-=5', rotation: '+=6', duration: rnd(1.5, 2.6), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: rnd(0, 1)}); });
}
function deco() {
 const box = $('#deco'), list = ['sparkles', 'pink_heart', 'cherry_blossom', 'star', 'two_hearts', 'strawberry', 'cloud', 'tulip', 'ribbon', 'glowing_star', 'baby_chick', 'heart_with_ribbon', 'rose', 'lollipop', 'balloon', 'hibiscus', 'cupcake', 'teddy_bear'];
 box.innerHTML = list.map((k, i) => `<img src="img/${k}.png" alt="" style="left:${(i * 37) % 94}%;top:${(i * 29 + 7) % 92}%;width:${[34, 26, 42, 30][i % 4]}px;opacity:${[.5, .38, .3][i % 3]}">`).join('');
 if (!G) return;
 $$('img', box).forEach(el => G.to(el, {x: rnd(-40, 40), y: rnd(-60, 60), rotation: rnd(-40, 40), duration: rnd(6, 11), yoyo: true, repeat: -1, ease: 'sine.inOut'}));
}
/* botones que se aplastan al tocarlos */
let pressed = null;
document.addEventListener('pointerdown', e => {
 const el = e.target.closest('button,.pola,label.tog'); if (!el || !G) return; pressed = el;
 G.to(el, {scale: .93, duration: .09, ease: 'power2.out', overwrite: 'auto'});
 chispas(e.clientX, e.clientY);
}, {passive: true});
function chispas(x, y) {
 if (!G) return; const fx = $('#fx'), k = ['sparkles', 'pink_heart', 'star', 'cherry_blossom'];
 for (let i = 0; i < 3; i++) { const el = document.createElement('img'); el.src = 'img/' + k[(Math.random() * k.length) | 0] + '.png'; el.style.cssText = `width:${rnd(12, 20)}px;left:${x}px;top:${y}px`; fx.appendChild(el);
  G.fromTo(el, {x: -8, y: -8, scale: .2, opacity: 1}, {x: rnd(-34, 34), y: rnd(-60, -24), scale: 1, rotation: rnd(-90, 90), opacity: 0, duration: rnd(.55, .8), ease: 'power2.out', onComplete: () => el.remove()}); }
}
const release = () => { if (pressed && G) G.to(pressed, {scale: 1, duration: .55, ease: 'elastic.out(1.1,.4)', overwrite: 'auto'}); pressed = null; };
['pointerup', 'pointercancel', 'pointerleave'].forEach(t => document.addEventListener(t, release, {passive: true}));

/* ================= Cálculos del plan ================= */
const W = () => S.perfil.peso || 70;
const BASE = () => Math.round((10 * W() + 6.25 * (S.perfil.estatura || 160) - 5 * (S.perfil.edad || 25) - 161) * 1.2);
const movK = (k, min) => Math.round((D.ACT[k][1] - 1) * W() * min / 60);
const todayIdx = () => (new Date().getDay() + 6) % 7;
const letraHoy = () => S.semana[todayIdx()];
const gymLetter = () => { const L = letraHoy(); return 'ACD'.includes(L) ? L : 'A'; };
function presetActs(tipo) {
 if (tipo === 'gym') return S.desdeU ? {pesP: 60, esc: 20} : {...D.DIAS[gymLetter()].act};
 if (tipo === 'casa') return {...D.DIAS.B.act};
 return {cam: 20, est: 15};
}
const goalNow = () => S.metas[S.tipo === 'gym' && S.desdeU ? 'u' : S.tipo];
const outNow = () => BASE() + Object.entries(S.acts || {}).reduce((s, [k, m]) => s + movK(k, m), 0);
const movNow = () => Object.entries(S.acts || {}).reduce((s, [k, m]) => s + movK(k, m), 0);

const SLOTS = [['des', 'Desayuno', 'sun_with_face', '--yel'], ['algo1', 'Algo de la mañana', 'sparkles', '--mint'], ['alm', 'Almuerzo', 'fork_and_knife_with_plate', '--peach'], ['algo2', 'Algo de la tarde', 'cherry_blossom', '--lila'], ['cena', 'Comida de la noche', 'crescent_moon', '--blue']];
const BASICS = new Set(['sal', 'stevia', 'canela', 'vainilla', 'cafe', 'ajo', 'cilantro', 'limon', 'aceite']);
const missing = r => r.items.filter(([k]) => !BASICS.has(k) && S.pantry[k] === 'no').map(([k]) => k);
const usable = r => !S.nogusta[r.id] && S.ut[r.ut] !== 0 && !r.items.some(([k]) => S.perfil.noFrutas.includes(k));
const MULTS = {des: [1, 1.25, 1.5], alm: [1, 1.25, 1.5], cena: [1, 1.25, 1.5], algo1: [1, 1.5], algo2: [1]};
const SIZE = x => x === 1.25 ? 'porción grande (×1¼)' : x === 1.5 ? 'porción extra (×1½)' : '';
const MIN = {des: 450, alm: 620, cena: 450, algo1: 120, algo2: 90};
function pool(slot) {
 let p;
 if (slot === 'des') p = D.R.filter(r => r.m === 'des');
 else if (slot === 'alm') p = D.R.filter(r => r.m === 'alm');
 else if (slot === 'cena') p = D.R.filter(r => r.m === 'cena' || r.m === 'sopa');
 else if (slot === 'algo1') p = D.R.filter(r => r.m === 'algo');
 else p = D.R.filter(r => r.m === 'algo' || (r.m === 'ant' && r.k >= 90 && r.k <= 230));
 p = p.filter(usable); const ok = p.filter(r => missing(r).length <= 1); return ok.length >= 4 ? ok : p;
}
const tot = pl => SLOTS.reduce((a, [s]) => { const e = pl[s], r = REC[e.id]; a.k += r.k * e.x; a.p += r.p * e.x; return a; }, {k: 0, p: 0});
function score(pl, goal) {
 const t = tot(pl); let sc = -Math.abs(goal - 55 - t.k);
 if (t.k > goal || t.k < goal - 100) sc -= 400; if (t.p < S.prot) sc -= (S.prot - t.p) * 25;
 for (const [s] of SLOTS) { const r = REC[pl[s].id]; sc -= missing(r).length * 12; if (r.k * pl[s].x < MIN[s]) sc -= 60; if (S.favs[r.id]) sc += 8; }
 if (REC[pl.algo2.id].f.includes('dul')) sc += 15;
 return sc;
}
function makePlan(goal) {
 const pools = Object.fromEntries(SLOTS.map(([s]) => [s, pool(s)])); let best = null, bs = -1e9;
 for (let i = 0; i < 7000; i++) {
  const pl = {}; for (const [s] of SLOTS) { const P = pools[s], M = MULTS[s]; pl[s] = {id: P[Math.random() * P.length | 0].id, x: M[Math.random() * M.length | 0]}; }
  const sc = score(pl, goal); if (sc > bs) { bs = sc; best = pl; }
 }
 return best;
}
function cambiar(slot) {
 const goal = goalNow(), cur = S.plan[slot], best = {};
 for (const r of pool(slot)) for (const x of MULTS[slot]) {
  if (r.id === cur.id) continue; const pl = {...S.plan, [slot]: {id: r.id, x}}; const t = tot(pl);
  const c = {id: r.id, x, ok: t.k <= goal && t.k >= goal - 100 && t.p >= S.prot && r.k * x >= MIN[slot] * .85, d: Math.abs(goal - 55 - t.k), miss: missing(r).length};
  const b = best[r.id]; if (!b || (c.ok && !b.ok) || (c.ok === b.ok && c.d < b.d)) best[r.id] = c;
 }
 let list = Object.values(best).filter(c => c.ok), cerca = false;
 if (!list.length) { list = Object.values(best).sort((a, b) => a.d - b.d).slice(0, 6); cerca = true; }
 list.sort((a, b) => a.miss - b.miss || a.id.localeCompare(b.id));
 S.cambios = S.cambios || {}; const i = (S.cambios[slot] = ((S.cambios[slot] || 0) + 1)) % list.length;
 S.plan[slot] = {id: list[i].id, x: list[i].x};
 return cerca;
}
const eatenK = () => SLOTS.reduce((s, [k]) => s + (S.eaten[k] ? REC[S.plan[k].id].k * S.plan[k].x : 0), 0) + S.extras.reduce((s, e) => s + e.k, 0);
const eatenP = () => SLOTS.reduce((s, [k]) => s + (S.eaten[k] ? REC[S.plan[k].id].p * S.plan[k].x : 0), 0) + S.extras.reduce((s, e) => s + e.p, 0);

function newDay() {
 const k = dkey();
 if (S.histEj && !Object.keys(S.hist).length) {
  const ej = [[2280, 3100], [2350, 2850], [2190, 3150], [2300, 2600], [2240, 2850], [2900, 2310]];
  for (let i = 6; i >= 1; i--) { const d = new Date(); d.setDate(d.getDate() - i); S.hist[dkey(d)] = {in: ej[6 - i][0], out: ej[6 - i][1], ej: 1}; }
 }
 if (S.day === k && S.plan) return;
 if (S.day && S.day !== k && S.plan) S.hist[S.day] = {in: eatenK(), out: outNow()};
 S.day = k; S.eaten = {}; S.extras = []; S.water = 0; S.pasos = 0; S.supTom = {}; S.dulces = 0; S.skip = {}; S.compVisto = false; S.exDone = {};
 const L = letraHoy(); S.tipo = L === '-' ? 'desc' : L === 'B' ? 'casa' : 'gym'; S.desdeU = false; S.acts = presetActs(S.tipo);
 S.plan = makePlan(goalNow()); S.cambios = {};
}

/* ================= Navegación ================= */
let view = 'hoy';
const VIEWS = ['hoy', 'cocina', 'antojos', 'entreno', 'progreso'];
function go(v, first) {
 view = v; const i = VIEWS.indexOf(v);
 $$('.view').forEach(x => x.classList.toggle('on', x.id === 'v-' + v));
 $$('#nav button').forEach(b => b.toggleAttribute('aria-current', b.dataset.v === v));
 if (b0()) { const w = $('#nav').clientWidth - 8; G ? G.to('#blob', {x: i * w / 5, duration: .6, ease: 'elastic.out(1,.65)'}) : ($('#blob').style.transform = `translateX(${i * w / 5}px)`); }
 RENDER[v](); if (!first) { sfx('rip'); scrollTo({top: 0}); }
 if (G) G.fromTo(`#nav button[data-v="${v}"] img`, {y: -10, scale: 1.3, rotation: -15}, {y: 0, scale: 1, rotation: 0, duration: .7, ease: 'elastic.out(1,.4)'});
 enter($('#v-' + v));
 try { if (location.hash.slice(1) !== v) history.replaceState(null, '', '#' + v); } catch (e) {}
}
const b0 = () => !!$('#blob');
window.addEventListener('resize', () => { const w = $('#nav').clientWidth - 8; $('#blob').style.transform = `translateX(${VIEWS.indexOf(view) * w / 5}px)`; });

/* ================= HOY ================= */
function renderHoy() {
 newDay();
 const L = letraHoy(), nm = S.perfil.nombre ? esc(S.perfil.nombre) : 'bonita';
 const hoyTxt = L === '-' ? 'Hoy es tu día de descanso ♡' : L === 'B' ? 'Hoy toca <b>Día B en casa</b>: pilates, hipopresivos y elíptica.' : `Hoy toca <b>gym ${L}</b> (${D.DIAS[L].n.split('· ')[1]}).`;
 $('#v-hoy').innerHTML = `
 <div class="card head lined" style="--c:var(--pink2)"><span class="tape"></span>
  <img class="st" src="img/cherry_blossom.png" alt="" style="--s:36px;right:6px;top:2px;rotate:15deg">
  ${MS.pibble('hola')}
  <div><h2 class="rn">¡Hola, ${nm}!</h2><p>${DSEM[new Date().getDay()][0].toUpperCase() + DSEM[new Date().getDay()].slice(1)} ${new Date().getDate()} de ${MESES[new Date().getMonth()]}. ${hoyTxt} ¿Entrenas hoy?</p>
  <div class="row" id="train">${[['gym', 'Sí, voy'], ['casa', 'Hoy en casa'], ['desc', 'Hoy descanso']].map(([t, l]) => `<button class="pill ${S.tipo === t ? 'on' : ''}" data-a="tipo" data-t="${t}">${l}</button>`).join('')}</div>
  ${S.tipo === 'gym' ? `<label class="tog" style="margin-top:4px"><input type="checkbox" data-a="desdeU" ${S.desdeU ? 'checked' : ''}>Salgo desde la universidad</label>` : ''}</div></div>
 <div id="remind"></div>
 <div class="card grid" style="--c:var(--paper)"><span class="tape" style="--t:#ffe27a;left:24%"></span><span class="tape" style="--t:#cdb6f2;left:76%;rotate:5deg"></span>
  <div class="lbl"><img src="img/fork_and_knife_with_plate.png" alt="">Tu plan de hoy<span class="r" id="planMeta"></span></div>
  <p class="small">Armado con lo que hay en tu despensa. Desayuno, almuerzo y cena contundentes, y dos picoteos.</p>
  <div id="plan"></div>
  <div class="total" id="planTot"></div>
  <button class="btn pri" data-a="foto" style="width:100%;margin-top:8px;min-height:50px"><img src="img/camera.png" alt="">Contar calorías con una foto</button>
  <div class="row"><button class="btn b" data-a="otra" style="flex:1"><img src="img/magnifying_glass_tilted_left.png" alt="">Comí otra cosa</button><button class="btn y" data-a="preguntar" style="flex:1"><img src="img/label.png" alt="">Preguntar calorías</button></div>
  <div id="extras"></div><div id="libre"></div></div>
 <div class="g">
  <div class="card tl dots" style="--c:var(--peach)"><div class="lbl"><img src="img/sparkling_heart.png" alt="">Calorías</div>
   <div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#fff9" stroke-width="12"/><circle id="rk" cx="50" cy="50" r="42" fill="none" stroke="#b84d74" stroke-width="12" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="264"/></svg><div><b id="rkN">0</b><small id="rkG"></small></div></div></div>
  <div class="card tr dots" style="--c:var(--blue)"><div class="lbl"><img src="img/egg.png" alt="">Proteína</div>
   <div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#fff9" stroke-width="12"/><circle id="rp" cx="50" cy="50" r="42" fill="none" stroke="#5b8fc0" stroke-width="12" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="264"/></svg><div><b id="rpN">0</b><small>de ${S.prot} g</small></div></div></div>
 </div>
 <p class="small" id="ringTx" style="text-align:center;margin:2px 6px 6px"></p>
 <div class="card grid" style="--c:var(--paper)"><span class="tape" style="--t:#9cc9ec"></span>
  <img class="st" src="img/fire.png" alt="" style="--s:40px;right:4px;top:-4px;rotate:12deg">
  <div class="lbl"><img src="img/stopwatch.png" alt="">Balance de hoy</div>
  <div class="vs"><div class="bx in"><img src="img/pot_of_food.png" alt=""><small>Comiste</small><b id="kIn">0</b><small>kcal</small></div><span class="vsx">vs</span><div class="bx out"><img src="img/running_shoe.png" alt=""><small>Gastaste</small><b id="kOut">0</b><small>kcal</small></div></div>
  <div class="split" aria-hidden="true"><i class="b1" id="sp1"></i><i class="b2" id="sp2"></i></div>
  <div class="leg"><span style="--d:#c4def0">Tu cuerpo y el día: <b id="kBase"></b></span><span style="--d:#f4a7bf">Lo que moviste: <b id="kMov"></b></span></div>
  <div class="say">${MS.pollita('pipa')}<p id="balTx"></p></div>
  <div class="lbl" style="margin-top:10px"><svg><use href="#mancu"/></svg>Lo que moviste hoy</div>
  <div id="acts"></div><div class="add" id="addAct"></div>
  <p class="small" style="margin-top:4px">Con tu último peso (${W()} kg), tu estatura y tu edad. Es una estimación: puede fallar un 10 %.</p></div>
 <div id="compBox"></div>
 ${(S.vids[L] || []).length && S.tipo !== 'desc' ? `<div class="card dots" style="--c:var(--lila)"><span class="tape" style="--t:#ffe27a"></span><img class="st" src="img/lotus.png" alt="" style="--s:36px;right:6px;top:-2px;rotate:12deg"><div class="lbl"><img src="img/running_shoe.png" alt="">Tus videos de hoy · día ${L}</div>${vidsHTML(L, true)}</div>` : ''}
 <div class="card grid" style="--c:var(--mint)"><img class="st" src="img/ice.png" alt="" style="--s:34px;right:6px;top:2px;rotate:-10deg">
  <div class="lbl"><img src="img/droplet.png" alt="">Agua · <span id="wN">0</span> de 8 vasitos</div><div class="cups" id="cups"></div>
  <div class="lbl" style="margin-top:12px"><img src="img/footprints.png" alt="">Pasos<span class="r"><span class="stp"><button data-a="pasos" data-d="-500" aria-label="Menos pasos">−</button><span id="pasosN">0</span><button data-a="pasos" data-d="500" aria-label="Más pasos">+</button></span></span></div></div>
 <div class="card lined" style="--c:var(--lila)" id="fastBox"></div>
 <div class="card kraft" id="supBox"></div>
 <div class="card note kraft" style="--c:var(--yel);padding-right:70px"><span class="tape" style="--t:#cdb6f2"></span><span id="mot"></span><img class="st" src="img/love_letter.png" alt="" style="--s:54px;right:6px;bottom:6px;rotate:-8deg"></div>
 <div class="g" id="wids"></div>
 <div style="margin-top:8px"><button class="big" data-a="antojo"><img src="img/shortcake.png" alt="" class="die">Tengo antojo</button></div>`;
 updHoy(true);
}
const motiv = ['¡Eso! Imagínate en tu mejor versión: está más cerquita de lo que crees ♡', 'Un extra no daña nada: mañana sigues normal ♡', 'Descansar también cuenta. Hoy cuídate bonito.', 'Cada vasito de agua y cada comida rica te acercan. ¡Vas divina!'];
function updHoy(first) {
 const goal = goalNow(), t = tot(S.plan), inK = eatenK(), pr = eatenP(), out = outNow(), mv = movNow();
 // plan
 $('#planMeta').textContent = `meta ${nf(goal)}`;
 S.skip = S.skip || {};
 $('#plan').innerHTML = SLOTS.map(([s, n, im, c]) => { const e = S.plan[s], r = REC[e.id], x = e.x;
  if (S.skip[s]) return `<div class="meal skip" data-slot="${s}"><div class="ph" style="--c:var(${c})"><img src="img/two_hearts.png" alt=""></div><div><span class="when">${n}</span><h4>Hoy sin antojo ♡</h4><span class="cut m">+${nf(r.k * x)} kcal libres</span>${S.skip[s] === 'cena' ? ' <span class="cut y">sumadas a la cena</span>' : ''}</div><div class="acts" style="grid-template-columns:1fr 1fr"><button data-a="volverSlot" data-s="${s}">Volver a ponerlo</button><button data-a="verLibres">Qué me cabe</button></div></div>`;
  return `<div class="meal ${S.eaten[s] ? 'ok' : ''}" data-slot="${s}"><div class="ph" style="--c:var(${c})"><img src="img/${r.img}.png" alt="">${accents(r, 1).map(a => `<img class="acc die" src="img/${a}.png" alt="">`).join('')}</div>
  <div><span class="when">${n}</span><h4>${esc(r.n)}</h4><span class="cut k">${nf(r.k * x)} kcal</span> <span class="cut p">${Math.round(r.p * x)} g prote</span>${x > 1 ? ` <span class="cut y">${SIZE(x)}</span>` : ''}${s === 'algo2' && r.f.includes('dul') ? ' <span class="cut l">dulce planeado</span>' : ''}${missing(r).length ? ` <span class="cut o">falta ${esc(D.I[missing(r)[0]][0].toLowerCase())}</span>` : ''}</div>
  <div class="acts"><button data-a="cambiar" data-s="${s}"><img src="img/sparkles.png" alt="" style="width:20px">Cambiar</button><button data-a="ver" data-id="${r.id}" data-x="${x}">Ver receta</button><button class="eat" data-a="comi" data-s="${s}">${S.eaten[s] ? '✓ Lo comí' : 'Lo comí'}</button></div>${(s === 'algo2' || s === 'algo1') && !S.eaten[s] ? `<button class="sinant" data-a="sinAntojo" data-s="${s}">${s === 'algo2' && r.f.includes('dul') ? 'Hoy no tengo antojo' : 'Hoy no me provoca'} · quitar o cambiar</button>` : ''}</div>`; }).join('');
 const skK = SLOTS.reduce((a, [s]) => a + (S.skip[s] ? REC[S.plan[s].id].k * S.plan[s].x : 0), 0), skP = SLOTS.reduce((a, [s]) => a + (S.skip[s] ? REC[S.plan[s].id].p * S.plan[s].x : 0), 0);
 const tk = t.k - skK, tp = t.p - skP;
 $('#planTot').innerHTML = `<span>Plan: <b>${nf(tk)}</b> de ${nf(goal)} kcal</span><span><b>${Math.round(tp)} g</b> de proteína ${tp >= S.prot ? '✓' : ''}</span>`;
 const pend = SLOTS.reduce((a, [s]) => a + (!S.eaten[s] && !S.skip[s] ? REC[S.plan[s].id].k * S.plan[s].x : 0), 0), libre = Math.round(goal - eatenK() - pend), porComer = Math.max(0, goal - eatenK());
 const hrL = new Date().getHours(), moms = libre >= 380 ? (hrL < 11 ? ['des', 'algo', 'ant'] : ['alm', 'cena', 'sopa', 'algo', 'ant']) : ['algo', 'ant'];
 const caben = libre >= 60 ? D.R.filter(r => moms.includes(r.m) && usable(r) && r.k <= libre && r.k >= Math.min(90, libre * .5) && missing(r).length === 0).sort((a, b) => (b.p / b.k + b.k / libre * .05) - (a.p / a.k + a.k / libre * .05)).slice(0, 8) : [];
 $('#libre').innerHTML = `<div class="libre"><div class="lbl"><img src="img/glowing_star.png" alt="">Te quedan <b>${nf(porComer)} kcal</b> hoy</div>
  <p class="small">${nf(pend)} son de lo que falta de tu plan${libre >= 60 ? ` y <b>${nf(libre)} kcal están libres</b>: puedes usarlas en lo que quieras ♡` : libre < -40 ? '. Hoy el día va con más comida, y está bien ♡' : '. Tu plan usa justo tus calorías del día ♡'}</p>
  ${caben.length ? `<p class="small" style="margin-top:4px;font-weight:700">Esto te cabe y lo tienes en la casa:</p><div class="chips" style="flex-wrap:wrap;overflow:visible">${caben.map(r => `<button class="pill" data-a="ver" data-id="${r.id}" style="margin:0 5px 5px 0"><img src="img/${r.img}.png" alt="" style="width:20px">${esc(r.n)} · ${nf(r.k)}</button>`).join('')}</div>` : ''}</div>`;
 $('#extras').innerHTML = S.extras.length ? `<p class="small" style="margin-top:8px">También comiste:</p>` + S.extras.map((e, i) => `<div class="act">${ic(e.img || 'fork_and_knife_with_plate')}<div><b>${esc(e.n)}</b><small>${nf(e.k)} kcal · ${Math.round(e.p)} g prote</small></div><button class="btn" data-a="quitarExtra" data-i="${i}" aria-label="Quitar">✕</button></div>`).join('') : '';
 // anillos
 count($('#rkN'), inK); $('#rkG').textContent = 'de ' + nf(goal);
 count($('#rpN'), pr, v => Math.round(v) + ' g');
 const ro = 264 - 264 * Math.min(inK / goal, 1), rp = 264 - 264 * Math.min(pr / S.prot, 1);
 G ? (G.to('#rk', {attr: {'stroke-dashoffset': ro}, duration: 1, ease: 'power2.out'}), G.to('#rp', {attr: {'stroke-dashoffset': rp}, duration: 1, ease: 'power2.out'})) : ($('#rk').setAttribute('stroke-dashoffset', ro), $('#rp').setAttribute('stroke-dashoffset', rp));
 $('#ringTx').innerHTML = inK > goal ? `Hoy fue un día con más comida, y está bien. Mañana sigues normal ♡` : pr >= S.prot ? `¡Eso! Ya llevas ${Math.round(pr)} g de proteína ✓` : `Te faltan ${nf(goal - inK)} kcal y ${Math.round(S.prot - pr)} g de proteína para tu meta.`;
 // balance
 count($('#kIn'), inK); count($('#kOut'), out);
 $('#kBase').textContent = nf(BASE()); $('#kMov').textContent = nf(mv);
 $('#sp1').style.width = BASE() / out * 100 + '%'; $('#sp2').style.width = mv / out * 100 + '%';
 const left = goal - inK, gap = out - inK;
 let tx = left > 0 ? `Te quedan <b>${nf(left)} kcal</b> para tu meta de ${nf(goal)}. ` : `Ya llegaste a tu meta de hoy. `;
 tx += mv > 0 ? `Con lo que moviste gastaste <b>${nf(mv)} kcal</b> extra. ` : 'Hoy es día suave, y eso también cuenta. ';
 const hr = new Date().getHours();
 tx += gap > 900 && hr >= 15 ? 'Tu gasto va más de 900 kcal por encima de lo que comiste: date un algo extra con proteína, como un yogur griego ♡' : `Si llegas a tu meta, el día queda unas <b>${nf(Math.max(out - goal, 0))} kcal</b> por debajo de tu gasto: así se baja sin pasar hambre ♡`;
 $('#balTx').innerHTML = tx;
 $('#acts').innerHTML = Object.keys(S.acts).map(k => `<div class="act">${ic(D.ACT[k][2])}<div><b>${D.ACT[k][0]}</b><small>≈ ${nf(movK(k, S.acts[k]))} kcal extra</small></div><div class="stp"><button data-a="min" data-k="${k}" data-d="-5" aria-label="Menos minutos">−</button><span>${S.acts[k]} min</span><button data-a="min" data-k="${k}" data-d="5" aria-label="Más minutos">+</button></div></div>`).join('') || '<p class="small">Hoy no has agregado actividad. Toca una abajo ♡</p>';
 $('#addAct').innerHTML = Object.keys(D.ACT).filter(k => !(k in S.acts)).map(k => `<button data-a="addAct" data-k="${k}">${ic(D.ACT[k][2])}+ ${D.ACT[k][0].split(' (')[0]}</button>`).join('');
 // compensación suave
 const over = inK - goal;
 $('#compBox').innerHTML = over > 300 && !S.compVisto ? (S.antojoGrande ? `<div class="card dots" style="--c:var(--pink2)"><div class="lbl"><img src="img/two_hearts.png" alt="">Antojo grande del mes</div><p>¡Qué rico! Este no se compensa ni antes ni después. Disfrútalo ♡</p></div>` : (() => {
  const c = Math.min(over / 2, 600), days = Math.min(3, Math.max(1, Math.ceil(c / 200))), per = Math.min(200, c / days), eli = Math.round(per / ((5 - 1) * W() / 60) / 5) * 5, cam = Math.round(per / ((3.8 - 1) * W() / 60) / 5) * 5;
  return `<div class="card lined" style="--c:var(--peach)"><span class="tape"></span><div class="lbl"><img src="img/hibiscus.png" alt="">¿Sumamos un poquito?</div>
  <p>¡Qué rico lo de hoy! Si te provoca, suma <b>${eli} minutos de elíptica</b> (o ${cam} de caminata plana) ${days === 1 ? 'mañana' : `durante ${days} días`}. Si no, tranqui: un día no cambia nada.</p>
  <div class="row"><button class="btn m" data-a="compSi" data-d="${days}" data-e="${eli}" data-c="${cam}" style="flex:1">Sí, lo sumo</button><button class="btn" data-a="compNo" style="flex:1">Esta vez no</button></div>
  <label class="tog"><input type="checkbox" data-a="grande" ${S.antojoGrande ? 'checked' : ''}>Hoy fue mi antojo grande del mes</label></div>`; })()) : '';
 // agua y pasos
 $('#cups').innerHTML = Array.from({length: 8}, (_, i) => `<button class="cup ${i < S.water ? 'on' : ''}" data-a="cup" data-i="${i}" aria-label="Vaso ${i + 1}"><i></i></button>`).join('');
 $('#wN').textContent = S.water; $('#pasosN').textContent = nf(S.pasos);
 updFast(); updSup();
 $('#mot').textContent = motiv[new Date().getDate() % motiv.length];
 // widgets
 const al = S.album[0], ult = [...S.album].reverse().find(a => a.med?.cintura), dc = al && ult && al !== ult ? al.med.cintura - ult.med.cintura : 0;
 $('#wids').innerHTML = `<div class="card wid tl dots" style="--c:var(--yel)"><span class="tape" style="--t:#ffe27a"></span><img class="st" src="img/rainbow.png" alt="" style="--s:38px;left:2px;top:2px;rotate:-12deg"><small>Meta intermedia</small><b>${S.perfil.metaI} kg</b><small>${MESES[+S.perfil.fechaI.split('-')[1] - 1]} ${S.perfil.fechaI.split('-')[0]} · tú puedes</small></div>
 <div class="card wid tr lined" style="--c:var(--blue)"><img class="st" src="img/straight_ruler.png" alt="" style="--s:36px;right:2px;top:2px;rotate:20deg"><small>Cintura</small><b>${dc > 0 ? '−' + nf(dc) + ' cm' : al?.med?.cintura ? nf(al.med.cintura) + ' cm' : '—'}</b><small>${dc > 0 ? 'desde el inicio' : 'medida de inicio'}</small></div>`;
 // recordatorio a su hora
 const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
 const next = S.suple.map(s => { const [h, m] = s.hora.split(':').map(Number); return {...s, t: h * 60 + m}; }).filter(s => !S.supTom[s.n] && s.t >= mins - 60).sort((a, b) => a.t - b.t)[0];
 $('#remind').innerHTML = next ? `<div class="card" style="--c:var(--yel);padding:12px"><div class="lbl" style="font-size:16px"><img src="img/alarm_clock.png" alt="">A las ${next.hora}: ${esc(next.n)}<span class="r">${next.t < mins ? 'ahora' : ''}</span></div><p class="small">${esc(next.cuando)}</p></div>` : '';
 if (!first && G) MS.animate($('#v-hoy'), RM);
 save();
}
function updFast() {
 const a = S.ayuno, E = [['12:12', 12], ['13:11', 13], ['14:10', 14], ['16:8', 16]], h = E[a.esc][1];
 const [ch, cm] = a.cierre.split(':').map(Number), now = new Date(), nowM = now.getHours() * 60 + now.getMinutes();
 const close = ch * 60 + cm, open = (close + h * 60) % 1440;
 const inFast = open > close ? (nowM >= close && nowM < open) : (nowM >= close || nowM < open);
 const el = inFast ? (nowM - close + 1440) % 1440 : 0, pct = inFast ? el / (h * 60) : 0;
 const fm = m => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
 $('#fastBox').innerHTML = `<span class="tape" style="--t:#9cc9ec"></span><div class="lbl"><img src="img/hourglass_not_done.png" alt="">Ayuno ${a.on ? E[a.esc][0] : '(apagado)'}<span class="r"><label class="tog" style="min-height:0"><input type="checkbox" data-a="ayunoOn" ${a.on ? 'checked' : ''} aria-label="Usar ayuno"></label></span></div>
 ${a.on ? `<div class="fast"><div class="clock"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#fff9" stroke-width="11"/><circle cx="50" cy="50" r="42" fill="none" stroke="#9b86c9" stroke-width="11" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="${264 - 264 * pct}"/></svg><b>${inFast ? `${Math.floor(el / 60)} h<br>${pad(el % 60)}m` : 'Ventana<br>abierta'}</b></div>
 <div><p>${inFast ? `Llevas ${Math.floor(el / 60)} h ${el % 60} min. Abres tu ventana a las <b>${fm(open)}</b>.` : `Puedes comer de <b>${fm(open)}</b> a <b>${fm(close)}</b>. Tu plan cabe completo en la ventana.`}</p>
 <p class="small" style="margin-top:3px">Sirve para ordenar horarios, no para comer menos. Subes de escalón solo tras 2 semanas bien, y nunca más de 16 horas.</p></div></div>
 <div class="row">${E.map((e, i) => `<button class="pill ${a.esc === i ? 'on' : ''}" data-a="esc" data-i="${i}">${e[0]}</button>`).join('')}</div>` : '<p class="small">Es opcional. Actívalo cuando quieras.</p>'}`;
}
function updSup() {
 const ok = supCheck();
 $('#supBox').innerHTML = `<span class="tape" style="--t:#cdebd9"></span><div class="lbl"><img src="img/pill.png" alt="">Suplementos de hoy</div>
 ${S.suple.map(s => `<div class="sup"><img src="img/pill.png" alt=""><div><b>${s.hora} · ${esc(s.n)}</b><small>${esc(s.cuando)}</small></div><button class="chk ${S.supTom[s.n] ? 'on' : ''}" data-a="supTom" data-n="${esc(s.n)}" aria-label="Lo tomé"></button></div>`).join('')}
 <p class="small" style="margin-top:6px;color:${ok.length ? '#b5582a' : 'inherit'}">${ok.length ? '⚠ ' + ok.join(' ') : '✓ Tus horarios están bien separados.'}</p>`;
}
function supCheck() {
 const t = n => { const s = S.suple.find(x => x.n.startsWith(n)); if (!s) return null; const [h, m] = s.hora.split(':').map(Number); return h * 60 + m; };
 const w = [], gl = t('Gluco'), mg = t('Magnesio');
 if (gl != null && mg != null && Math.abs(mg - gl) < 120) w.push('El magnesio debe ir al menos 2 horas separado de la fibra.');
 if (S.ayuno.on && gl != null) { const [ch, cm] = S.ayuno.cierre.split(':').map(Number); if (gl > ch * 60 + cm) w.push('El glucomanano cae fuera de tu ventana del ayuno.'); }
 return w;
}

/* ================= COCINA ================= */
const CTABS = [['desp', 'Despensa', 'jar'], ['ya', '¿Qué hago ya?', 'glowing_star'], ['rec', 'Recetas', 'notebook'], ['pro', 'Proteínas', 'poultry_leg'], ['comp', 'Compras', 'shopping_cart'], ['sup', 'Suplementos', 'pill']];
function renderCocina() {
 $('#v-cocina').innerHTML = `<div class="card head grid" style="--c:var(--blue)"><span class="tape" style="--t:#ffe27a"></span>${MS.pollita('chef')}
 <img class="st" src="img/herb.png" alt="" style="--s:34px;right:6px;bottom:4px;rotate:20deg">
 <div><h2 class="rn">Cocina</h2><p>Marca lo que hay en la casa y te digo qué puedes preparar ya, con calorías y proteína.</p></div></div>
 <div class="tabs" role="tablist">${CTABS.map(([k, l, im]) => `<button role="tab" class="${S.cocTab === k ? 'on' : ''}" data-a="ctab" data-k="${k}"><img src="img/${im}.png" alt="">${l}</button>`).join('')}</div>
 <div id="csub"></div>`;
 renderCsub();
}
function renderCsub(anim) {
 const box = $('#csub'); box.innerHTML = ({desp: subDesp, ya: subYa, rec: subRec, pro: subPro, comp: subComp, sup: subSup})[S.cocTab]();
 ransom(box); MS.animate(box, RM);
 if (anim) enter(box);
}
function subDesp() {
 const counts = {hay: 0, poco: 0, no: 0}; Object.values(S.pantry).forEach(v => counts[v]++);
 return `<div class="card grid" style="--c:var(--paper)"><span class="tape"></span>
 <div class="search"><img src="img/magnifying_glass_tilted_left.png" alt=""><input id="pq" placeholder="Buscar ingrediente…" aria-label="Buscar ingrediente" data-a="pq"></div>
 <div class="row" style="justify-content:space-between"><span class="cut m">${counts.hay} hay</span><span class="cut o">${counts.poco} queda poco</span><span class="cut">${counts.no} no hay</span></div>
 <label class="tog"><input type="checkbox" data-a="mercado" ${S.mercado ? 'checked' : ''}>Modo mercado: un toque = "hay" (para marcar todo lo que trajeron)</label>
 <p class="small">Toca para cambiar: verde = hay · durazno = queda poco · punteado = no hay. En la app completa son unos 250 ingredientes.</p>
 <div id="pantry">${pantryHTML('')}</div></div>
 <div class="card dots" style="--c:var(--peach)"><div class="lbl"><svg><use href="#airfryer"/></svg>Mis utensilios</div><p class="small">Las recetas dicen qué utensilio usan. Si apagas uno, no te lo propongo.</p>
 <div class="pan" style="margin-top:6px">${Object.entries(D.UT).map(([k, [n, im]]) => `<button class="${S.ut[k] ? 'hay' : 'no'}" data-a="ut" data-k="${k}">${ic(im)}${n}</button>`).join('')}</div></div>`;
}
function pantryHTML(q) {
 q = q.toLowerCase();
 return Object.entries(D.CATS).map(([c, [cn, cim]]) => { const items = Object.entries(D.I).filter(([k, v]) => v[1] === c && (!q || v[0].toLowerCase().includes(q)));
  if (!items.length) return ''; return `<div class="cat"><h4><img src="img/${cim}.png" alt="">${cn} <span class="small">· ${items.length}</span></h4><div class="pan">${items.map(([k, v]) => `<button class="${S.pantry[k]}" data-a="pan" data-k="${k}">${ic(v[8])}${esc(v[0])}${S.pantry[k] === 'poco' ? '<span class="s">poco</span>' : ''}</button>`).join('')}</div></div>`; }).join('') || '<p class="small">No encontré ese ingrediente. En la app completa lo puedes agregar con las calorías de la etiqueta.</p>';
}
const REEMP = {espinaca: 'brocoli', yogur: 'kumis', kumis: 'yogur', pechuga: 'atun', pernil: 'pechuga', fresa: 'mango', mora: 'fresa', durazno: 'pera', champi: 'calabacin', berenjena: 'calabacin', mozza: 'queso', queso: 'mozza', camaron: 'pechuga', kani: 'atun', palitoq: 'mozza', codorniz: 'huevo', edamame: 'garbanzo', proteina: 'lechepolvo', pan: 'arepa', tortilla: 'arepa', sardina: 'atun', higado: 'carne', cerdo: 'carne', oblea: 'garroz', salmas: 'tortilla', maracuya: 'mango', aguacate: 'queso'};
const repl = k => { const r = REEMP[k]; if (r && S.pantry[r] !== 'no') return r; const c = D.I[k][1]; return Object.keys(D.I).find(x => x !== k && D.I[x][1] === c && S.pantry[x] === 'hay'); };
const matchPct = r => { const its = r.items.filter(([k]) => !BASICS.has(k)); return its.length ? Math.round(its.filter(([k]) => S.pantry[k] !== 'no').length / its.length * 100) : 100; };
function accents(r, n = 2) {
 const out = [];
 for (const [k] of r.items) { const im = D.I[k][8]; if (im !== r.img && !out.includes(im) && !['salt', 'droplet'].includes(im)) out.push(im); }
 return out.slice(0, n);
}
function pola(r, i = 0, x = 1) {
 const miss = missing(r), pins = ['pushpin', 'paperclip', '', ''];
 const col = ['--pink2', '--yel', '--lila', '--blue', '--mint', '--peach'][r.id.charCodeAt(1) % 6];
 return `<button class="pola" data-a="ver" data-id="${r.id}" data-x="${x}" aria-label="${esc(r.n)}">${pins[i % 4] ? `<img class="st pin" src="img/${pins[i % 4]}.png" alt="" style="--s:30px;${i % 2 ? 'right:10px' : 'left:10px'}">` : '<span class="tape" style="top:-9px"></span>'}
 <div class="ph0 pt${(i + r.id.length) % 4}" style="--c:var(${col})"><img src="img/${r.img}.png" alt="" loading="lazy">${accents(r).map((a, j) => `<img class="acc die" src="img/${a}.png" alt="" loading="lazy" style="${j ? 'left:8px;top:8px;rotate:-14deg' : 'right:10px;bottom:30px;rotate:12deg'}">`).join('')}<span class="fav" data-a="fav" data-id="${r.id}" role="button" aria-label="Favorita">${S.favs[r.id] ? '❤️' : '🤍'}</span>${miss.length === 0 ? '<span class="cut m match">tienes todo</span>' : miss.length === 1 ? '<span class="cut o match">te falta 1</span>' : ''}</div>
 <h3>${esc(r.n)}</h3><span class="sz">${esc(r.size)} · ${r.min} min</span><span class="cut k">${nf(r.k)} kcal</span> <span class="cut p">${r.p} g</span></button>`;
}
function subYa() {
 const list = D.R.filter(usable).map(r => ({r, pc: matchPct(r), miss: missing(r)})).filter(o => o.miss.length <= 1).sort((a, b) => b.pc - a.pc || a.miss.length - b.miss.length || b.r.p - a.r.p);
 const top = list.slice(0, 30);
 return `<div class="card lined" style="--c:var(--pink2)"><span class="tape"></span><div class="lbl"><img src="img/glowing_star.png" alt="">¿Qué puedo hacer ya?<span class="r">${list.length} recetas</span></div>
 <p class="small">Ordenadas por cuánto coinciden con tu despensa y tus utensilios. Si te falta uno solo, te digo con qué reemplazarlo.</p>
 ${top.slice(0, 8).map(o => { const m = o.miss[0], rp = m && repl(m); return `<button class="meal" data-a="ver" data-id="${o.r.id}" style="width:100%;text-align:left;grid-template-columns:62px minmax(0,1fr)"><div class="ph" style="--c:var(--yel);width:62px;height:62px"><img src="img/${o.r.img}.png" alt="" style="width:48px"></div><div><span class="when">${D.MOM[o.r.m]} · ${o.pc} %</span><h4>${esc(o.r.n)}</h4><span class="cut k">${nf(o.r.k)} kcal</span> <span class="cut p">${o.r.p} g</span> ${m ? `<span class="cut o">sin ${esc(D.I[m][0].toLowerCase())}${rp ? ' → usa ' + esc(D.I[rp][0].toLowerCase()) : ''}</span>` : '<span class="cut m">tienes todo</span>'}</div></button>`; }).join('')}</div>
 <div class="recgrid">${top.slice(8).map((o, i) => pola(o.r, i)).join('')}</div>`;
}
function recRes() {
 const f = S.recF;
 const list = D.R.filter(r => (!f.m || r.m === f.m || (f.m === 'cena' && r.m === 'sopa')) && (!f.s || r.f.includes(f.s)) && r.k <= f.kmax && r.p >= f.pmin && r.min <= f.t && (!f.ut || r.ut === f.ut) && (!f.hay || missing(r).length === 0) && (!f.fav || S.favs[r.id]) && !S.nogusta[r.id]);
 return `<p class="ghead"><img src="img/notebook.png" alt="">Recetario<small>${list.length} de ${D.R.length}</small></p>
 <div class="recgrid">${list.map((r, i) => pola(r, i)).join('') || '<p class="small">No hay recetas con esos filtros. Prueba aflojar alguno ♡</p>'}</div>`;
}
function subRec() {
 const f = S.recF;
 return `<div class="filters">
 <div class="row" style="margin:0">${[['', 'Todo'], ['des', 'Desayunos'], ['alm', 'Almuerzos'], ['sopa', 'Sopas aguadas'], ['cena', 'Noche'], ['algo', 'Algos'], ['ant', 'Antojos']].map(([k, l]) => `<button class="pill ${f.m === k ? 'on' : ''}" data-a="rf" data-k="m" data-v="${k}">${l}</button>`).join('')}</div>
 <div class="row" style="margin:0">${[['', 'Dulce y salado'], ['dul', 'Dulce'], ['sal', 'Salado']].map(([k, l]) => `<button class="pill ${f.s === k ? 'on' : ''}" data-a="rf" data-k="s" data-v="${k}">${l}</button>`).join('')}</div>
 <label>Calorías máximas: <span id="kmaxT">${nf(f.kmax)}</span><input type="range" min="50" max="900" step="10" value="${f.kmax}" data-a="rr" data-k="kmax"></label>
 <label>Proteína mínima: <span id="pminT">${f.pmin} g</span><input type="range" min="0" max="60" step="5" value="${f.pmin}" data-a="rr" data-k="pmin"></label>
 <label>Tiempo máximo: <span id="tT">${f.t} min</span><input type="range" min="5" max="60" step="5" value="${f.t}" data-a="rr" data-k="t"></label>
 <label>Utensilio<select data-a="rs" data-k="ut"><option value="">Cualquiera</option>${Object.entries(D.UT).map(([k, [n]]) => `<option value="${k}" ${f.ut === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
 <label class="tog"><input type="checkbox" data-a="rc" data-k="hay" ${f.hay ? 'checked' : ''}>Solo con lo que hay</label>
 <label class="tog"><input type="checkbox" data-a="rc" data-k="fav" ${f.fav ? 'checked' : ''}>Solo mis favoritas</label></div>
 <div id="recRes">${recRes()}</div>`;
}
function subPro() {
 const rows = D.PROTE.map(([k, n, pk, pr, units, where]) => { const I = D.I[k], per = pr / units, p10 = per / (I[5] / 10); return {k, n, pk, pr, per, p10, where, I}; }).sort((a, b) => a.p10 - b.p10);
 return `<div class="card grid" style="--c:var(--paper)"><span class="tape"></span><div class="lbl"><img src="img/poultry_leg.png" alt="">Guía de proteínas</div>
 <p class="small">Ordenadas por lo que cuesta cada 10 g de proteína. Las más rendidoras arriba: así la lista de compras completa lo que falta en la casa.</p>
 <table class="tbl" style="margin-top:6px"><tbody>${rows.map((r, i) => `<tr><td style="width:36px">${ic(r.I[8])}</td><td><b>${esc(r.n)}</b>${i < 3 ? ' <span class="cut m">rendidora</span>' : ''}<br><span class="small">${esc(r.I[2])} · ${r.I[5]} g prote · ${r.I[4]} kcal<br>${esc(r.pk)} ≈ ${money(r.pr)} · ${esc(r.where)}</span></td><td class="n">${money(r.p10)}<br><span class="small">por 10 g</span></td></tr>`).join('')}</tbody></table>
 <p class="small" style="margin-top:6px">Precios aproximados de diciembre de 2026: se editan en la app completa.</p></div>`;
}
function subComp() {
 const P = D.PRESU, fr = S.compras.filter(c => c.g === 'fruver'), de = S.compras.filter(c => c.g === 'demas');
 const sf = fr.filter(c => c.ok).reduce((s, c) => s + c.p, 0), sd = de.filter(c => c.ok).reduce((s, c) => s + c.p, 0);
 const demasMes = P.demas15 + P.demasResto, quedan = demasMes - sd, now = new Date(), q15 = now.getDate() < 15 ? new Date(now.getFullYear(), now.getMonth(), 15) : new Date(now.getFullYear(), now.getMonth() + 1, 15);
 const dias = Math.ceil((q15 - now) / 864e5), ini = D.INICIAL.reduce((s, c) => s + c[2], 0);
 const shop = list => D.TIENDAS.map(t => { const its = list.map((c, i) => [c, S.compras.indexOf(c)]).filter(([c]) => c.t === t); return its.length ? `<p class="store">${t}</p>` + its.map(([c, i]) => `<div class="shop ${c.ok ? 'ok' : ''}"><button class="chk ${c.ok ? 'on' : ''}" data-a="compOk" data-i="${i}" aria-label="Comprado"></button><img src="img/${c.img}.png" alt=""><span>${esc(c.n)}<br><span class="small">${esc(c.q)}</span></span><input inputmode="numeric" value="${c.p}" data-a="compP" data-i="${i}" aria-label="Precio de ${esc(c.n)}"></div>`).join('') : ''; }).join('');
 const faltan = Object.entries(S.pantry).filter(([k, v]) => v !== 'hay' && !S.compras.some(c => c.n.toLowerCase().includes(D.I[k][0].toLowerCase().split(' ')[0]))).slice(0, 10);
 return `<div class="card dots" style="--c:var(--yel)"><span class="tape" style="--t:#ff9fbd"></span><img class="st" src="img/money_bag.png" alt="" style="--s:46px;right:6px;top:-6px;rotate:10deg">
 <div class="lbl"><img src="img/dollar_banknote.png" alt="">Presupuesto del mes</div>
 <p style="font-size:15px;margin-top:4px">Te quedan</p><p class="money" id="quedan">${money(quedan)}</p><p>para antojos, proteína extra y faltantes.</p>
 <div class="meter"><i style="width:${Math.min(100, sd / demasMes * 100)}%"></i></div>
 <div class="g" style="margin-top:8px"><div class="say" style="display:block;margin:0"><b>Frutas y verduras</b><br>${money(sf)} de ${money(P.fruver)}</div><div class="say" style="display:block;margin:0"><b>Lo demás</b><br>${money(sd)} de ${money(demasMes)}</div></div>
 <p class="small" style="margin-top:6px">${money(P.mes)} al mes: el 15 pones ${money(P.q15)} (${money(P.fruver)} de fruver y ${money(P.demas15)} para lo demás) y en el resto del mes otros ${money(P.demasResto)}. Faltan <b>${dias} días</b> para la compra del 15.</p></div>
 <div class="card lined" style="--c:var(--paper)"><div class="lbl"><img src="img/shopping_cart.png" alt="">Lista de la compra del 15</div><p class="small">Según tus favoritas, lo que falta y lo que queda del presupuesto. Ve marcando mientras compras; los precios se pueden cambiar.</p>
 <h4 style="margin-top:8px">Frutas y verduras</h4>${shop(fr)}<h4 style="margin-top:10px">Lo demás</h4>${shop(de)}
 ${faltan.length ? `<p class="small" style="margin-top:8px">Te falta en la despensa:</p><div class="pan">${faltan.map(([k]) => `<button class="no" data-a="addCompra" data-k="${k}">${ic(D.I[k][8])}+ ${esc(D.I[k][0])}</button>`).join('')}</div>` : ''}</div>
 <div class="card kraft"><span class="tape" style="--t:#cdb6f2"></span><div class="lbl"><img src="img/package.png" alt="">Compra inicial (una sola vez)</div><p class="small" style="color:inherit">Lo que dura meses. Va aparte para no descuadrar las cuentas del mes.</p>
 ${D.INICIAL.map((c, i) => `<div class="shop ${S.inicialOk[i] ? 'ok' : ''}" style="grid-template-columns:34px 34px minmax(0,1fr) auto"><button class="chk ${S.inicialOk[i] ? 'on' : ''}" data-a="iniOk" data-i="${i}" aria-label="Comprado"></button><img src="img/${c[3]}.png" alt=""><span>${esc(c[0])}<br><span class="small" style="color:inherit">${esc(c[1])}</span></span><b>${money(c[2])}</b></div>`).join('')}
 <p style="margin-top:6px"><b>Total: ${money(ini)}</b> · por fuera del presupuesto del mes</p></div>
 <div class="card grid" style="--c:var(--blue)"><div class="lbl"><img src="img/receipt.png" alt="">Historial</div>
 ${D.HIST.map(([m, v]) => `<div class="meas" style="display:grid;grid-template-columns:6.5em minmax(0,1fr) 5.5em;gap:6px;align-items:center;margin-top:6px"><span>${m}</span><div class="meter" style="margin:0"><i style="width:${v / 140000 * 100}%"></i></div><b style="text-align:right">${money(v)}</b></div>`).join('')}</div>`;
}
function subSup() {
 const w = supCheck();
 return S.suple.map((s, i) => { const total = s.caps / s.dia, used = Math.max(0, Math.floor((new Date() - parseD(s.abierto)) / 864e5)), left = Math.max(0, total - used), fin = new Date(parseD(s.abierto).getTime() + total * 864e5);
  return `<div class="card ${i % 2 ? 'dots' : 'lined'}" style="--c:var(${['--lila', '--mint', '--pink2'][i % 3]})"><span class="tape"></span><img class="st" src="img/pill.png" alt="" style="--s:40px;right:6px;top:-4px">
  <div class="lbl">${esc(s.n)}</div><p class="small">${esc(s.m)}${s.precio ? ` · ${money(s.precio)} en ${esc(s.tienda)}` : ''}</p>
  <div class="meter"><i style="width:${left / total * 100}%"></i></div>
  <p style="margin-top:4px">Te quedan <b>${Math.round(left)} días</b>: se acaba el <b>${fin.getDate()} de ${MESES[fin.getMonth()]}</b>.${left <= 10 ? ' <span class="cut o">¡Cómpralo ya!</span>' : ''}</p>
  <div class="fld"><span>Hora</span><input type="time" value="${s.hora}" data-a="supH" data-i="${i}"></div>
  <div class="fld"><span>Cápsulas al día</span><input inputmode="numeric" value="${s.dia}" data-a="supD" data-i="${i}"></div>
  <p class="small" style="margin-top:6px">${esc(s.cuando)}. ${esc(s.nota)}</p></div>`; }).join('') + `<div class="warn">${w.length ? '⚠ ' + w.join(' ') : '✓ Los horarios cumplen las distancias (magnesio y fibra separados 2 horas, todo dentro de la ventana).'}<br>Los suplementos van por fuera del presupuesto. Ante cualquier duda, háblalo con un profesional de salud.</div>`;
}

/* ================= ANTOJOS ================= */
function renderAntojos() {
 $('#v-antojos').innerHTML = `<div class="card head dots" style="--c:var(--pink2)"><span class="tape"></span>${MS.pibble('corazon')}
 <img class="st" src="img/strawberry.png" alt="" style="--s:36px;right:6px;bottom:4px;rotate:-14deg">
 <div><h2 class="rn">Antojos de volumen</h2><p>Muchos, ricos y con lo que hay en la casa. ${D.R.filter(r => r.m === 'ant').length} ideas.</p></div></div>
 <button class="big" data-a="antojo" style="margin:4px 0 6px"><img src="img/sparkles.png" alt="" class="die">Modo Tengo antojo</button>
 <div class="card lined" style="--c:var(--lila)"><div class="lbl"><img src="img/two_hearts.png" alt="">Antojo grande del mes</div><p>Una salida a comer en cantidad con tu pareja. No cuenta como falla y no se compensa.</p>
 <label class="tog"><input type="checkbox" data-a="grande" ${S.antojoGrande ? 'checked' : ''}>Hoy es mi antojo grande</label></div>
 <div class="search" style="margin:8px 0 4px"><img src="img/magnifying_glass_tilted_left.png" alt=""><input placeholder="Buscar antojo…" value="${esc(S.antQ)}" data-a="antQ" aria-label="Buscar antojo"></div>
 <div class="chips">${[['', 'Todos'], ...Object.entries(D.FILT)].map(([k, l]) => `<button class="pill ${S.antF === k ? 'on' : ''}" data-a="antF" data-k="${k}">${l}</button>`).join('')}</div>
 <div id="antList"></div>
 <p class="ghead"><img src="img/shopping_bags.png" alt="">Productos para antojos<small>D1, Ara y súper</small></p>
 <div class="chips">${[['dul', 'Lo dulce'], ['sal', 'Lo salado']].map(([k, l]) => `<button class="pill ${S.prodT === k ? 'on' : ''}" data-a="prodT" data-k="${k}">${l}</button>`).join('')}</div>
 <div class="prodgrid" id="prods"></div>
 <p class="small" style="margin:8px 4px">Calorías aproximadas: confírmalas en la etiqueta. Gomitas, chocolates y mermeladas sin azúcar suelen traer maltitol o sorbitol: en cantidad sueltan el estómago.</p>`;
 updAnt();
}
function updAnt() {
 const q = S.antQ.toLowerCase(), f = S.antF;
 const list = D.R.filter(r => r.m === 'ant' && (!f || r.f.includes(f)) && (!q || r.n.toLowerCase().includes(q)));
 $('#antList').innerHTML = Object.entries(D.GROUPS).map(([g, [gn, gi]]) => { const its = list.filter(r => g === 'viral' ? r.tags.includes('viral') : r.tags[0] === g || (r.tags.includes(g) && g !== 'viral' && !D.GROUPS[r.tags[0]]));
  return its.length ? `<p class="ghead"><img src="img/${gi}.png" alt="" class="die">${gn}<small>${its.length}</small></p><div class="recgrid">${its.map((r, i) => pola(r, i)).join('')}</div>` : ''; }).join('') || '<p class="small" style="margin:10px">No encontré ese antojo. Pregúntale a Pipa ♡</p>';
 $('#prods').innerHTML = D.PROD.filter(p => p[0] === S.prodT).map(p => `<div class="prod"><img src="img/${p[4]}.png" alt=""><div><b>${esc(p[1])}</b><small>${esc(p[2])}${p[3] ? ' · ' + esc(p[3]) : ''}</small></div></div>`).join('');
}

/* ================= ENTRENO ================= */
function renderEntreno() {
 const L = S.entDia || (letraHoy() === '-' ? 'A' : letraHoy()), d = D.DIAS[L];
 const weeks = Math.floor((new Date() - parseD(S.rutinaDesde)) / (7 * 864e5));
 const gasto = BASE() + Object.entries(d.act).reduce((s, [k, m]) => s + movK(k, m), 0);
 $('#v-entreno').innerHTML = `<div class="card head grid" style="--c:var(--lila)"><span class="tape" style="--t:#ff9fbd"></span>${MS.pibble('pesas')}
 <img class="st" src="img/trophy.png" alt="" style="--s:36px;right:6px;top:4px;rotate:10deg">
 <div><h2 class="rn">Entreno</h2><p>Tus notas, tu semana. Descansar también cuenta ♡</p></div></div>
 ${S.compPlan ? `<div class="card" style="--c:var(--peach)"><div class="lbl"><img src="img/hibiscus.png" alt="">Cardio suave extra</div><p>${S.compPlan.e} min de elíptica (o ${S.compPlan.c} de caminata) · quedan ${S.compPlan.d} ${S.compPlan.d === 1 ? 'día' : 'días'}.</p><div class="row"><button class="btn m" data-a="compHecho" style="flex:1">Ya lo hice</button><button class="btn" data-a="compBorrar" style="flex:1">Hoy no, bórralo</button></div></div>` : ''}
 <div class="card lined" style="--c:var(--yel)"><div class="lbl"><img src="img/calendar.png" alt="">Mi semana<span class="r small">toca para cambiar</span></div>
 <div class="week">${S.semana.map((x, i) => `<button class="${i === todayIdx() ? 'hoy' : ''}" data-a="sem" data-i="${i}">${DCORTO[i]}<i>${x === '-' ? '♡' : x}</i></button>`).join('')}</div>
 <p class="small" style="margin-top:6px">Gym mínimo 3 días (A, C y D); los demás, el día B en casa. Domingo de descanso.</p></div>
 <div class="tabs">${'ABCD'.split('').map(k => `<button class="${k === L ? 'on' : ''}" data-a="dia" data-k="${k}"><span style="font:400 18px Bungee;padding:0 4px">${k}</span>${D.DIAS[k].n.split(' · ')[0]}</button>`).join('')}</div>
 <div class="card dots" style="--c:var(--pink2)"><span class="tape" style="--t:#cdb6f2"></span><div class="lbl"><svg><use href="#mancu"/></svg>Día ${L} · ${esc(d.n.split(' · ')[1])}</div>
 <p class="small" style="margin-bottom:4px">${esc(d.cardio)}</p>
 ${d.ex.map(([n, sr, nt, kg], i) => { const key = L + i, last = S.exLog[key] ?? kg, inf = S.informe[key]; return `<div class="ex"><button class="chk ${S.exDone[key] ? 'on' : ''}" data-a="exDone" data-k="${key}" aria-label="Hecho"></button><div><b>${esc(n)}</b><small>${esc(sr)}${nt ? ' · ' + esc(nt) : ''}</small>${inf === 'facil' ? '<br><span class="cut m">súbele 2,5–5 kg la próxima vez</span>' : ''}</div>${kg ? `<span class="kg"><input inputmode="decimal" value="${last}" data-a="kg" data-k="${key}" aria-label="Kilos"><small>kg</small></span>` : ''}</div>`; }).join('')}
 ${L === 'D' ? '<p class="small" style="margin-top:6px">Cuando la búlgara salga bien (3 × 10 por pierna, sin dolor de rodilla), sigue con mancuernas y apoyo, y después libre.</p>' : ''}
 <div class="lbl" style="margin-top:10px;font-size:16px"><img src="img/running_shoe.png" alt="">Mis videos del día ${L}</div>${vidsHTML(L)}
 <textarea data-a="notaDia" data-k="${L}" placeholder="Mis notas de este día…" aria-label="Notas" style="width:100%;margin-top:6px;min-height:70px;border:2px solid var(--ink);border-radius:12px;background:var(--paper);padding:8px;font-size:16px">${esc(S.notasDia[L] || '')}</textarea></div>
 <div class="g"><div class="card tl kraft"><img class="st" src="img/fire.png" alt="" style="--s:32px;right:2px;top:0"><div class="lbl" style="font-size:16px">Gasto del día ${L}</div><b style="font:400 30px/1.1 'Abril Fatface',serif;color:#4a2c3f">≈ ${nf(gasto)}</b><div style="font-size:13.5px">kcal con tu rutina de ahora</div></div>
 <div class="card note tr grid" style="--c:var(--blue);font-size:19px">${weeks >= 6 ? `Llevas ${weeks} semanas con esta rutina: ¿le cambiamos algo?` : `Vas en la semana ${weeks + 1} de esta rutina ♡`}</div></div>
 <div class="card lined" style="--c:var(--paper)"><div class="lbl"><img src="img/memo.png" alt="">Informe quincenal<span class="r small">3 minutos</span></div><p class="small">¿Cómo se sintió cada ejercicio? Con "fácil" en todas las series te propongo subir peso (doble progresión).</p>
 ${d.ex.filter(e => e[3]).map(([n], i) => { const key = L + d.ex.findIndex(e => e[0] === n); return `<div style="margin-top:6px"><b style="font-size:14.5px">${esc(n)}</b><div class="row" style="margin-top:3px">${[['facil', 'Fácil'], ['bien', 'Bien'], ['duro', 'Muy duro']].map(([k, l]) => `<button class="pill ${S.informe[key] === k ? 'on' : ''}" data-a="inf" data-k="${key}" data-v="${k}">${l}</button>`).join('')}</div></div>`; }).join('') || '<p class="small">El día B no lleva pesos: cuéntame en las notas cómo te fue.</p>'}
 ${weeks >= 6 ? '<p class="warn">Cada 6–8 semanas toca una semana suave: la mitad de las series con el mismo peso.</p>' : ''}</div>
 <div class="card kraft"><span class="tape" style="--t:#9cc9ec"></span>${MS.pibble('duerme').replace('class="mascot pib"', 'class="mascot pib" style="width:90px;height:100px;float:right;margin:-6px -4px 0 4px"')}
 <div class="lbl">Automasaje linfático</div><p style="font-size:14.5px">Piernas, brazos y abdomen, 10–15 minutos por zona. Queda bien después del día B o el domingo.</p>
 <ol class="steps"><li>Respira profundo con el abdomen y "abre" los ganglios: cuello y clavículas, axilas e ingles.</li><li>Movimientos lentos y muy suaves, como una caricia, siempre hacia los ganglios.</li><li>Piernas: del muslo hacia la ingle, y luego desde abajo por tramos. Brazos: hacia la axila. Abdomen: círculos suaves con la respiración.</li><li>Al terminar: piernas arriba unos minutos, agua y, si tienes, medias de compresión.</li></ol>
 <div class="warn"><b>No masajees si</b> una sola pierna está hinchada, caliente, roja o con dolor (ve a urgencias: puede ser un coágulo), hay infección en la piel, fiebre, o problemas del corazón o de los riñones. Alivia la pesadez, pero no elimina grasa.</div></div>`;
}

/* ================= PROGRESO ================= */
function renderProgreso() {
 const al = S.album, ini = al[0], ult = al[al.length - 1];
 const peso = [...S.chequeos].reverse().find(c => c.peso)?.peso || ult?.peso || S.perfil.peso, p0 = ini?.peso || S.perfil.peso;
 const fase = Math.floor(Math.max(0, p0 - peso) / 10) + 1, sigF = p0 - fase * 10;
 const pct = x => Math.max(0, Math.min(100, (p0 - x) / (p0 - S.perfil.metaF) * 100));
 const hist = Object.entries(S.hist).sort().slice(-6); hist.push([dkey(), {in: eatenK(), out: outNow()}]);
 const avgIn = hist.reduce((s, [, v]) => s + v.in, 0) / hist.length, avgOut = hist.reduce((s, [, v]) => s + v.out, 0) / hist.length;
 const mx = Math.max(...hist.map(([, v]) => Math.max(v.in, v.out)), 3000);
 const ms = m => m ? `<div class="ms">Cintura <b>${m.cintura || '—'}</b> · Cadera <b>${m.cadera || '—'}</b><br>Muslo <b>${m.muslo || '—'}</b> · Brazo <b>${m.brazo || '—'}</b></div>` : '';
 const mesNow = dkey().slice(0, 7), hayMes = al.some((a, i) => i > 0 && a.mes === mesNow);
 const logros = [['camera', 'Foto de inicio', !!ini?.foto], ['straight_ruler', 'Medidas de inicio', !!ini?.med?.cintura], ['droplet', '8 vasitos hoy', S.water >= 8], ['egg', `${S.prot} g de proteína hoy`, eatenP() >= S.prot], ['fork_and_knife_with_plate', 'Plan completo hoy', SLOTS.every(([s]) => S.eaten[s])], ['memo', 'Primer chequeo', S.chequeos.length > 0], ['framed_picture', 'Dos fotos en el álbum', al.filter(a => a.foto).length >= 2], ['trophy', 'Récord en hip thrust', (+S.exLog.A0 || 60) > 60], ['crown', `Fase ${fase + 1}`, false]];
 $('#v-progreso').innerHTML = `<div class="card head dots" style="--c:var(--yel)"><span class="tape" style="--t:#9cc9ec"></span>${MS.pollita('foto')}
 <img class="st" src="img/ribbon.png" alt="" style="--s:36px;right:4px;bottom:4px;rotate:12deg">
 <div><h2 class="rn">Progreso</h2><p>Tu cuerpo cambiando, sin báscula y sin afán.</p></div></div>
 <p class="ghead"><img src="img/framed_picture.png" alt="" class="die">Mi álbum mensual<small>${al.length} ${al.length === 1 ? 'página' : 'páginas'}</small></p>
 <div class="album">${al.map((a, i) => `<button class="photo" data-a="verFoto" data-i="${i}" style="--c:var(${['--lila', '--pink2', '--blue', '--mint'][i % 4]})"><img class="st pin" src="img/${i % 2 ? 'paperclip' : 'pushpin'}.png" alt="" style="--s:30px"><div class="pic">${a.foto ? `<img class="real" src="${a.foto}" alt="Foto de ${esc(a.titulo)}">` : MS.pollita('hola')}</div><h4>${esc(a.titulo)}</h4>${ms(a.med)}</button>`).join('')}
 ${!hayMes || (al[0] && !al[0].foto && !Object.keys(al[0].med || {}).length) ? `<button class="newpic" data-a="nuevaPag"><img src="img/camera.png" alt="" class="die">${al.length && (al[0].foto || Object.keys(al[0].med || {}).length) ? `Agregar la página de ${MESES[new Date().getMonth()]}` : 'Agregar mi foto y medidas de inicio'}<span class="small">foto + medidas</span></button>` : ''}</div>
 ${ini && ult && ini !== ult ? `<div class="card grid" style="--c:var(--paper)"><span class="tape"></span><div class="lbl"><img src="img/sparkles.png" alt="">Lado a lado</div><div class="cmp">${[ini, ult].map(a => `<div class="photo" style="--c:var(--lila)"><div class="pic">${a.foto ? `<img class="real" src="${a.foto}" alt="">` : MS.pollita('hola')}</div><h4>${esc(a.titulo)}</h4></div>`).join('')}</div>
 <table class="tbl" style="margin-top:8px"><tbody>${['cintura', 'cadera', 'muslo', 'brazo'].map(k => { const a = +ini.med?.[k], b = +ult.med?.[k]; return a && b ? `<tr><td>${k[0].toUpperCase() + k.slice(1)}</td><td class="n">${a} → ${b} cm</td><td class="n" style="color:var(--ok)">${b < a ? '−' + nf(a - b) + ' cm' : b > a ? '+' + nf(b - a) : '='}</td></tr>` : ''; }).join('')}</tbody></table></div>` : ''}
 <div class="card dots sil" style="--c:var(--lila)"><span class="tape" style="--t:#ff9fbd"></span><img class="st" src="img/sparkles.png" alt="" style="--s:34px;right:8px;top:4px;rotate:14deg">
 <div class="lbl"><img src="img/straight_ruler.png" alt="">Mi silueta</div><div id="silBox"></div></div>
 <div class="card lined" style="--c:var(--pink2)"><span class="tape"></span><div class="lbl"><img src="img/memo.png" alt="">Chequeo del domingo<span class="r small">2 minutos</span></div>
 <p class="small">Cintura y cadera con cinta métrica, dolor y pesadez de piernas, antojos, energía, sueño y el ayuno. Cada 4 semanas, todas las medidas y la foto del mes.</p>
 <button class="btn pri" data-a="chequeo" style="width:100%;margin-top:8px"><img src="img/pencil.png" alt="">Hacer mi chequeo</button>
 ${S.chequeos.length ? `<p class="small" style="margin-top:6px">Último: ${S.chequeos[S.chequeos.length - 1].fecha} · cintura ${S.chequeos[S.chequeos.length - 1].cintura || '—'} cm</p>` : ''}</div>
 <div class="card grid" style="--c:var(--paper)"><div class="lbl"><img src="img/chart_increasing.png" alt="">Mis medidas</div><div class="chart" id="medChart"></div><div class="leg" style="justify-content:flex-start;gap:12px"><span style="--d:#b84d74">Cintura</span><span style="--d:#5b8fc0">Cadera</span></div><p class="small" id="medNote"></p></div>
 <div class="card dots" style="--c:var(--blue)"><div class="lbl"><img src="img/bar_chart.png" alt="">Comido vs. gastado · semana</div>
 <div class="bars">${hist.map(([, v]) => `<div><i class="a" style="height:${v.in / mx * 100}%"></i><i class="b" style="height:${v.out / mx * 100}%"></i></div>`).join('')}</div>
 <div class="days">${hist.map(([k]) => `<span>${DCORTO[(parseD(k).getDay() + 6) % 7]}</span>`).join('')}</div>
 <div class="leg" style="justify-content:flex-start;gap:12px"><span style="--d:#f4a7bf">Comiste</span><span style="--d:#9cc9ec">Gastaste</span></div>
 <p style="margin-top:4px">Promedio: comiste <b>${nf(avgIn)}</b> y gastaste <b>${nf(avgOut)}</b> kcal por día. Un día de más es solo eso: un día ♡</p>${S.histEj ? '<p class="small">Los días anteriores son de ejemplo; desde hoy se llenan con lo tuyo.</p>' : ''}</div>
 <div class="card lined" style="--c:var(--yel)"><span class="tape" style="--t:#ffe27a"></span><div class="lbl"><img src="img/crown.png" alt="">Metas de peso</div>
 <div class="goal"><i style="width:${pct(peso)}%"></i><span style="left:0%">${p0} kg</span><span style="left:${pct(S.perfil.metaI)}%">${S.perfil.metaI} kg</span><span style="left:100%">${S.perfil.metaF} kg</span><img src="img/sparkling_heart.png" alt="" class="die" style="left:${pct(peso)}%"></div>
 <p>Último peso: <b>${peso} kg</b>. Meta intermedia <b>${S.perfil.metaI} kg</b> para ${MESES[+S.perfil.fechaI.split('-')[1] - 1]} de ${S.perfil.fechaI.split('-')[0]} y meta final <b>${S.perfil.metaF} kg</b> para mantenerte siempre. La fecha es una guía, sin afán.</p>
 <p class="small" style="margin-top:4px">Fase ${fase}: la siguiente llega en ${nf(sigF)} kg. Sin báscula, cada 8 semanas revisamos la fase con tus medidas, fotos y fuerza.</p></div>
 <div class="card dots" style="--c:var(--lila)"><div class="lbl"><img src="img/trophy.png" alt="">Mis logros</div><div class="g g3" style="margin-top:6px;gap:5px">${logros.map(l => `<div class="logro ${l[2] ? '' : 'off'}"><img src="img/${l[0]}.png" alt="">${esc(l[1])}</div>`).join('')}</div></div>`;
 requestAnimationFrame(drawMed); drawSil();
}
/* ---------- silueta que cambia con las medidas ---------- */
function silRegistros() {
 const r = [...S.album.filter(a => a.med && Object.keys(a.med).length).map(a => ({f: a.mes + '-01', t: a.titulo, ...a.med})), ...S.chequeos.filter(c => c.cintura || c.cadera).map(c => ({f: c.fecha, t: 'Chequeo ' + c.fecha.slice(8) + ' ' + MESES[+c.fecha.slice(5, 7) - 1].slice(0, 3), cintura: c.cintura, cadera: c.cadera}))].sort((a, b) => a.f.localeCompare(b.f));
 const out = []; let prev = {};
 for (const x of r) { const m = {f: x.f, t: x.t}; for (const k of ['cintura', 'cadera', 'muslo', 'brazo']) m[k] = +x[k] || prev[k] || null; out.push(m); prev = m; }
 return out;
}
const SIL_DEF = {cintura: 107, cadera: 128, muslo: 72, brazo: 40};
function silPath(m) {
 const g = k => +m[k] || SIL_DEF[k], wa = g('cintura') * .42, hi = g('cadera') * .44, th = g('muslo') * .3, br = g('brazo');
 const sh = Math.max(36, hi * .7 + 2), bu = (wa + hi) / 2 * .92 + 4, kn = Math.max(16, th * .78), an = 10;
 const L = [[8, 44], [9, 54], [sh * .55, 62], [sh, 74], [sh - 4, 92], [bu, 116], [wa, 156], [hi, 196], [hi - 2, 224], [Math.max(kn + 6, th + 6), 250], [kn + 4, 290], [an + 3, 330], [an + 4, 340], [4, 340], [3, 330], [3, 290], [2.5, 240], [0, 228]];
 const pts = [...L.map(([x, y]) => [100 - x, y]), ...L.slice(0, -1).reverse().map(([x, y]) => [100 + x, y])];
 // curva suave (Catmull-Rom → Bézier)
 let d = `M${pts[0][0].toFixed(1)} ${pts[0][1]}`;
 for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
  d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1]}`; }
 const aw = br * .34, ax = sh - aw / 2 + 1;
 return {body: d + 'Z', arm: `M${100 - ax} 80Q${100 - ax - 14} 140 ${100 - hi - aw / 2 - 2} 196`, armR: `M${100 + ax} 80Q${100 + ax + 14} 140 ${100 + hi + aw / 2 + 2} 196`, aw, y: {cintura: 156, cadera: 196, muslo: 248, brazo: 118}, x: {cintura: wa, cadera: hi, muslo: Math.max(kn + 6, th + 6), brazo: ax + aw / 2 + 4}};
}
function drawSil(idx) {
 const box = $('#silBox'); if (!box) return;
 const regs = silRegistros(), ej = !regs.length, list = ej ? [{t: 'Ejemplo', ...SIL_DEF}] : regs;
 const i = idx ?? list.length - 1, ini = list[0], cur = list[i];
 const P0 = silPath(ini);
 const lab = k => { const a = +ini[k], b = +cur[k]; return a && b ? (b < a ? `<span class="dn">−${nf((a - b) * 10) / 10}</span>` : b > a ? `<span>+${nf((b - a) * 10) / 10}</span>` : '') : ''; };
 const labs = ['brazo', 'cintura', 'cadera', 'muslo'].map(k => `<div class="sl" data-k="${k}"><small>${k[0].toUpperCase() + k.slice(1)}</small><b>${cur[k] ? nf(cur[k]) + ' cm' : '—'}</b>${lab(k)}</div>`).join('');
 if (idx !== undefined && $('#sBody', box)) { $('.sillab', box).innerHTML = labs; const fb = $('.silfechas b', box); if (fb) fb.textContent = cur.t; }
 else box.innerHTML = `<div class="silwrap"><svg viewBox="0 0 200 350" class="silsvg" aria-label="Silueta con tus medidas">
  <defs><linearGradient id="silG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd3e2"/><stop offset=".6" stop-color="#f4a7bf"/><stop offset="1" stop-color="#d98fc8"/></linearGradient>
  <pattern id="silD" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".55"/></pattern></defs>
  
  <g class="cur"><path id="sArmLo" fill="none" stroke="#4a2c3f" stroke-linecap="round"/><path id="sArmRo" fill="none" stroke="#4a2c3f" stroke-linecap="round"/><path id="sArmL" fill="none" stroke="#f7b8cc" stroke-linecap="round"/><path id="sArmR" fill="none" stroke="#f7b8cc" stroke-linecap="round"/>
  <path id="sBody" fill="url(#silG)" stroke="#4a2c3f" stroke-width="2.6" stroke-linejoin="round"/><path id="sBody2" fill="url(#silD)"/></g>
  ${ej ? "" : `<path d="${P0.body}" fill="none" stroke="#7a5fb8" stroke-width="1.8" stroke-dasharray="4 4" opacity=".85"/>`}
  <circle cx="100" cy="26" r="19" fill="#ffd9e4" stroke="#4a2c3f" stroke-width="2.6"/><path d="M80 24q2-22 20-22t20 22q-6-10-20-11-14 1-20 11z" fill="#6b4a55"/><circle cx="100" cy="4" r="7" fill="#6b4a55"/>
  <path d="M90 2l-8-5v10zM110 2l8-5v10z" fill="#ff8fb3" stroke="#4a2c3f" stroke-width="1.5"/><circle cx="100" cy="2" r="3" fill="#ff8fb3" stroke="#4a2c3f" stroke-width="1.5"/>
  <circle cx="93" cy="27" r="2" fill="#4a2c3f"/><circle cx="107" cy="27" r="2" fill="#4a2c3f"/><path d="M96 34q4 3 8 0" stroke="#4a2c3f" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="88" cy="32" r="3" fill="#ff8fb3" opacity=".6"/><circle cx="112" cy="32" r="3" fill="#ff8fb3" opacity=".6"/>
  <g id="sLines" stroke="#b84d74" stroke-width="1.6" stroke-dasharray="3 3"></g></svg>
  <div class="sillab">${labs}</div></div>
  ${list.length > 1 ? `<input type="range" min="0" max="${list.length - 1}" value="${i}" step="1" data-a="silR" aria-label="Recorrer mis registros" class="silrange"><div class="silfechas"><span>${esc(ini.t)}</span><b>${esc(cur.t)}</b><span>${esc(list[list.length - 1].t)}</span></div>` : ''}
  <p class="small" style="margin-top:6px">${ej ? 'Ejemplo: cuando guardes tus medidas de inicio, la silueta toma tus números reales.' : list.length === 1 ? 'Esta es tu silueta de inicio. Con cada chequeo y página del álbum se va transformando ♡' : 'La línea punteada es tu silueta de inicio. Mueve la barrita para ver cómo has cambiado ♡'} Dibujo proporcional a tus medidas, no es una foto.</p>`;
 // animación: de la medida anterior (o del inicio) a la actual
 const from = idx !== undefined && drawSil.last ? drawSil.last : ini, o = {}, keys = ['cintura', 'cadera', 'muslo', 'brazo'];
 keys.forEach(k => o[k] = +from[k] || +ini[k] || SIL_DEF[k]);
 const paint = () => { const p = silPath(o); $('#sBody')?.setAttribute('d', p.body); $('#sBody2')?.setAttribute('d', p.body); [['#sArmL', p.arm, 0], ['#sArmR', p.armR, 0], ['#sArmLo', p.arm, 5], ['#sArmRo', p.armR, 5]].forEach(([id, d, w]) => { const el = $(id); if (el) { el.setAttribute('d', d); el.setAttribute('stroke-width', p.aw + w); } });
  const ln = $('#sLines'); if (ln) ln.innerHTML = keys.map(k => `<line x1="${100 + p.x[k]}" x2="196" y1="${p.y[k]}" y2="${p.y[k]}"/>`).join(''); };
 const to = {}; keys.forEach(k => to[k] = +cur[k] || SIL_DEF[k]);
 drawSil.last = {...to};
 if (G) G.to(o, {...to, duration: 1.4, ease: 'elastic.out(1,.6)', onUpdate: paint}); else { Object.assign(o, to); }
 paint();
}
let medRO;
function drawMed() {
 const box = $('#medChart'); if (!box) return;
 const pts = [...S.album.filter(a => a.med?.cintura).map(a => ({f: a.mes, c: +a.med.cintura, h: +a.med.cadera})), ...S.chequeos.filter(c => c.cintura).map(c => ({f: c.fecha, c: +c.cintura, h: +c.cadera}))].sort((a, b) => a.f.localeCompare(b.f));
 let data = pts, ej = false;
 if (pts.length < 2) { ej = true; data = [{f: '1', c: 107, h: 128}, {f: '2', c: 106, h: 127.5}, {f: '3', c: 105.5, h: 127}, {f: '4', c: 104, h: 126}, {f: '5', c: 103.5, h: 125}]; }
 $('#medNote').textContent = ej ? 'Ejemplo de cómo se verá: aparece con tus chequeos y tus páginas del álbum.' : `${data.length} mediciones. Mide siempre en ayunas, con la misma cinta y en los mismos puntos.`;
 const draw = () => {
  const w = box.clientWidth, h = box.clientHeight, all = data.flatMap(d => [d.c, d.h].filter(Boolean)), lo = Math.min(...all) - 2, hi = Math.max(...all) + 2;
  const X = i => 26 + i * (w - 40) / Math.max(1, data.length - 1), Y = v => 12 + (hi - v) / (hi - lo) * (h - 34);
  const line = (k, col) => { const p = data.filter(d => d[k]).map((d, i) => `${X(data.indexOf(d))},${Y(d[k])}`); return `<polyline points="${p.join(' ')}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="ln"/>` + data.map((d, i) => d[k] ? `<circle cx="${X(i)}" cy="${Y(d[k])}" r="5" fill="#fff" stroke="${col}" stroke-width="3"/><text x="${X(i)}" y="${Y(d[k]) - 10}" font-size="12" text-anchor="middle" fill="currentColor" font-weight="700">${d[k]}</text>` : '').join(''); };
  box.innerHTML = `<svg style="color:var(--ink);opacity:${ej ? .5 : 1}">${[0, 1, 2, 3].map(i => `<line x1="20" x2="${w}" y1="${12 + i * (h - 34) / 3}" y2="${12 + i * (h - 34) / 3}" stroke="currentColor" stroke-opacity=".15" stroke-dasharray="4 5"/>`).join('')}${line('h', '#5b8fc0')}${line('c', '#b84d74')}</svg>`;
  if (G) $$('.ln', box).forEach(l => { const L = l.getTotalLength(); G.fromTo(l, {strokeDasharray: L, strokeDashoffset: L}, {strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut'}); });
 };
 draw(); if (medRO) medRO.disconnect(); medRO = new ResizeObserver(() => draw()); medRO.observe(box);
}
const RENDER = {hoy: renderHoy, cocina: renderCocina, antojos: renderAntojos, entreno: renderEntreno, progreso: renderProgreso};

/* ================= Hojas ================= */
function sheet(html, cls = '') {
 const sh = $('#sheet'), pn = $('#pane'); pn.className = 'pane ' + cls; pn.innerHTML = `<div class="grab"></div>` + html;
 sh.classList.add('on'); ransom(pn); MS.animate(pn, RM); sfx('swish');
 if (G) { G.fromTo(pn, {yPercent: 100}, {yPercent: 0, duration: .55, ease: 'back.out(1.05)'}); G.fromTo(sh, {backgroundColor: 'rgba(74,44,63,0)'}, {backgroundColor: 'rgba(74,44,63,.5)', duration: .3}); G.from($$('.ing,.steps li,.macros div,.pola,.act', pn).slice(0, 20), {x: -20, opacity: 0, stagger: .03, delay: .2, duration: .4, ease: 'power2.out'}); }
 setTimeout(() => $('[data-close]', pn)?.focus(), 60);
}
function closeSheet(id = 'sheet') {
 const sh = $('#' + id), pn = $('.pane', sh);
 if (G) G.to(pn, {yPercent: 100, duration: .3, ease: 'power2.in', onComplete: () => { sh.classList.remove('on'); G.set(pn, {yPercent: 0}); }}); else sh.classList.remove('on');
}
const TAGN = {'una-harina': 'una sola harina', proteina: 'alta en proteína', viral: 'viral', 'sopa-aguada': 'sopa aguada', d1: 'D1', ara: 'Ara'};
const FR = {0: '', 0.25: '¼', 0.5: '½', 0.75: '¾'};
function qty(q, m) {
 const mm = String(m).match(/^(\d+(?:[.,]\d+)?|½|¼|¾)?\s*(.*)$/), base = mm[1] ? ({'½': .5, '¼': .25, '¾': .75}[mm[1]] ?? +mm[1].replace(',', '.')) : 1, unit = mm[2] || m;
 if (!mm[1] && q === 1) return esc(m);
 if (!mm[1]) return `${fmtQ(q)} × ${esc(m)}`;
 const t = Math.round(base * q * 4) / 4, w = Math.floor(t), f = FR[+(t - w).toFixed(2)] ?? '';
 const pl = t > 1 && !/s$/.test(unit.split(' ')[0]) ? unit.replace(/^(\S+?)(?=\s|$)/, x => /ón$/.test(x) ? x.slice(0, -2) + 'ones' : /[aeiouáéíóú]$/i.test(x) ? x + 's' : x + 'es') : unit;
 return esc(`${w || ''}${f || (w ? '' : '0')} ${t > 1 ? pl : unit}`.trim());
}
const fmtQ = q => { const t = Math.round(q * 4) / 4, w = Math.floor(t); return `${w || ''}${FR[+(t - w).toFixed(2)] ?? ''}` || '¼'; };
const X = `<button class="ico" data-close aria-label="Cerrar" style="position:absolute;right:12px;top:14px;z-index:6">✕</button>`;
function verReceta(id, x = 1) {
 const r = REC[id]; if (!r) return; const col = ['--pink2', '--yel', '--lila', '--blue', '--mint', '--peach'][r.id.charCodeAt(1) % 6];
 sheet(`${X}<div class="scroll"><div class="rec-hero" style="--c:var(${col})"><img src="img/${r.img}.png" alt="" class="die">${r.m === 'ant' || r.m === 'algo' ? MS.pibble('chef') : MS.pollita('chef')}</div>
 <span class="cut l">${D.MOM[r.m]}</span> <span class="cut">${r.f.includes('dul') ? 'dulce' : 'salado'}</span> <span class="cut y">${r.min} min</span> <span class="cut m">${D.UT[r.ut][0]}</span>${r.tags.filter(t => TAGN[t]).map(t => ` <span class="cut p">${TAGN[t]}</span>`).join('')}
 <h2 style="font-size:26px;margin-top:8px">${esc(r.n)}</h2><p class="small">${esc(r.size)}${x > 1 ? ` · ${SIZE(x)}` : ''} · 1 porción</p>
 <div class="macros"><div style="--c:var(--pink2)"><b>${nf(r.k * x)}</b>kcal</div><div style="--c:var(--blue)"><b>${Math.round(r.p * x)} g</b>proteína</div><div style="--c:var(--yel)"><b>${Math.round(r.c * x)} g</b>carbos</div><div style="--c:var(--mint)"><b>${Math.round(r.g * x)} g</b>grasa</div></div>
 <h3 style="margin:10px 0 4px">Ingredientes</h3>
 ${r.items.map(([k, q]) => { const I = D.I[k], st = S.pantry[k], rp = st === 'no' && !BASICS.has(k) ? repl(k) : null; const qq = q * x; return `<div class="ing"><img src="img/${I[8]}.png" alt=""><div>${esc(I[0])}<small>${qty(qq, I[2])}${I[3] ? ` · ${nf(I[3] * qq)} g` : ''} · ${nf(I[4] * qq)} kcal${rp ? ` · reemplazo: ${esc(D.I[rp][0].toLowerCase())}` : ''}</small></div><span class="st0" style="background:${st === 'hay' ? '#bfe6cd' : st === 'poco' ? '#fbd6c0' : '#eee'};color:#4a2c3f">${BASICS.has(k) ? 'básico' : st === 'hay' ? 'hay' : st === 'poco' ? 'poco' : 'no hay'}</span></div>`; }).join('')}
 <h3 style="margin:12px 0 2px">Pasos</h3><ol class="steps">${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
 <textarea data-a="notaRec" data-id="${r.id}" placeholder="Mis notas de esta receta…" aria-label="Notas" style="width:100%;min-height:60px;border:2px solid var(--ink);border-radius:12px;background:var(--paper);padding:8px;font-size:16px">${esc(S.notas[r.id] || '')}</textarea>
 <p class="small" style="margin-top:4px">Calorías calculadas con la tabla de ingredientes (aprox.).</p></div>
 <div class="row" style="padding-top:8px"><button class="btn" data-a="fav" data-id="${r.id}">${S.favs[r.id] ? '❤️' : '🤍'} Favorita</button><button class="btn pri" data-a="agregar" data-id="${r.id}" data-x="${x}" style="flex:1">Agregar a mi día</button><button class="btn" data-a="nogusta" data-id="${r.id}" aria-label="No me gusta">🙅</button></div>`);
}
function agregarDia(id, x = 1) {
 const r = REC[id]; S.extras.push({n: r.n, k: r.k * x, p: r.p * x, img: r.img});
 if (r.f.includes('dul') && r.m === 'ant') S.dulces++;
 save(); closeSheet(); toast(r.m === 'ant' && r.f.includes('dul') ? (S.dulces <= 1 ? `¡Listo! ${r.n} es tu dulce planeado de hoy ♡` : `Anotado. Disfrútalo ♡`) : `¡Anotado! ${r.n} ya está en tu día.`);
 sfx('sparkle'); if (view === 'hoy') updHoy();
}
function antojoSheet(step = 1, tipo = '') {
 if (step === 1) {
  sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pibble('corazon')}<div><h2>Tengo antojo</h2><p>¿De qué es el antojo?</p></div></div>
  <div class="g" style="margin-top:10px">${[['dul', 'Dulce', 'candy'], ['sal', 'Salado', 'french_fries'], ['fri', 'Frío', 'ice_cream'], ['cho', 'Chocolate', 'chocolate_bar'], ['cru', 'Crujiente', 'popcorn'], ['cre', 'Cremoso', 'custard'], ['lac', 'Lácteo', 'glass_of_milk'], ['cal', 'Calientico', 'hot_beverage']].map(([k, l, im]) => `<button class="btn" data-a="antT" data-k="${k}" style="min-height:64px;font-size:18px"><img src="img/${im}.png" alt="" style="width:38px">${l}</button>`).join('')}</div>`);
  return;
 }
 const list = D.R.filter(r => r.m === 'ant' && r.f.includes(tipo) && usable(r)).map(r => ({r, m: missing(r).length})).sort((a, b) => a.m - b.m || Math.random() - .5).slice(0, 3);
 sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pollita('fiesta')}<div><h2>¡Te tengo 3!</h2><p>Puedes hacerlas ya con lo que hay.</p></div></div>
 <div class="scroll"><div class="recgrid" style="grid-template-columns:minmax(0,1fr)">${list.map((o, i) => `<div>${pola(o.r, i)}<button class="btn pri" data-a="agregar" data-id="${o.r.id}" style="width:100%;margin-top:8px">Me lo como</button></div>`).join('') || '<p>No encontré uno con lo que hay. Mira el recetario ♡</p>'}</div>
 <p class="small">El primer dulce del día cuenta como tu dulce planeado. Los demás se anotan, sin culpa.</p></div>
 <button class="btn" data-a="antojo" style="margin-top:8px">← Otro tipo de antojo</button>`);
 sfx('sparkle');
}
function preguntarSheet(modo) {
 sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pollita('lee')}<div><h2>${modo === 'otra' ? 'Comí otra cosa' : 'Preguntar calorías'}</h2><p>Comida de la calle, de restaurante o de tus recetas, con porción casera.</p></div></div>
 <div class="search" style="margin-top:8px"><img src="img/magnifying_glass_tilted_left.png" alt=""><input id="calQ" placeholder="empanada, buñuelo, pizza…" data-a="calQ" aria-label="Buscar comida"></div>
 <div class="scroll" id="calRes" style="margin-top:6px">${calRes('')}</div>
 <details style="margin-top:6px"><summary style="font-weight:700;min-height:40px;display:flex;align-items:center">¿No está? Anótalo a mano</summary>
 <div class="fld"><span>Nombre</span><input id="cuN" style="text-align:left"></div><div class="fld"><span>Calorías</span><input id="cuK" inputmode="numeric"></div><div class="fld"><span>Proteína (g)</span><input id="cuP" inputmode="numeric"></div>
 <button class="btn pri" data-a="cuSave" style="width:100%;margin-top:6px">Guardar y agregar a mi día</button></details>`);
}
function calRes(q) {
 q = q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
 const nm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
 const all = [...S.custom.map(c => [c.n, 'porción', c.k, c.p, 'memo', 'propia']), ...D.CALLE.map(c => [...c, 'calle']), ...D.R.map(r => [r.n, r.size, r.k, r.p, r.img, 'receta'])];
 const res = all.filter(c => !q || nm(c[0]).includes(q)).slice(0, 30);
 return res.map((c, i) => `<div class="act" style="grid-template-columns:40px minmax(0,1fr) auto"><img src="img/${c[4]}.png" alt=""><div><b>${esc(c[0])}</b><small>${esc(c[1])} · <b>${nf(c[2])} kcal</b> · ${Math.round(c[3])} g prote</small></div><button class="btn m" data-a="calAdd" data-n="${esc(c[0])}" data-k="${c[2]}" data-p="${c[3]}" data-img="${c[4]}" aria-label="Agregar">+</button></div>`).join('') || '<p class="small">No lo encontré. Anótalo a mano abajo ♡</p>';
}
function settingsSheet() {
 const p = S.perfil;
 sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pibble('hola')}<div><h2>Ajustes</h2><p>Todo se guarda solo en tu celular.</p></div></div>
 <div class="scroll" style="margin-top:6px">
 <h3 style="margin:8px 0 2px">Tu perfil</h3>
 <div class="fld"><span>Nombre</span><input data-a="pf" data-k="nombre" value="${esc(p.nombre)}" style="text-align:left"></div>
 <div class="fld"><span>Estatura (cm)</span><input data-a="pf" data-k="estatura" inputmode="numeric" value="${p.estatura}"></div>
 <div class="fld"><span>Edad</span><input data-a="pf" data-k="edad" inputmode="numeric" value="${p.edad}"></div>
 <div class="fld"><span>Último peso (kg)</span><input data-a="pf" data-k="peso" inputmode="decimal" value="${p.peso}"></div>
 <div class="fld"><span>Meta intermedia (kg)</span><input data-a="pf" data-k="metaI" inputmode="decimal" value="${p.metaI}"></div>
 <div class="fld" style="grid-template-columns:minmax(0,1fr) 170px"><span>Para (año-mes)</span><input data-a="pf" data-k="fechaI" type="month" value="${p.fechaI}"></div>
 <div class="fld"><span>Meta final (kg)</span><input data-a="pf" data-k="metaF" inputmode="decimal" value="${p.metaF}"></div>
 <h3 style="margin:12px 0 2px">Metas del día</h3>
 ${[['desc', 'Día sin entreno'], ['casa', 'Entreno normal (casa)'], ['u', 'Gym saliendo de la U'], ['gym', 'Gym + caminata larga']].map(([k, l]) => `<div class="fld"><span>${l}</span><input data-a="meta" data-k="${k}" inputmode="numeric" value="${S.metas[k]}"></div>`).join('')}
 <p class="small">Mientras bajas de peso, nunca menos de 2.000 kcal.</p>
 <h3 style="margin:12px 0 2px">Frutas que no te gustan</h3><div class="pan">${Object.entries(D.I).filter(([, v]) => v[1] === 'fru').map(([k, v]) => `<button class="${p.noFrutas.includes(k) ? 'no' : 'hay'}" data-a="noFruta" data-k="${k}">${ic(v[8])}${esc(v[0])}</button>`).join('')}</div>
 <p class="small">Nunca te propongo frutas verdes o biches.</p>
 <h3 style="margin:12px 0 2px">Sonidos y música</h3>
 <label class="filters" style="padding:6px 0;background:none">Volumen de los sonidos<input type="range" min="0" max="1" step=".05" value="${S.vol}" data-a="vol"></label>
 <label class="filters" style="padding:6px 0;background:none">Volumen de la música<input type="range" min="0" max="1" step=".05" value="${S.mvol}" data-a="mvol"></label>
 <button class="btn" data-a="probar" style="width:100%"><img src="img/speaker_high_volume.png" alt="">Probar sonido</button>
 <h3 style="margin:12px 0 2px">Tu letra</h3><p class="small">Carga tu letra favorita (.ttf u .otf) y la uso en los títulos.</p>
 <label class="btn filebtn" style="width:100%;margin-top:4px"><img src="img/pencil.png" alt="">Elegir archivo de letra<input type="file" accept=".ttf,.otf,.woff,.woff2" data-a="font"></label>
 <h3 style="margin:12px 0 2px">Copia de seguridad</h3><p class="small">En la app instalada se guarda un archivo con todo y lo mandas por WhatsApp o Drive. Aquí puedes copiar tus datos (sin fotos).</p>
 <button class="btn" data-a="backup" style="width:100%;margin-top:4px"><img src="img/package.png" alt="">Copiar mis datos</button>
 <h3 style="margin:12px 0 2px">Pipa con IA</h3><p class="small">Pipa usa varias IAs a la vez desde tu cuenta de Cloudflare: una grande para conversar y dos o tres que miran tus fotos de comida y se ponen de acuerdo. Nunca se envían tu nombre, tus medidas ni tus fotos de progreso.</p>
 <div class="fld" style="grid-template-columns:minmax(0,1fr)"><input data-a="iaUrl" value="${esc(S.ia.url)}" placeholder="https://mi-plan-ia.…workers.dev" style="text-align:left;padding:0 10px;font-size:14px" aria-label="Dirección de la IA"></div>
 <button class="btn" data-a="iaTest" style="width:100%;margin-top:6px"><img src="img/high_voltage.png" alt="">Probar conexión</button><p class="small" id="iaSt" style="margin-top:4px">${S.ia.url ? 'Conectada ♡ Toca "Probar" para revisar.' : 'Sin conectar: Pipa usa respuestas de ejemplo.'}</p>
 <label class="tog"><input type="checkbox" data-a="iaBuscar" ${S.ia.buscar ? 'checked' : ''}>Buscar siempre en internet (necesita Gemini)</label>
 <button class="btn" data-a="reset" style="width:100%;margin:12px 0 4px">Volver al primer inicio</button></div>`);
}

/* ================= Primer inicio ================= */
let ob = 0, obD = {};
const OBN = 7;
function onboarding() { ob = 0; const P = S.onb ? S.perfil : {}; obD = {nombre: S.perfil.nombre, estatura: P.estatura || '', edad: P.edad || '', peso: P.peso || '', metaI: P.metaI || '', metaF: P.metaF || '', med: {}, foto: null, piernas: true}; $('#onb').classList.add('on'); obRender(); }
const bodyMap = `<svg viewBox="0 0 120 230" aria-hidden="true"><defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd9e4"/><stop offset="1" stop-color="#f7bfd0"/></linearGradient></defs>
 <circle cx="60" cy="24" r="17" fill="url(#bm)" stroke="#4a2c3f" stroke-width="2.5"/><path d="M44 18q16-18 32 0-4-10-16-10t-16 10z" fill="#6b4a55"/>
 <path d="M40 46q20-8 40 0l6 40q-4 16 2 30l-8 4q-2 50-6 98h-12l-2-70-2 70H46q-4-48-6-98l-8-4q6-14 2-30z" fill="url(#bm)" stroke="#4a2c3f" stroke-width="2.5" stroke-linejoin="round"/>
 <path d="M40 48 26 100l-6 22m60-74 14 52 6 22" fill="none" stroke="#4a2c3f" stroke-width="9" stroke-linecap="round"/><path d="M40 48 26 100l-6 22m60-74 14 52 6 22" fill="none" stroke="#f7bfd0" stroke-width="5" stroke-linecap="round"/>
 <g stroke="#b84d74" stroke-width="3" stroke-dasharray="4 3"><path d="M36 86h48"/><path d="M33 112h54"/><path d="M38 140h20"/><path d="M84 74l12-4"/></g>
 <g font-family="Bungee" font-size="11" fill="#fff"><circle cx="16" cy="86" r="9" fill="#b84d74"/><text x="16" y="90" text-anchor="middle">1</text><circle cx="104" cy="112" r="9" fill="#b84d74"/><text x="104" y="116" text-anchor="middle">2</text><circle cx="18" cy="146" r="9" fill="#b84d74"/><text x="18" y="150" text-anchor="middle">3</text><circle cx="108" cy="62" r="9" fill="#b84d74"/><text x="108" y="66" text-anchor="middle">4</text></g></svg>`;
function obRender() {
 const st = [
  () => `<div class="hero">${MS.pollita('pipa')}</div><h2 class="rn">¡Holi! Soy Pipa</h2><p class="lead">Voy a acompañarte a comer rico y sentirte divina, sin dietas rígidas ni culpa. Primero, ¿cómo te llamo?</p>
   <div class="fld" style="grid-template-columns:minmax(0,1fr)"><input id="oName" placeholder="Tu nombre o apodo" value="${esc(obD.nombre)}" aria-label="Tu nombre" style="font-size:18px"></div>`,
  () => `<div class="hero">${MS.pibble('hola')}</div><h2>Tu cuerpo hoy</h2><p class="lead">Con esto calculo cuánto gastas al día. El peso es opcional: si no tienes báscula, seguimos con medidas.</p>
   <div class="fld"><span>Estatura (cm)</span><input id="oEst" inputmode="numeric" value="${obD.estatura}"></div><div class="fld"><span>Edad</span><input id="oEdad" inputmode="numeric" value="${obD.edad}"></div>
   <div class="fld"><span>Peso aproximado (kg)</span><input id="oPeso" inputmode="decimal" value="${obD.peso}"></div><div class="fld"><span>Meta intermedia (kg)</span><input id="oMI" inputmode="decimal" value="${obD.metaI}"></div><div class="fld"><span>Meta final (kg)</span><input id="oMF" inputmode="decimal" value="${obD.metaF}"></div>`,
  () => `<h2 style="margin-top:6px">Tus medidas de inicio</h2><p class="lead">En ayunas, con la misma cinta y siempre en los mismos puntos. Así vemos el cambio aunque no haya báscula.</p>
   <div class="body-map">${bodyMap}<div>${[['cintura', '1 · Cintura', 'a la altura del ombligo'], ['cadera', '2 · Cadera', 'la parte más ancha'], ['muslo', '3 · Muslo', 'a mitad del muslo'], ['brazo', '4 · Brazo', 'a mitad del brazo']].map(([k, l, h]) => `<div class="fld" style="grid-template-columns:minmax(0,1fr) 82px"><span>${l}<br><span class="small">${h}</span></span><input id="om-${k}" inputmode="decimal" placeholder="cm" value="${obD.med[k] || ''}"></div>`).join('')}</div></div>`,
  () => `<h2 style="margin-top:6px">Tu foto de inicio</h2><p class="lead">Es solo para ti: se guarda en tu celular, en la primera página de tu álbum de progreso. Una foto al mes y las verás lado a lado.</p>
   <div class="photo-in"><div class="frame"><img class="st" src="img/pushpin.png" alt="" style="--s:34px;left:44%;top:-14px"><div id="oPic">${obD.foto ? `<img class="real" src="${obD.foto}" alt="Tu foto de inicio">` : MS.pollita('foto')}</div><p style="position:absolute;bottom:6px;left:0;right:0;text-align:center;font:400 20px 'Gochi Hand',cursive;color:#4a2c3f">Inicio · ${MESES[new Date().getMonth()]}</p></div>
   <label class="btn pri filebtn" style="min-height:52px;margin-top:10px"><img src="img/camera.png" alt="">${obD.foto ? 'Cambiar foto' : 'Tomar o elegir foto'}<input type="file" accept="image/*" id="oFile"></label><p class="small">Puedes saltarte este paso y agregarla después en Progreso.</p></div>`,
  () => `<div class="hero">${MS.pibble('pesas')}</div><h2>Tu semana y tu cocina</h2><p class="lead">Toca cada día para cambiarlo: A, C y D son gym, B es en casa y ♡ es descanso.</p>
   <div class="week">${S.semana.map((x, i) => `<button data-a="obSem" data-i="${i}">${DCORTO[i]}<i>${x === '-' ? '♡' : x}</i></button>`).join('')}</div>
   <p style="margin-top:10px;font-weight:700">Tus utensilios</p><div class="pan">${Object.entries(D.UT).filter(([k]) => k !== 'nev').map(([k, [n, im]]) => `<button class="${S.ut[k] ? 'hay' : 'no'}" data-a="ut" data-k="${k}" data-ob="1">${ic(im)}${n}</button>`).join('')}</div>
   <label class="tog" style="margin-top:6px"><input type="checkbox" id="oPier" ${obD.piernas ? 'checked' : ''}>Quiero seguir el dolor y la pesadez de piernas</label>
   <p style="margin-top:6px;font-weight:700">¿Alguna fruta que no te guste?</p><div class="pan">${Object.entries(D.I).filter(([, v]) => v[1] === 'fru').map(([k, v]) => `<button class="${S.perfil.noFrutas.includes(k) ? 'no' : 'hay'}" data-a="noFruta" data-k="${k}" data-ob="1">${ic(v[8])}${esc(v[0])}</button>`).join('')}</div>`,
  () => `<div class="hero">${MS.pollita('hola')}</div><h2>¿Me escuchas?</h2><p class="lead">La app hace sonidos suavecitos al tocar y tiene música cozy opcional. Toca el botón y sube el volumen de tu celular.</p>
   <button class="big" data-a="probar" style="margin:6px 0"><img src="img/speaker_high_volume.png" alt="">Probar sonido</button>
   <label class="tog"><input type="checkbox" data-a="musOb" ${S.mus ? 'checked' : ''}>Poner la música de fondo</label>
   <label class="filters" style="background:none;padding:4px 0">Volumen de los sonidos<input type="range" min="0" max="1" step=".05" value="${S.vol}" data-a="vol"></label>
   <p class="small">Si no escuchas nada, revisa el volumen de "multimedia" del celular. Puedes apagar todo cuando quieras con los botones de arriba.</p>`,
  () => `<div class="hero">${MS.pollita('fiesta')}</div><h2 class="rn">¡Todo listo!</h2><p class="lead">Ya armé tu plan de hoy con lo que hay en la casa, y tu álbum de progreso empezó ♡ Imagínate en tu mejor versión: está más cerquita de lo que crees.</p>`,
 ];
 $('#onbIn').innerHTML = `<div class="dotsbar">${Array.from({length: OBN}, (_, i) => `<i class="${i === ob ? 'on' : ''}"></i>`).join('')}</div><div class="ostep on">${st[ob]()}<div class="onext">${ob > 0 && ob < OBN - 1 ? '<button class="btn" data-a="obPrev">Atrás</button>' : ''}<button class="btn pri" data-a="obNext">${ob === 0 ? 'Empezar' : ob === OBN - 1 ? '¡Vamos!' : ob === 3 && !obD.foto ? 'Saltar por ahora' : 'Siguiente'}</button></div></div>`;
 const box = $('#onbIn'); ransom(box); MS.animate(box, RM);
 if (G) { G.fromTo($('.ostep', box).children, {y: 24, opacity: 0}, {y: 0, opacity: 1, stagger: .07, duration: .5, ease: 'back.out(1.6)'}); G.fromTo($$('.mascot', box), {scale: .5, rotation: -10}, {scale: 1, rotation: 0, duration: .9, ease: 'elastic.out(1,.5)'}); }
 const f = $('#oFile'); if (f) f.onchange = async () => { if (!f.files[0]) return; try { obD.foto = await readPhoto(f.files[0]); obRender(); sfx('sparkle'); confetti(innerWidth / 2, innerHeight / 2, 24); } catch (e) { toast('No pude leer esa foto. Prueba con otra ♡'); } };
 if (ob === OBN - 1) setTimeout(() => { confetti(innerWidth / 2, innerHeight / 3, 70, true); sfx('chime'); }, 300);
}
function obCollect() {
 const v = id => $(id)?.value?.trim();
 if (ob === 0) obD.nombre = v('#oName') || '';
 if (ob === 1) Object.assign(obD, {estatura: +v('#oEst') || 160, edad: +v('#oEdad') || 25, peso: +String(v('#oPeso')).replace(',', '.') || 70, metaI: +String(v('#oMI')).replace(',', '.') || 65, metaF: +String(v('#oMF')).replace(',', '.') || 60});
 if (ob === 2) ['cintura', 'cadera', 'muslo', 'brazo'].forEach(k => { const x = +String(v('#om-' + k)).replace(',', '.'); if (x) obD.med[k] = x; });
 if (ob === 4) obD.piernas = $('#oPier')?.checked;
}
function obFinish() {
 Object.assign(S.perfil, {nombre: obD.nombre, estatura: obD.estatura, edad: obD.edad, peso: obD.peso, metaI: obD.metaI, metaF: obD.metaF, piernas: obD.piernas});
 const mes = dkey().slice(0, 7), pag = {mes, titulo: 'Inicio · ' + MESES[new Date().getMonth()], foto: obD.foto, med: obD.med, peso: obD.peso};
 if (S.album.length) S.album[0] = pag; else S.album.push(pag);
 S.onb = true; S.plan = null; newDay(); save();
 if (G) G.to('#onb', {opacity: 0, scale: 1.04, duration: .45, ease: 'power2.in', onComplete: () => { $('#onb').classList.remove('on'); G.set('#onb', {opacity: 1, scale: 1}); }}); else $('#onb').classList.remove('on');
 go('hoy'); setTimeout(() => toast(`¡Bienvenida${obD.nombre ? ', ' + obD.nombre : ''}! Tu plan de hoy está listo ♡`), 700);
}
function readPhoto(file, mx = 900) {
 return new Promise((res, rej) => { const img = new Image(); img.onload = () => { const sc = Math.min(1, mx / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = img.width * sc | 0; c.height = img.height * sc | 0; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src); res(c.toDataURL('image/jpeg', .82)); }; img.onerror = rej; img.src = URL.createObjectURL(file); });
}
function paginaSheet(idx) {
 const ini0 = S.album[0], vacia = ini0 && !ini0.foto && !Object.keys(ini0.med || {}).length, edit = idx != null ? S.album[idx] : vacia ? ini0 : null, first = !S.album.length || idx === 0 || (idx == null && vacia), ult = edit ? {} : S.album[S.album.length - 1]?.med || {};
 let foto = edit?.foto || null;
 sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pollita('foto')}<div><h2>${edit ? esc(edit.titulo) : first ? 'Página de inicio' : 'Página de ' + MESES[new Date().getMonth()]}</h2><p>${edit ? 'Pon o corrige tu foto y tus medidas.' : 'Foto y medidas del mes, para tu álbum.'}</p></div></div>
 <div class="scroll"><div class="photo-in" style="margin-top:10px"><div class="frame"><div id="pgPic">${foto ? `<img class="real" src="${foto}" alt="">` : MS.pollita('foto')}</div></div>
 <label class="btn pri filebtn" style="min-height:50px;margin-top:8px"><img src="img/camera.png" alt="">Tomar o elegir foto<input type="file" accept="image/*" id="pgFile"></label></div>
 ${['cintura', 'cadera', 'muslo', 'brazo'].map(k => `<div class="fld"><span>${k[0].toUpperCase() + k.slice(1)} (cm)${ult[k] ? `<br><span class="small">antes: ${ult[k]}</span>` : ''}</span><input id="pg-${k}" inputmode="decimal" placeholder="cm" value="${edit?.med?.[k] || ''}"></div>`).join('')}
 <div class="fld"><span>Peso (opcional)</span><input id="pg-peso" inputmode="decimal" placeholder="kg" value="${edit?.peso || ''}"></div></div>
 <button class="btn pri" data-a="pgSave" style="width:100%;margin-top:8px;min-height:50px">Guardar en mi álbum</button>`);
 $('#pgFile').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { foto = await readPhoto(f); $('#pgPic').innerHTML = `<img class="real" src="${foto}" alt="">`; sfx('sparkle'); } catch (er) { toast('No pude leer esa foto ♡'); } };
 A.pgSave = () => { const med = {}; ['cintura', 'cadera', 'muslo', 'brazo'].forEach(k => { const x = +String($('#pg-' + k).value).replace(',', '.'); if (x) med[k] = x; }); const peso = +String($('#pg-peso').value).replace(',', '.') || null;
  const mes = dkey().slice(0, 7); const pag = {mes, titulo: (first ? 'Inicio · ' : '') + MESES[new Date().getMonth()][0].toUpperCase() + MESES[new Date().getMonth()].slice(1) + ' ' + new Date().getFullYear(), foto, med, peso};
  if (first) pag.titulo = 'Inicio · ' + MESES[new Date().getMonth()];
  if (edit) { Object.assign(edit, {foto, med, peso: peso || edit.peso}); } else S.album.push(pag); if (peso) S.perfil.peso = peso; save(); closeSheet(); renderProgreso(); enter($('#v-progreso')); confetti(innerWidth / 2, innerHeight / 2, 60, true); sfx('chime'); toast('¡Nueva página en tu álbum! Mira lo lejos que vas ♡'); };
}
function chequeoSheet() {
 const c = {dolor: 0, pesadez: 0, antojos: 0, energia: 5, sueno: 5};
 const sc = k => `<div class="scale" data-k="${k}">${Array.from({length: 11}, (_, i) => `<button data-a="sc" data-k="${k}" data-v="${i}" class="${c[k] === i ? 'on' : ''}">${i}</button>`).join('')}</div>`;
 sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pollita('lee')}<div><h2>Chequeo del domingo</h2><p>Dos minutos, con calma.</p></div></div>
 <div class="scroll"><div class="fld"><span>Cintura (cm)</span><input id="ch-cintura" inputmode="decimal"></div><div class="fld"><span>Cadera (cm)</span><input id="ch-cadera" inputmode="decimal"></div>
 ${S.perfil.piernas ? `<p style="margin-top:8px;font-weight:700">Dolor de piernas (0 a 10)</p>${sc('dolor')}<p style="margin-top:8px;font-weight:700">Pesadez de piernas</p>${sc('pesadez')}` : ''}
 <p style="margin-top:8px;font-weight:700">Antojos de la semana</p>${sc('antojos')}<p style="margin-top:8px;font-weight:700">Energía</p>${sc('energia')}<p style="margin-top:8px;font-weight:700">Sueño</p>${sc('sueno')}
 <div class="fld" style="grid-template-columns:minmax(0,1fr)"><input id="ch-ayuno" placeholder="¿Cómo te fue con el ayuno?" style="text-align:left;padding:0 10px"></div>
 <div class="fld"><span>Peso (solo si tienes báscula)</span><input id="ch-peso" inputmode="decimal" placeholder="kg"></div></div>
 <button class="btn pri" data-a="chSave" style="width:100%;margin-top:8px;min-height:50px">Guardar chequeo</button>`);
 A.sc = b => { c[b.dataset.k] = +b.dataset.v; $$(`.scale[data-k="${b.dataset.k}"] button`).forEach(x => x.classList.toggle('on', x === b)); sfx('tick'); };
 A.chSave = () => { const n = id => +String($(id).value).replace(',', '.') || null; S.chequeos.push({fecha: dkey(), cintura: n('#ch-cintura'), cadera: n('#ch-cadera'), ...c, ayuno: $('#ch-ayuno').value, peso: n('#ch-peso')}); if (n('#ch-peso')) S.perfil.peso = n('#ch-peso'); save(); closeSheet(); renderProgreso(); enter($('#v-progreso')); confetti(innerWidth / 2, innerHeight / 2, 40); sfx('chime'); toast('¡Chequeo guardado! Constancia primero ♡'); };
}

/* ================= Pipa ================= */
const SUGS = ['¿Cuánto he gastado hoy?', '¿Qué hago con lo que hay?', 'Busca recetas virales de yogur griego', '¿Cuántas calorías tiene una empanada?', '¿Cuánto me queda del presupuesto?', 'Proteína barata'];
function pipaReply(q) {
 const n = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
 const t = n(q);
 if (/gast|quem|balance|actividad/.test(t)) return `Hoy llevas <b>${nf(eatenK())} kcal</b> comidas y un gasto de <b>≈ ${nf(outNow())} kcal</b>: ${nf(BASE())} de tu cuerpo y el día, y ${nf(movNow())} de lo que moviste. ¿Te ayudo a armar la cena?`;
 if (/viral|tiktok|instagram|youtube/.test(t)) { const v = D.R.filter(r => r.tags.includes('viral')).sort(() => Math.random() - .5).slice(0, 3); return `¡Uy, me encanta! Unas virales bajas en calorías: ${v.map(r => `<b>${esc(r.n)}</b> (≈${nf(r.k)} kcal)`).join(', ')}. En la app completa las busco en TikTok, YouTube e Instagram y te muestro la fuente ♡`; }
 const calle = D.CALLE.find(c => t.includes(n(c[0]).split(' ')[0]));
 if (calle) return `Un(a) <b>${esc(calle[0].toLowerCase())}</b> (${esc(calle[1])}) tiene más o menos <b>${nf(calle[2])} kcal</b> y ${calle[3]} g de proteína. Si te provoca, ¡disfrútalo! ¿Lo anoto en tu día?`;
 if (/presupuesto|plata|dinero|compra/.test(t)) { const sd = S.compras.filter(c => c.g === 'demas' && c.ok).reduce((s, c) => s + c.p, 0); return `Te quedan <b>${money(60000 - sd)}</b> para antojos, proteína extra y faltantes este mes ♡`; }
 if (/protein/.test(t)) { const r = D.PROTE.map(([k, nm, , pr, u]) => [nm, pr / u / (D.I[k][5] / 10)]).sort((a, b) => a[1] - b[1]).slice(0, 3); return `Las proteínas que más rinden: ${r.map(x => `<b>${esc(x[0])}</b> (${money(x[1])} por 10 g)`).join(', ')}.`; }
 if (/ayuno/.test(t)) return `Vas con el escalón <b>${['12:12', '13:11', '14:10', '16:8'][S.ayuno.esc]}</b>. Recuerda: es para ordenar horarios, no para comer menos ♡`;
 if (/hay|hago|casa|prepar|cocin/.test(t)) { const r = D.R.filter(x => x.m !== 'ant' && missing(x).length === 0 && usable(x)).sort(() => Math.random() - .5).slice(0, 3); return `Con lo que tienes te salen: ${r.map(x => `<b>${esc(x.n)}</b> (≈${nf(x.k)} kcal, ${x.p} g prote)`).join(', ')}. ¿Cuál te provoca?`; }
 if (/antojo|dulce|postre/.test(t)) { const r = D.R.filter(x => x.m === 'ant' && x.f.includes('dul') && missing(x).length === 0).sort(() => Math.random() - .5).slice(0, 3); return `Para el antojo: ${r.map(x => `<b>${esc(x.n)}</b> (≈${nf(x.k)} kcal)`).join(', ')} ♡`; }
 if (/medic|suplement|pasti|enferm/.test(t)) return 'De eso no te puedo aconsejar: háblalo con un profesional de salud, ¿sí? ♡';
 return '¡Qué buena pregunta! En la app completa te respondo eso con Gemini, con calorías y proteína aproximadas y sin mandar tus datos personales ♡';
}
function chatOpen() {
 const sh = $('#chatSheet'); sh.classList.add('on'); sfx('boing');
 if (!$('#chat').children.length) addMsg('pi', `<b>Pipa:</b> ¡Holi${S.perfil.nombre ? ', ' + esc(S.perfil.nombre) : ''}! ¿Se te antojó algo dulce, salado o quieres saber cómo va tu día?`);
 MS.animate(sh, RM);
 if (G) G.fromTo($('.pane', sh), {yPercent: 100}, {yPercent: 0, duration: .55, ease: 'back.out(1.05)'});
 setTimeout(() => $('#q').focus(), 120);
}
function addMsg(c, h) { const d = document.createElement('div'); d.className = 'msg ' + c; d.innerHTML = h; $('#chat').appendChild(d); $('#chat').scrollTop = 1e6; if (G) G.from(d, {scale: .6, opacity: 0, y: 14, duration: .45, ease: 'back.out(2)', transformOrigin: c === 'me' ? '100% 100%' : '0 100%'}); return d; }
/* ================= IA real (Cloudflare Worker con varios modelos) ================= */
async function iaPost(ruta, body, ms = 90000) {
 if (!S.ia.url) throw new Error('sin-ia');
 const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
 try {
  const r = await fetch(S.ia.url + ruta, {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(body), signal: ac.signal});
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Error ' + r.status);
  return d;
 } finally { clearTimeout(t); }
}
function contexto() {
 const goal = goalNow(), now = new Date();
 const hay = Object.entries(S.pantry).filter(([, v]) => v === 'hay').map(([k]) => D.I[k][0]);
 const poco = Object.entries(S.pantry).filter(([, v]) => v === 'poco').map(([k]) => D.I[k][0]);
 const sd = S.compras.filter(c => c.g === 'demas' && c.ok).reduce((s, c) => s + c.p, 0);
 const tipo = {gym: S.desdeU ? 'gym saliendo de la universidad' : 'gym', casa: 'entreno en casa (día B)', desc: 'descanso'}[S.tipo];
 return [
  `Fecha: ${DSEM[now.getDay()]} ${dkey()}, son las ${pad(now.getHours())}:${pad(now.getMinutes())}.`,
  `Día de hoy: ${tipo}. Meta: ${nf(goal)} kcal y mínimo ${S.prot} g de proteína.`,
  `Lleva comido: ${nf(eatenK())} kcal y ${Math.round(eatenP())} g de proteína. Gasto estimado del día: ${nf(outNow())} kcal (${nf(movNow())} por actividad: ${Object.entries(S.acts || {}).map(([k, m]) => D.ACT[k][0] + ' ' + m + ' min').join(', ') || 'ninguna'}).`,
  `Plan de hoy: ` + SLOTS.map(([s, n]) => { const e = S.plan[s], r = REC[e.id]; return `${n}: ${r.n} (${nf(r.k * e.x)} kcal, ${Math.round(r.p * e.x)} g prote)${S.eaten[s] ? ' ✓ ya lo comió' : ''}${S.skip?.[s] ? ' (hoy lo quitó: no tenía antojo)' : ''}`; }).join('; '),
  S.extras.length ? `También comió: ${S.extras.map(e => `${e.n} (${nf(e.k)} kcal)`).join(', ')}.` : '',
  `En la despensa HAY: ${hay.join(', ')}.`, poco.length ? `Queda POCO: ${poco.join(', ')}.` : '',
  `Utensilios: ${Object.entries(D.UT).filter(([k]) => S.ut[k]).map(([, v]) => v[0]).join(', ')}.`,
  S.perfil.noFrutas.length ? `Frutas que NO le gustan: ${S.perfil.noFrutas.map(k => D.I[k][0]).join(', ')}.` : '',
  `Presupuesto que le queda este mes para antojos y faltantes: $${nf(D.PRESU.demas15 + D.PRESU.demasResto - sd)} COP.`,
  `Ayuno: ${S.ayuno.on ? ['12:12', '13:11', '14:10', '16:8'][S.ayuno.esc] + ', cierra la ventana a las ' + S.ayuno.cierre : 'apagado'}. Dulces planeados hoy: ${S.dulces}. ${S.antojoGrande ? 'Hoy es su antojo grande del mes.' : ''}`,
 ].filter(Boolean).join('\n');
}
function md(t) {
 const inl = x => x.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>');
 let out = '', list = '';
 for (const l of esc(t).split('\n')) {
  const m = l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/), ol = /^\s*\d+[.)]/.test(l);
  if (m) { const tag = ol ? 'ol' : 'ul'; if (list !== tag) { if (list) out += `</${list}>`; out += `<${tag}>`; list = tag; } out += `<li>${inl(m[1])}</li>`; continue; }
  if (list) { out += `</${list}>`; list = ''; }
  const h = l.match(/^#{1,4}\s+(.*)/);
  if (h) out += `<p class="mh">${inl(h[1])}</p>`; else if (l.trim()) out += `<p>${inl(l)}</p>`;
 }
 return out + (list ? `</${list}>` : '');
}
async function ask(q) {
 if (!q.trim()) return; addMsg('me', esc(q)); sfx('pop');
 S.chatH.push({rol: 'yo', texto: q});
 const ty = addMsg('pi', '<span class="typing"><i></i><i></i><i></i></span>');
 const fin = h => { ty.innerHTML = '<b>Pipa:</b> ' + h; sfx('chime'); $('#chat').scrollTop = 1e6; if (G) G.fromTo(ty, {scale: .94}, {scale: 1, duration: .5, ease: 'elastic.out(1,.5)'}); };
 if (!S.ia.url) { setTimeout(() => fin(pipaReply(q) + '<p class="small">(Respuesta de ejemplo: conecta la IA en Ajustes para respuestas completas.)</p>'), 800); return; }
 try {
  const buscar = S.ia.buscar || /viral|tiktok|instagram|youtube|tendencia|busca|internet|link|http|tienda|precio|cu[aá]nto cuesta|d1|barab|[eé]xito|carulla|ol[ií]mpica|jumbo|rappi|mercado|super|producto|marca|comprar|oferta|promo/i.test(q);
  const r = await iaPost('/chat', {mensajes: S.chatH.slice(-12), contexto: contexto(), modo: buscar ? 'viral' : 'normal'});
  S.chatH.push({rol: 'pipa', texto: r.texto}); S.chatH = S.chatH.slice(-30); save();
  fin(md(r.texto) + (r.fuentes?.length ? `<div class="src">Fuentes: ${r.fuentes.map(f => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titulo || 'link')}</a>`).join(' · ')}</div>` : ''));
 } catch (e) {
  S.chatH.pop();
  fin(pipaReply(q) + `<p class="small">(No pude hablar con la IA${navigator.onLine ? '' : ': estás sin internet'}. Te respondí con lo que sé ♡)</p>`);
 }
}

/* ---------- videos editables ---------- */
const ytId = u => (String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/) || [])[1];
function vidsHTML(L, mini) {
 const vs = S.vids[L] || [];
 return `<div class="vids">${vs.map((v, i) => { const id = ytId(v.u); return `<div class="vid" style="--r:${i % 2 ? 1.5 : -1.5}deg">
  <a class="vthumb" href="${esc(v.u)}" target="_blank" rel="noopener" aria-label="Ver ${esc(v.t)}"><span class="vfb"><img src="img/${/hipo/i.test(v.t) ? 'lotus' : /pilat/i.test(v.t) ? 'cherry_blossom' : 'running_shoe'}.png" alt=""></span>${id ? `<img class="yt" src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="play">▶</span></a>
  <div class="vinfo"><b>${esc(v.t)}</b><small>${id ? 'YouTube · se abre aparte' : esc(String(v.u).replace(/^https?:\/\/(www\.)?/, '').slice(0, 34))}</small>
  ${mini ? '' : `<div class="row" style="margin:5px 0 0;gap:5px"><button class="pill" data-a="vidEdit" data-l="${L}" data-i="${i}">Cambiar</button><button class="pill" data-a="vidDel" data-l="${L}" data-i="${i}" aria-label="Quitar ${esc(v.t)}">Quitar</button></div>`}</div></div>`; }).join('') || '<p class="small">Aún no hay videos para este día.</p>'}
 ${mini ? '' : `<button class="btn" data-a="vidAdd" data-l="${L}" style="width:100%;margin-top:4px"><img src="img/sparkles.png" alt="">Agregar video</button>`}</div>`;
}
function vidSheet(L, i) {
 const v = i >= 0 ? S.vids[L][i] : {t: '', u: ''};
 sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pibble('pesas')}<div><h2>${i >= 0 ? 'Cambiar video' : 'Nuevo video'}</h2><p>Día ${L}. Pega el link de YouTube, TikTok o Instagram.</p></div></div>
 <div class="fld" style="grid-template-columns:minmax(0,1fr);margin-top:10px"><input id="vT" placeholder="Nombre: ej. Pilates piernas" value="${esc(v.t)}" style="text-align:left;padding:0 10px"></div>
 <div class="fld" style="grid-template-columns:minmax(0,1fr)"><input id="vU" inputmode="url" placeholder="https://youtu.be/…" value="${esc(v.u)}" style="text-align:left;padding:0 10px"></div>
 <button class="btn pri" data-a="vidSave" data-l="${L}" data-i="${i}" style="width:100%;margin-top:10px;min-height:50px">Guardar video</button>`);
}

/* ---------- contar calorías con una foto ---------- */
let FT = null;
const FIJAS = [{id: 'f1', texto: '¿Cuánto te comiste?', opciones: ['Todo', 'Casi todo', 'La mitad', 'Un poquito']}, {id: 'f2', texto: '¿Cómo se cocinó?', opciones: ['Frito', 'Con poquito aceite', 'Asado o al horno', 'Air fryer', 'Cocido o al vapor', 'No sé']}];
function fotoSheet() {
 FT = {img: null, nota: '', items: [], preg: [], resp: {}, res: null, plato: '', ops: 0};
 $('#chatSheet').classList.remove('on');
 sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pollita('foto')}<div><h2>Foto de mi comida</h2><p>Pipa mira tu plato, te hace unas preguntas y calcula.</p></div></div><div class="scroll" id="fBody"></div>`);
 fPaso1();
}
function fPinta(html) { const b = $('#fBody'); if (!b) return; b.innerHTML = html; ransom(b); MS.animate(b, RM); b.scrollTop = 0; if (G) G.from(b.children, {y: 18, opacity: 0, stagger: .05, duration: .4, ease: 'back.out(1.6)'}); }
function fPaso1() {
 fPinta(`<div class="photo-in" style="margin-top:10px"><div class="frame" id="fFrame"><img class="st" src="img/pushpin.png" alt="" style="--s:32px;left:44%;top:-14px">${FT.img ? `<img class="real" src="${FT.img}" alt="Tu comida">` : MS.pibble('chef')}<p class="cap">${FT.img ? '¡Se ve rico!' : 'Desde arriba y con buena luz ♡'}</p></div>
 <div class="row" style="width:100%"><label class="btn pri filebtn" style="flex:1;min-height:50px"><img src="img/camera.png" alt="">${FT.img ? 'Otra foto' : 'Tomar foto'}<input type="file" accept="image/*" capture="environment" class="fFile"></label>
 <label class="btn filebtn" style="flex:1;min-height:50px"><img src="img/framed_picture.png" alt="">Galería<input type="file" accept="image/*" class="fFile"></label></div></div>
 <div class="fld" style="grid-template-columns:minmax(0,1fr);margin-top:8px"><input id="fNota" placeholder="Opcional: ej. almuerzo en la U, compartí la mitad" value="${esc(FT.nota)}" style="text-align:left;padding:0 10px;font-size:15px"></div>
 <button class="big" data-a="fAnalizar" ${FT.img ? '' : 'disabled'} style="margin-top:8px"><img src="img/sparkles.png" alt="" class="die">Analizar con Pipa</button>
 ${S.ia.url ? '' : '<p class="warn">Para analizar fotos hay que conectar la IA en Ajustes. Mientras tanto puedes usar "Preguntar calorías".</p>'}
 <p class="small" style="margin-top:6px">La foto solo se usa para calcular y no se guarda. Es una estimación: tú confirmas antes de anotarla.</p>`);
 $$('.fFile').forEach(inp => inp.onchange = async () => { const f = inp.files[0]; if (!f) return; try { FT.nota = $('#fNota').value; FT.img = await readPhoto(f, 1024); sfx('sparkle'); fPaso1(); const fr = $('#fFrame'); if (fr) { const [x, y] = centerOf(fr); confetti(x, y, 16); } } catch (e) { toast('No pude leer esa foto. Prueba con otra ♡'); } });
}
const TIPS = ['Tres IAs están mirando tu plato…', 'Buscando el arroz escondido…', 'Comparando con el tamaño del plato…', 'Poniéndose de acuerdo entre ellas…', 'Revisando la tabla de alimentos…'];
function fCargando(txt) {
 fPinta(`<div class="fload"><div class="frame scan">${FT.img ? `<img class="real" src="${FT.img}" alt="">` : ''}<i class="beam"></i></div>${MS.pollita('lee')}<p id="fTip">${txt}</p><div class="dots3"><i></i><i></i><i></i></div></div>`);
 let k = 0; clearInterval(fCargando.t); fCargando.t = setInterval(() => { const el = $('#fTip'); if (!el) return clearInterval(fCargando.t); el.textContent = TIPS[++k % TIPS.length]; if (G) G.from(el, {y: 8, opacity: 0, duration: .3}); }, 2200);
}
function fError(msg, reintento) {
 clearInterval(fCargando.t);
 fPinta(`<div class="fload">${MS.pibble('duerme')}<p><b>Uy, algo falló.</b><br>${esc(msg)}</p><button class="btn pri" data-a="${reintento}" style="margin-top:10px">Intentar otra vez</button><button class="btn" data-a="preguntar" style="margin-top:6px">Mejor busco las calorías</button></div>`);
}
function fPaso2() {
 clearInterval(fCargando.t);
 const st = it => it.gramos < 100 ? 10 : 25;
 fPinta(`<div class="fhead">${FT.img ? `<img src="${FT.img}" alt="">` : ''}<div><span class="when">Pipa ve</span><h3>${esc(FT.plato || 'Tu comida')}</h3>${FT.ops > 1 ? `<span class="cut m">${FT.ops} IAs de acuerdo</span>` : ''}</div></div>
 <div class="lbl" style="margin-top:8px"><img src="img/magnifying_glass_tilted_left.png" alt="">Lo que veo · corrígeme si me equivoco</div>
 ${FT.items.map((it, i) => `<div class="fitem"><input value="${esc(it.nombre)}" data-a="fiN" data-i="${i}" aria-label="Alimento ${i + 1}"><div class="stp"><button data-a="fiG" data-i="${i}" data-d="-${st(it)}" aria-label="Menos gramos">−</button><span id="fg${i}">${it.gramos} g</span><button data-a="fiG" data-i="${i}" data-d="${st(it)}" aria-label="Más gramos">+</button></div><button class="x" data-a="fiDel" data-i="${i}" aria-label="Quitar">✕</button>${it.medida || it.nota ? `<small>${esc([it.medida, it.nota].filter(Boolean).join(' · '))}</small>` : ''}</div>`).join('')}
 <button class="btn" data-a="fiAdd" style="width:100%;margin-top:6px">+ Algo que no vi</button>
 <div class="lbl" style="margin-top:12px"><img src="img/memo.png" alt="">Unas preguntitas para afinar</div>
 ${FT.preg.map(p => `<div class="fq"><p>${esc(p.texto)}</p><div class="chips" style="flex-wrap:wrap;overflow:visible">${p.opciones.map(o => `<button class="pill ${FT.resp[p.texto] === o ? 'on' : ''}" data-a="fResp" data-q="${esc(p.texto)}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
 <button class="big" data-a="fCalc" style="margin-top:10px"><img src="img/fire.png" alt="" class="die">Calcular calorías</button>`);
}
function fTabla() {
 const nm = x => String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
 const out = [];
 for (const it of FT.items) { const pal = nm(it.nombre).split(/\s+/).filter(w => w.length >= 4);
  for (const [k, I] of Object.entries(D.I)) if (I[3] > 0 && pal.some(w => nm(I[0]).includes(w)) && !out.some(o => o.nombre === I[0])) out.push({nombre: I[0], kcal100: Math.round(I[4] / I[3] * 100), p100: +(I[5] / I[3] * 100).toFixed(1)}); }
 return out.slice(0, 30);
}
function fPaso3() {
 clearInterval(fCargando.t);
 const r = FT.res, t = r.total;
 fPinta(`<div class="fres"><span class="tape"></span>${MS.pollita('fiesta')}<div><span class="when">${esc(FT.plato || 'Tu comida')}</span><p class="bigk"><b id="fK">0</b> kcal</p><p class="small">Entre ${nf(r.rango.min)} y ${nf(r.rango.max)} kcal · ${r.opiniones} ${r.opiniones === 1 ? 'IA' : 'IAs'} calcularon</p></div></div>
 <div class="macros"><div style="--c:var(--blue)"><b>${Math.round(t.proteina)} g</b>proteína</div><div style="--c:var(--yel)"><b>${Math.round(t.carbos)} g</b>carbos</div><div style="--c:var(--mint)"><b>${Math.round(t.grasa)} g</b>grasa</div><div style="--c:var(--pink2)"><b>${nf(Math.max(0, goalNow() - eatenK() - t.kcal))}</b>te quedan</div></div>
 <table class="tbl" style="margin-top:8px"><tbody>${(r.items || []).map(i => `<tr><td>${esc(i.nombre)}<br><span class="small">${nf(i.gramos)} g</span></td><td class="n">${nf(i.kcal)} kcal<br><span class="small">${Math.round(i.proteina)} g prote</span></td></tr>`).join('')}</tbody></table>
 ${r.explicacion ? `<div class="say" style="margin-top:8px">${MS.pollita('pipa')}<p>${esc(r.explicacion)}</p></div>` : ''}
 <div class="row" style="margin-top:10px"><button class="btn" data-a="fAjustar">Ajustar</button><button class="btn pri" data-a="fAgregar" style="flex:1;min-height:50px">Agregar a mi día</button></div>`);
 count($('#fK'), Math.round(t.kcal)); sfx('sparkle');
}
const IA_A = {
 foto: () => fotoSheet(),
 fAnalizar: async () => {
  FT.nota = $('#fNota')?.value || ''; if (!S.ia.url) { toast('Primero conecta la IA en Ajustes ♡'); return; }
  fCargando(TIPS[0]);
  try { const r = await iaPost('/foto', {imagen: FT.img, nota: FT.nota}); FT.items = r.items || []; FT.plato = r.plato || ''; FT.ops = r.opiniones || 1;
   const pr = (r.preguntas || []).filter(p => p.opciones?.length); FIJAS.forEach(f => { const k = f.texto.slice(3, 10).toLowerCase(); if (!pr.some(p => p.texto.toLowerCase().includes(k))) pr.push(f); });
   FT.preg = pr.slice(0, 7); FT.resp = {}; sfx('chime'); fPaso2();
  } catch (e) { fError(e.message === 'sin-ia' ? 'La IA no está conectada.' : navigator.onLine ? 'La IA no respondió. ' + e.message : 'Estás sin internet.', 'fAnalizar'); }
 },
 fiG: b => { const it = FT.items[+b.dataset.i]; it.gramos = Math.max(5, it.gramos + +b.dataset.d); $('#fg' + b.dataset.i).textContent = it.gramos + ' g'; sfx('tick'); },
 fiDel: b => { FT.items.splice(+b.dataset.i, 1); fPaso2(); },
 fiAdd: () => { FT.items.push({nombre: '', gramos: 100, medida: '', nota: ''}); fPaso2(); setTimeout(() => $$('.fitem input').pop()?.focus(), 80); },
 fResp: b => { const q = b.dataset.q; FT.resp[q] = FT.resp[q] === b.dataset.o ? undefined : b.dataset.o; $$('[data-a="fResp"]').filter(x => x.dataset.q === q).forEach(x => x.classList.toggle('on', FT.resp[q] === x.dataset.o)); sfx('tick'); },
 fCalc: async () => {
  FT.items = FT.items.filter(i => i.nombre.trim()); if (!FT.items.length) { toast('Agrega al menos un alimento ♡'); return; }
  fCargando('Calculando con varias IAs…');
  const resp = Object.fromEntries(Object.entries(FT.resp).filter(([, v]) => v));
  try { FT.res = await iaPost('/estimar', {plato: FT.plato, items: FT.items, respuestas: resp, nota: FT.nota, tabla: fTabla()}); fPaso3(); const [x, y] = [innerWidth / 2, innerHeight / 2]; confetti(x, y, 30); }
  catch (e) { fError(navigator.onLine ? 'No pude calcular. ' + e.message : 'Estás sin internet.', 'fCalc'); }
 },
 fAjustar: () => fPaso2(),
 fAgregar: () => { const t = FT.res.total; S.extras.push({n: FT.plato || 'Comida de la foto', k: Math.round(t.kcal), p: Math.round(t.proteina), img: 'camera'}); save(); closeSheet(); sfx('sparkle'); toast(`¡Anotado! ${nf(t.kcal)} kcal y ${Math.round(t.proteina)} g de proteína ♡`); if (view === 'hoy') updHoy(); },
 iaTest: async () => {
  const st = $('#iaSt'); if (!S.ia.url) { st.textContent = 'Pega primero la dirección de tu IA.'; return; }
  st.textContent = 'Probando…';
  try { const r = await fetch(S.ia.url, {signal: AbortSignal.timeout(15000)}); const d = await r.json(); if (!d.ok) throw 0; st.innerHTML = `✓ ¡Conectada! Chat: <b>${esc(d.modelos.chat.split('/').pop())}</b> · fotos: <b>${esc(d.modelos.vision.split('/').pop())}</b>${d.gemini ? ' · Gemini ✓' : ''}${d.buscador ? ' · búsqueda en internet ✓' : ' · búsqueda en internet: falta la clave de Tavily'}`; sfx('chime'); }
  catch (e) { st.textContent = 'No pude conectarme. Revisa la dirección o el internet.'; }
 },
 iaBuscar: b => { S.ia.buscar = b.checked; save(); },
 vidAdd: b => vidSheet(b.dataset.l, -1),
 vidEdit: b => vidSheet(b.dataset.l, +b.dataset.i),
 vidSave: b => {
  const L = b.dataset.l, i = +b.dataset.i, t = $('#vT').value.trim() || 'Mi video', u = $('#vU').value.trim();
  if (!/^https?:\/\/\S+$/.test(u)) { toast('Pega un link que empiece con https:// ♡'); return; }
  if (i >= 0) S.vids[L][i] = {t, u}; else S.vids[L].push({t, u});
  save(); closeSheet(); sfx('sparkle'); toast(i >= 0 ? '¡Video cambiado!' : '¡Video agregado!'); if (view === 'entreno') { renderEntreno(); enter($('#v-entreno')); }
 },
 vidDel: b => {
  if (!b.dataset.seguro) { b.dataset.seguro = 1; b.textContent = '¿Seguro?'; b.classList.add('on'); setTimeout(() => { if (b.isConnected) { delete b.dataset.seguro; b.textContent = 'Quitar'; b.classList.remove('on'); } }, 3000); return; }
  S.vids[b.dataset.l].splice(+b.dataset.i, 1); save(); renderEntreno(); toast('Video quitado ♡');
 },
};


/* ================= Notificación ================= */
let tt;
function toast(txt) {
 $('#toastTx').textContent = txt; const el = $('#toast'); clearTimeout(tt);
 if (G) G.fromTo(el, {yPercent: -160}, {yPercent: 0, duration: .7, ease: 'elastic.out(1,.6)'}); else el.style.transform = 'translateY(0)';
 tt = setTimeout(() => { if (G) G.to(el, {yPercent: -160, duration: .4, ease: 'power2.in'}); else el.style.transform = ''; }, 3800);
}

/* ================= Acciones ================= */
const A = {
 tipo: b => { S.tipo = b.dataset.t; S.desdeU = false; S.acts = presetActs(S.tipo); S.plan = makePlan(goalNow()); S.cambios = {}; renderHoy(); enter($('#v-hoy')); toast(`Listo: tu meta de hoy es ${nf(goalNow())} kcal y armé tu plan con eso ♡`); },
 desdeU: b => { S.desdeU = b.checked; S.acts = presetActs('gym'); S.plan = makePlan(goalNow()); updHoy(); },
 cambiar: b => { const s = b.dataset.s, card = b.closest('.meal'); const doit = () => { const cerca = cambiar(s); updHoy(); const nc = $(`.meal[data-slot="${s}"]`); if (G) G.fromTo(nc, {scaleX: 0, rotation: -3}, {scaleX: 1, rotation: 0, duration: .45, ease: 'back.out(2)'}); if (cerca) toast('Esta es la opción que más se acerca a tu meta ♡'); }; sfx('swish'); G ? G.to(card, {scaleX: 0, duration: .18, ease: 'power2.in', onComplete: doit}) : doit(); },
 comi: b => { const s = b.dataset.s; S.eaten[s] = !S.eaten[s]; if (S.eaten[s]) { sfx('pop'); const [x, y] = centerOf(b); confetti(x, y, 14); } updHoy(); if (S.eaten[s] && SLOTS.every(([k]) => S.eaten[k])) { setTimeout(() => { confetti(innerWidth / 2, innerHeight / 3, 80, true); sfx('chime'); toast('¡Completaste tu plan de hoy! Qué orgullo ♡'); }, 300); } },
 ver: b => verReceta(b.dataset.id, +b.dataset.x || 1),
 fav: (b, e) => { e.stopPropagation(); const id = b.dataset.id; S.favs[id] = !S.favs[id]; save(); sfx('pop'); b.innerHTML = b.classList.contains('fav') ? (S.favs[id] ? '❤️' : '🤍') : `${S.favs[id] ? '❤️' : '🤍'} Favorita`; if (G) G.fromTo(b, {scale: 1.6}, {scale: 1, duration: .6, ease: 'elastic.out(1,.4)'}); $$(`.fav[data-id="${id}"]`).forEach(x => x.textContent = S.favs[id] ? '❤️' : '🤍'); },
 nogusta: b => { S.nogusta[b.dataset.id] = 1; save(); closeSheet(); toast('Anotado: no te la vuelvo a proponer.'); if (view === 'cocina') renderCsub(); },
 agregar: b => agregarDia(b.dataset.id, +b.dataset.x || 1),
 otra: () => preguntarSheet('otra'), preguntar: () => preguntarSheet('preg'),
 calAdd: b => { S.extras.push({n: b.dataset.n, k: +b.dataset.k, p: +b.dataset.p, img: b.dataset.img}); save(); closeSheet(); sfx('sparkle'); toast(`¡Anotado! ${b.dataset.n} ya está en tu día.`); if (view === 'hoy') updHoy(); },
 cuSave: () => { const n = $('#cuN').value.trim(), k = +$('#cuK').value, p = +$('#cuP').value || 0; if (!n || !k) { toast('Ponle nombre y calorías ♡'); return; } S.custom.push({n, k, p}); S.extras.push({n, k, p, img: 'memo'}); save(); closeSheet(); if (view === 'hoy') updHoy(); toast('Guardado en tus comidas propias ♡'); },
 quitarExtra: b => { S.extras.splice(+b.dataset.i, 1); updHoy(); },
 min: b => { const k = b.dataset.k; S.acts[k] = Math.max(0, S.acts[k] + +b.dataset.d); if (!S.acts[k]) delete S.acts[k]; sfx('tick'); updHoy(); },
 addAct: b => { S.acts[b.dataset.k] = 30; sfx('pop'); updHoy(); },
 cup: b => { const i = +b.dataset.i; S.water = i === S.water - 1 ? i : i + 1; sfx('water'); updHoy(); if (S.water === 8) { const [x, y] = centerOf(b); confetti(x, y, 40, true); toast('¡8 vasitos! Tu cuerpo te lo agradece ♡'); } },
 pasos: b => { S.pasos = Math.max(0, S.pasos + +b.dataset.d); sfx('tick'); count($('#pasosN'), S.pasos); save(); },
 ayunoOn: b => { S.ayuno.on = b.checked; updFast(); updSup(); save(); },
 esc: b => { S.ayuno.esc = +b.dataset.i; sfx('tick'); updFast(); save(); if (+b.dataset.i > 0) toast('Sube de escalón solo después de 2 semanas bien: con energía, buen sueño y sin atracones ♡'); },
 supTom: b => { const n = b.dataset.n; S.supTom[n] = !S.supTom[n]; sfx('pop'); updSup(); save(); },
 compSi: b => { S.compPlan = {d: +b.dataset.d, e: +b.dataset.e, c: +b.dataset.c}; S.compVisto = true; updHoy(); toast('Listo, lo dejé en Entreno. Si un día te sientes cansada, se corre o se borra ♡'); },
 compNo: () => { S.compVisto = true; updHoy(); toast('Tranqui: un día no cambia nada ♡'); },
 compHecho: () => { S.compPlan.d--; if (S.compPlan.d <= 0) S.compPlan = null; save(); renderEntreno(); enter($('#v-entreno')); confetti(innerWidth / 2, innerHeight / 2, 30); sfx('chime'); },
 compBorrar: () => { S.compPlan = null; save(); renderEntreno(); toast('Borrado, sin problema ♡'); },
 grande: b => { S.antojoGrande = b.checked; save(); sfx('pop'); if (view === 'hoy') updHoy(); if (b.checked) toast('¡A disfrutar! Este no se compensa ♡'); },
 antojo: () => antojoSheet(1), antT: b => antojoSheet(2, b.dataset.k),
 ctab: b => { S.cocTab = b.dataset.k; $$('.tabs button', $('#v-cocina')).forEach(x => x.classList.toggle('on', x === b)); sfx('rip'); renderCsub(true); save(); },
 pan: b => { const k = b.dataset.k; S.pantry[k] = S.mercado ? 'hay' : S.pantry[k] === 'hay' ? 'poco' : S.pantry[k] === 'poco' ? 'no' : 'hay'; b.className = S.pantry[k]; b.innerHTML = `${ic(D.I[k][8])}${esc(D.I[k][0])}${S.pantry[k] === 'poco' ? '<span class="s">poco</span>' : ''}`; sfx('tick'); save(); },
 mercado: b => { S.mercado = b.checked; save(); if (b.checked) toast('Modo mercado: toca todo lo que trajeron ♡'); },
 ut: b => { const k = b.dataset.k; S.ut[k] = S.ut[k] ? 0 : 1; b.className = S.ut[k] ? 'hay' : 'no'; sfx('tick'); save(); },
 rf: b => { S.recF[b.dataset.k] = b.dataset.v; renderCsub(true); sfx('tick'); },
 rc: b => { S.recF[b.dataset.k] = b.checked; renderCsub(true); },
 compOk: b => { const c = S.compras[+b.dataset.i]; c.ok = !c.ok; sfx(c.ok ? 'pop' : 'tick'); renderCsub(); save(); },
 iniOk: b => { const i = +b.dataset.i; S.inicialOk[i] = !S.inicialOk[i]; sfx('pop'); renderCsub(); save(); },
 addCompra: b => { const k = b.dataset.k, I = D.I[k]; S.compras.push({n: I[0], t: I[1] === 'fru' || I[1] === 'ver' ? 'La Abundancia' : I[1] === 'ara' ? 'Ara' : 'D1', p: 5000, q: '1', g: I[1] === 'fru' || I[1] === 'ver' ? 'fruver' : 'demas', img: I[8], ok: false}); sfx('pop'); renderCsub(); save(); toast(`${I[0]} quedó en tu lista ♡`); },
 antF: b => { S.antF = b.dataset.k; $$('[data-a="antF"]').forEach(x => x.classList.toggle('on', x === b)); sfx('tick'); updAnt(); enter($('#antList')); },
 prodT: b => { S.prodT = b.dataset.k; $$('[data-a="prodT"]').forEach(x => x.classList.toggle('on', x === b)); updAnt(); enter($('#prods')); },
 sem: b => { const i = +b.dataset.i, o = ['A', 'B', 'C', 'D', '-']; S.semana[i] = o[(o.indexOf(S.semana[i]) + 1) % 5]; b.innerHTML = `${DCORTO[i]}<i>${S.semana[i] === '-' ? '♡' : S.semana[i]}</i>`; sfx('tick'); save(); if (G) G.fromTo(b, {rotationY: 90}, {rotationY: 0, duration: .4}); },
 obSem: b => A.sem(b),
 dia: b => { S.entDia = b.dataset.k; sfx('rip'); renderEntreno(); enter($('#v-entreno')); },
 exDone: b => { const k = b.dataset.k; S.exDone[k] = !S.exDone[k]; b.classList.toggle('on', S.exDone[k]); sfx(S.exDone[k] ? 'pop' : 'tick'); save(); if (S.exDone[k]) { const [x, y] = centerOf(b); confetti(x, y, 10); } },
 inf: b => { S.informe[b.dataset.k] = b.dataset.v; save(); sfx('tick'); renderEntreno(); if (b.dataset.v === 'facil') toast('¡Eso! La próxima vez súbele 2,5–5 kg (o una placa) ♡'); },
 verFoto: b => { const a = S.album[+b.dataset.i]; sheet(`${X}<button class="btn pri" data-a="editPag" data-i="${b.dataset.i}" style="width:100%;margin-top:30px;min-height:48px"><img src="img/pencil.png" alt="">Poner o cambiar foto y medidas</button><div class="scroll"><div class="photo" style="rotate:0deg;--c:var(--lila);margin:24px 8px 8px"><div class="pic" style="aspect-ratio:auto;min-height:280px">${a.foto ? `<img class="real" src="${a.foto}" alt="">` : MS.pollita('foto')}</div><h4 style="font-size:24px">${esc(a.titulo)}</h4></div>
  <table class="tbl"><tbody>${['cintura', 'cadera', 'muslo', 'brazo'].map(k => `<tr><td>${k[0].toUpperCase() + k.slice(1)}</td><td class="n">${a.med?.[k] ? a.med[k] + ' cm' : '—'}</td></tr>`).join('')}${a.peso ? `<tr><td>Peso</td><td class="n">${a.peso} kg</td></tr>` : ''}</tbody></table></div>`); },
 nuevaPag: () => paginaSheet(), editPag: b => { closeSheet(); setTimeout(() => paginaSheet(+b.dataset.i), 350); },
 chequeo: () => chequeoSheet(),
 noFruta: b => { const k = b.dataset.k, l = S.perfil.noFrutas; const i = l.indexOf(k); i >= 0 ? l.splice(i, 1) : l.push(k); b.className = l.includes(k) ? 'no' : 'hay'; sfx('tick'); save(); },
 probar: () => { S.snd = true; $('#bSnd').setAttribute('aria-pressed', 'true'); sfx('pop'); setTimeout(() => sfx('sparkle'), 250); setTimeout(() => sfx('chime'), 700); save(); },
 musOb: b => { S.mus = b.checked; Snd.music(S.mus); $('#bMus').setAttribute('aria-pressed', S.mus); save(); },
 backup: () => { const copy = JSON.parse(JSON.stringify(S)); copy.album = copy.album.map(a => ({...a, foto: a.foto ? '(foto en el celular)' : null})); navigator.clipboard?.writeText(JSON.stringify(copy)).then(() => toast('¡Copiado! Pégalo en un chat contigo misma ♡'), () => toast('No pude copiar aquí; en la app instalada se guarda como archivo.')); },
 reset: () => { closeSheet(); onboarding(); },
 ...IA_A,
 sinAntojo: b => {
  const sl = b.dataset.s, e = S.plan[sl], r = REC[e.id], k = Math.round(r.k * e.x), goal = goalNow();
  const sal = pool('algo2').concat(pool('algo1')).filter((x, i, a) => a.indexOf(x) === i && x.id !== r.id && !x.f.includes('dul') && x.k <= k + 60).sort((a, c) => c.p - a.p).slice(0, 3);
  const ce = S.plan.cena, M = MULTS.cena, nx = M[M.indexOf(ce.x) + 1], extraCena = nx ? Math.round(REC[ce.id].k * (nx - ce.x)) : 0;
  sheet(`${X}<div class="phd" style="grid-template-columns:62px minmax(0,1fr)">${MS.pibble('corazon')}<div><h2>¿Sin antojo hoy?</h2><p>¡Perfecto! ¿Qué hacemos con esas ${nf(k)} kcal?</p></div></div>
  <div class="scroll" style="margin-top:8px">
  <button class="opt" data-a="skipSlot" data-s="${sl}"><img src="img/glowing_star.png" alt=""><span><b>Dejarlas libres</b><small>Te aviso cuánto tienes disponible y qué platillos te caben.</small></span></button>
  ${extraCena && !S.eaten.cena ? `<button class="opt" data-a="aCena" data-s="${sl}"><img src="img/crescent_moon.png" alt=""><span><b>Sumarlas a la cena</b><small>Tu comida de la noche pasa a ${SIZE(nx)} (+${nf(extraCena)} kcal).</small></span></button>` : ''}
  <p class="small" style="margin:10px 0 4px;font-weight:700">O cámbialo por algo salado con proteína:</p>
  ${sal.map(x => `<button class="opt" data-a="ponerAlgo" data-s="${sl}" data-id="${x.id}"><img src="img/${x.img}.png" alt=""><span><b>${esc(x.n)}</b><small>${nf(x.k)} kcal · ${x.p} g de proteína · ${x.min} min</small></span></button>`).join('')}
  </div>`);
 },
 skipSlot: b => { S.skip[b.dataset.s] = 1; closeSheet(); sfx('sparkle'); updHoy(); const k = REC[S.plan[b.dataset.s].id].k * S.plan[b.dataset.s].x; toast(`¡Listo! Tienes ${nf(k)} kcal libres más hoy ♡`); setTimeout(() => A.verLibres(), 500); },
 aCena: b => { const ce = S.plan.cena, M = MULTS.cena; ce.x = M[M.indexOf(ce.x) + 1]; S.skip[b.dataset.s] = 'cena'; closeSheet(); sfx('sparkle'); updHoy(); toast('¡Hecho! Tu cena de hoy es más grande ♡'); },
 ponerAlgo: b => { S.plan[b.dataset.s] = {id: b.dataset.id, x: 1}; delete S.skip[b.dataset.s]; closeSheet(); sfx('sparkle'); updHoy(); toast('¡Cambiado por algo salado! ♡'); const c = $(`.meal[data-slot="${b.dataset.s}"]`); if (c && G) G.fromTo(c, {scale: .8}, {scale: 1, duration: .6, ease: 'elastic.out(1,.5)'}); },
 volverSlot: b => { const sl = b.dataset.s; if (S.skip[sl] === 'cena') { const M = MULTS.cena, ce = S.plan.cena; ce.x = M[Math.max(0, M.indexOf(ce.x) - 1)]; } delete S.skip[sl]; sfx('pop'); updHoy(); },
 verLibres: () => { const el = $('#libre'); if (!el) return; el.scrollIntoView({behavior: 'smooth', block: 'center'}); if (G) G.fromTo(el, {scale: .94}, {scale: 1, duration: .8, ease: 'elastic.out(1,.4)', delay: .3}); },
 obNext: () => { obCollect(); sfx('pop'); if (ob === OBN - 1) { obFinish(); return; } ob++; obRender(); },
 obPrev: () => { obCollect(); ob = Math.max(0, ob - 1); sfx('tick'); obRender(); },
};
const INPUT = {
 pq: e => { $('#pantry').innerHTML = pantryHTML(e.target.value); },
 calQ: e => { $('#calRes').innerHTML = calRes(e.target.value); },
 antQ: e => { S.antQ = e.target.value; updAnt(); },
 rr: e => { const k = e.target.dataset.k, v = +e.target.value; S.recF[k] = v; const lab = {kmax: ['#kmaxT', nf(v)], pmin: ['#pminT', v + ' g'], t: ['#tT', v + ' min']}[k]; $(lab[0]).textContent = lab[1]; clearTimeout(INPUT.t); INPUT.t = setTimeout(() => { $('#recRes').innerHTML = recRes(); save(); }, 160); },
 rs: e => { S.recF[e.target.dataset.k] = e.target.value; $('#recRes').innerHTML = recRes(); enter($('#recRes')); },
 compP: e => { S.compras[+e.target.dataset.i].p = +e.target.value.replace(/\D/g, '') || 0; save(); },
 supH: e => { S.suple[+e.target.dataset.i].hora = e.target.value; save(); },
 supD: e => { S.suple[+e.target.dataset.i].dia = Math.max(1, +e.target.value || 1); save(); },
 kg: e => { S.exLog[e.target.dataset.k] = e.target.value; save(); },
 video: e => { S.videos[e.target.dataset.k] = e.target.value; save(); },
 notaDia: e => { S.notasDia[e.target.dataset.k] = e.target.value; save(); },
 notaRec: e => { S.notas[e.target.dataset.id] = e.target.value; save(); },
 pf: e => { const k = e.target.dataset.k, v = e.target.value; S.perfil[k] = ['nombre', 'fechaI'].includes(k) ? v : +String(v).replace(',', '.') || S.perfil[k]; save(); },
 meta: e => { S.metas[e.target.dataset.k] = Math.max(2000, +e.target.value || 2000); save(); },
 vol: e => { S.vol = +e.target.value; save(); },
 silR: e => { drawSil(+e.target.value); sfx('tick'); },
 iaUrl: e => { S.ia.url = e.target.value.trim().replace(/\/+$/, ''); save(); },
 fiN: e => { if (FT) FT.items[+e.target.dataset.i].nombre = e.target.value; },
 mvol: e => { S.mvol = +e.target.value; Snd.mvol(); save(); },
};
document.addEventListener('click', e => {
 if (e.target.closest('[data-close]')) { closeSheet(e.target.closest('.sheet').id); sfx('tick'); return; }
 const b = e.target.closest('[data-a]'); if (!b || b.tagName === 'INPUT' && b.type !== 'checkbox' || b.tagName === 'SELECT' || b.tagName === 'TEXTAREA') return;
 const f = A[b.dataset.a]; if (!f) return;
 if (b.type === 'checkbox') { f(b, e); save(); return; }
 e.preventDefault(); if (!['comi', 'cambiar', 'cup', 'pan', 'ut', 'min', 'compOk', 'iniOk', 'sem', 'exDone', 'noFruta', 'sc', 'pasos', 'fav', 'probar', 'obNext', 'obPrev', 'antF', 'ctab', 'dia', 'supTom', 'esc', 'inf', 'rf', 'addAct', 'obSem'].includes(b.dataset.a)) sfx('pop');
 f(b, e); save();
});
document.addEventListener('input', e => { const f = INPUT[e.target.dataset?.a]; if (f) f(e); });
document.addEventListener('change', e => {
 if (e.target.dataset?.a === 'font') { const fl = e.target.files[0]; if (!fl) return; fl.arrayBuffer().then(buf => new FontFace('MiLetra', buf).load()).then(ff => { document.fonts.add(ff); document.documentElement.style.setProperty('--title', 'MiLetra, Fredoka, sans-serif'); toast('¡Tu letra ya está en los títulos! ♡'); sfx('sparkle'); }).catch(() => toast('No pude leer esa letra. Prueba con un .ttf u .otf ♡')); }
 if (['compP', 'supH', 'supD'].includes(e.target.dataset?.a)) renderCsub();
});
$('#nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.v !== view) go(b.dataset.v); });
$('#fab').addEventListener('click', () => chatOpen());
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
$('#chatSheet').addEventListener('click', e => { if (e.target.id === 'chatSheet') closeSheet('chatSheet'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#sheet').classList.contains('on')) closeSheet(); else if ($('#chatSheet').classList.contains('on')) closeSheet('chatSheet'); } });
$('#ask').addEventListener('submit', e => { e.preventDefault(); ask($('#q').value); $('#q').value = ''; });
$('#sugs').innerHTML = `<button class="pill on" data-a="foto">📸 Foto de mi comida</button>` + SUGS.map(s => `<button class="pill" data-sug>${s}</button>`).join('');
$('#sugs').addEventListener('click', e => { const b = e.target.closest('[data-sug]'); if (b) ask(b.textContent); });
$('#bSnd').addEventListener('click', e => { S.snd = !S.snd; e.currentTarget.setAttribute('aria-pressed', S.snd); if (S.snd) sfx('pop'); save(); });
$('#bMus').addEventListener('click', e => { S.mus = !S.mus; e.currentTarget.setAttribute('aria-pressed', S.mus); Snd.music(S.mus); sfx('pop'); save(); });
$('#bNoti').addEventListener('click', () => { toast(D.NOTIS[Math.random() * D.NOTIS.length | 0]); sfx('chime'); });
$('#bSet').addEventListener('click', () => settingsSheet());
document.addEventListener('pointerdown', () => { if (S.mus) Snd.music(true); }, {once: true});
window.addEventListener('hashchange', () => { const v = location.hash.slice(1); if (VIEWS.includes(v) && v !== view) go(v); });
setInterval(() => { if (view === 'hoy' && $('#fastBox')) updFast(); }, 60000);

/* ================= Inicio ================= */
(async () => {
 const saved = await Promise.race([DB.get('state'), new Promise(r => setTimeout(() => r(null), 1200))]);
 if (saved && saved.v === 1) { const d = DEF(); S = Object.assign(d, saved, {perfil: {...d.perfil, ...saved.perfil}, recF: {...d.recF, ...saved.recF}, ayuno: {...d.ayuno, ...saved.ayuno}, ia: {...d.ia, ...saved.ia}}); }
 if (!S.vids) { S.vids = {A: [], B: [{t: 'Pilates · rutina completa', u: 'https://youtu.be/sZyXraOGavI'}, {t: 'Hipopresivos · Atenea y Artemisa', u: 'https://youtu.be/4IOVbBkt_zs'}], C: [], D: []}; Object.entries(S.videos || {}).forEach(([k, u]) => { if (u && S.vids[k]) S.vids[k].push({t: 'Mi video', u}); }); }
 if (!S.ia.url && window.MIPLAN_IA) S.ia.url = window.MIPLAN_IA;
 $('#logoM').innerHTML = MS.pibble('hola'); $('#fabM').innerHTML = MS.pollita('pipa'); $('#chatM').innerHTML = MS.pollita('pipa'); $('#toastM').innerHTML = MS.pollita('pipa');
 $('#bSnd').setAttribute('aria-pressed', S.snd); $('#bMus').setAttribute('aria-pressed', S.mus);
 ransom(document); MS.animate(document, RM); deco();
 newDay();
 const v = location.hash.slice(1); go(VIEWS.includes(v) ? v : 'hoy', true);
 if (!S.onb) onboarding();
 if (G) G.from('.bar', {y: -80, duration: .7, ease: 'back.out(1.6)'}), G.from('#nav', {y: 100, duration: .8, ease: 'back.out(1.4)', delay: .1}), G.from('#fab', {scale: 0, rotation: -90, duration: 1, ease: 'elastic.out(1,.5)', delay: .5});
 window.__miplan = {S, A, go, D};
 const qs = new URLSearchParams(location.search), comp = [qs.get('titulo'), qs.get('texto'), qs.get('link')].filter(Boolean).join(' ');
 if (qs.has('foto') && S.onb) { history.replaceState(null, '', location.pathname + '#hoy'); setTimeout(() => fotoSheet(), 700); }
 if (comp && S.onb) { history.replaceState(null, '', location.pathname + '#hoy'); setTimeout(() => { chatOpen(); ask('Tráeme la receta de esto que compartí, con calorías y proteína por porción: ' + comp); }, 900); }
 if ('serviceWorker' in navigator && /github\.io$|^localhost$|^127\./.test(location.hostname)) { const tenia = !!navigator.serviceWorker.controller; let rec = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (tenia && !rec) { rec = true; location.reload(); } }); navigator.serviceWorker.register('sw.js').then(r => { r.update(); document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update(); }); }).catch(() => {}); }
})();
}
