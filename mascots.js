/* Mascotas de Mi plan: dibujadas a mano en SVG, con partes nombradas para animarlas.
   pibble(pose)  → bulldog francés de cuerpo entero (poses: hola, chef, pesas, foto, duerme, corazon, compras)
   pollita(pose) → Pipa y sus amigas pollitas (poses: pipa, hola, chef, foto, lee, fiesta) */
window.MASCOT = (() => {
let uid = 0;
const INK = '#4a2c3f';

function defsPib(u) {
 return `<defs>
 <radialGradient id="pf${u}" cx="45%" cy="35%" r="75%"><stop offset="0" stop-color="#fff6ec"/><stop offset=".55" stop-color="#f3dcc4"/><stop offset="1" stop-color="#d9b393"/></radialGradient>
 <radialGradient id="pb${u}" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#fbeadb"/><stop offset=".7" stop-color="#ebcfb3"/><stop offset="1" stop-color="#cfa683"/></radialGradient>
 <radialGradient id="pm${u}" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#8a6a62"/><stop offset="1" stop-color="#5a3f3b"/></radialGradient>
 <linearGradient id="pe${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc4d4"/><stop offset="1" stop-color="#f08aa8"/></linearGradient>
 <radialGradient id="pc${u}" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fffaf5"/><stop offset="1" stop-color="#f4e3d3"/></radialGradient>
 <radialGradient id="peye${u}" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#6b4a55"/><stop offset=".6" stop-color="#2f1b26"/><stop offset="1" stop-color="#1c0f17"/></radialGradient>
 </defs>`;
}

function pibble(pose = 'hola') {
 const u = ++uid;
 const eyesOpen = `<g class="m-eyes"><ellipse cx="78" cy="92" rx="11.5" ry="12.5" fill="url(#peye${u})"/><ellipse cx="122" cy="92" rx="11.5" ry="12.5" fill="url(#peye${u})"/>
  <circle cx="82" cy="87" r="4.2" fill="#fff"/><circle cx="126" cy="87" r="4.2" fill="#fff"/><circle cx="74.5" cy="97" r="2" fill="#fff" opacity=".8"/><circle cx="118.5" cy="97" r="2" fill="#fff" opacity=".8"/>
  <path d="M66 84q12-9 24 0M110 84q12-9 24 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" opacity=".5"/></g>`;
 const eyesClosed = `<g><path d="M68 93q10 8 20 0M112 93q10 8 20 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></g>`;
 const sleeping = pose === 'duerme';
 let extraBack = '', extraFront = '', armL = '', armR = '';
 // patas delanteras por defecto
 const pawL = `<g class="m-pawL"><path d="M74 168q-4 26 2 36 10 6 20 0 3-14-2-34z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3"/><path d="M80 199v5m7-5v5" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>`;
 const pawR = `<g class="m-pawR"><path d="M126 168q4 26-2 36-10 6-20 0-3-14 2-34z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3"/><path d="M120 199v5m-7-5v5" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>`;
 armL = pawL; armR = pawR;
 if (pose === 'hola' || pose === 'corazon') {
  armR = `<g class="m-wave" style="transform-origin:128px 160px"><path d="M126 160q22-16 34-40 8-6 13 1 2 8-6 14-12 22-34 38z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M165 121l4 4m-9-1 3 5" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>`;
 }
 if (pose === 'corazon') {
  extraFront += `<g class="m-float"><path d="M100 196s-22-13-22-27a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 14-22 27-22 27z" fill="#ff8fb3" stroke="${INK}" stroke-width="3"/><ellipse cx="90" cy="168" rx="4" ry="2.6" fill="#fff" opacity=".8"/></g>`;
 }
 if (pose === 'pesas') {
  armL = `<g class="m-lift" style="transform-origin:72px 160px"><path d="M74 162q-24-14-26-42 0-8 7-8 7 1 8 9 2 20 20 30z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3"/></g>`;
  armR = `<g class="m-lift2" style="transform-origin:128px 160px"><path d="M126 162q24-14 26-42 0-8-7-8-7 1-8 9-2 20-20 30z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3"/></g>`;
  extraFront += `<g class="m-bar"><rect x="30" y="104" width="140" height="8" rx="4" fill="#b9a5e6" stroke="${INK}" stroke-width="2.5"/><rect x="20" y="88" width="16" height="40" rx="6" fill="#ff9fbd" stroke="${INK}" stroke-width="3"/><rect x="164" y="88" width="16" height="40" rx="6" fill="#ff9fbd" stroke="${INK}" stroke-width="3"/><rect x="23" y="92" width="4" height="30" rx="2" fill="#fff" opacity=".6"/></g>`;
  extraBack += `<path d="M58 58q42-18 84 0" fill="none" stroke="#ff9fbd" stroke-width="9" stroke-linecap="round"/><path d="M58 58q42-18 84 0" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/>`;
 }
 if (pose === 'chef') {
  extraFront += `<g><path d="M60 40q-16-6-10-22 8-12 22-5 6-14 28-12 22-2 28 12 14-7 22 5 6 16-10 22z" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="60" y="36" width="80" height="14" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M78 20v12m22-18v16m22-10v12" stroke="#f3dce6" stroke-width="3" stroke-linecap="round"/></g>`;
  armR = `<g class="m-wave" style="transform-origin:128px 160px"><path d="M126 164q20-6 30-24" fill="none" stroke="${INK}" stroke-width="3"/><path d="M124 168q18-8 28-26 6-4 10 1 1 6-5 10-10 18-28 26z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3"/><g transform="rotate(-30 160 130)"><rect x="156" y="96" width="7" height="40" rx="3" fill="#e8c49a" stroke="${INK}" stroke-width="2.5"/><ellipse cx="159.5" cy="94" rx="9" ry="12" fill="#e8c49a" stroke="${INK}" stroke-width="2.5"/></g></g>`;
 }
 if (pose === 'foto') {
  armL = `<path d="M76 164q-6-14 4-22" fill="none" stroke="${INK}" stroke-width="3"/>`;
  extraFront += `<g><rect x="62" y="134" width="76" height="50" rx="10" fill="#bcdcf2" stroke="${INK}" stroke-width="3"/><rect x="72" y="128" width="20" height="10" rx="3" fill="#ff9fbd" stroke="${INK}" stroke-width="2.5"/><circle cx="100" cy="159" r="16" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="100" cy="159" r="9" fill="${INK}"/><circle cx="96" cy="155" r="3" fill="#fff"/><circle cx="127" cy="143" r="3.5" fill="#ffe27a" stroke="${INK}" stroke-width="1.5"/></g>`;
 }
 if (pose === 'compras') {
  extraFront += `<g class="m-float"><path d="M58 150h84l-8 52H66z" fill="#ffe7a8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M78 150q0-20 22-20t22 20" fill="none" stroke="${INK}" stroke-width="3"/><path d="M70 160h60" stroke="#f4b860" stroke-width="3"/><circle cx="84" cy="146" r="8" fill="#ff8fa3" stroke="${INK}" stroke-width="2"/><path d="M108 132q8-12 14-2-6 10-14 2z" fill="#8fd6a8" stroke="${INK}" stroke-width="2"/></g>`;
 }
 if (sleeping) {
  extraBack += `<g class="m-zz" fill="none" stroke="#9b86c9" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M150 40h14l-14 14h14"/><path d="M172 18h9l-9 9h9"/></g>`;
 }
 return `<svg class="mascot pib" viewBox="0 0 200 220" role="img" aria-label="Pibble, el perrito bulldog francés">${defsPib(u)}
 <ellipse cx="100" cy="210" rx="62" ry="7" fill="${INK}" opacity=".12"/>
 ${extraBack}
 <path class="m-tail" d="M140 186q16 0 14-12" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" style="transform-origin:140px 186px"/>
 <path d="M52 200q-10-40 6-66 14-20 42-20t42 20q16 26 6 66q-20 10-48 10t-48-10z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3"/>
 <path d="M44 196q-4-22 14-30 16 2 14 30z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3"/><path d="M156 196q4-22-14-30-16 2-14 30z" fill="url(#pb${u})" stroke="${INK}" stroke-width="3"/>
 <path d="M80 134q20 14 40 0 6 30 0 56-20 8-40 0-6-26 0-56z" fill="url(#pc${u})"/>
 <path d="M66 132q34 18 68 0" fill="none" stroke="#f48fb1" stroke-width="9" stroke-linecap="round"/><path d="M66 132q34 18 68 0" fill="none" stroke="${INK}" stroke-width="2" opacity=".35"/>
 <g class="m-tag"><circle cx="100" cy="146" r="7.5" fill="#ffe27a" stroke="${INK}" stroke-width="2.5"/><path d="M100 150s-4-2.6-4-5a2 2 0 0 1 4-.6 2 2 0 0 1 4 .6c0 2.4-4 5-4 5z" fill="#f48fb1"/></g>
 ${armL}${armR}
 <g class="m-head">
  <g class="m-earL" style="transform-origin:62px 66px"><path d="M56 76Q22 44 28 24q4-12 18-8 32 12 46 38z" fill="url(#pf${u})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M58 64Q36 42 38 28q24 6 42 28z" fill="url(#pe${u})"/></g>
  <g class="m-earR" style="transform-origin:138px 66px"><path d="M144 76q34-32 28-52-4-12-18-8-32 12-46 38z" fill="url(#pf${u})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M142 64q22-22 20-36-24 6-42 28z" fill="url(#pe${u})"/></g>
  <path d="M100 46q44 0 56 34 8 26-6 46-14 18-50 18t-50-18q-14-20-6-46 12-34 56-34z" fill="url(#pf${u})" stroke="${INK}" stroke-width="3"/>
  <path d="M86 62q14-6 28 0M90 70q10-4 20 0" fill="none" stroke="#c89c79" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M100 98q-26 0-30 18-2 18 30 22 32-4 30-22-4-18-30-18z" fill="url(#pm${u})"/>
  <path d="M100 100q-20 0-23 14" fill="none" stroke="#fff" stroke-width="2" opacity=".25" stroke-linecap="round"/>
  ${sleeping ? eyesClosed : eyesOpen}
  <path d="M90 107q10-6 20 0 2 7-10 10-12-3-10-10z" fill="#2a1820"/><ellipse cx="96" cy="106" rx="3" ry="1.6" fill="#fff" opacity=".6"/>
  <path d="M100 117v5m-10 2q5 6 10 1 5 5 10-1" fill="none" stroke="#f3dccb" stroke-width="2.5" stroke-linecap="round"/>
  ${sleeping ? '' : `<path class="m-tongue" d="M96 127q4 9 8 0z" fill="#ff8fae" stroke="#2a1820" stroke-width="1.5"/>`}
  <ellipse cx="60" cy="112" rx="9" ry="5.5" fill="#ff9ebb" opacity=".75"/><ellipse cx="140" cy="112" rx="9" ry="5.5" fill="#ff9ebb" opacity=".75"/>
  <path d="M68 70q-4-10 4-16" fill="none" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>
  ${pose === 'hola' || pose === 'corazon' ? `<g class="m-bow"><path d="M136 56l-14-10q-4 10 2 16zm0 0 16-6q2 11-7 14z" fill="#9cc9ec" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="136" cy="56" r="4.5" fill="#9cc9ec" stroke="${INK}" stroke-width="2.5"/></g>` : ''}
 </g>
 ${extraFront}
 </svg>`;
}

function defsPol(u) {
 return `<defs>
 <radialGradient id="cb${u}" cx="42%" cy="32%" r="78%"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffe680"/><stop offset=".85" stop-color="#ffcf4a"/><stop offset="1" stop-color="#f5b52e"/></radialGradient>
 <linearGradient id="cw${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#f7bd38"/></linearGradient>
 <linearGradient id="ck${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb066"/><stop offset="1" stop-color="#f2853a"/></linearGradient>
 <radialGradient id="ceye${u}" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#6b4a55"/><stop offset=".6" stop-color="#2f1b26"/><stop offset="1" stop-color="#1c0f17"/></radialGradient>
 <linearGradient id="cr${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb3cb"/><stop offset="1" stop-color="#f27ea2"/></linearGradient>
 </defs>`;
}

function pollita(pose = 'pipa') {
 const u = ++uid;
 const pipa = pose === 'pipa' || pose === 'fiesta' || pose === 'lee';
 let front = '', back = '', wingR = `<g class="m-wingR" style="transform-origin:150px 120px"><path d="M150 112q24 4 30 26-4 12-16 8 6 8-4 12-14-2-20-18z" fill="url(#cw${u})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M156 126q10 4 14 12m-18-2q8 4 10 12" fill="none" stroke="#e8a21e" stroke-width="2" stroke-linecap="round"/></g>`;
 if (pose === 'hola' || pose === 'pipa' || pose === 'fiesta') {
  wingR = `<g class="m-wave" style="transform-origin:150px 118px"><path d="M150 116q20-20 22-46 8-8 14 0 4 10-4 14 8 4 2 12-4 6-10 4-6 20-20 26z" fill="url(#cw${u})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M164 84q4 8 0 18m10-10q-2 6-4 10" fill="none" stroke="#e8a21e" stroke-width="2" stroke-linecap="round"/></g>`;
 }
 if (pose === 'chef') {
  front += `<g><path d="M64 46q-18-6-12-24 8-12 24-6 6-16 26-14 20-2 26 14 16-6 24 6 6 18-12 24z" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="64" y="42" width="72" height="13" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/></g>`;
 }
 if (pose === 'foto') {
  front += `<g><rect x="64" y="142" width="72" height="46" rx="10" fill="#dccbf0" stroke="${INK}" stroke-width="3"/><circle cx="100" cy="165" r="14" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="100" cy="165" r="8" fill="${INK}"/><circle cx="96.5" cy="161.5" r="2.6" fill="#fff"/><rect x="72" y="136" width="18" height="9" rx="3" fill="#ff9fbd" stroke="${INK}" stroke-width="2.5"/></g>`;
 }
 if (pose === 'lee') {
  front += `<g><path d="M58 150q20-8 42 2 22-10 42-2v40q-20-8-42 2-22-10-42-2z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M100 152v40" stroke="${INK}" stroke-width="2.5"/><path d="M66 162q14-4 26 2m-26 8q14-4 26 2m16-12q12-6 26-2m-26 10q12-6 26-2" stroke="#f4a7bf" stroke-width="2.5" stroke-linecap="round" fill="none"/></g>`;
 }
 if (pose === 'fiesta') {
  back += `<g class="m-float"><path d="M84 28 100-6l16 34z" fill="#9cc9ec" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="-6" r="6" fill="#ff9fbd" stroke="${INK}" stroke-width="2.5"/><path d="M90 16h20M94 6h12" stroke="#fff" stroke-width="3"/></g>`;
 }
 const apron = pipa ? `<path d="M74 132q26 10 52 0l6 46q-32 14-64 0z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M74 132q26 10 52 0" fill="none" stroke="#f48fb1" stroke-width="4"/><path d="M90 152h20v14H90z" fill="#fcd5e1" stroke="${INK}" stroke-width="2"/><path d="M100 160s-3-2-3-4a1.6 1.6 0 0 1 3-.5 1.6 1.6 0 0 1 3 .5c0 2-3 4-3 4z" fill="#f48fb1"/>` : '';
 const bow = pipa ? `<g class="m-bow" style="transform-origin:100px 36px"><path d="M100 36 78 22q-8 14 0 26zm0 0 22-14q8 14 0 26z" fill="url(#cr${u})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M84 28q-2 8 0 14" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/><circle cx="100" cy="36" r="6.5" fill="url(#cr${u})" stroke="${INK}" stroke-width="3"/></g>` : `<g class="m-tuft" style="transform-origin:100px 40px"><path d="M100 42q-8-22 4-30 2 14-4 30zm0 0q2-20 18-22-6 14-18 22zm0 0q-6-16-20-14 8 10 20 14z" fill="url(#cw${u})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
 return `<svg class="mascot pol" viewBox="0 0 200 220" role="img" aria-label="${pipa ? 'Pipa, la pollita' : 'Pollita'}">${defsPol(u)}
 <ellipse cx="100" cy="210" rx="56" ry="7" fill="${INK}" opacity=".12"/>
 ${back}
 <g class="m-feet"><path d="M80 194l-4 12m4-12 4 12m-4-12-12 8" stroke="url(#ck${u})" stroke-width="6" stroke-linecap="round"/><path d="M120 194l-4 12m4-12 4 12m-4-12 12 8" stroke="url(#ck${u})" stroke-width="6" stroke-linecap="round"/><path d="M80 194l-4 12m4-12 4 12m-4-12-12 8M120 194l-4 12m4-12 4 12m-4-12 12 8" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" opacity=".4"/></g>
 <path class="m-body" d="M100 34q52 0 62 66 8 64-18 88-18 14-44 14t-44-14q-26-24-18-88 10-66 62-66z" fill="url(#cb${u})" stroke="${INK}" stroke-width="3"/>
 <path d="M70 160q30 22 60 0" fill="none" stroke="#f5b52e" stroke-width="2.5" opacity=".6" stroke-linecap="round"/>
 <path d="M78 176q-8-6-6-14m50 14q8-6 6-14" fill="none" stroke="#e8a21e" stroke-width="2" opacity=".6" stroke-linecap="round"/>
 ${apron}
 <g class="m-wingL" style="transform-origin:50px 120px"><path d="M50 112q-24 4-30 26 4 12 16 8-6 8 4 12 14-2 20-18z" fill="url(#cw${u})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M44 126q-10 4-14 12m18-2q-8 4-10 12" fill="none" stroke="#e8a21e" stroke-width="2" stroke-linecap="round"/></g>
 ${wingR}
 <path d="M72 58q-10 14-8 30" fill="none" stroke="#fff" stroke-width="5" opacity=".65" stroke-linecap="round"/>
 ${bow}
 <g class="m-eyes"><ellipse cx="80" cy="90" rx="11" ry="12.5" fill="url(#ceye${u})"/><ellipse cx="120" cy="90" rx="11" ry="12.5" fill="url(#ceye${u})"/><circle cx="84" cy="85" r="4" fill="#fff"/><circle cx="124" cy="85" r="4" fill="#fff"/><circle cx="76.5" cy="95" r="1.8" fill="#fff" opacity=".8"/><circle cx="116.5" cy="95" r="1.8" fill="#fff" opacity=".8"/>
 <path d="M68 80q-2-6 4-8m60 8q2-6-4-8" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/></g>
 <g class="m-beak"><path d="M88 104q12-6 24 0l-12 9z" fill="url(#ck${u})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M90 108q10 10 20 0" fill="#f2853a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M93 104.5q5-2 9-1" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/></g>
 <ellipse cx="62" cy="106" rx="9" ry="5.5" fill="#ff9ebb" opacity=".8"/><ellipse cx="138" cy="106" rx="9" ry="5.5" fill="#ff9ebb" opacity=".8"/>
 ${pipa ? `<path class="m-spark" d="M160 52l3-8 3 8 8 3-8 3-3 8-3-8-8-3z" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` : ''}
 ${front}
 </svg>`;
}

/* Gesto continuo: parpadeo, orejas, ala que saluda, cola. Usa GSAP si está. */
function animate(root, reduce) {
 if (!window.gsap || reduce) return;
 root.querySelectorAll('.mascot').forEach(m => {
  if (m.dataset.anim) return; m.dataset.anim = 1;
  const q = s => m.querySelectorAll(s);
  const eyes = q('.m-eyes');
  if (eyes.length) gsap.timeline({repeat:-1,repeatDelay:2+Math.random()*3}).to(eyes,{scaleY:.1,transformOrigin:'50% 50%',duration:.08}).to(eyes,{scaleY:1,duration:.12});
  q('.m-wave').forEach(w => gsap.to(w,{rotate:-14,duration:.5,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-earL').forEach(e => gsap.to(e,{rotate:-8,duration:.35,yoyo:true,repeat:-1,repeatDelay:2.5,ease:'sine.inOut'}));
  q('.m-earR').forEach(e => gsap.to(e,{rotate:8,duration:.35,yoyo:true,repeat:-1,repeatDelay:3.1,ease:'sine.inOut'}));
  q('.m-tail').forEach(e => gsap.to(e,{rotate:25,duration:.18,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-wingL').forEach(e => gsap.to(e,{rotate:10,duration:.6,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-wingR').forEach(e => gsap.to(e,{rotate:-10,duration:.6,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-bow,.m-tuft').forEach(e => gsap.to(e,{rotate:6,duration:1.2,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-float').forEach(e => gsap.to(e,{y:-6,duration:1.3,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-lift,.m-lift2,.m-bar').forEach(e => gsap.to(e,{y:-10,duration:.9,yoyo:true,repeat:-1,ease:'power1.inOut'}));
  q('.m-zz').forEach(e => gsap.fromTo(e,{opacity:0,y:8},{opacity:1,y:-6,duration:2,repeat:-1,ease:'sine.out'}));
  q('.m-spark').forEach(e => gsap.to(e,{rotate:90,scale:1.3,transformOrigin:'50% 50%',duration:1,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-head').forEach(e => gsap.to(e,{rotate:3,transformOrigin:'50% 80%',duration:1.8,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-body').forEach(e => gsap.to(e,{scaleY:1.025,scaleX:.985,transformOrigin:'50% 100%',duration:1.1,yoyo:true,repeat:-1,ease:'sine.inOut'}));
  q('.m-tongue').forEach(e => gsap.to(e,{scaleY:1.35,transformOrigin:'50% 0%',duration:.4,yoyo:true,repeat:-1,repeatDelay:1.5}));
 });
}
return {pibble, pollita, animate};
})();
