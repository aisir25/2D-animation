// Storyboard: satu halaman untuk setiap babak. node storyboard.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const T = (x, y, s, t, c = '#1F2A44', r = 0) => `<div class="t" style="left:${x}px;top:${y}px;font-size:${s}px;color:${c};transform:translate(-50%,-50%) rotate(${r}deg)">${t}</div>`;
// [fail, sari kata (*kata* = berwarna), kamera, tulisan tambahan]
const B = [
  ['0 – 2.5', 'Bos tanya, siapa pandai buat animasi?', '#FF8A7A', [['01-bos-tanya', 'Siapa pandai<br>*buat animasi?*', 'Zoom masuk ke muka Bos']]],
  ['2.5 – 6.5', 'Awak angkat tangan. Padahal awak cuma nak tunjuk aircond bocor.', '#7FE3FF', [['02b-tunjuk-aircond', 'cuma nak tunjuk<br>*aircond bocor*', 'Rapat pada muka, kemudian zoom out nampak aircond. KLIP VIDEO AI']]],
  ['6.5 – 10.5', 'Sekarang satu pejabat tepuk tangan. Dan video tu kena siap esok.', '#FFB347', [['03a-tepuk-tangan', 'satu pejabat<br>*tepuk tangan*', 'Zoom out cepat, konfeti jatuh'], ['03b-kalendar', 'kena siap<br>*esok*', 'Hentak masuk ke kalendar, gegar sikit', T(310, 465, 104, 'ESOK', '#D9342B', -5)]]],
  ['10.5 – 14.5', 'Awak buka laptop, dan taip: buatkan saya video yang best.', '#6FD3FF', [['04a-laptop', 'Awak buka<br>*laptop*', 'Zoom masuk perlahan'], ['04b-taip', 'buatkan saya<br>*video yang best*', 'Ikut ayat yang ditaip', T(541, 713, 42, 'buatkan saya video yang best')]]],
  ['14.5 – 18.5', 'AI bagi awak seekor kucing. Kaki enam. Pakai tali leher.', '#FFC04D', [['05a-kucing-skrin', 'AI bagi awak<br>*seekor kucing*', 'Hentak masuk ke skrin'], ['05b-enam-kaki', 'Kaki *enam.*', 'Geser ikut kaki, satu demi satu, naik ke tali leher. KLIP VIDEO AI']]],
  ['18.5 – 21', 'Awak hantar juga. Bos diam. Lama.', '#F2C6A0', [['06a-bos-diam', 'Bos *diam.*', 'Kamera diam langsung, Bos berkelip sekali'], ['06b-jam', '*Lama.*', 'Jarum jam berpusing laju', '<svg style="position:absolute;left:0;top:0" width="1080" height="1920"><g stroke="#1b1b1b" stroke-linecap="round"><path d="M538 462L640 360" stroke-width="18"/><path d="M538 462L538 240" stroke-width="12"/><path d="M538 462L450 660" stroke="#D9342B" stroke-width="6"/></g><circle cx="538" cy="462" r="16"/></svg>']]],
  ['21 – 26', 'Lepas tu, kucing tu bersuara: masalahnya bukan AI, tapi arahan awak.', '#FFA45C', [['07a-kucing-keluar', 'kucing tu<br>*bersuara*', 'Zoom out, cahaya dari skrin. KLIP VIDEO AI'], ['07b-kucing-cakap', 'bukan AI, tapi<br>*arahan awak*', 'Hentak masuk ke muka Kucing']]],
  ['26 – 37.5', 'Satu, tulis cerita dulu. Dua, pecahkan jadi babak. Tiga, tetapkan rupa watak, supaya kaki dia tak bertambah. Baru suruh AI gerakkan.', '#7DF0C0', [
    ['08a-papan-putih', '*Satu,*', 'Kucing jadi cikgu, senarai muncul satu demi satu', T(760, 310, 64, '1. Cerita', '#1E7FB8') + T(760, 395, 64, '2. Babak', '#D9622B') + T(760, 480, 64, '3. Watak', '#2B8F5B')],
    ['08b-tulis-cerita', '*tulis cerita*<br>dulu', 'Zoom masuk ke buku'], ['08c-papan-babak', '2. pecahkan jadi<br>*babak*', 'Geser dari kad pertama ke kad akhir'],
    ['08d-kaki-enam', '3. tetapkan<br>*rupa watak*', 'Kucing terkejut tengok kaki sendiri'], ['08e-kucing-normal', 'kaki dia<br>*tak bertambah*', 'Sudut sama, "pop!" kaki jadi empat'], ['08f-lompat', 'Baru suruh<br>AI *gerakkan*', 'Kamera ikut lompatan, garis laju']]],
  ['37.5 – 43', 'Esoknya, video siap. Bos menangis. Awak terus jadi Pengarah Animasi.', '#FFD27A', [['09a-bos-menangis', 'Bos *menangis*', 'Zoom masuk, air mata mengalir. KLIP VIDEO AI'], ['09b-tanda-nama', 'jadi *Pengarah<br>Animasi*', 'Zoom out, konfeti jatuh', T(530, 926, 54, 'Pengarah Animasi', '#4A2C08')]]],
  ['43 – 45.5', 'Aircond? Masih bocor.', '#7FE3FF', [['10-masih-bocor', 'Aircond?<br>*Masih bocor.*', 'Turun dari aircond ke muka Aiman, air menitis', T(539, 1152, 38, 'Pengarah Animasi', '#4A2C08')]]],
  ['45.5 – 52', 'Kalau nak belajar workflow penuh, tekan link dekat bio. Sebelum bos awak pula yang tanya.', '#FFB199', [['11a-papan-bio', 'tekan *link<br>dekat bio*', 'Zoom masuk ke papan', T(477, 830, 116, 'Link di bio', '#C8431F') + T(477, 950, 50, 'Workflow penuh', '#1F5F5B')], ['11b-bos-intai', 'Sebelum bos awak<br>*pula yang tanya*', 'Rapat pada Bos, kemudian tamat']]],
];
module.exports = B; if (require.main !== module) return;
const f = w => `data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, `assets/fonts/nunito-latin-${w}-normal.woff2`)).toString('base64')}`;
const css = `@font-face{font-family:N;font-weight:900;src:url(${f(900)})}@font-face{font-family:N;font-weight:700;src:url(${f(700)})}*{box-sizing:border-box}body{margin:0;background:#F4F1EA;font-family:N;color:#1F2A44;padding:40px}
h1{font-size:44px;font-weight:900;margin:0 0 6px}h2{font-size:36px;font-weight:700;margin:0 0 28px;line-height:1.3}.g{display:grid;gap:32px}.c{width:540px}.v{width:540px;height:960px;overflow:hidden;border-radius:20px}.w{position:relative;width:1080px;height:1920px;zoom:.5}.w img{width:1080px;height:1920px;display:block}
.t{position:absolute;font-weight:900;white-space:nowrap;line-height:1}.s{position:absolute;left:120px;width:790px;top:1262px;height:176px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:72px;line-height:82px;color:#fff;-webkit-text-stroke:14px #14182b;paint-order:stroke fill}p{font-size:28px;font-weight:700;line-height:1.3;margin:14px 4px 0;color:#4B5470}`;
(async () => {
  const out = path.join(__dirname, 'storyboard'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
  const b = await chromium.launch();
  await Promise.all(B.map(async ([m, d, k, g], i) => {
    const n = g.length === 6 ? 3 : g.length, p = await b.newPage({ viewport: { width: Math.max(80 + n * 540 + (n - 1) * 32, 620), height: 800 } });
    const c = g.map(([file, s, cam, x = '']) => `<div class="c"><div class="v"><div class="w"><img src="data:image/png;base64,${fs.readFileSync(path.join(__dirname, 'gambar', file + '.png')).toString('base64')}">${x}<div class="s"><span>${s.replace(/\*(.+?)\*/g, `<span style="color:${k}">$1</span>`)}</span></div></div></div><p>${cam}</p></div>`).join('');
    await p.setContent(`<style>${css}</style><h1>Babak ${i + 1} · saat ${m}</h1><h2>“${d}”</h2><div class="g" style="grid-template-columns:repeat(${n},540px)">${c}</div>`);
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(out, `babak-${String(i + 1).padStart(2, '0')}.png`), fullPage: true });
  }));
  await b.close();
})();
