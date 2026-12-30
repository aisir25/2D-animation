// Data video: setiap shot = [mula, tamat, fail, kamera, tulisan tambahan]. Kamera = [masa, x, y, zoom, tempoh, ease]; titik (x,y) dibawa ke tengah.
const DUR = 52;
const T = (id, x, y, s, t, c = '#1F2A44') => `<div class="t" id="${id}" style="left:${x - 600}px;top:${y - s}px;height:${2 * s}px;font-size:${s}px;color:${c}"><span>${t}</span></div>`;
const jam = '<svg class="ov" viewBox="0 0 1080 1920"><g stroke-linecap="round" fill="none"><path id="jarum-jam" d="M538 462L538 330" stroke="#1b1b1b" stroke-width="18"/><path id="jarum-minit" d="M538 462L538 240" stroke="#1b1b1b" stroke-width="12"/><path id="jarum-saat" d="M538 500L538 220" stroke="#D9342B" stroke-width="6"/></g><circle cx="538" cy="462" r="16"/></svg>';
const senarai = n => [['1. Cerita', '#1E7FB8'], ['2. Babak', '#D9622B'], ['3. Watak', '#2B8F5B']].slice(0, n).map(([t, c], i) => T(`senarai-${n}-${i + 1}`, 760, 310 + i * 85, 64, t, c)).join('');
const O = 'power2.out', IO = 'power2.inOut', X = 'expo.out';
const SHOT = [
  [0, .92, '01-bos-tanya', [[0, 540, 800, 1.02], [0, 540, 700, 1.12, .92, 'none']]],
  [.92, 2.5, '01-bos-tanya', [[.92, 540, 420, 1.35], [.92, 540, 420, 1.7, .3, X], [1.22, 540, 420, 1.82, 1.28, 'none']]],
  [2.5, 7.0, 'klip:babak-02:02b-tunjuk-aircond', [[2.5, 540, 760, 1.65], [2.5, 540, 740, 1.75, 1.7, 'none'], [4.25, 540, 860, 1, 1.0, IO], [5.45, 560, 560, 1.12, 1.55, IO]]],
  [7.0, 9.25, '03a-tepuk-tangan', [[7.0, 430, 800, 1.7], [7.0, 430, 800, 1.8, 1.05, 'none'], [8.05, 540, 860, 1, .5, X], [8.55, 540, 780, 1.07, .7, 'none']]],
  [9.25, 11.2, '03b-kalendar', [[9.25, 540, 760, 1.08], [9.25, 540, 760, 1.14, 1.1, 'none'], [10.35, 360, 560, 1.4, .28, X], [10.63, 360, 560, 1.46, .57, 'none']], T('esok', 310, 465, 104, 'ESOK', '#D9342B')],
  [11.2, 12.5, '04a-laptop', [[11.2, 540, 800, 1.02], [11.2, 560, 660, 1.3, 1.3, 'none']]],
  [12.5, 14.98, '04b-taip', [[12.5, 541, 800, 1], [12.5, 541, 740, 1.13, 2.48, IO]], T('taip', 541, 713, 42, 'buatkan saya video yang best')],
  [14.98, 16.95, '05a-kucing-skrin', [[14.98, 540, 860, 1], [15.0, 540, 760, 1.1, 1.1, 'none'], [16.12, 540, 740, 1.45, .3, X], [16.42, 540, 740, 1.5, .53, 'none']]],
  [16.95, 19.08, 'klip:babak-05:05b-enam-kaki', [[16.95, 760, 1060, 1.3], [16.95, 500, 960, 1.12, .85, IO], [17.9, 330, 660, 1.5, .4, IO], [18.3, 330, 640, 1.58, .78, 'none']]],
  [19.08, 20.36, '04a-laptop', [[19.08, 570, 660, 1.45], [19.08, 570, 640, 1.62, 1.28, 'none']]],
  [20.36, 21.55, '06a-bos-diam', [[20.36, 540, 800, 1.02], [20.36, 540, 640, 1.1, 1.19, 'none']]],
  [21.55, 23.78, '06b-jam', [[21.55, 540, 700, 1.02], [21.55, 540, 600, 1.16, 2.23, 'none']], jam],
  [23.78, 26.12, 'klip:babak-07:07a-kucing-keluar', [[23.78, 400, 760, 1.4], [23.78, 400, 760, 1.32, .5, 'none'], [24.3, 540, 860, 1, .9, IO], [25.2, 540, 800, 1.08, .92, 'none']]],
  [26.12, 27.72, '07b-kucing-cakap', [[26.12, 540, 800, 1], [26.12, 540, 700, 1.12, 1.6, 'none']]],
  [27.72, 29.35, '07b-kucing-cakap', [[27.72, 520, 620, 1.2], [27.72, 520, 620, 1.48, .25, X], [27.97, 520, 620, 1.55, 1.38, 'none']]],
  [29.35, 29.95, '08a-papan-putih', [[29.35, 540, 700, 1], [29.35, 560, 640, 1.08, .6, O]], senarai(1)],
  [29.95, 31.15, '08b-tulis-cerita', [[29.95, 540, 820, 1.02], [29.95, 560, 1000, 1.3, 1.2, IO]]],
  [31.15, 31.75, '08a-papan-putih', [[31.15, 540, 700, 1.04], [31.15, 560, 640, 1.1, .6, O]], senarai(2)],
  [31.75, 33.05, '08c-papan-babak', [[31.75, 640, 480, 1.5], [31.75, 900, 560, 1.5, .75, IO], [32.5, 600, 760, 1.12, .55, IO]]],
  [33.05, 33.6, '08a-papan-putih', [[33.05, 540, 700, 1.06], [33.05, 560, 640, 1.12, .55, O]], senarai(3)],
  [33.6, 35.35, '08d-kaki-enam', [[33.6, 540, 800, 1.02], [33.6, 540, 800, 1.12, 1.0, 'none'], [34.6, 560, 1040, 1.4, .4, IO], [35.0, 540, 800, 1, .3, IO]]],
  [35.35, 36.75, '08e-kucing-normal', [[35.35, 540, 800, 1], [35.35, 540, 800, 1.1, .2, X], [35.55, 540, 780, 1.18, 1.2, 'none']]],
  [36.75, 38.45, '08f-lompat', [[36.75, 220, 900, 1.35], [36.75, 640, 640, 1.35, .95, O], [37.7, 540, 760, 1.05, .75, IO]]],
  [38.45, 39.42, '05a-kucing-skrin', [[38.45, 540, 860, 1.04], [38.45, 540, 740, 1.3, .97, IO]], '<div class="skrin"><img src="gambar/08f-lompat.png" id="skrin-img"></div>'],
  [39.42, 41.27, 'klip:babak-09:09a-bos-menangis', [[39.42, 540, 800, 1.02], [39.42, 520, 600, 1.35, 1.85, IO]]],
  [41.27, 43.3, '09b-tanda-nama', [[41.27, 540, 780, 1.4], [41.27, 540, 780, 1.34, .75, 'none'], [42.05, 540, 900, 1.24, .35, X], [42.4, 540, 860, 1.04, .9, IO]], T('nama', 530, 926, 54, 'Pengarah Animasi', '#4A2C08')],
  [43.3, 46.12, '10-masih-bocor', [[43.3, 540, 260, 1.78], [43.3, 540, 260, 1.84, .8, 'none'], [44.1, 540, 900, 1.3, .55, IO], [44.65, 540, 900, 1.18, 1.47, 'none']], T('nama2', 539, 1152, 38, 'Pengarah Animasi', '#4A2C08')],
  [46.12, 49.08, '11a-papan-bio', [[46.12, 540, 800, 1], [46.12, 520, 800, 1.05, 1.7, 'none'], [47.85, 480, 840, 1.2, .5, O], [48.35, 480, 840, 1.23, .73, 'none']], T('bio', 477, 830, 116, 'Link di bio', '#C8431F') + T('bio-kecil', 477, 950, 50, 'Workflow penuh', '#1F5F5B')],
  [49.08, 50.85, '11b-bos-intai', [[49.08, 480, 640, 1.05], [49.08, 480, 600, 1.35, 1.77, IO]]],
  [50.85, DUR, '11a-papan-bio', [[50.85, 540, 800, 1.08], [50.85, 540, 820, 1.02, .5, O], [51.35, 540, 820, 1.04, .65, 'none']], T('bio2', 477, 830, 116, 'Link di bio', '#C8431F') + T('bio2-kecil', 477, 950, 50, 'Workflow penuh', '#1F5F5B')],
];
// [mula, tamat, warna, baris] *kata* berwarna ikut babak
const c = { bos: '#FF8A7A', air: '#7FE3FF', pesta: '#FFB347', malam: '#6FD3FF', kucing: '#FFC04D', diam: '#F2C6A0', suara: '#FFA45C', ajar: '#7DF0C0', emas: '#FFD27A', bio: '#FFB199' };
const SUB = [
  [.06, .92, c.bos, 'Bos tanya,'], [.92, 2.5, c.bos, 'siapa pandai<br>*buat animasi?*'],
  [2.6, 4.06, c.air, 'Awak *angkat<br>tangan.*'], [4.06, 5.55, c.air, 'Padahal awak<br>cuma nak tunjuk'], [5.55, 6.95, c.air, '*aircond bocor.*'],
  [7.02, 8.25, c.pesta, 'Sekarang<br>satu pejabat'], [8.25, 9.25, c.pesta, '*tepuk tangan.*'], [9.25, 10.35, c.pesta, 'Dan video tu<br>kena siap'], [10.35, 11.2, c.pesta, '*esok.*'],
  [11.25, 12.5, c.malam, 'Awak buka<br>*laptop,*'], [12.5, 13.28, c.malam, 'dan taip:'], [13.28, 14.98, c.malam, 'buatkan saya<br>*video yang best.*'],
  [15.0, 16.95, c.kucing, 'AI bagi awak<br>*seekor kucing.*'], [16.95, 17.98, c.kucing, 'Kaki *enam.*'], [17.98, 19.08, c.kucing, 'Pakai *tali leher.*'],
  [19.1, 20.36, c.diam, 'Awak *hantar<br>juga.*'], [20.36, 21.55, c.diam, 'Bos *diam.*'], [22.48, 23.75, c.diam, '*Lama.*'],
  [23.8, 25.28, c.suara, 'Lepas tu,<br>kucing tu'], [25.28, 26.12, c.suara, '*bersuara:*'], [26.2, 27.72, c.suara, 'masalahnya<br>*bukan AI,*'], [27.72, 29.3, c.suara, 'tapi<br>*arahan awak.*'],
  [29.4, 29.95, c.ajar, '*Satu,*'], [29.95, 31.15, c.ajar, '*tulis cerita*<br>dulu.'], [31.15, 31.75, c.ajar, '*Dua,*'], [31.75, 33.05, c.ajar, 'pecahkan<br>*jadi babak.*'], [33.05, 33.6, c.ajar, '*Tiga,*'],
  [33.6, 35.12, c.ajar, 'tetapkan<br>*rupa watak,*'], [35.12, 36.75, c.ajar, 'supaya kaki dia<br>*tak bertambah.*'], [36.78, 38.45, c.ajar, 'Baru suruh AI<br>*gerakkan.*'],
  [38.5, 40.15, c.emas, 'Esoknya,<br>*video siap.*'], [40.15, 41.27, c.emas, 'Bos *menangis.*'], [41.27, 42.1, c.emas, 'Awak terus jadi'], [42.1, 43.3, c.emas, '*Pengarah<br>Animasi.*'],
  [43.34, 44.15, c.air, 'Aircond?', 760], [44.65, 46.0, c.air, '*Masih bocor.*'],
  [46.2, 47.75, c.bio, 'Kalau nak belajar<br>*workflow penuh,*'], [47.75, 49.08, c.bio, 'tekan *link<br>dekat bio.*'], [49.15, 50.85, c.bio, 'Sebelum bos awak<br>*pula yang tanya.*'],
];
module.exports = { DUR, SHOT, SUB };
