// Semua gerakan. Masa dalam saat, ikut suara versi B.
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const q = (n, s) => s.split(',').map(x => `#s${n} ${x.trim()}`).join(',');
const START = [0, 0, 5.72, 10.02, 13.7, 18.3, 23.8, 27.58, 31.8, 37.25], END = 42.5;

// --- pembantu
const dOf = (p, curve) => curve ? `M${p[0]} Q${p[1]} ${p[2]}` : `M${p.join(' L')}`;
function pose(n, cls, p, t, d = .35, ease = 'power2.inOut', curve = false) {
  const [x, y] = p[2].split(' ').map(Number);
  tl.to(q(n, `.${cls} > path`), { attr: { d: dOf(p, curve) }, duration: d, ease }, t);
  tl.to(q(n, `.${cls} > .hand`), { x, y, duration: d, ease }, t);
}
const look = (n, x, y, t, d = .18) => tl.to(q(n, '.pup'), { x: x * (n > 3 && n < 7 ? 11 : 7), y: y * 9, duration: d, ease: 'power2.out' }, t);
const mouth = (n, m, t) => { tl.set(q(n, '.m'), { opacity: 0 }, t); tl.set(q(n, `.m-${m}`), { opacity: 1 }, t); };
const blink = (n, t, oy = -8) => tl.to(q(n, '.eyes'), { scaleY: .08, svgOrigin: `0 ${oy}`, duration: .06, ease: 'none' }, t).to(q(n, '.eyes'), { scaleY: 1, svgOrigin: `0 ${oy}`, duration: .09, ease: 'none' }, t + .07);
const head = (n, r, y, t, d = .35, ease = 'sine.inOut') => tl.to(q(n, '.head'), { rotation: r, y, svgOrigin: '6 -215', duration: d, ease }, t);
const pop = (n, s, t, k = 1.12, o = '50% 100%') => tl.to(q(n, s), { scale: k, transformOrigin: o, duration: .16, ease: 'power2.out' }, t).to(q(n, s), { scale: 1, transformOrigin: o, duration: .4, ease: 'back.out(2.5)' }, t + .16);
const eyesB = (n, k, t) => { tl.set(q(n, '.eyes'), { opacity: 0 }, t); tl.set(q(n, `.${k}`), { opacity: 1 }, t); };
const hop = (n, t, h = 34, d = .34) => tl.to(q(n, '.bb'), { y: -h, duration: d / 2, ease: 'power2.out' }, t).to(q(n, '.bb'), { y: 0, duration: d / 2, ease: 'power2.in' }, t + d / 2);
function walk(n, t0, t1, step = .17, a = 24) {
  let k = 1;
  for (let t = t0; t < t1 - .01; t += step, k = -k) {
    tl.to(q(n, '.l0'), { rotation: a * k, svgOrigin: '-42 -112', duration: step, ease: 'sine.inOut' }, t);
    tl.to(q(n, '.l1'), { rotation: -a * k, svgOrigin: '42 -112', duration: step, ease: 'sine.inOut' }, t);
    tl.to(q(n, '.bb'), { y: -11, duration: step / 2, ease: 'sine.out' }, t).to(q(n, '.bb'), { y: 0, duration: step / 2, ease: 'sine.in' }, t + step / 2);
  }
  tl.to(q(n, '.l0'), { rotation: 0, svgOrigin: '-42 -112', duration: .14 }, t1); tl.to(q(n, '.l1'), { rotation: 0, svgOrigin: '42 -112', duration: .14 }, t1);
}

// --- pertukaran babak
[[2, 'x'], [3, 'x'], [5, 'x'], [6, 'x'], [7, 'x'], [8, 'x'], [9, 'y']].forEach(([n, ax]) => tl.fromTo(`#s${n}`, { [ax]: ax === 'x' ? 1080 : 1920 }, { [ax]: 0, duration: .38, ease: 'power3.out' }, START[n]));
tl.fromTo('#s4', { clipPath: 'circle(0px at 350px 620px)' }, { clipPath: 'circle(1600px at 350px 620px)', duration: .45, ease: 'power2.in' }, START[4]);

// --- subtitle: muncul lembut
document.querySelectorAll('.sub').forEach((el, i) => { const t = +el.dataset.start; if (i) tl.fromTo(`#${el.id} .sl`, { scale: .86, y: 14 }, { scale: 1, y: 0, duration: .2, ease: 'back.out(2)' }, t); });

// 1 — kalendar terkoyak
look(1, .9, .5, 0, .01);
for (let i = 0; i < 7; i++) pose(1, 'af', ['-52 -168', '-116 -236', i % 2 ? '-72 -330' : '-64 -346'], .15 + i * .2, .2, 'sine.inOut');
head(1, 5, 0, .5, .5); blink(1, 1.5); look(1, 1, .7, 1.7); head(1, -2, 3, 1.9, .6);
look(1, .9, -.7, 3.1); head(1, 3, 0, 3.1);
[[3.3, 0, 'p1', 311, -790, -14], [4.35, 1, 'p2', -13, -792, 12]].forEach(([t, i, p, x, y, r]) => {
  tl.set(q(1, `.y${i}`), { opacity: 0 }, t); tl.set(q(1, `.y${i + 1}`), { opacity: 1 }, t); tl.set(q(1, `.${p}`), { opacity: 1 }, t);
  tl.fromTo(q(1, `.${p}`), { y, scale: 1.25, transformOrigin: '50% 50%' }, { y: 0, scale: 1, duration: .85, ease: 'power1.in' }, t);
  tl.fromTo(q(1, `.${p}`), { x, rotation: r }, { x: x * .55 + (i ? 46 : -30), rotation: -r, duration: .42, ease: 'sine.inOut' }, t).to(q(1, `.${p}`), { x: 0, rotation: 0, duration: .43, ease: 'sine.inOut' }, t + .42);
});
mouth(1, 'shock', 4.45); blink(1, 4.3); tl.to(q(1, '.brows'), { y: -8, duration: .15 }, 4.45);
pose(1, 'af', ['-52 -168', '-116 -236', '-72 -330'], 1.6, .25);

// 2 — tangan capai telefon
// telefon: .phone = kedudukan, .pr = putaran (dihujung meja ia terbaring)
const phoneTo = (n, lying, t, d, ease) => { tl.to(q(n, '.phone'), lying ? { x: 142, y: -94, duration: d, ease } : { x: 112, y: -186, duration: d, ease }, t); tl.to(q(n, '.pr'), { rotation: lying ? 90 : 10, scaleY: 1, scaleX: lying ? .24 : 1, transformOrigin: '50% 50%', duration: d, ease }, t); };
phoneTo(2, true, 0, .01, 'none'); look(2, 1, .4, 0, .01);
pop(2, '.list', 6.7, 1.07, '50% 0%'); look(2, .9, -.4, 6.55); blink(2, 7.15);
look(2, .7, 1, 7.4); head(2, 5, 4, 7.45);
pose(2, 'af', ['-46 -160', '6 -74', '136 -112'], 7.6, .38);
pose(2, 'af', ['-46 -160', '-20 -62', '96 -140'], 8.2, .45, 'back.out(1.4)');
phoneTo(2, false, 8.2, .45, 'back.out(1.4)');
mouth(2, 'smile', 7.9); mouth(2, 'grin', 8.55); head(2, 7, 4, 8.5);
for (let t = 8.8; t < 10.1; t += .32) tl.to(q(2, '.af > .hand'), { y: -152, duration: .13 }, t).to(q(2, '.af > .hand'), { y: -140, duration: .19 }, t + .13);

// 3 — masa berlalu, malam
phoneTo(3, false, 0, .01, 'none'); look(3, .7, 1, 0, .01); tl.set(q(3, '.brows'), { y: 6 }, 0);
tl.fromTo(q(3, '.mh'), { rotation: 60, svgOrigin: '0 0' }, { rotation: 60 + 360 * 9, svgOrigin: '0 0', duration: 1.65, ease: 'power2.inOut' }, 10.05);
tl.fromTo(q(3, '.hh'), { rotation: 65, svgOrigin: '0 0' }, { rotation: 335, svgOrigin: '0 0', duration: 1.65, ease: 'power2.inOut' }, 10.05);
tl.to(q(3, '.arc'), { opacity: 0, duration: .25 }, 11.6);
tl.to(q(3, '.day'), { opacity: 0, duration: 1, ease: 'sine.inOut' }, 10.5); tl.set(q(3, '.glow'), { opacity: .6 }, 11.35);
look(3, .9, -.7, 11.4); blink(3, 11.3);
phoneTo(3, true, 11.42, .28, 'power2.in');
pose(3, 'af', ['-54 -170', '-6 -74', '130 -112'], 11.42, .28, 'power2.in');
mouth(3, 'shock', 11.6); tl.to(q(3, '.brows'), { y: -6, duration: .15 }, 11.6);
pose(3, 'af', ['-54 -170', '-116 -214', '-76 -282'], 11.74, .3, 'back.out(1.6)'); pose(3, 'ab', ['56 -170', '130 -212', '92 -280'], 11.7, .3, 'back.out(1.6)');
head(3, 0, -6, 11.7, .2, 'back.out(3)'); look(3, 1, .5, 12.15); pop(3, '.list', 12.65, 1.07, '50% 0%'); blink(3, 12.55);
for (let t = 10.1; t < 14; t += .5) tl.set(q(3, '.cur'), { opacity: 0 }, t).set(q(3, '.cur'), { opacity: 1 }, t + .25);
for (let t = 12.2; t < 14; t += .24) tl.to(q(3, '.head'), { rotation: 2, svgOrigin: '6 -215', duration: .12, ease: 'sine.inOut' }, t).to(q(3, '.head'), { rotation: -2, svgOrigin: '6 -215', duration: .12, ease: 'sine.inOut' }, t + .12);

// 4 — Otak masuk pentas
tl.set(q(4, '.gift'), { scale: 0, transformOrigin: '50% 100%' }, 0);
tl.fromTo(q(4, '.brain, .sh'), { x: -640 }, { x: 0, duration: 1.05, ease: 'power1.out' }, 13.8); walk(4, 13.8, 14.82); look(4, .8, 0, 13.8, .01);
for (let i = 0; i < 4; i++) tl.to(q(4, '.bb'), { rotation: i % 2 ? 3.5 : -3.5, svgOrigin: '0 -110', duration: .15, ease: 'sine.inOut' }, 14.95 + i * .15); tl.to(q(4, '.bb'), { rotation: 0, svgOrigin: '0 -110', duration: .15 }, 15.55);
look(4, 0, 0, 14.95); mouth(4, 'grin', 15.7);
pose(4, 'ba0', ['-138 -190', '-178 -230', '-164 -290'], 15.7, .25, 'back.out(1.6)', true);
for (let i = 0; i < 4; i++) pose(4, 'ba0', ['-138 -190', '-178 -230', i % 2 ? '-164 -290' : '-140 -300'], 15.98 + i * .16, .16, 'sine.inOut', true);
blink(4, 16.4, -6);
tl.to(q(4, '.gift'), { scale: 1, transformOrigin: '50% 100%', duration: .4, ease: 'back.out(2.4)' }, 16.85); look(4, 1, .3, 16.85);
eyesB(4, 'es', 17.1); hop(4, 17.1, 40); hop(4, 17.5, 26); pose(4, 'fa0', ['132 -180', '160 -160', '182 -196'], 17.05, .25, 'back.out(1.6)', true);

// 5 — jalan bercabang
mouth(5, 'smile', 18.3); look(5, 0, 0, 0, .01); look(5, -1, .3, 18.5); pop(5, '.now', 18.55, 1.03); pop(5, '.gift', 18.75, 1.16); mouth(5, 'grin', 19.4); pop(5, '.gift', 19.75, 1.16);
pose(5, 'ba0', ['-136 -180', '-180 -190', '-192 -170'], 18.6, .25, 'back.out(1.6)', true); hop(5, 19.6, 30); blink(5, 20.9, -6);
pose(5, 'ba0', ['-136 -180', '-176 -160', '-186 -120'], 21.1, .25, 'power2.inOut', true);
look(5, 1, -1, 21.25); mouth(5, 'think', 22.3); pop(5, '.nanti', 21.35, 1.06); pop(5, '.trophy', 21.6, 1.14); pose(5, 'fa0', ['130 -170', '176 -190', '180 -236'], 21.3, .3, 'back.out(1.6)', true);
pose(5, 'fa0', ['130 -170', '196 -150', '96 -132'], 22.4, .35, 'power2.inOut', true); tl.to(q(5, '.bb'), { rotation: 3, svgOrigin: '0 -110', duration: .4, ease: 'sine.inOut' }, 22.4);

// 6 — Otak pilih hadiah kecil
look(6, -1, .5, 0, .01); tl.set(q(6, '.gift'), { y: 30, opacity: 0 }, 0);
tl.fromTo(q(6, '.brain, .sh'), { x: 230 }, { x: 0, duration: .7, ease: 'power1.out' }, 23.85); walk(6, 23.85, 24.5, .13, 26);
pose(6, 'hg0', ['-134 -176', '-170 -130', '-150 -70'], 0, .01, 'none', true); pose(6, 'hg1', ['134 -176', '170 -130', '150 -70'], 0, .01, 'none', true);
look(6, 0, 1, 24.3); hop(6, 24.6, 30, .32);
pose(6, 'hg0', ['-134 -176', '-150 -76', '-54 -60'], 24.95, .22, 'power2.in', true); pose(6, 'hg1', ['134 -176', '150 -76', '54 -60'], 24.95, .22, 'power2.in', true);
tl.set(q(6, '.gift'), { opacity: 1 }, 25.15); tl.set(q(6, '.gift0'), { opacity: 0 }, 25.15);
tl.to(q(6, '.gift'), { y: 0, duration: .25, ease: 'back.out(2)' }, 25.15); eyesB(6, 'eh', 25.2);
for (let i = 0; i < 9; i++) tl.to(q(6, '.bb'), { rotation: i % 2 ? 3 : -3, svgOrigin: '0 -110', duration: .27, ease: 'sine.inOut' }, 25.3 + i * .27);
pop(6, '.trophy', 26.4, 1.18); pop(6, '.trophy', 27, 1.14);

// 7 — pemasa lima minit
look(7, 1, .8, 0, .01); pose(7, 'af', ['-46 -160', '40 -84', '150 -132'], 27.95, .3);
for (let i = 1; i < 6; i++) { tl.set(q(7, '.dg'), { opacity: 0 }, 28.25 + i * .13); tl.set(q(7, `.d${i}`), { opacity: 1 }, 28.25 + i * .13); }
tl.fromTo(q(7, '.timer'), { rotation: -2 }, { rotation: 2, transformOrigin: '50% 100%', duration: .06, repeat: 11, yoyo: true, ease: 'none' }, 28.25).to(q(7, '.timer'), { rotation: 0, transformOrigin: '50% 100%', duration: .06 }, 28.97);
pop(7, '.timer', 29.0, 1.1); blink(7, 29.15); mouth(7, 'smile', 29.2); look(7, .3, .1, 29.3);
head(7, 4, 5, 29.5, .22); head(7, 0, 0, 29.72, .22); head(7, 4, 5, 30.1, .22); head(7, 0, 0, 30.32, .22);
look(7, 1, .6, 30.7); mouth(7, 'grin', 31.2); pose(7, 'af', ['-46 -160', '20 -76', '104 -112'], 30.7, .35); blink(7, 31.3);

// 8 — mula tu susah, lepas tu lancar
look(8, 1, .5, 0, .01); tl.set(q(8, '.ln'), { scaleX: 0, transformOrigin: '0% 50%' }, 0); tl.set(q(8, '.tick'), { scale: 0, transformOrigin: '50% 50%' }, 0);
pose(8, 'af', ['-46 -160', '0 -76', '118 -116'], 0, .01, 'none');
[32.4, 33.2, 34.0, 34.8, 36.2].forEach((t, i) => { tl.set(q(8, '.dg'), { opacity: 0 }, t); tl.set(q(8, `.d${i + 1}`), { opacity: 1 }, t); });
blink(8, 32.6); head(8, -3, 3, 32.8, .5); pose(8, 'af', ['-46 -160', '20 -78', '176 -120'], 33.4, .5); pose(8, 'af', ['-46 -160', '6 -76', '136 -118'], 33.95, .4);
tl.to(q(8, '.n0'), { scaleX: .45, transformOrigin: '0% 50%', duration: .5, ease: 'steps(4)' }, 34.45); pose(8, 'af', ['-46 -160', '20 -78', '186 -108'], 34.35, .25); blink(8, 34.7);
mouth(8, 'calm', 34.7); mouth(8, 'grin', 35.25); tl.to(q(8, '.brows'), { y: -5, duration: .2 }, 35.2); head(8, 3, 0, 35.2);
for (let i = 0; i < 5; i++) tl.to(q(8, `.n${i}`), { scaleX: 1, transformOrigin: '0% 50%', duration: .3, ease: 'steps(5)' }, 35.15 + i * .34);
for (let t = 35.15, k = 0; t < 37.6; t += .14, k++) { tl.to(q(8, k % 2 ? '.ab > .hand' : '.af > .hand'), { y: k % 2 ? -122 : -118, duration: .06 }, t).to(q(8, k % 2 ? '.ab > .hand' : '.af > .hand'), { y: k % 2 ? -112 : -108, duration: .07 }, t + .06); }
[35.6, 36.1, 36.6].forEach((t, i) => tl.to(q(8, `.t${i}`), { scale: 1, transformOrigin: '50% 50%', duration: .28, ease: 'back.out(3)' }, t));

// 9 — CTA
for (let i = 0; i < 16; i++) {
  pose(9, 'af', ['-54 -168', '-138 -196', i % 2 ? '-166 -300' : '-130 -304'], 37.75 + i * .28, .28, 'sine.inOut');
  pose(9, 'ba1', ['134 -190', '166 -230', i % 2 ? '156 -290' : '130 -300'], 37.85 + i * .28, .28, 'sine.inOut', true);
}
hop(9, 37.7, 34); hop(9, 39.1, 24); hop(9, 41, 24); blink(9, 38.9); blink(9, 41.6); head(9, 4, 0, 38.2, .6); head(9, -3, 0, 39.5, .7); head(9, 2, 0, 40.9, .7);

tl.set({}, {}, END);
window.__timelines['main'] = tl;
