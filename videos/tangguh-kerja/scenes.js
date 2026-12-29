// 9 babak "Tangguh kerja". Safe zone: x 120-960 (910 bawah y 960), y 250-1440.
const R = require('./rig.js');
const { INK, g, rect, circ, ell, path, text, shadow } = R;
const FLOOR = 1215; // garisan tapak kaki
function room(wall, wall2, floor, floor2) {
  let s = `<rect width="1080" height="1920" fill="${wall}"/>`;
  for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" width="60" height="1090" fill="${wall2}"/>`;
  s += `<rect y="1090" width="1080" height="830" fill="${floor}"/>`;
  [1165, 1255, 1365, 1500, 1660].forEach((y, i) => { s += path(`M0 ${y} H1080`, 'none', 4, floor2) + [120, 420, 760, 980].map(x => path(`M${(x + i * 137) % 1080} ${y} v${[90, 110, 135, 160, 260][i]}`, 'none', 4, floor2)).join(''); });
  return s + `<rect y="1072" width="1080" height="26" fill="#fff" ${R.st(5)}/>`;
}
// Aiman duduk di meja. s = skala, hx = x pinggul
function sitting(hx, s, o, { deskX = 96, deskW = 416, onDesk = '', drawer = false } = {}) {
  const a = R.aimanSit(o), y = FLOOR - 190 * s;
  return shadow(hx + 185 * s, FLOOR + 4, 315 * s) + g(hx, y, s, a.back + R.desk(deskX, deskW, { drawer }) + onDesk + a.front);
}
const scenes = [
  { id: 1, t: '0–6s', dialog: 'Pernah tak, kerja yang sepatutnya siap dalam 30 minit, akhirnya kita tangguh sampai tiga hari?', sub: ['…akhirnya kita tangguh', 'sampai tiga hari?'], col: '#1D3A6E', halo: '#FFF4DE',
    anim: 'Aiman garu kepala. Kalendar terkoyak: Isnin, Selasa, Rabu.',
    art: () => room('#FCE8C6', '#FADFB4', '#DDA672', '#C78D59') + R.win(150, 290, 230, 195, 'pagi') + R.calendar(452, 290, 190, 'RABU') + R.list(716, 296, 226, 0)
      + sitting(296, 1.18, { fx: 16, hx: 10, look: [1, .5], mood: 'worry', brow: [8], tilt: -4, backArm: ['50 -165', '120 -96', '186 -106'], frontArm: ['-52 -168', '-116 -236', '-72 -330'], t2: 1 }, { onDesk: R.laptop(250, -86, '#EAF2FF') + R.docLines(250, -86, 1) })
      + R.torn(236, 1238, -8, 'ISNIN') + R.torn(560, 1240, 7, 'SELASA') },
  { id: 2, t: '6–9.5s', dialog: 'Kita tahu ia penting, tapi tangan tetap capai telefon.', sub: ['tapi tangan tetap', 'capai telefon.'], col: '#0B5F63', halo: '#E9FFFB',
    anim: 'Kamera lebih dekat. Aiman scroll telefon dan tersenyum, laptop dibiarkan.',
    art: () => room('#CDEDE4', '#C0E6DB', '#D9A06B', '#C28753') + R.list(690, 290, 240, 0) + R.win(478, 300, 170, 195, 'pagi')
      + sitting(314, 1.36, { fx: 14, hx: 12, look: [.8, 1], mood: 'grin', brow: [2], tilt: 6, hy: 4, backArm: ['50 -165', '104 -98', '152 -106'], frontArm: ['-46 -160', '-20 -62', '96 -140'], held: R.phone(112, -186, 10), t2: 1 }, { deskX: 88, deskW: 344, onDesk: R.laptop(226, -86, '#EAF2FF') + R.docLines(226, -86, 1) }) },
  { id: 3, t: '9.5–12.5s', dialog: 'Sedar-sedar, hari dah malam. Kerja masih kosong.', sub: ['Sedar-sedar,', 'hari dah malam.'], col: '#A9DDFF', halo: '#141C40',
    anim: 'Jarum jam berpusing laju, langit jadi gelap. Aiman terkejut.',
    art: () => room('#33437C', '#2E3D73', '#4B3F5E', '#3C324E') + R.win(150, 290, 230, 195, 'malam') + g(560, 415, 1, R.clock(112, 335, 60, '#F4F7FF') + path('M-66 -40 A78 78 0 0 1 40 -66 M66 40 A78 78 0 0 1 -40 66', 'none', 7, '#8FB4F0')) + R.list(724, 300, 216, 0)
      + sitting(296, 1.18, { fx: 12, hx: 6, look: [.6, .3], mood: 'shock', brow: [9], hy: -6, backArm: ['56 -170', '130 -212', '92 -280'], frontArm: ['-54 -170', '-116 -214', '-76 -282'], t1: -1, t2: 1 }, { onDesk: R.laptop(210, -86, '#fff') + path('M424 -206 L468 -178 L486 -86 L330 -86 Z', '#FFE9A8', 0).replace('/>', ' opacity=".45"/>') + g(462, -86, .9, R.lamp()) })},
  { id: 4, t: '12.5–16.5s', dialog: 'Ini bukan semata-mata malas. Otak kita memang suka ganjaran segera.', sub: ['Otak kita memang suka', 'ganjaran segera.'], col: '#4A2391', halo: '#FFF3FA',
    anim: 'Otak masuk ke pentas, melambai, matanya bersinar nampak hadiah.',
    art: () => { let s = `<rect width="1080" height="1920" fill="#8E6BD8"/>` + `<path d="M540 250 L250 1120 H830 Z" fill="#fff" opacity=".18"/>`;
      s += `<rect y="1090" width="1080" height="830" fill="#E8B4D8"/>` + path('M0 1090 H1080', 'none', 7) + ell(540, 1222, 390, 62, '#F7D3EA');
      const cur = (d) => { let c = ''; for (let i = 0; i < 4; i++) { const x = d > 0 ? i * 42 : 1080 - i * 42; c += path(`M${x} 0 h${d * 46} C${x + d * 60} 500 ${x + d * 20} 800 ${x + d * (40 - i * 6)} 1130 H${x} Z`, i % 2 ? '#C93A6B' : '#DE4C7E', 6); } return c; };
      s += cur(1) + cur(-1); for (let i = 0; i < 9; i++) s += path(`M${i * 120} 0 h120 v170 a60 52 0 0 1 -120 0 Z`, i % 2 ? '#C93A6B' : '#DE4C7E', 6);
      s += path('M380 200 V300 M700 200 V300', 'none', 10) + rect(280, 290, 520, 104, 20, '#FFD65C', 8) + text(540, 360, 'DALAM KEPALA', 52);
      return s + shadow(415, 1218, 150) + g(415, 1212, 1.42, R.brain({ fx: 14, star: true, mood: 'grin', back: [['-138 -190', '-178 -230', '-164 -290']], front: [['132 -180', '160 -160', '182 -196']] }))
        + shadow(785, 1218, 110) + rect(700, 1010, 170, 200, 10, '#7B5BD6') + rect(684, 990, 202, 32, 8, '#9C80EA') + g(785, 988, 1.1, R.gift(130)); } },
  { id: 5, t: '16.5–20.5s', dialog: 'Scroll telefon, seronoknya terus dapat. Siapkan kerja, ganjarannya lambat.', sub: ['Siapkan kerja,', 'ganjarannya lambat.'], col: '#14532D', halo: '#F1FFE6',
    anim: 'Jalan bercabang dua: hadiah kecil dekat, piala besar jauh. Otak pandang kiri dan kanan.',
    art: () => outdoor('#AEE3F8', '#E9F8FF', '#8FD07C', '#74BD69', '#5FA958') + g(745, 588, .92, R.trophy()) + g(866, 905, .95, R.sign('NANTI', '#7B5BD6', 170, 90))
      + shadow(235, 1010, 95) + g(235, 1005, 1, R.gift(140)) + g(240, 846, 1, R.sign('SEKARANG', '#F0564A', 230, 70))
      + shadow(520, 1218, 130) + g(520, 1212, 1.12, R.brain({ look: [1, -1], mood: 'think', back: [['-136 -180', '-176 -160', '-186 -120']], front: [['130 -170', '196 -150', '96 -132']] })) },
  { id: 6, t: '20.5–24.5s', dialog: 'Jadi otak pilih yang cepat, walaupun yang lambat lebih penting.', sub: ['Jadi otak pilih', 'yang cepat…'], col: '#9A2C1C', halo: '#FFF3DC',
    anim: 'Otak berlari dan peluk hadiah kecil. Piala besar tertinggal di belakang.',
    art: () => outdoor('#FFD9A0', '#FFF1D2', '#C9C56A', '#B3B058', '#98994A') + g(745, 588, .92, R.trophy()) + g(866, 905, .95, R.sign('NANTI', '#7B5BD6', 170, 90))
      + g(240, 900, 1, R.sign('SEKARANG', '#F0564A', 230, 190))
      + shadow(440, 1218, 190) + g(440, 1212, 1.42, R.brain({ happy: true, mood: 'grin', back: [] }) + g(0, -30, 1, R.gift(90)) + R.limb(['-134 -176', '-150 -76', '-54 -60'], 22, '#E07A9B') + circ(-52, -60, 17, '#F591AE') + R.limb(['134 -176', '150 -76', '54 -60'], 22, '#E07A9B') + circ(52, -60, 17, '#F591AE')) },
  { id: 7, t: '24.5–29s', dialog: 'Cuba teknik lima minit: janji buat kerja itu lima minit saja.', sub: ['Cuba teknik', 'lima minit'], col: '#A8430B', halo: '#FFF6E6',
    anim: 'Pagi baru. Telefon masuk laci, Aiman putar pemasa ke 5:00.',
    art: () => room('#FFE0C2', '#FFD6B0', '#E0AC7A', '#C99260') + R.win(150, 290, 250, 195, 'cerah') + R.list(690, 296, 240, 0)
      + sitting(296, 1.18, { fx: 16, hx: 10, look: [1, .8], mood: 'calm', brow: [3], backArm: ['50 -165', '112 -90', '176 -106'], frontArm: ['-46 -160', '40 -84', '150 -132'], t2: 1 }, { drawer: true, onDesk: g(238, -86, 1, R.timer(1)) + R.laptop(336, -86, '#EAF2FF') + R.docLines(336, -86, 1) }) },
  { id: 8, t: '29–34s', dialog: 'Selalunya, bahagian paling susah ialah nak mula. Lepas mula, lebih mudah nak sambung.', sub: ['Lepas mula, lebih', 'mudah nak sambung.'], col: '#17603A', halo: '#F4FFEF',
    anim: 'Aiman menaip makin lancar. Senarai kerja ditanda satu per satu.',
    art: () => room('#DDF3C8', '#D2EDB9', '#E3B482', '#CC9A68') + R.win(150, 290, 250, 195, 'cerah') + R.list(690, 296, 240, 3)
      + sitting(296, 1.18, { fx: 16, hx: 12, look: [1, .5], mood: 'grin', brow: [3], tilt: 3, backArm: ['50 -165', '124 -92', '218 -112'], frontArm: ['-46 -160', '20 -78', '186 -108'], t1: 1, t2: 1 }, { onDesk: R.laptop(236, -86, '#EAF2FF') + R.docLines(236, -86, 5, '#3E9C63') + g(468, -86, .62, R.timer(1, '0:00')) }) },
  { id: 9, t: '34–40s', dialog: 'Follow AI Sir kalau suka belajar psikologi dan fakta menarik melalui animasi.', sub: ['Belajar psikologi', 'melalui animasi'], col: '#FFFFFF', halo: '#3B1C82',
    anim: 'Aiman dan Otak melambai di sebelah papan "Follow AI Sir".',
    art: () => { let s = `<rect width="1080" height="1920" fill="#7A55D9"/>`; for (let i = 0; i < 12; i++) s += `<path d="M540 760 L${540 + 1700 * Math.cos(i * Math.PI / 6)} ${760 + 1700 * Math.sin(i * Math.PI / 6)} L${540 + 1700 * Math.cos((i + .5) * Math.PI / 6)} ${760 + 1700 * Math.sin((i + .5) * Math.PI / 6)} Z" fill="#8965E4"/>`;
      s += `<rect y="1090" width="1080" height="830" fill="#5A38B4"/>` + path('M0 1090 H1080', 'none', 7) + ell(515, 1215, 385, 60, '#6D49CB');
      s += rect(250, 560, 22, 610, 4, '#B9743F') + rect(768, 560, 22, 610, 4, '#B9743F') + rect(170, 270, 700, 290, 34, '#FFFDF4', 9) + rect(196, 296, 648, 238, 22, '#FFD65C', 0) + text(520, 398, 'Follow', 84, '#5A38B4') + text(520, 500, 'AI Sir', 112);
      return s + shadow(330, 1216, 130) + g(330, 1212 - 222 * .92, .92, R.aimanStand({ mood: 'grin', brow: [2], backArm: ['56 -168', '112 -88', '84 -8'], frontArm: ['-54 -168', '-138 -196', '-158 -300'], t1: -1, t2: 1 }))
        + shadow(690, 1216, 130) + g(690, 1212, 1.22, R.brain({ mood: 'grin', back: [['-134 -180', '-168 -150', '-160 -110'], ['134 -190', '166 -230', '156 -290']] })); } },
];
function outdoor(sky, cloud, a, b, c) {
  return `<rect width="1080" height="1920" fill="${sky}"/>` + ell(210, 330, 90, 34, cloud) + ell(270, 305, 60, 40, cloud) + ell(480, 420, 70, 24, cloud)
    + `<path d="M0 800 Q180 640 420 740 Q560 520 760 575 Q960 600 1080 730 V1920 H0 Z" fill="${b}" ${R.st(6)}/>`
    + `<path d="M0 960 Q300 830 600 880 Q860 900 1080 850 V1920 H0 Z" fill="${a}" ${R.st(6)}/>`
    + `<path d="M380 1920 C400 1500 440 1300 430 1180 C400 1080 280 1040 -20 1040 L-20 985 C330 970 470 1020 530 1085 C600 1000 860 960 800 860 C750 790 640 800 690 690 C700 640 715 610 722 588 L770 588 C765 640 745 690 760 730 C800 780 900 800 890 890 C880 1000 670 1060 640 1180 C640 1300 720 1500 760 1920 Z" fill="#F3DDAE" ${R.st(6)}/>`
    + [[90, 1130], [960, 1080], [900, 1200], [120, 1330], [980, 1400]].map(([x, y]) => path(`M${x - 18} ${y} q4 -24 -6 -34 M${x} ${y} v-40 M${x + 18} ${y} q-4 -24 6 -34`, 'none', 7, c)).join('');
}
const subtitle = s => s.sub.map((l, i) => text(515, 1332 + i * 76, l, 64, s.col, `stroke="${s.halo}" stroke-width="16" paint-order="stroke" stroke-linejoin="round"`)).join('');
module.exports = { scenes, subtitle, room, outdoor, sitting, FLOOR };
