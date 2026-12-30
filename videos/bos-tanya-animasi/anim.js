// Dijana oleh build.js. Ubah shot.js atau gerak.js, bukan fail ini.
const KAMERA = [[0,[[0,540,800,1.02],[0,540,700,1.12,0.92,"none"]]],[0.92,[[0.92,540,420,1.35],[0.92,540,420,1.7,0.3,"expo.out"],[1.22,540,420,1.82,1.28,"none"]]],[2.5,[[2.5,540,760,1.65],[2.5,540,740,1.75,1.7,"none"],[4.25,540,860,1,1,"power2.inOut"],[5.45,560,560,1.12,1.55,"power2.inOut"]]],[7,[[7,430,800,1.7],[7,430,800,1.8,1.05,"none"],[8.05,540,860,1,0.5,"expo.out"],[8.55,540,780,1.07,0.7,"none"]]],[9.25,[[9.25,540,760,1.08],[9.25,540,760,1.14,1.1,"none"],[10.35,360,560,1.4,0.28,"expo.out"],[10.63,360,560,1.46,0.57,"none"]]],[11.2,[[11.2,540,800,1.02],[11.2,560,660,1.3,1.3,"none"]]],[12.5,[[12.5,541,800,1],[12.5,541,740,1.13,2.48,"power2.inOut"]]],[14.98,[[14.98,540,860,1],[15,540,760,1.1,1.1,"none"],[16.12,540,740,1.45,0.3,"expo.out"],[16.42,540,740,1.5,0.53,"none"]]],[16.95,[[16.95,760,1060,1.3],[16.95,500,960,1.12,0.85,"power2.inOut"],[17.9,330,660,1.5,0.4,"power2.inOut"],[18.3,330,640,1.58,0.78,"none"]]],[19.08,[[19.08,570,660,1.45],[19.08,570,640,1.62,1.28,"none"]]],[20.36,[[20.36,540,800,1.02],[20.36,540,640,1.1,1.19,"none"]]],[21.55,[[21.55,540,700,1.02],[21.55,540,600,1.16,2.23,"none"]]],[23.78,[[23.78,400,760,1.4],[23.78,400,760,1.32,0.5,"none"],[24.3,540,860,1,0.9,"power2.inOut"],[25.2,540,800,1.08,0.92,"none"]]],[26.12,[[26.12,540,800,1],[26.12,540,700,1.12,1.6,"none"]]],[27.72,[[27.72,520,620,1.2],[27.72,520,620,1.48,0.25,"expo.out"],[27.97,520,620,1.55,1.38,"none"]]],[29.35,[[29.35,540,700,1],[29.35,560,640,1.08,0.6,"power2.out"]]],[29.95,[[29.95,540,820,1.02],[29.95,560,1000,1.3,1.2,"power2.inOut"]]],[31.15,[[31.15,540,700,1.04],[31.15,560,640,1.1,0.6,"power2.out"]]],[31.75,[[31.75,640,480,1.5],[31.75,900,560,1.5,0.75,"power2.inOut"],[32.5,600,760,1.12,0.55,"power2.inOut"]]],[33.05,[[33.05,540,700,1.06],[33.05,560,640,1.12,0.55,"power2.out"]]],[33.6,[[33.6,540,800,1.02],[33.6,540,800,1.12,1,"none"],[34.6,560,1040,1.4,0.4,"power2.inOut"],[35,540,800,1,0.3,"power2.inOut"]]],[35.35,[[35.35,540,800,1],[35.35,540,800,1.1,0.2,"expo.out"],[35.55,540,780,1.18,1.2,"none"]]],[36.75,[[36.75,220,900,1.35],[36.75,640,640,1.35,0.95,"power2.out"],[37.7,540,760,1.05,0.75,"power2.inOut"]]],[38.45,[[38.45,540,860,1.04],[38.45,540,740,1.3,0.97,"power2.inOut"]]],[39.42,[[39.42,540,800,1.02],[39.42,520,600,1.35,1.85,"power2.inOut"]]],[41.27,[[41.27,540,780,1.4],[41.27,540,780,1.34,0.75,"none"],[42.05,540,900,1.24,0.35,"expo.out"],[42.4,540,860,1.04,0.9,"power2.inOut"]]],[43.3,[[43.3,540,260,1.45],[43.3,540,320,1.5,0.8,"none"],[44.1,540,900,1.3,0.55,"power2.inOut"],[44.65,540,900,1.18,1.47,"none"]]],[46.12,[[46.12,540,800,1],[46.12,520,800,1.05,1.7,"none"],[47.85,480,840,1.2,0.5,"power2.out"],[48.35,480,840,1.23,0.73,"none"]]],[49.08,[[49.08,480,640,1.05],[49.08,480,600,1.35,1.77,"power2.inOut"]]],[50.85,[[50.85,540,800,1.08],[50.85,540,820,1.02,0.5,"power2.out"],[51.35,540,820,1.04,0.65,"none"]]]];
const SUBS = [0.06,0.92,2.6,4.06,5.55,7.02,8.25,9.25,10.35,11.25,12.5,13.28,15,16.95,17.98,19.1,20.36,22.48,23.8,25.28,26.2,27.72,29.4,29.95,31.15,31.75,33.05,33.6,35.12,36.78,38.5,40.15,41.27,42.1,43.34,44.65,46.2,47.75,49.15];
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
