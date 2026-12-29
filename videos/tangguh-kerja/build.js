// Bina index.html (HyperFrames) daripada rig.js: node build.js
const fs = require('fs'), R = require('./rig.js'), S = require('./scenes.js');
const { INK, g, rect, circ, ell, path, text, shadow } = R, { room, outdoor, sitting, scenes } = S;
const c = (cls, inner, extra = '') => `<g class="${cls}" ${extra}>${inner}</g>`;
const DUR = 42.5, START = [0, 5.72, 10.02, 13.7, 18.3, 23.8, 27.58, 31.8, 37.25];
const pp = (x, y, r = 0) => `<g class="phone"><g class="pr">${R.phone(x, y, r)}</g></g>`;

const art = {
  1: () => room('#FCE8C6', '#FADFB4', '#DDA672', '#C78D59') + R.win(150, 290, 230, 195, 'pagi') + R.calendar(452, 290, 190, ['ISNIN', 'SELASA', 'RABU']) + R.list(716, 296, 226, 0)
    + sitting(296, 1.18, { all: true, fx: 16, hx: 10, mood: 'worry', brow: [8], tilt: -4, backArm: ['50 -165', '120 -96', '186 -106'], frontArm: ['-52 -168', '-116 -236', '-72 -330'], t2: 1 }, { onDesk: R.laptop(250, -86, '#EAF2FF') + R.docAnim(250, -86, 1, '#6E86B8') })
    + c('p1', R.torn(236, 1238, -8, 'ISNIN'), 'opacity="0"') + c('p2', R.torn(560, 1240, 7, 'SELASA'), 'opacity="0"'),
  2: () => room('#CDEDE4', '#C0E6DB', '#D9A06B', '#C28753') + c('list', R.list(690, 290, 240, 0)) + R.win(478, 300, 170, 195, 'pagi')
    + sitting(314, 1.36, { all: true, fx: 14, hx: 12, mood: 'calm', brow: [2], backArm: ['50 -165', '124 -92', '204 -108'], frontArm: ['-46 -160', '-4 -72', '100 -108'], held: pp(0, 0), t2: 1 }, { deskX: 88, deskW: 344, onDesk: R.laptop(226, -86, '#EAF2FF') + R.docAnim(226, -86, 1, '#6E86B8') }),
  3: () => c('night', room('#33437C', '#2E3D73', '#4B3F5E', '#3C324E') + R.win(150, 290, 230, 195, 'malam')) + c('day', room('#CDEDE4', '#C0E6DB', '#D9A06B', '#C28753') + R.win(150, 290, 230, 195, 'cerah'))
    + g(560, 415, 1, R.clock(112, 0, 0, '#F4F7FF') + c('arc', path('M-66 -40 A78 78 0 0 1 40 -66 M66 40 A78 78 0 0 1 -40 66', 'none', 7, '#8FB4F0'))) + c('list', R.list(724, 300, 216, 0))
    + sitting(296, 1.18, { all: true, fx: 12, hx: 6, mood: 'grin', brow: [9], backArm: ['56 -170', '104 -98', '152 -106'], frontArm: ['-54 -170', '-24 -70', '96 -140'], held: pp(0, 0), t1: -1, t2: 1 },
      { onDesk: c('glow', path('M424 -206 L468 -178 L486 -86 L330 -86 Z', '#FFC94A', 0), 'opacity="0"') + R.laptop(210, -86, '#fff') + c('cur', path('M264 -204 v20', 'none', 6, '#6E86B8')) + g(462, -86, .9, R.lamp()) }),
  4: () => { const full = scenes[3].art(), i = full.indexOf('<ellipse cx="415" cy="1218"'), k = full.indexOf('<ellipse cx="785"'); // guna latar storyboard, watak di belakang langsir
    const cut = full.indexOf(`<path d="M0 0 h46`), bg = full.slice(0, cut), front = full.slice(cut, i);
    return bg + c('sh', shadow(415, 1218, 150)) + c('brain', g(415, 1212, 1.42, R.brain({ all: true, fx: 14, mood: 'smile', back: [['-138 -190', '-172 -160', '-164 -118']], front: [['132 -180', '166 -150', '158 -108']] })))
      + front + shadow(785, 1218, 110) + rect(700, 1010, 170, 200, 10, '#7B5BD6') + rect(684, 990, 202, 32, 8, '#9C80EA') + g(785, 988, 1.1, c('gift', R.gift(130))); },
  5: () => outdoor('#AEE3F8', '#E9F8FF', '#8FD07C', '#74BD69', '#5FA958') + g(745, 588, .92, c('trophy', R.trophy())) + g(866, 905, .95, c('nanti', R.sign('NANTI', '#7B5BD6', 170, 90)))
    + shadow(235, 1010, 95) + g(240, 846, 1, c('now', R.sign('SEKARANG', '#F0564A', 230, 70))) + g(235, 1005, 1, c('gift', R.gift(140)))
    + shadow(520, 1218, 130) + c('brain', g(520, 1212, 1.12, R.brain({ all: true, mood: 'think', back: [['-136 -180', '-176 -160', '-186 -120']], front: [['130 -170', '176 -150', '166 -108']] }))),
  6: () => outdoor('#FFD9A0', '#FFF1D2', '#C9C56A', '#B3B058', '#98994A') + g(745, 588, .92, c('trophy', R.trophy())) + g(866, 905, .95, R.sign('NANTI', '#7B5BD6', 170, 90))
    + g(240, 900, 1, R.sign('SEKARANG', '#F0564A', 230, 190)) + c('sh', shadow(440, 1218, 190))
    + c('brain', g(440, 1212, 1.42, R.brain({ all: true, mood: 'grin', hold: c('gift', g(0, -30, 1, R.gift(90))), hug: [['-134 -176', '-150 -76', '-54 -60'], ['134 -176', '150 -76', '54 -60']] }))) + c('gift0', g(440, 1212, 1.42, R.gift(90))),
  7: () => room('#FFE0C2', '#FFD6B0', '#E0AC7A', '#C99260') + R.win(150, 290, 250, 195, 'cerah') + R.list(690, 296, 240, 0)
    + sitting(296, 1.18, { all: true, fx: 16, hx: 10, mood: 'calm', brow: [3], backArm: ['50 -165', '112 -90', '176 -106'], frontArm: ['-46 -160', '20 -76', '104 -112'], t2: 1 },
      { drawer: true, onDesk: g(238, -86, 1, c('timer', R.timer(1, ['0:00', '1:00', '2:00', '3:00', '4:00', '5:00']))) + R.laptop(336, -86, '#EAF2FF') + R.docAnim(336, -86, 1, '#6E86B8') }),
  8: () => room('#DDF3C8', '#D2EDB9', '#E3B482', '#CC9A68') + R.win(150, 290, 250, 195, 'cerah') + R.list(690, 296, 240, 3)
    + sitting(296, 1.18, { all: true, fx: 16, hx: 12, mood: 'worry', brow: [6], backArm: ['50 -165', '124 -92', '218 -112'], frontArm: ['-46 -160', '20 -78', '186 -108'], t1: 1, t2: 1 },
      { onDesk: R.laptop(236, -86, '#EAF2FF') + R.docAnim(236, -86, 5, '#3E9C63') + g(468, -86, .62, R.timer(1, ['5:00', '4:00', '3:00', '2:00', '1:00', '0:00'])) }),
  9: () => { const full = scenes[8].art(), i = full.indexOf('<ellipse cx="330"');
    return full.slice(0, i) + shadow(330, 1216, 130) + g(330, 1212 - 222 * .92, .92, R.aimanStand({ all: true, mood: 'grin', brow: [2], backArm: ['56 -168', '112 -88', '84 -8'], frontArm: ['-54 -168', '-138 -196', '-158 -300'], t1: -1, t2: 1 }))
      + shadow(690, 1216, 130) + c('brain', g(690, 1212, 1.22, R.brain({ all: true, mood: 'grin', back: [['-134 -180', '-168 -150', '-160 -110'], ['134 -190', '166 -230', '156 -290']] }))); },
};
const SUB = [ // [babak, mula, tamat, baris...] ikut suara B
  [1, 0, .78, 'Pernah tak,'], [1, .78, 3.24, 'kerja yang sepatutnya', 'siap dalam 30 minit,'], [1, 3.24, 5.72, 'akhirnya kita tangguh', 'sampai tiga hari?'],
  [2, 5.86, 7.4, 'Kita tahu', 'ia penting,'], [2, 7.4, 9.95, 'tapi tangan tetap', 'capai telefon.'],
  [3, 10.17, 12.12, 'Sedar-sedar,', 'hari dah malam.'], [3, 12.12, 13.7, 'Kerja masih', 'kosong.'],
  [4, 14, 15.72, 'Ini bukan', 'semata-mata malas.'], [4, 15.72, 18.25, 'Otak kita memang suka', 'ganjaran segera.'],
  [5, 18.43, 19.48, 'Scroll telefon,'], [5, 19.48, 21.22, 'seronoknya', 'terus dapat.'], [5, 21.22, 22.36, 'Siapkan kerja,'], [5, 22.36, 23.8, 'ganjarannya', 'lambat.'],
  [6, 23.93, 25.65, 'Jadi otak pilih', 'yang cepat,'], [6, 25.65, 27.55, 'walaupun yang lambat', 'lebih penting.'],
  [7, 27.7, 29.12, 'Cuba teknik', 'lima minit:'], [7, 29.12, 31.8, 'janji buat kerja itu', 'lima minit saja.'],
  [8, 31.93, 32.76, 'Selalunya,'], [8, 32.76, 35.1, 'bahagian paling susah', 'ialah nak mula.'], [8, 35.1, 36.03, 'Lepas mula,'], [8, 36.03, 37.25, 'lebih mudah', 'nak sambung.'],
  [9, 37.4, 38.28, 'Follow AI Sir'], [9, 38.28, 39.8, 'kalau suka belajar', 'psikologi'], [9, 39.8, DUR, 'dan fakta menarik', 'melalui animasi.'],
];
const r3 = x => +x.toFixed(3);
const sceneHTML = START.map((s, i) => { const e = i < 8 ? START[i + 1] + .45 : DUR; return `<div id="scene${i + 1}" class="clip scene" data-start="${s}" data-duration="${r3(e - s)}" data-track-index="${i % 2}" style="z-index:${i + 1}"><div class="in" id="s${i + 1}"><svg width="1080" height="1920" viewBox="0 0 1080 1920">${art[i + 1]()}</svg></div></div>`; }).join('\n');
const subHTML = SUB.map(([b, s, e, ...l], i) => `<div id="sub${i + 1}" class="clip sub" data-start="${s}" data-duration="${r3(e - s)}" data-track-index="2"><div class="sl" style="color:${scenes[b - 1].col};-webkit-text-stroke:16px ${scenes[b - 1].halo}">${l.join('<br>')}</div></div>`).join('\n');
fs.writeFileSync(__dirname + '/index.html', `<!doctype html>
<html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=1080, height=1920"><title>Kenapa kita selalu tangguh kerja</title>
<script src="assets/gsap.min.js"></script>
<style>
@font-face{font-family:Nunito;font-weight:900;src:url("assets/fonts/nunito-latin-900-normal.woff2") format("woff2")}
body{margin:0}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;background:#FCE8C6;font-family:Nunito,sans-serif}
.scene,.in{position:absolute;inset:0;overflow:hidden}
svg{display:block}
.sub{position:absolute;z-index:50;left:120px;top:1262px;width:790px;height:176px}
.sl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:64px;line-height:76px;paint-order:stroke fill;-webkit-text-stroke-linejoin:round;stroke-linejoin:round}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
${sceneHTML}
${subHTML}
<audio id="suara" src="assets/audio/suara-B.mp3" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="1"></audio>
<audio id="muzik-bunyi" src="assets/audio/muzik-bunyi.wav" data-start="0" data-duration="${DUR}" data-track-index="6" data-volume="1"></audio>
</div>
<script src="anim.js"></script>
</body></html>`);
