// Semua gerakan dan kamera. Masa dalam saat, ikut suara.
window.__timelines = window.__timelines || {};
gsap.defaults({ smoothOrigin: false }); // titik zoom tetap, supaya tak tersasar
const tl = gsap.timeline({ paused: true });
const q = (n, s) => s.split(',').map(x => `#s${n} ${x.trim()}`).join(',');

// --- kamera: titik (cx,cy) dibawa ke tengah skrin (540,860) pada zoom z. Lapisan jauh (k kecil) bergerak kurang.
const lerp = gsap.utils.clamp;
function cam(n, cx, cy, z, t, d = 0, ease = 'power2.inOut') {
  const X = z < 1 ? (1 - z) * 540 : lerp(1080 * (1 - z), 0, 540 - cx * z), Y = z < 1 ? (1 - z) * 1000 : lerp(1920 * (1 - z), 0, 860 - cy * z);
  document.querySelectorAll('#s' + n + ' .ly').forEach(el => { const k = +el.dataset.k, v = { attr: { transform: `translate(${(X * k).toFixed(2)} ${(Y * k).toFixed(2)}) scale(${(1 + (z - 1) * k).toFixed(4)})` } }; d ? tl.to(el, { ...v, duration: d, ease }, t) : tl.set(el, v, t); });
}
const wide = (n, t, d, ease) => cam(n, 540, 860, 1, t, d, ease);
const reveal = (n, t, d = .45) => tl.fromTo(`#s${n}`, { clipPath: 'circle(0px at 540px 860px)' }, { clipPath: 'circle(1300px at 540px 860px)', duration: d, ease: 'power2.in' }, t);
const fadeIn = (n, t, d = .2) => tl.fromTo(`#s${n}`, { opacity: 0 }, { opacity: 1, duration: d, ease: 'none' }, t);
function shake(n, t, a = 12) { tl.to(`#s${n}`, { scale: 1.03, duration: .04 }, t); [a, -a * .7, a * .4, 0].forEach((y, i) => tl.to(`#s${n}`, { y, duration: .06, ease: 'none' }, t + .04 + i * .06)); tl.to(`#s${n}`, { scale: 1, duration: .15 }, t + .28); }

// gerak + zoom pada titik (ox,oy), ditulis terus sebagai koordinat supaya tepat
const at = (ox, oy, dx, dy, k) => ({ attr: { transform: `translate(${(dx + ox * (1 - k)).toFixed(1)} ${(dy + oy * (1 - k)).toFixed(1)}) scale(${k.toFixed(2)})` } });

// --- pembantu watak
const dOf = (p, curve) => curve ? `M${p[0]} Q${p[1]} ${p[2]}` : `M${p.join(' L')}`;
function pose(n, cls, p, t, d = .35, ease = 'power2.inOut', curve = false) {
  const [x, y] = p[2].split(' ').map(Number);
  tl.to(q(n, `.${cls} > path`), { attr: { d: dOf(p, curve) }, duration: d, ease }, t); tl.to(q(n, `.${cls} > .hand`), { x, y, duration: d, ease }, t);
}
const look = (n, x, y, t, w = '', k = 7, d = .18) => tl.to(q(n, `${w} .pup`), { x: x * k, y: y * 9, duration: d, ease: 'power2.out' }, t);
const mouth = (n, m, t, w = '') => { tl.set(q(n, `${w} .m`), { opacity: 0 }, t); tl.set(q(n, `${w} .m-${m}`), { opacity: 1 }, t); };
const eyes = (n, e, t, w = '') => { tl.set(q(n, `${w} .eyes`), { opacity: 0 }, t); tl.set(q(n, `${w} .${e}`), { opacity: 1 }, t); };
const blink = (n, t, oy = -8, w = '', hold = 0) => tl.to(q(n, `${w} .eyes`), { scaleY: .08, svgOrigin: `0 ${oy}`, duration: .07, ease: 'none' }, t).to(q(n, `${w} .eyes`), { scaleY: 1, svgOrigin: `0 ${oy}`, duration: .1, ease: 'none' }, t + .08 + hold);
const head = (n, r, y, t, d = .35, w = '') => tl.to(q(n, `${w} .head`), { rotation: r, y, svgOrigin: '6 -215', duration: d, ease: 'sine.inOut' }, t);
const chead = (n, r, t, d = .3, w = '') => tl.to(q(n, `${w} .chead`), { rotation: r, svgOrigin: '0 -212', duration: d, ease: 'sine.inOut' }, t);
const pop = (n, s, t, k = 1.12, o = '50% 100%') => tl.to(q(n, s), { scale: k, transformOrigin: o, duration: .14, ease: 'power2.out' }, t).to(q(n, s), { scale: 1, transformOrigin: o, duration: .36, ease: 'back.out(2.5)' }, t + .14);
const grow = (n, s, t, o = '50% 50%', d = .4) => tl.fromTo(q(n, s), { scale: 0, transformOrigin: o }, { scale: 1, transformOrigin: o, duration: d, ease: 'back.out(1.9)' }, t);
const hop = (n, s, t, h = 30, d = .34) => tl.to(q(n, s), { y: -h, duration: d / 2, ease: 'power2.out' }, t).to(q(n, s), { y: 0, duration: d / 2, ease: 'power2.in' }, t + d / 2);
const bob = (n, s, t, cnt, h = 8, d = .3) => { for (let i = 0; i < cnt; i++) tl.to(q(n, s), { y: i % 2 ? 0 : -h, duration: d, ease: 'sine.inOut' }, t + i * d); };
const tail = (n, t, cnt, w = '') => { for (let i = 0; i < cnt; i++) tl.to(q(n, `${w} .tail`), { rotation: i % 2 ? 0 : 9, svgOrigin: '40 -112', duration: .35, ease: 'sine.inOut' }, t + i * .35); };
const AL = ['-54 -186', '-104 -150', '-92 -104'], AR = ['54 -186', '104 -150', '92 -104'], LL = ['-30 -112', '-34 -60', '-34 -20'], LR = ['30 -112', '34 -60', '34 -20'];
const wave = (n, cls, a, b, t, cnt, s = .16, curve = true) => { for (let i = 0; i < cnt; i++) pose(n, cls, i % 2 ? a : b, t + i * s, s, 'sine.inOut', curve); };

// --- subtitle (diam, tak ikut kamera)
document.querySelectorAll('.sub').forEach((el, i) => { if (i) tl.fromTo(`#${el.id} .sl`, { scale: .88, y: 12 }, { scale: 1, y: 0, duration: .2, ease: 'back.out(2)' }, +el.dataset.start); });

// 1 — rapat pada Aiman, zoom out, masuk ke skrin
cam(1, 420, 700, 2, 0); cam(1, 430, 700, 1.85, 0.02, .9, 'none'); wide(1, .92, 1.6); cam(1, 690, 797, 7, 4.55, 1.2, 'power2.in');
look(1, 1, .7, 0); mouth(1, 'smile', 0); tl.set(q(1, '.beam, .mg'), { opacity: 0 }, 0); tl.set(q(1, '.ln'), { scaleX: 0, transformOrigin: '0% 50%' }, 0);
for (let i = 0; i < 18; i++) { pose(1, i % 2 ? 'ab' : 'af', i % 2 ? ['50 -165', '124 -92', `218 ${i % 4 === 1 ? -122 : -108}`] : ['-46 -160', '20 -78', `186 ${i % 4 ? -120 : -104}`], .1 + i * .11, .11, 'none'); }
pose(1, 'ab', ['50 -165', '124 -92', '218 -112'], 2.15, .1); pose(1, 'af', ['-46 -160', '20 -78', '186 -108'], 2.15, .1);
tl.to(q(1, '.n0'), { scaleX: 1, duration: .8, ease: 'none' }, .4).to(q(1, '.n1'), { scaleX: 1, duration: .7, ease: 'none' }, 1.25); blink(1, 1.0); look(1, .3, 0, 1.6); look(1, 1, .7, 1.9);
tl.fromTo(q(1, '.beam'), { opacity: 0, scaleY: .1, svgOrigin: '700 812' }, { opacity: 1, scaleY: 1, svgOrigin: '700 812', duration: .5, ease: 'power2.out' }, 2.2);
document.querySelectorAll('#s1 .mg').forEach((el, i) => { const t = 2.35 + i * .13; const b = [[585, 640], [806, 400], [500, 330], [742, 580], [690, 300], [880, 560], [520, 520], [800, 690]][i]; const [bx, by] = b; tl.set(el, { opacity: 0 }, 0).to(el, { opacity: 1, duration: .1, ease: 'none' }, t); tl.fromTo(el, at(bx, by, 700 - bx, 790 - by, .1), { ...at(bx, by, 0, 0, 1), duration: .65, ease: 'back.out(1.3)' }, t); for (let j = 0; j < 4; j++) { const o = i % 2 ? 14 : -14, p = j % 2 ? [o, 0] : [0, o]; tl.fromTo(el, at(bx, by, 0, p[0], 1), { ...at(bx, by, 0, p[1], 1), duration: .5, ease: 'sine.inOut', immediateRender: false }, t + .7 + j * .5); } });
look(1, 1, -.8, 2.45); mouth(1, 'grin', 2.5); head(1, -4, -4, 2.45); tl.to(q(1, '.brows'), { y: -6, duration: .15 }, 2.5); blink(1, 3.7);

// 2 — ayat ditaip, kamera ikut
reveal(2, 5.3); cam(2, 440, 470, 1.4, 0); cam(2, 566, 480, 1.27, 6.3, .8, 'sine.inOut'); cam(2, 530, 720, 1.27, 7.25, .75, 'sine.inOut'); wide(2, 8.05, .7);
tl.set(q(2, '.wd, .sg'), { opacity: 0 }, 0); tl.to(q(2, '.sg'), { opacity: 1, duration: .2 }, 8.5); tl.set(q(2, '.ic'), { scale: 0, transformOrigin: '50% 50%' }, 0); tl.set(q(2, '.cur'), { x: -460, y: -420 }, 0);
[[6.5, 0, -178, -420], [6.9, 1, 170, -420], [7.42, 2, -272, -220], [7.68, 3, 36, -220], [8.06, 4, -342, 0], [8.32, 5, 0, 0]].forEach(([t, i, x, y]) => { tl.set(q(2, `.w${i}`), { opacity: 1 }, t); tl.set(q(2, '.cur'), { x, y }, t); if (i % 2) { pop(2, `.w${i}`, t, 1.14, '50% 50%'); grow(2, `.i${i}`, t + .08, '50% 50%', .35); hop(2, '.ot', t, 26); } else tl.fromTo(q(2, `.w${i}`), { y: 14 }, { y: 0, duration: .15 }, t); });
for (let i = 0; i < 4; i++) tl.set(q(2, '.cur'), { opacity: i % 2 }, 5.4 + i * .27); tl.set(q(2, '.cur'), { opacity: 1 }, 6.48);
look(2, -.7, -1, 0, '', 11); look(2, .1, -1, 6.9, '', 11); look(2, -.3, -1, 7.7, '', 11); look(2, -.2, -.9, 8.3, '', 11); blink(2, 6.2, -6);
// halaman mengecil jadi kad pertama
tl.to('#s2', { scale: .2, x: 290 - 540, y: 500 - 960, borderRadius: 60, duration: .5, ease: 'power2.inOut' }, 9.1).to('#s2', { opacity: 0, duration: .14, ease: 'none' }, 9.5);

// 3 — tiga kad
cam(3, 400, 540, 1.45, 0); cam(3, 560, 540, 1.45, 10.2, .9, 'sine.inOut'); cam(3, 660, 600, 1.3, 11.15, .7, 'sine.inOut'); wide(3, 11.9, 1); cam(3, 290, 545, 4.6, 13.55, .7, 'power2.in');
tl.set(q(3, '.c1'), { opacity: 0 }, 0); tl.set(q(3, '.c1'), { opacity: 1 }, 9.5); pop(3, '.c1', 9.55, 1.1, '50% 0%'); tl.set(q(3, '.c2, .c3'), { opacity: 0 }, 0);
[['.c2', 10.55], ['.c3', 11.45]].forEach(([s, t]) => { tl.set(q(3, s), { opacity: 1 }, t); tl.fromTo(q(3, s), { scale: 1.7, y: 160, rotation: 14, transformOrigin: '50% 0%' }, { scale: 1, y: 0, rotation: 0, transformOrigin: '50% 0%', duration: .4, ease: 'power2.in' }, t); });
pose(3, 'fa0', ['130 -200', '188 -170', '168 -124'], 0, .01, 'none', true); pose(3, 'fa0', ['130 -200', '196 -280', '142 -474'], 11.45, .4, 'power2.inOut', true); pose(3, 'fa0', ['130 -200', '196 -240', '176 -330'], 12.6, .4, 'back.out(1.6)', true);
look(3, -.8, -1, 0, '', 11); look(3, -.2, -1, 10.55, '', 11); look(3, .7, -1, 11.4, '', 11); look(3, .1, 0, 12.2, '', 11); blink(3, 12.7, -6); hop(3, '.bb', 10.95, 24); hop(3, '.bb', 12.35, 30); hop(3, '.bb', 13.3, 30);
[1, 2, 3].forEach(i => pop(3, `.c${i}`, 12.35 + i * .2, 1.08, '50% 0%'));

// 4 — watak dilukis, kamera turun
fadeIn(4, 14.05, .2); cam(4, 520, 560, 1.75, 0); cam(4, 470, 640, 1.4, 14.1, .9, 'power2.out'); cam(4, 636, 560, 1.85, 15.6, .8); cam(4, 636, 850, 1.85, 16.75, 1.9, 'sine.inOut'); wide(4, 18.75, .75); cam(4, 636, 513, 2.6, 19.62, .55, 'power2.in');
tl.set(q(4, '.gd'), { opacity: 0 }, 0); tl.set(q(4, '.sk .chead, .sk .cbody, .sk .cal, .sk .car, .sk .cll, .sk .clr, .sk .tail'), { opacity: 0 }, 0); tl.set(q(4, '.wr'), { attr: { height: 0 } }, 0); tl.set(q(4, '.ln'), { y: -432, opacity: 0 }, 0);
tl.to(q(4, '.gd'), { opacity: 1, duration: .9, ease: 'none' }, 14.6).to(q(4, '.gd'), { opacity: 0, duration: .4 }, 18.5);
[['.chead', 16.4, '0 -280'], ['.cbody', 17.18, '0 -150'], ['.tail', 17.4, '40 -112'], ['.cal', 17.82, '-54 -186'], ['.car', 17.95, '54 -186'], ['.cll', 18.36, '-30 -112'], ['.clr', 18.48, '30 -112']].forEach(([s, t, o]) => tl.fromTo(q(4, '.sk ' + s), { opacity: 0, scale: .7, svgOrigin: o }, { opacity: 1, scale: 1, svgOrigin: o, duration: .3, ease: 'back.out(2)' }, t));
const pen = (dx, dy, t, d) => { pose(4, 'af', ['50 -165', `${112 + dx / 2} ${-104 + dy / 2}`, `${184 + dx} ${-172 + dy}`], t, d, 'sine.inOut'); tl.to(q(4, '.pen'), { x: dx, y: dy, duration: d, ease: 'sine.inOut' }, t); };
[[10, -70], [24, -96], [4, -56], [20, -84], [8, -40], [22, -66]].forEach(([x, y], i) => pen(x, y, 14.4 + i * .28, .28)); for (let i = 0; i < 9; i++) pen(i % 2 ? 0 : 18, -80 + i * 11, 16.1 + i * .28, .28);
look(4, 1, -.6, 0, '.ai'); look(4, 1, .2, 17.2, '.ai'); pen(0, 0, 18.65, .3); mouth(4, 'grin', 19.05, '.ai'); blink(4, 19.35, -8, '.ai'); blink(4, 14.9, -8, '.ai');
tl.set(q(4, '.ln'), { opacity: 1 }, 18.9).to(q(4, '.ln'), { y: 228, duration: .55, ease: 'sine.inOut' }, 18.9).to(q(4, '.wr'), { attr: { height: 660 }, duration: .55, ease: 'sine.inOut' }, 18.9).set(q(4, '.ln'), { opacity: 0 }, 19.45);

// 5 — berkelip, melambai, melompat
fadeIn(5, 20.15, .15); cam(5, 515, 795, 2.6, 0); cam(5, 515, 720, 1.3, 20.35, .95); cam(5, 515, 805, 2.2, 21.75, .65); wide(5, 23.0, .5);
tl.set(q(5, '.jmp'), { y: 102 }, 0); tl.set(q(5, '.mv'), { opacity: 0 }, 0); tl.set(q(5, '.dm rect'), { attr: { fill: '#FFFFFF' } }, 0); tl.set(q(5, '.pg'), { scaleX: 0, svgOrigin: '210 382' }, 0); tl.set(q(5, '.ph'), { x: -490 }, 0);
eyes(5, 'eo', 0); pose(5, 'cal', AL, 0, .01, 'none', true); pose(5, 'car', AR, 0, .01, 'none', true); pose(5, 'cll', LL, 0, .01, 'none'); pose(5, 'clr', LR, 0, .01, 'none');
const play = (x, t, d) => { tl.to(q(5, '.ph'), { x: x - 700, duration: d, ease: 'none' }, t); tl.to(q(5, '.pg'), { scaleX: (x - 210) / 490, svgOrigin: '210 382', duration: d, ease: 'none' }, t); };
play(270, 21.3, 1.32); play(480, 22.62, .76); play(700, 23.38, 1.0); [[0, 22.62], [1, 23.36], [2, 24.36]].forEach(([i, t]) => tl.set(q(5, `.d${i} rect`), { attr: { fill: '#FFC94A' } }, t));
look(5, -.8, 0, 20.6, '', 8); look(5, .8, 0, 21.05, '', 8); look(5, 0, 0, 21.5, '', 8); chead(5, -5, 20.6); chead(5, 5, 21.05); chead(5, 0, 21.5); tail(5, 20.6, 10);
blink(5, 22.6, -4, '', .1); blink(5, 22.92, -4);
const WR = ['54 -186', '118 -200', '142 -262'], WR2 = ['54 -186', '112 -206', '100 -276']; pose(5, 'car', WR, 23.12, .2, 'power2.out', true); wave(5, 'car', WR, WR2, 23.32, 4, .13); chead(5, 6, 23.2);
tl.to(q(5, '.jmp'), { y: 102, scaleY: .9, scaleX: 1.05, svgOrigin: '515 1116', duration: .16 }, 23.95); chead(5, 0, 23.95, .15);
tl.to(q(5, '.jmp'), { y: 0, scaleY: 1.03, scaleX: .98, svgOrigin: '515 1116', duration: .3, ease: 'power2.out' }, 24.16).to(q(5, '.jmp'), { y: 102, scaleY: 1, scaleX: 1, svgOrigin: '515 1116', duration: .26, ease: 'power2.in' }, 24.54);
pose(5, 'cal', ['-54 -186', '-116 -220', '-112 -290'], 24.14, .2, 'power2.out', true); pose(5, 'car', ['54 -186', '116 -220', '112 -290'], 24.14, .2, 'power2.out', true); pose(5, 'cll', ['-30 -112', '-64 -84', '-52 -36'], 24.18, .16); pose(5, 'clr', ['30 -112', '64 -84', '52 -36'], 24.18, .16); eyes(5, 'eh', 24.2);
tl.to(q(5, '.mv'), { opacity: 1, duration: .1 }, 24.25).to(q(5, '.mv'), { opacity: 0, duration: .15 }, 24.6); tl.to(q(5, '.shd'), { scale: 1.35, transformOrigin: '50% 50%', duration: .01 }, 0).to(q(5, '.shd'), { scale: .9, transformOrigin: '50% 50%', duration: .3 }, 24.16).to(q(5, '.shd'), { scale: 1.35, transformOrigin: '50% 50%', duration: .26 }, 24.54);
pose(5, 'cll', LL, 24.66, .12); pose(5, 'clr', LR, 24.66, .12); shake(5, 24.79, 14);

// 6 — kamera naik; latar, suara, muzik
tl.to('#s5', { y: 1920, duration: .5, ease: 'power2.inOut' }, 25.02).fromTo('#s6', { y: -1920 }, { y: 0, duration: .5, ease: 'power2.inOut' }, 25.02);
cam(6, 520, 560, 1.3, 0); wide(6, 25.75, 1.35); cam(6, 520, 560, 3.4, 28.3, .7, 'power2.in');
tl.set(q(6, '.lr'), { attr: { height: 10 } }, 0).to(q(6, '.lr'), { attr: { height: 760 }, duration: .6, ease: 'bounce.out' }, 25.55); tl.set(q(6, '.bar'), { y: -750 }, 0).to(q(6, '.bar'), { y: 0, duration: .6, ease: 'bounce.out' }, 25.55);
tl.fromTo(q(6, '.mic'), { x: -420 }, { x: 0, duration: .4, ease: 'back.out(1.3)' }, 26.05); tl.fromTo(q(6, '.spk'), { x: 480 }, { x: 0, duration: .4, ease: 'back.out(1.3)' }, 26.6);
[0, 1, 2].forEach(i => { grow(6, `.n${i}`, 26.9 + i * .16, '30% 100%'); bob(6, `.n${i}`, 27.4 + i * .1, 5, 22, .28); }); for (let i = 0; i < 7; i++) pop(6, '.cone', 26.95 + i * .28, 1.14, '50% 50%');
pose(6, 'cal', AL, 0, .01, 'none', true); pose(6, 'car', AR, 0, .01, 'none', true); look(6, 0, -1, 0, '', 8); look(6, -1, 0, 26.05, '', 8); look(6, 1, .2, 26.65, '', 8); look(6, .1, -.2, 27.4, '', 8); blink(6, 26.45, -4); mouth(6, 'wow', 25.6); mouth(6, 'grin', 26.6);
[0, 1, 2, 3, 4].forEach(i => { const t = 27.05 + i * .32; pose(6, i % 2 ? 'cal' : 'car', i % 2 ? ['-54 -186', '-116 -190', '-134 -240'] : ['54 -186', '116 -190', '134 -240'], t, .28, 'sine.inOut', true); chead(6, i % 2 ? -6 : 6, t); hop(6, '.jmp', t, 22, .3); }); tail(6, 25.6, 9);

// 7 — kejar roket
fadeIn(7, 28.78, .18); cam(7, 400, 1000, 1.7, 0); wide(7, 29.0, 1.3); cam(7, 775, 420, 5.2, 30.65, .8, 'power2.in');
[[28.75, 1.1, [-760, 420, 1], [0, 0, 1], 'power2.out'], [29.85, .28, [0, 0, 1], [14, -16, 1], 'sine.inOut'], [30.13, .28, [14, -16, 1], [-8, 8, 1], 'sine.inOut'], [30.41, .27, [-8, 8, 1], [0, 0, 1], 'sine.inOut'], [30.68, .6, [0, 0, 1], [285, -430, .1], 'power1.in']].forEach(([t, d, a, b, ease], i) => tl.fromTo(q(7, '.ro'), at(490, 850, ...a), { ...at(490, 850, ...b), duration: d, ease, immediateRender: !i }, t)); tl.set(q(7, '.ro'), { opacity: 0 }, 31.4);
tl.fromTo(q(7, '.dr0'), { x: 60, y: -40 }, { x: -60, y: 50, duration: 3.2, ease: 'none' }, 28.7); tl.fromTo(q(7, '.dr1'), { x: 90, y: -60 }, { x: -60, y: 50, duration: 3.2, ease: 'none' }, 28.7);
for (let i = 0; i < 18; i++) tl.to(q(7, '.flame'), { scaleY: i % 2 ? 1 : 1.35, svgOrigin: '0 -40', duration: .1, ease: 'none' }, 28.8 + i * .1); for (let i = 0; i < 10; i++) tl.to(q(7, '.sp'), { opacity: i % 2 ? 1 : .35, duration: .16, ease: 'none' }, 28.8 + i * .16);
look(7, .9, -.4, 0, '', 8); blink(7, 29.7, -4); pose(7, 'cal', ['-54 -186', '-120 -190', '-142 -238'], 29.3, .2, 'sine.inOut', true); wave(7, 'cal', ['-54 -186', '-116 -210', '-124 -270'], ['-54 -186', '-120 -190', '-142 -238'], 29.5, 6);

// 8 — mendarat di bulan
reveal(8, 31.3, .35); cam(8, 640, 800, 1.55, 0); wide(8, 31.95, .85); tl.fromTo(q(8, '.ro'), { y: -1150 }, { y: 0, duration: .85, ease: 'power2.out' }, 31.35);
for (let i = 0; i < 8; i++) tl.to(q(8, '.flame'), { scaleY: i % 2 ? 1 : 1.35, svgOrigin: '0 -40', duration: .1, ease: 'none' }, 31.35 + i * .1); tl.to(q(8, '.flame'), { scaleY: 0, opacity: 0, svgOrigin: '0 -40', duration: .12 }, 32.12);
document.querySelectorAll('#s8 .dust').forEach(el => { const d = +el.dataset.d, i = +el.dataset.i; tl.set(el, { opacity: 1 }, 32.0).fromTo(el, { x: 0, scale: .3, transformOrigin: '50% 100%' }, { x: d * (110 + i * 60), scale: 1.2, transformOrigin: '50% 100%', duration: .5, ease: 'power2.out' }, 32.0).to(el, { opacity: 0, duration: .3 }, 32.35); }); shake(8, 32.18, 12);
tl.set(q(8, '.jmp, .shd'), { opacity: 0 }, 0).set(q(8, '.jmp, .shd'), { opacity: 1 }, 32.3); const cj = (dx, dy, k) => ({ attr: { transform: `translate(${(dx + 350 * (1 - k)).toFixed(1)} ${(dy + 1224 * (1 - k)).toFixed(1)}) scale(${k.toFixed(2)})` } });
tl.fromTo(q(8, '.jmp'), cj(365, -290, .35), { ...cj(225, -370, .62), duration: .18, ease: 'power1.out' }, 32.3).fromTo(q(8, '.jmp'), cj(225, -370, .62), { ...cj(0, 0, 1), duration: .28, ease: 'power1.in', immediateRender: false }, 32.48); tl.fromTo(q(8, '.shd'), { x: 365 }, { x: 0, duration: .42, ease: 'none' }, 32.3);
wave(8, 'cal', ['-54 -186', '-112 -200', '-130 -262'], ['-54 -186', '-108 -206', '-92 -282'], 32.72, 7, .15); chead(8, -5, 32.75); look(8, 0, 0, 0, '', 8); blink(8, 33.0, -4);

// 9 — angkasa jadi skrin laptop, zoom out ke bilik
tl.to('#s8', { scale: .55, x: 0, y: -100, borderRadius: 60, duration: .45, ease: 'power2.in' }, 33.4).to('#s8', { opacity: 0, duration: .22, ease: 'none' }, 33.62);
cam(9, 648, 797, 5.2, 0); cam(9, 648, 797, 4.4, 33.4, .35, 'none'); wide(9, 33.75, 1.15); tl.fromTo(q(9, '.mf'), { x: -34, y: 24 }, { x: 34, y: -30, duration: 2.9, ease: 'none' }, 33.4);
look(9, 1, .5, 0, '.head'); look(9, .2, 0, 35.3, '.head'); mouth(9, 'grin', 0, '.head'); blink(9, 35.0, -8, '.head'); pose(9, 'af', ['-52 -168', '-20 -84', '40 -96'], 0, .01, 'none'); pose(9, 'af', ['-52 -168', '-120 -226', '-114 -322'], 34.55, .35, 'back.out(1.5)'); wave(9, 'af', ['-52 -168', '-120 -226', '-114 -322'], ['-52 -168', '-120 -226', '-100 -306'], 34.95, 6, .18, false);
bob(9, '.ot', 33.9, 8, 16, .28); pop(9, '.fr', 34.95, 1.1, '50% 50%'); head(9, -3, 0, 34.6);

// 10 — link di bio
tl.to('#s9', { x: -1080, duration: .5, ease: 'power3.inOut' }, 36.3).fromTo('#s10', { x: 1080 }, { x: 0, duration: .5, ease: 'power3.inOut' }, 36.3);
cam(10, 540, 860, .86, 0); wide(10, 37.6, 3, 'sine.inOut'); tl.fromTo(q(10, '.bd'), { y: 1100 }, { y: 0, duration: .55, ease: 'back.out(1.1)' }, 37.0);
tl.set(q(10, '.lt'), { opacity: 0 }, 0); tl.set(q(10, '.lk'), { x: 223 }, 0).to(q(10, '.lk'), { x: 0, duration: .3, ease: 'power2.inOut' }, 39.3); tl.set(q(10, '.lt'), { opacity: 1 }, 39.5); grow(10, '.lt', 39.5); pop(10, '.lk', 37.7, 1.2, '50% 50%'); pop(10, '.lk', 40.3, 1.18, '50% 50%');
['.ai', '.ot', '.ct'].forEach((s, i) => { bob(10, s, 36.9 + i * .1, 8, 12, .3); look(10, 0, 0, 0, s); blink(10, 38.2 + i * .25, -6, s); look(10, [.5, 0, -.5][i], -1, 39.4, s); look(10, 0, 0, 40.6, s); blink(10, 41.1 + i * .15, -6, s); });
const upA = ['-54 -168', '-122 -200', '-112 -310'], dnA = ['-54 -168', '-114 -92', '-84 -12']; pose(10, 'af', dnA, 0, .01, 'none'); pose(10, 'af', upA, 39.3, .35, 'back.out(1.5)'); wave(10, 'af', upA, ['-54 -168', '-122 -200', '-124 -296'], 39.7, 8, .2, false);
wave(10, 'car', ['54 -186', '108 -210', '102 -290'], ['54 -186', '112 -200', '118 -276'], 36.9, 24, .19); tail(10, 37, 12); pop(10, '.ot', 39.6, 1.08);

tl.set({}, {}, 42);
window.__timelines['main'] = tl;
