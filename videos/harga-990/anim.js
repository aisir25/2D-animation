// Semua gerakan. Masa dalam saat, ikut suara.
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const q = (n, s) => s.split(',').map(x => `#s${n} ${x.trim()}`).join(',');
const START = [0, 0, 6.5, 10.75, 16.7, 20.95, 25.1, 30, 35.4, 37.9], END = 45;

// --- pembantu. w = '' atau skop '.ai' (Aiman) / '.ot' (Otak) bila dua-dua ada dalam babak
const dOf = (p, curve) => curve ? `M${p[0]} Q${p[1]} ${p[2]}` : `M${p.join(' L')}`;
function pose(n, cls, p, t, d = .35, ease = 'power2.inOut', curve = false) {
  const [x, y] = p[2].split(' ').map(Number);
  tl.to(q(n, `.${cls} > path`), { attr: { d: dOf(p, curve) }, duration: d, ease }, t);
  tl.to(q(n, `.${cls} > .hand`), { x, y, duration: d, ease }, t);
}
const look = (n, x, y, t, d = .18, w = '', k = 7) => tl.to(q(n, `${w} .pup`), { x: x * k, y: y * 9, duration: d, ease: 'power2.out' }, t);
const mouth = (n, m, t, w = '') => { tl.set(q(n, `${w} .m`), { opacity: 0 }, t); tl.set(q(n, `${w} .m-${m}`), { opacity: 1 }, t); };
const blink = (n, t, oy = -8, w = '') => tl.to(q(n, `${w} .eyes`), { scaleY: .08, svgOrigin: `0 ${oy}`, duration: .06, ease: 'none' }, t).to(q(n, `${w} .eyes`), { scaleY: 1, svgOrigin: `0 ${oy}`, duration: .09, ease: 'none' }, t + .07);
const head = (n, r, y, t, d = .35, ease = 'sine.inOut') => tl.to(q(n, '.head'), { rotation: r, y, svgOrigin: '6 -215', duration: d, ease }, t);
const pop = (n, s, t, k = 1.12, o = '50% 100%') => tl.to(q(n, s), { scale: k, transformOrigin: o, duration: .16, ease: 'power2.out' }, t).to(q(n, s), { scale: 1, transformOrigin: o, duration: .4, ease: 'back.out(2.5)' }, t + .16);
const hop = (n, t, h = 34, d = .34) => tl.to(q(n, '.bb'), { y: -h, duration: d / 2, ease: 'power2.out' }, t).to(q(n, '.bb'), { y: 0, duration: d / 2, ease: 'power2.in' }, t + d / 2);
const lean = (n, r, t, d = .3) => tl.to(q(n, '.bb'), { rotation: r, svgOrigin: '0 -110', duration: d, ease: 'sine.inOut' }, t);
const swing = (n, s, t, a = 7) => [a, -a * .7, a * .45, -a * .25, 0].forEach((r, i) => tl.to(q(n, s), { rotation: r, svgOrigin: '0 0', duration: .26, ease: 'sine.inOut' }, t + i * .26));
const DOWN_R = ['56 -168', '112 -92', '86 -12'], DOWN_L = ['-54 -168', '-114 -92', '-84 -12'];

// --- pertukaran babak
[[2, 'x'], [5, 'x'], [6, 'x'], [7, 'x'], [8, 'x'], [9, 'y']].forEach(([n, ax]) => tl.fromTo(`#s${n}`, { [ax]: ax === 'x' ? 1080 : 1920 }, { [ax]: 0, duration: .38, ease: 'power3.out' }, START[n]));
tl.to('#s2', { scale: 3.4, transformOrigin: '582px 877px', duration: .6, ease: 'power2.in' }, 10.55);
tl.fromTo('#s3', { clipPath: 'circle(0px at 582px 877px)' }, { clipPath: 'circle(1700px at 582px 877px)', duration: .42, ease: 'power2.in' }, START[3]);
tl.fromTo('#s4', { clipPath: 'circle(0px at 308px 1000px)' }, { clipPath: 'circle(1700px at 308px 1000px)', duration: .42, ease: 'power2.in' }, START[4]);

// --- subtitle
document.querySelectorAll('.sub').forEach((el, i) => { const t = +el.dataset.start; if (i) tl.fromTo(`#${el.id} .sl`, { scale: .86, y: 14 }, { scale: 1, y: 0, duration: .2, ease: 'back.out(2)' }, t); });

// 1 — dua tag jatuh
tl.fromTo(q(1, '.t1'), { y: -500 }, { y: 0, duration: .42, ease: 'power2.in' }, 0); swing(1, '.t1', .42, 8);
tl.fromTo(q(1, '.t2'), { y: -500 }, { y: 0, duration: .42, ease: 'power2.in' }, .4); swing(1, '.t2', .82, -8);
pose(1, 'ab', DOWN_R, 0, .01, 'none'); pose(1, 'af', DOWN_L, 0, .01, 'none'); mouth(1, 'smile', 0);
look(1, -.9, -.9, .1); head(1, -5, 0, .1); look(1, .9, -.9, .75); head(1, 5, 0, .75); blink(1, 1.4);
mouth(1, 'worry', 1.9); look(1, -.9, -.9, 1.95); head(1, -5, 0, 1.95); look(1, .9, -.9, 2.7); head(1, 5, 0, 2.7);
pose(1, 'ab', ['56 -168', '138 -128', '196 -214'], 1.95, .35, 'back.out(1.6)'); pose(1, 'af', ['-54 -168', '-138 -128', '-196 -214'], 1.95, .35, 'back.out(1.6)');
look(1, -.9, -.9, 3.55); head(1, -6, 0, 3.55); pop(1, '.t1', 3.75, 1.12, '50% 0%'); blink(1, 4.5);
pop(1, '.t1', 5.12, 1.16, '50% 0%'); mouth(1, 'shock', 5.15); tl.to(q(1, '.brows'), { y: -7, duration: .15 }, 5.15);
for (let i = 0; i < 4; i++) { const y = i % 2 ? -214 : -230; pose(1, 'ab', ['56 -168', '138 -128', `196 ${y}`], 5.2 + i * .2, .2, 'sine.inOut'); pose(1, 'af', ['-54 -168', '-138 -128', `-196 ${y}`], 5.2 + i * .2, .2, 'sine.inOut'); }

// 2 — tangan capai kotak RM9.90
pose(2, 'af', DOWN_R, 0, .01, 'none'); mouth(2, 'calm', 0); look(2, 1, -.1, 0, .01);
pop(2, '.b1', 6.9, 1.09); pop(2, '.b2', 7.2, 1.09); look(2, 1, .4, 7.2); blink(2, 7.6);
pose(2, 'af', ['50 -165', '122 -104', '186 -206'], 8.35, .4, 'back.out(1.3)'); head(2, 4, 0, 8.3); mouth(2, 'grin', 8.9);
pop(2, '.s1', 9.35, 1.16, '50% 50%');
tl.to(q(2, '.b1'), { x: -48, y: -34, rotation: -4, transformOrigin: '50% 50%', duration: .4, ease: 'power2.out' }, 9.75); pose(2, 'af', ['50 -165', '104 -98', '143 -236'], 9.75, .4, 'power2.out'); look(2, .8, .3, 9.8); blink(2, 10.3);

// 3 — baca dari kiri ke kanan
tl.set(q(3, '.ring'), { scale: 0, transformOrigin: '50% 50%' }, 0); tl.set(q(3, '.nine'), { scale: .55, x: -20, svgOrigin: '500 680' }, 0);
tl.set(q(3, '.rm'), { x: 60 }, 0); tl.set(q(3, '.sen'), { x: -110 }, 0); tl.set(q(3, '.rm text, .sen text'), { attr: { fill: '#E5473C' } }, 0);
tl.set(q(3, '.num'), { scale: 1.32, x: 30, svgOrigin: '505 640' }, 0); tl.to(q(3, '.num'), { scale: 1, x: 0, svgOrigin: '505 640', duration: .45, ease: 'power2.inOut' }, 14.65);
tl.set(q(3, '.stick'), { rotation: 22, svgOrigin: '498 945' }, 0); look(3, .7, -.8, 0, .01, '', 11); hop(3, 11.15, 24);
tl.fromTo(q(3, '.arrow'), { scaleX: 0, opacity: 0, svgOrigin: '555 868' }, { scaleX: 1, opacity: 1, duration: 1.3, ease: 'power2.inOut' }, 12.5);
tl.to(q(3, '.stick'), { rotation: -26, svgOrigin: '498 945', duration: .35, ease: 'power2.inOut' }, 12.1).to(q(3, '.stick'), { rotation: 40, svgOrigin: '498 945', duration: 1.3, ease: 'sine.inOut' }, 12.75);
look(3, 0, -1, 12.1, .3, '', 11); look(3, 1, -.8, 12.8, 1.2, '', 11);
[['.rm', 12.8], ['.sen', 13.75]].forEach(([s, t]) => tl.to(q(3, s), { y: -16, duration: .14 }, t).to(q(3, s), { y: 0, duration: .2, ease: 'power2.in' }, t + .14)); tl.to(q(3, '.nine'), { y: -16, duration: .14 }, 13.2).to(q(3, '.nine'), { y: 0, duration: .2 }, 13.34);
tl.to(q(3, '.stick'), { rotation: 0, svgOrigin: '498 945', duration: .35, ease: 'back.out(1.6)' }, 14.6); look(3, .5, -1, 14.6, .2, '', 11);
tl.to(q(3, '.rm, .sen'), { x: 0, duration: .4, ease: 'power2.inOut' }, 14.7); tl.to(q(3, '.rm text'), { attr: { fill: '#7C8399' }, duration: .4 }, 14.7); tl.to(q(3, '.sen text'), { attr: { fill: '#A7ADBD' }, duration: .4 }, 14.7);
tl.to(q(3, '.nine'), { scale: 1, x: 0, svgOrigin: '500 680', duration: .5, ease: 'back.out(2)' }, 14.75); tl.to(q(3, '.ring'), { scale: 1, transformOrigin: '50% 50%', duration: .5, ease: 'back.out(2)' }, 14.8);
blink(3, 15.4, -6); hop(3, 16, 34); pop(3, '.ring', 16.02, 1.07, '50% 50%');

// 4 — simpan dalam laci 9
const card = (x, y, t, d, ease = 'power2.inOut') => tl.to(q(4, '.card'), { x, y, duration: d, ease }, t);
tl.set(q(4, '.dw'), { y: -123 }, 0); card(-82, -46, 0, .01, 'none'); pose(4, 'fa0', ['132 -190', '190 -240', '190 -370'], 0, .01, 'none', true); look(4, 1, -.2, 0, .01, '', 11);
tl.to(q(4, '.dw'), { y: 0, duration: .35, ease: 'back.out(1.5)' }, 17.25);
card(0, -56, 17.6, .3); pose(4, 'fa0', ['132 -190', '200 -240', '262 -379'], 17.6, .3, 'power2.inOut', true);
card(0, 0, 17.95, .2); pose(4, 'fa0', ['132 -190', '200 -240', '262 -330'], 17.95, .2, 'power2.inOut', true);
card(0, 134, 18.5, .24, 'power2.in'); tl.set(q(4, '.card'), { opacity: 0 }, 18.85); pose(4, 'fa0', ['132 -190', '176 -170', '186 -220'], 18.62, .28, 'power2.out', true);
tl.to(q(4, '.dw'), { y: -123, duration: .25, ease: 'power2.in' }, 18.85); hop(4, 19.0, 30); blink(4, 19.35, -6);
look(4, 1, -1, 19.75, .18, '', 11); mouth(4, 'think', 19.8);
[4, -4, 3, -3, 0].forEach((x, i) => tl.to(q(4, '.d10'), { x, duration: .07, ease: 'none' }, 20 + i * .07));
[-4, 4, -4, 4, 0].forEach((r, i) => lean(4, r, 19.85 + i * .18, .18));

// 5 — papan hijau
tl.set(q(5, '.ring'), { scale: 0, transformOrigin: '50% 50%' }, 0); tl.set(q(5, '.sen text'), { attr: { fill: '#DDEFE4' } }, 0); tl.set(q(5, '.nine text'), { attr: { fill: '#DDEFE4' } }, 0);
tl.set(q(5, '.stick'), { rotation: 30, svgOrigin: '548 910' }, 0); look(5, -1, -.8, 0, .01, '', 11); hop(5, 21.4, 24);
tl.to(q(5, '.stick'), { rotation: 0, svgOrigin: '548 910', duration: .35, ease: 'back.out(1.6)' }, 22.0);
tl.to(q(5, '.ring'), { scale: 1, transformOrigin: '50% 50%', duration: .4, ease: 'back.out(2)' }, 22.2); tl.to(q(5, '.nine text'), { attr: { fill: '#FFE27A' }, duration: .2 }, 22.2); pop(5, '.nine', 22.2, 1.12, '50% 60%');
tl.to(q(5, '.sen text'), { attr: { fill: '#5E9C84' }, duration: .5 }, 22.6); blink(5, 23.1, -6); look(5, 0, .1, 23.2, .18, '', 11);
tl.fromTo(q(5, '.ttl'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .8, ease: 'none' }, 23.55); look(5, -.7, -1, 23.55, .18, '', 11);
for (let i = 0; i < 3; i++) tl.to(q(5, '.stick'), { rotation: i % 2 ? 0 : 7, svgOrigin: '548 910', duration: .18, ease: 'sine.inOut' }, 24.3 + i * .18); tl.to(q(5, '.stick'), { rotation: 0, svgOrigin: '548 910', duration: .18 }, 24.84); hop(5, 24.6, 24);

// 6 — baki 10 sen
tl.set(q(6, '.sc1'), { opacity: 0 }, 0); tl.set(q(6, '.coin'), { opacity: 0 }, 0); mouth(6, 'grin', 0); tl.set(q(6, '.brows'), { y: 5 }, 0); look(6, 1, -.2, 0, .01);
pose(6, 'af', DOWN_R, 0, .01, 'none'); pose(6, 'af', ['50 -165', '124 -170', '146 -262'], 25.7, .35, 'back.out(1.6)'); head(6, 5, 0, 25.7); blink(6, 26.5);
for (let i = 0; i < 4; i++) pose(6, 'af', ['50 -165', '124 -170', i % 2 ? '146 -262' : '146 -280'], 26.1 + i * .2, .2, 'sine.inOut');
tl.set(q(6, '.sc0'), { opacity: 0 }, 27.6); tl.set(q(6, '.sc1'), { opacity: 1 }, 27.6); pop(6, '.sc1', 27.6, 1.12, '50% 50%');
pose(6, 'af', ['50 -165', '104 -92', '160 -156'], 27.7, .35); look(6, 1, .9, 27.8); mouth(6, 'smile', 27.7);
tl.set(q(6, '.coin'), { opacity: 1 }, 28.35);
tl.fromTo(q(6, '.coin'), { x: 153 }, { x: 0, duration: .5, ease: 'none' }, 28.35); tl.fromTo(q(6, '.coin'), { y: 97 }, { y: -70, duration: .25, ease: 'power2.out' }, 28.35).to(q(6, '.coin'), { y: 0, duration: .25, ease: 'power2.in' }, 28.6);
tl.fromTo(q(6, '.coin'), { scale: .8 }, { scale: 1, transformOrigin: '50% 50%', duration: .5 }, 28.35);
look(6, 1, .5, 28.7); mouth(6, 'shock', 28.95); tl.to(q(6, '.brows'), { y: -5, duration: .15 }, 28.95); head(6, 0, -5, 28.95, .2, 'back.out(3)'); pop(6, '.coin', 29.2, 1.2, '50% 50%'); blink(6, 29.6);

// 7 — bundarkan harga
tl.set(q(7, '.t2'), { scaleX: 0, svgOrigin: '0 0' }, 0); tl.set(q(7, '.arrow'), { scaleX: 0, svgOrigin: '440 420' }, 0); mouth(7, 'smile', 0); look(7, 0, 0, 0, .01);
pose(7, 'af', DOWN_R, 0, .01, 'none'); pose(7, 'af', ['52 -166', '146 -120', '112 -236'], 30.9, .35, 'back.out(1.5)'); head(7, 0, 0, 30.4); blink(7, 30.6);
look(7, .8, -.9, 31.1); mouth(7, 'calm', 31.0); for (let i = 0; i < 4; i++) pose(7, 'af', ['52 -166', '146 -120', i % 2 ? '112 -236' : '122 -226'], 31.4 + i * .22, .22, 'sine.inOut');
swing(7, '.tq', 30.5, 5); look(7, -.8, -1, 32.5); head(7, -4, 0, 32.5); pop(7, '.t1i', 32.6, 1.12, '50% 0%'); blink(7, 33.4);
tl.to(q(7, '.arrow'), { scaleX: 1, svgOrigin: '440 420', duration: .25, ease: 'back.out(1.6)' }, 33.95); tl.to(q(7, '.t1'), { opacity: .5, duration: .3 }, 34.1);
tl.to(q(7, '.tq'), { scaleX: 0, svgOrigin: '0 0', duration: .15, ease: 'power2.in' }, 34.15); tl.set(q(7, '.tq'), { opacity: 0 }, 34.3); tl.to(q(7, '.t2'), { scaleX: 1, svgOrigin: '0 0', duration: .3, ease: 'back.out(2)' }, 34.3);
look(7, .9, -1, 34.05); head(7, 4, 0, 34.05); mouth(7, 'grin', 34.3); pose(7, 'af', ['52 -166', '136 -168', '186 -292'], 34.05, .3, 'back.out(1.5)'); pop(7, '.t2', 34.85, 1.08, '50% 0%');

// 8 — letak balik
look(8, 1, .8, 0, .01, '.ai'); tl.set(q(8, '.box'), { x: -60, y: -24 }, 0); pose(8, 'af', ['50 -165', '100 -80', '128 -145'], 0, .01, 'none');
tl.to(q(8, '.box'), { x: 0, y: 0, duration: .3, ease: 'power2.out' }, 36.2); pose(8, 'af', ['50 -165', '118 -80', '190 -120'], 36.2, .3, 'power2.out');
tl.to(q(8, '.box'), { y: 54, duration: .22, ease: 'power2.in' }, 36.55); pose(8, 'af', ['50 -165', '118 -70', '190 -64'], 36.55, .22, 'power2.in');
pose(8, 'af', ['50 -165', '116 -88', '88 -10'], 36.95, .3); look(8, .1, 0, 37.0, .18, '.ai'); mouth(8, 'smile', 37.0, '.ai'); blink(8, 37.35, -8, '.ai');
[36.7, 37.05, 37.4].forEach(t => tl.to(q(8, '.bb'), { y: 14, rotation: 4, svgOrigin: '0 -110', duration: .15, ease: 'sine.inOut' }, t).to(q(8, '.bb'), { y: 0, rotation: 0, svgOrigin: '0 -110', duration: .17, ease: 'sine.inOut' }, t + .15));

// 9 — bijak atau tipu mata
const armsA = (y, m, t, d, e) => { pose(9, 'ab', ['-56 -168', `-138 ${m}`, `-116 ${y}`], t, d, e); pose(9, 'af', ['56 -168', `138 ${m}`, `116 ${y}`], t, d, e); };
const armsO = (y, m, t, d, e) => { pose(9, 'hg0', ['-138 -200', `-190 ${m}`, `-128 ${y}`], t, d, e, true); pose(9, 'hg1', ['138 -200', `190 ${m}`, `128 ${y}`], t, d, e, true); };
tl.set(q(9, '.lb'), { opacity: 0 }, 0); tl.set(q(9, '.bd1'), { y: 330 }, 0); tl.set(q(9, '.bd2'), { y: 336 }, 0); armsA(-62, -110, 0, .01, 'none'); armsO(-52, -130, 0, .01, 'none');
[0, 1, 2].forEach(i => tl.set(q(9, `.bu${i}`), { scale: 0, transformOrigin: '50% 100%' }, 0)); mouth(9, 'smile', 0, '.ai'); mouth(9, 'smile', 0, '.ot'); look(9, 0, 0, 0, .01, '.ai'); look(9, 0, 0, 0, .01, '.ot', 11);
swing(9, '.tag', 38.3, 8); blink(9, 38.7, -8, '.ai'); blink(9, 38.95, -6, '.ot');
look(9, .9, -1, 39.1, .18, '.ai'); look(9, -.8, -1, 39.1, .18, '.ot', 11); pop(9, '.tag', 39.5, 1.16, '50% 0%'); look(9, 0, 0, 40.4, .18, '.ai');
tl.set(q(9, '.bd1 .lb'), { opacity: 1 }, 40.6); tl.to(q(9, '.bd1'), { y: 0, duration: .32, ease: 'back.out(1.4)' }, 40.55); armsA(-422, -230, 40.55, .32, 'back.out(1.4)'); mouth(9, 'grin', 40.6, '.ai');
tl.set(q(9, '.bd2 .lb'), { opacity: 1 }, 41.5); tl.to(q(9, '.bd2'), { y: 0, duration: .32, ease: 'back.out(1.4)' }, 41.45); armsO(-342, -250, 41.45, .32, 'back.out(1.4)'); mouth(9, 'grin', 41.5, '.ot'); look(9, 0, 0, 41.5, .18, '.ot', 11);
look(9, .9, .3, 41.6, .18, '.ai'); look(9, 0, 0, 42.4, .18, '.ai');
[42.75, 43.1, 43.5].forEach((t, i) => tl.to(q(9, `.bu${i}`), { scale: 1, transformOrigin: '50% 100%', duration: .35, ease: 'back.out(2.2)' }, t));
look(9, -.2, -1, 42.85, .18, '.ai'); look(9, .2, -1, 43.15, .18, '.ot', 11); look(9, 0, 0, 44.1, .18, '.ai'); look(9, 0, 0, 44.1, .18, '.ot', 11); blink(9, 44.35, -8, '.ai'); blink(9, 44.5, -6, '.ot');
for (let i = 0; i < 7; i++) tl.to(q(9, '.ai, .ot'), { y: i % 2 ? 0 : -8, duration: .3, ease: 'sine.inOut' }, 42.4 + i * .3 + 0); tl.to(q(9, '.ai, .ot'), { y: 0, duration: .3 }, 44.5);

tl.set({}, {}, END);
window.__timelines['main'] = tl;
