// Semua gerakan. Masa dalam saat, ikut suara.
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true }), had = gsap.utils.clamp;
const titik = (x, y, z) => ({ x: had(1080 * (1 - z), 0, 540 - x * z), y: had(1920 * (1 - z), 0, 800 - y * z), scale: z });
KAMERA.forEach(([, keys], i) => {
  const el = '#c' + (i + 1), [, x, y, z] = keys[0]; gsap.set(el, titik(x, y, z));
  keys.slice(1).forEach(([t, x, y, z, d, ease]) => tl.to(el, { ...titik(x, y, z), duration: d, ease }, t));
});
SUBS.forEach((t, i) => tl.fromTo('#l' + (i + 1), { scale: .82 }, { scale: 1, duration: .16, ease: 'back.out(2.2)' }, t));
const gegar = (n, t, a = 16) => { const el = '#shot' + n; [a, -a * .7, a * .45, -a * .2, 0].forEach((y, i) => tl.to(el, { y, duration: .05, ease: 'none' }, t + i * .05)); };
const kilat = (t, o = .8) => tl.fromTo('#kilat', { opacity: o }, { opacity: 0, duration: .25, ease: 'power1.out', immediateRender: false }, t);
const muncul = (s, t, d = .3) => tl.fromTo(s, { scale: 0 }, { scale: 1, duration: d, ease: 'back.out(2)' }, t);

// titik rawak yang tetap setiap kali
let benih = 7; const rawak = (a, b) => { benih = (benih * 16807) % 2147483647; return a + (b - a) * (benih / 2147483647); };
const fx = document.getElementById('fx'), kilatEl = document.getElementById('kilat');
const buat = css => { const e = document.createElement('div'); e.className = 'k'; e.style.cssText = css; fx.insertBefore(e, kilatEl); return e; };
function konfeti(t0, t1, n) { for (let i = 0; i < n; i++) { const w = rawak(14, 26), e = buat(`width:${w}px;height:${w * .6}px;background:${['#FF5C7A', '#FFC93C', '#3EC1F3', '#7DDB6A', '#B57BFF'][i % 5]}`), x = rawak(0, 1060), d = rawak(1.1, 1.9), t = t0 + rawak(0, .4);
  tl.fromTo(e, { x, y: -60, rotation: rawak(0, 360), opacity: 1 }, { x: x + rawak(-120, 120), y: 1980, rotation: `+=${rawak(300, 900)}`, duration: d, ease: 'none', immediateRender: false }, t); tl.set(e, { opacity: 0 }, t1); } }

// babak 3: konfeti, kalendar
konfeti(8.2, 9.25, 26); muncul('#esok span', 10.42, .22); gegar(5, 10.42);
// babak 4: menaip
{ const s = document.querySelector('#taip span'), h = [...s.textContent]; s.innerHTML = h.map(c => `<i style="font-style:normal">${c === ' ' ? '&nbsp;' : c}</i>`).join(''); tl.fromTo('#taip i', { opacity: 0 }, { opacity: 1, duration: .001, stagger: 1.4 / h.length }, 13.28); }
// babak 5: kira kaki
gegar(8, 16.14, 12);
tl.set('#kira', { opacity: 1 }, 17.0); for (let i = 0; i < 6; i++) { const t = 17.0 + i * .13; tl.set('#kira', { textContent: String(i + 1) }, t); tl.fromTo('#kira', { scale: 1.25 }, { scale: 1, duration: .12, ease: 'power2.out', immediateRender: false }, t); } tl.set('#kira', { opacity: 0 }, 17.98);
// babak 6: jam
tl.fromTo('#jarum-saat', { rotation: 0, svgOrigin: '538 462' }, { rotation: 1440, svgOrigin: '538 462', duration: 2.23, ease: 'power2.in' }, 21.55);
tl.fromTo('#jarum-minit', { rotation: 0, svgOrigin: '538 462' }, { rotation: 1080, svgOrigin: '538 462', duration: 2.23, ease: 'power2.in' }, 21.55);
tl.fromTo('#jarum-jam', { rotation: 45, svgOrigin: '538 462' }, { rotation: 135, svgOrigin: '538 462', duration: 2.23, ease: 'power2.in' }, 21.55);
// babak 7 dan 8
gegar(15, 27.74, 12); muncul('#senarai-1-1 span', 29.4, .25); muncul('#senarai-2-2 span', 31.2, .25); muncul('#senarai-3-3 span', 33.1, .25); kilat(35.35, .9);
// babak 9: video siap, tanda nama
tl.fromTo('#skrin-img', { x: -120, scale: 1.25 }, { x: 60, scale: 1.25, duration: .97, ease: 'none' }, 38.45); muncul('#nama span', 42.1, .3); konfeti(42.05, 43.3, 30);
tl.fromTo('#nama2', { opacity: 0 }, { opacity: 1, duration: .2 }, 44.55);
// babak 11
muncul('#bio span', 46.35, .35); muncul('#bio-kecil span', 47.3, .3); tl.to('#bio span', { scale: 1.1, duration: .15, ease: 'power2.out' }, 48.1).to('#bio span', { scale: 1, duration: .3, ease: 'back.out(2)' }, 48.25);
tl.to('#bio2 span', { scale: 1.08, duration: .18, ease: 'power2.out' }, 51.0).to('#bio2 span', { scale: 1, duration: .3, ease: 'power2.inOut' }, 51.18);
tl.set({}, {}, 52);
window.__timelines.main = tl;
