// 9 babak "RM9.90 lawan RM10". Safe zone: x 120-960 (910 bawah y 960), y 250-1440.
const R = require('./rig.js');
const { INK, g, rect, circ, ell, path, text, shadow } = R;
const FLOOR = 1215;
let AN = false; // true semasa bina video: arah mata dikawal oleh anim.js
const K = v => AN ? [0, 0] : v, cl = (k, x) => `<g class="${k}">${x}</g>`;
const bg = c => `<rect width="1080" height="1920" fill="${c}"/>`;
function room(wall, wall2, floor, floor2, tiles = false) {
  let s = bg(wall);
  for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" width="60" height="1090" fill="${wall2}"/>`;
  s += `<rect y="1090" width="1080" height="830" fill="${floor}"/>`;
  const ys = [1165, 1255, 1365, 1500, 1660];
  if (tiles) { ys.forEach(y => { s += path(`M0 ${y} H1080`, 'none', 4, floor2); }); for (let i = -6; i <= 6; i++) s += path(`M${540 + i * 110} 1096 L${540 + i * 300} 1920`, 'none', 4, floor2); }
  else ys.forEach((y, i) => { s += path(`M0 ${y} H1080`, 'none', 4, floor2) + [120, 420, 760, 980].map(x => path(`M${(x + i * 137) % 1080} ${y} v${[90, 110, 135, 160, 260][i]}`, 'none', 4, floor2)).join(''); });
  return s + `<rect y="1072" width="1080" height="26" fill="#fff" ${R.st(5)}/>`;
}
// barang kedai berdiri di atas papan y
const P = ['#F0564A', '#5B8DEF', '#FFC94A', '#4FAE6A', '#9C80EA', '#FF9F5A'];
function goods(x, w, y, k = 0, maxH = 120) {
  let s = '', cx = x, i = k;
  for (;;) {
    const t = i % 3, bw = [62, 46, 54][t], h = maxH * [.95, .72, .8][t], c = P[i % 6]; if (cx + bw > x + w) break;
    if (t === 0) s += rect(cx, y - h, bw, h, 5, c, 5) + rect(cx + 10, y - h * .7, bw - 20, h * .3, 4, '#fff', 0);
    if (t === 1) s += rect(cx, y - h, bw, h, 8, c, 5) + rect(cx + 2, y - h * .65, bw - 4, h * .3, 0, '#fff', 0) + path(`M${cx} ${y - h + 10} h${bw}`, 'none', 4);
    if (t === 2) s += path(`M${cx + 16} ${y - h - 18} h${bw - 32} v20 q14 8 14 28 V${y} H${cx + 2} V${y - h + 30} q0 -20 14 -28 Z`, c, 5) + rect(cx + 6, y - h * .55, bw - 12, h * .28, 3, '#fff', 0);
    cx += bw + 14; i++;
  }
  return s;
}
// rak berdiri atas lantai; rows = y papan
function shelf(x, top, w, rows, back = '#E9C79A', wood = '#C98B52') {
  let s = shadow(x + w / 2, 1172, w * .54) + rect(x, top, w, 1168 - top, 10, back);
  rows.forEach(([y, k, h]) => { s += (h ? goods(x + 28, w - 56, y, k, h) : '') + rect(x - 8, y, w + 16, 24, 6, wood); });
  return s + rect(x - 8, top - 10, w + 16, 24, 6, wood) + rect(x, 1130, w, 38, 4, wood) + path(`M${x} ${top} V1168 M${x + w} ${top} V1168`, 'none', 12);
}
const priceT = (x, y, s, size, c) => text(x, y, s, size, c);
// tag harga; (0,0) = tempat gantung, badan tag mula di y=drop
function tag(label, c, tc = '#fff', w = 330, h = 170, drop = 60, size = 92) {
  return path(`M0 0 V${drop + 26}`, 'none', 7) + path(`M${-w / 2 + 34} ${drop} H${w / 2 - 34} L${w / 2} ${drop + 34} V${drop + h} H${-w / 2} V${drop + 34} Z`, c, 8) + circ(0, drop + 24, 11, '#fff', 5) + priceT(0, drop + h * .5 + size * .5, label, size, tc);
}
const rail = (x1, x2, y) => path(`M${x1 + 30} 0 V${y} M${x2 - 30} 0 V${y}`, 'none', 10) + rect(x1, y - 9, x2 - x1, 18, 9, '#AEB8CC');
const biscuit = (w = 160, h = 200) => rect(-w / 2, -h, w, h, 10, '#FF9F5A') + rect(-w / 2, -h, w, 50, 10, '#E9743A') + text(0, -h + 38, 'BISKUT', 32, '#fff') + circ(0, -h * .38, 44, '#E8B873') + [[-16, -14], [14, -18], [18, 12], [-10, 16], [0, 0]].map(([a, b]) => circ(a, -h * .38 + b, 6, '#7A4A28', 0)).join('');
const shelfTag = (x, y, l, c) => rect(x - 80, y, 160, 62, 8, c, 6) + text(x, y + 44, l, 38, '#fff');
const coin = (r = 40) => circ(0, 0, r, '#D5DBE6') + circ(0, 0, r - 9, '#EEF1F6', 4) + text(0, r * .3, '10', r * .85);
const RED = '#E5473C', BLUE = '#3E6FD8';
const signb = (x, y, w, l, c, tc = '#fff') => path(`M${x - w / 2 + 40} 0 V${y} M${x + w / 2 - 40} 0 V${y}`, 'none', 10) + rect(x - w / 2, y, w, 92, 18, c, 8) + text(x, y + 63, l, 50, tc);
const bubble = (x, y, w, c, icon, tail = 1) => path(`M${x - w / 2 + 24} ${y} H${x + w / 2 - 24} q24 0 24 24 V${y + 74} q0 24 -24 24 H${x + tail * 20 + 18} L${x + tail * 44} ${y + 128} L${x + tail * 20 - 18} ${y + 98} H${x - w / 2 + 24} q-24 0 -24 -24 V${y + 24} q0 -24 24 -24 Z`, '#fff') + circ(x - w / 2 + 48, y + 49, 27, c, 5) + icon(x - w / 2 + 48, y + 49) + path(`M${x - w / 2 + 92} ${y + 36} H${x + w / 2 - 30} M${x - w / 2 + 92} ${y + 64} H${x + w / 2 - 64}`, 'none', 9, '#A9B2C6');
const smiley = (x, y) => circ(x - 9, y - 6, 4, INK, 0) + circ(x + 9, y - 6, 4, INK, 0) + path(`M${x - 11} ${y + 6} q11 12 22 0`, 'none', 4);
const wow = (x, y) => circ(x - 9, y - 6, 4, INK, 0) + circ(x + 9, y - 6, 4, INK, 0) + ell(x, y + 10, 5, 7, INK);
function stall(x, w, c, k) {
  let s = path(`M${x + 14} 640 V1165 M${x + w - 14} 640 V1165`, 'none', 14) + rect(x + 14, 720, w - 28, 260, 0, '#4A3478', 0) + goods(x + 34, w - 68, 968, k, 104) + rect(x, 966, w, 28, 6, '#C98B52') + rect(x + 10, 992, w - 20, 172, 6, c);
  const n = 6, q = w / n; for (let i = 0; i < n; i++) s += path(`M${x + i * q} 620 h${q} v92 a${q / 2} 26 0 0 1 ${-q} 0 Z`, i % 2 ? '#fff' : c, 5); return s;
}
const scenes = [
  { id: 1, t: '0–6.5s', dialog: 'Beza cuma 10 sen. Tapi kenapa otak kita rasa harga RM9.90 jauh lebih murah?', sub: ['Beza cuma', '10 sen.'], col: '#14532D', halo: '#F6FFEA',
    anim: 'Dua tag harga jatuh dan bergantung pada palang. Aiman pandang kiri dan kanan.',
    art: () => room('#E6F2CF', '#DBECBF', '#E4C9A0', '#CDAE82', true) + shelf(140, 720, 750, [[880, 0, 120], [1040, 4, 120]]) + rail(130, 910, 286) + g(320, 286, 1, cl('t1', tag('RM9.90', RED, '#fff', 330, 170, 60, 78))) + g(720, 286, 1, cl('t2', tag('RM10', BLUE)))
      + shadow(515, 1218, 150) + g(515, 1212 - 222 * .98, .98, R.aimanStand({ all: true, look: K([-.9, -.9]), mood: 'worry', brow: [7], tilt: -4, backArm: ['56 -168', '138 -128', '196 -214'], frontArm: ['-54 -168', '-138 -128', '-196 -214'], t1: -1, t2: 1 })) },
  { id: 2, t: '6.5–10.5s', dialog: 'Dua barang sama. Tapi tangan terus capai yang RM9.90.', sub: ['tangan terus capai', 'yang RM9.90.'], col: '#0F4C81', halo: '#F0FAFF',
    anim: 'Dua kotak biskut serupa atas rak. Aiman terus ambil yang RM9.90 dan senyum.',
    art: () => room('#CBE7F5', '#BDDFF1', '#D9C2A4', '#C2A884', true) + shelf(470, 330, 430, [[510, 1, 125], [830, 0, 0], [1080, 3, 125]], '#F3DDBB') + g(582, 828, 1, cl('b1', biscuit())) + g(788, 828, 1, cl('b2', biscuit())) + cl('s1', shelfTag(582, 846, 'RM9.90', RED)) + cl('s2', shelfTag(788, 846, 'RM10', BLUE))
      + shadow(290, 1218, 150) + g(290, 1212 - 222 * 1.12, 1.12, R.aimanStand({ all: true, fx: 16, hx: 8, look: K([1, 0]), mood: 'grin', brow: [2], tilt: 4, backArm: ['-54 -168', '-114 -92', '-84 -12'], frontArm: ['50 -165', '122 -104', '186 -206'], t1: 1, t2: 1 })) },
  { id: 3, t: '10.5–16s', dialog: 'Sebabnya, kita baca harga dari kiri ke kanan. Nombor pertama kita nampak, sembilan.', sub: ['Nombor pertama', 'kita nampak: 9'], col: '#8A3208', halo: '#FFF3E0',
    anim: 'Kamera zoom ke tag. Anak panah bergerak kiri ke kanan, angka 9 membesar.',
    art: () => room('#FFD9AE', '#FFD09C', '#E8A66C', '#D08E55', true) + rail(150, 930, 270)
      + path('M540 270 V330', 'none', 9) + path('M210 312 H870 L940 380 V790 H140 V380 Z', RED, 12) + circ(540, 350, 17, '#fff', 7) + rect(170, 400, 740, 360, 26, '#FFF6EA', 0)
      + cl('num', cl('rm', text(256, 676, 'RM', 86, '#7C8399')) + cl('ring', circ(500, 580, 150, '#FFD65C', 9)) + cl('nine', text(500, 684, '9', 292, RED)) + cl('sen', text(778, 676, '.90', 128, '#A7ADBD')))
      + cl('arrow', path('M570 868 H850', 'none', 34) + path('M840 818 L918 868 L840 918 Z', '#fff', 9) + path('M570 868 H846', 'none', 18, '#fff'))
      + cl('stick', path('M498 945 L500 738', 'none', 18) + path('M498 945 L500 738', 'none', 8, '#8A5A34')) + shadow(308, 1218, 130) + g(308, 1212, 1.02, R.brain({ all: true, look: K([.5, -1]), mood: 'grin', back: [['-136 -190', '-172 -160', '-150 -120']], front: [['132 -190', '176 -210', '186 -262']] })) },
  { id: 4, t: '16–21s', dialog: 'Otak pun cepat-cepat simpan: sembilan ringgit lebih. Bukan hampir sepuluh.', sub: ['cepat-cepat simpan:', 'sembilan ringgit lebih.'], col: '#4A2391', halo: '#F7EEFF',
    anim: 'Otak masukkan kad RM9 ke dalam laci "9". Laci "10" di atas kekal tutup.',
    art: () => { const x = 560, w = 330; let s = room('#C7B2F2', '#BCA5EC', '#8F74CF', '#7A5FBB', true) + signb(515, 290, 470, 'DALAM KEPALA', '#5A38B4');
      s += shadow(x + w / 2, 1172, 190) + rect(x, 500, w, 668, 14, '#6F86C9', 8) + path(`M${x + 14} 1168 v18 M${x + w - 14} 1168 v18`, 'none', 16);
      const dr = (y, l, f = '#8FA5E2') => rect(x + 24, y, w - 48, 176, 10, f) + rect(x + 105, y + 26, 120, 72, 8, '#fff', 5) + text(x + 165, y + 82, l, 54) + rect(x + 120, y + 120, 90, 20, 10, '#E9EDF8', 5);
      s += cl('d10', dr(526, '10')) + rect(x + 24, 722, w - 48, 190, 8, '#2E3868') + [0, 1, 2].map(i => rect(x + 52 + i * 14, 768 + i * 14, w - 132, 120, 8, ['#FFD9AE', '#FFE9C9', '#FFF6EA'][i], 5)).join('');
      s += g(692, 822, 1, cl('card', `<g transform="rotate(-6)">${rect(-66, -100, 132, 150, 12, '#fff', 7)}${text(0, 4, 'RM9', 50, RED)}</g>`));
      s += cl('dw', path(`M${x - 6} 858 H${x + w + 6} V1040 H${x - 6} Z`, '#A9BBF0', 8) + rect(x + 105, 884, 120, 72, 8, '#FFD65C', 5) + text(x + 165, 940, '9', 62) + rect(x + 120, 980, 90, 20, 10, '#E9EDF8', 5));
      return s + shadow(318, 1218, 170) + g(318, 1212, 1.14, R.brain({ all: true, fx: 14, look: K([1, -.2]), mood: 'grin', back: [['-138 -190', '-164 -160', '-146 -118']], front: [['132 -190', '200 -240', '262 -330']] })); } },
  { id: 5, t: '21–25s', dialog: 'Ini dipanggil left-digit effect, atau kesan digit kiri.', sub: ['left-digit effect,', 'atau kesan digit kiri.'], col: '#0B5F63', halo: '#F2FFFC',
    anim: 'Otak tunjuk papan hijau. Angka 9 menyala, .90 jadi pudar.',
    art: () => room('#FBE7DF', '#F7DCD2', '#CFA27B', '#B88A63') + rect(140, 280, 800, 480, 14, '#C98B52', 9) + rect(168, 308, 744, 424, 6, '#2F7A5F', 5) + rect(130, 754, 820, 22, 6, '#A66A3A') + rect(300, 744, 60, 12, 4, '#fff', 4) + rect(380, 744, 44, 12, 4, '#FFC94A', 4)
      + cl('ttl', text(540, 384, 'KESAN DIGIT KIRI', 56, '#EAF7EE') + path('M300 408 H780', 'none', 5, '#A9D6C0')) + text(258, 654, 'RM', 86, '#DDEFE4') + cl('ring', circ(476, 578, 126, '#FFD65C', 0).replace('/>', ' opacity=".22"/>') + circ(476, 578, 110, '#3B8A6D', 6).replace(INK, '#FFD65C')) + cl('nine', text(476, 660, '9', 226, '#FFE27A')) + cl('sen', text(728, 660, '.90', 136, '#5E9C84'))
      + shadow(260, 1200, 130) + rect(158, 990, 18, 205, 3, '#A66A3A') + rect(352, 990, 18, 205, 3, '#A66A3A') + rect(140, 966, 250, 28, 8, '#E9A468') + rect(168, 934, 130, 32, 5, '#5B8DEF', 5) + rect(178, 904, 112, 30, 5, '#F0564A', 5) + circ(340, 940, 25, '#E5473C', 5) + path('M340 916 q2 -16 12 -20', 'none', 6)
      + cl('stick', path('M548 910 L506 690', 'none', 18) + path('M548 910 L506 690', 'none', 8, '#E9A468'))
      + shadow(690, 1218, 160) + g(690, 1212, 1.12, R.brain({ all: true, look: K([-1, -.8]), mood: 'grin', back: [['134 -190', '170 -160', '150 -116']], front: [['-134 -190', '-166 -220', '-126 -272']] })) },
  { id: 6, t: '25–30.5s', dialog: 'Sebab tu ia rasa jauh lebih murah, walaupun bezanya cuma satu syiling 10 sen.', sub: ['bezanya cuma satu', 'syiling 10 sen.'], col: '#7A2415', halo: '#FFF1EA',
    anim: 'Mesin bayaran keluarkan satu syiling 10 sen. Aiman tengok syiling tu dan terkejut.',
    art: () => room('#F2B8A2', '#EDAC94', '#C98E78', '#B17863', true) + signb(515, 280, 380, 'BAYAR SINI', '#A83A28')
      + shadow(750, 1178, 170) + rect(700, 860, 100, 300, 8, '#8A93A8') + rect(630, 1140, 240, 36, 10, '#6B748A') + rect(600, 520, 300, 400, 26, '#EEF1F6', 8) + rect(630, 552, 240, 190, 14, '#24345E') + (AN ? cl('sc0', text(750, 616, 'BAYAR', 42, '#9FC4FF') + text(750, 690, 'RM9.90', 56, '#fff')) : '') + cl('sc1', text(750, 616, 'BAKI', 42, '#9FC4FF') + text(750, 694, '10 sen', 66, '#fff'))
      + rect(640, 776, 90, 16, 8, INK, 0) + rect(640, 812, 90, 60, 8, '#C9D0DE', 5) + rect(770, 772, 88, 104, 8, '#fff', 5) + path('M784 796 h58 M784 818 h40 M784 840 h52', 'none', 6, '#A9B2C6')
      + shadow(330, 1218, 160) + g(330, 1212 - 222 * 1.12, 1.12, R.aimanStand({ all: true, fx: 14, hx: 6, look: K([1, .6]), mood: 'shock', brow: [9], hy: -4, backArm: ['-54 -168', '-124 -108', '-96 -30'], frontArm: ['50 -165', '104 -92', '160 -156'], t1: 1, t2: 1 }) + g(164, -206, 1, cl('coin', coin(42)))) },
  { id: 7, t: '30.5–35.5s', dialog: 'Lain kali, bundarkan harga dulu. RM9.90? Anggap saja RM10.', sub: ['RM9.90?', 'Anggap saja RM10.'], col: '#17603A', halo: '#F4FFEF',
    anim: 'Tag RM9.90 berpusing dan bertukar jadi RM10. Aiman tunjuk sambil senyum.',
    art: () => room('#C9EDC2', '#BCE6B4', '#E3C798', '#CDAE7C', true) + shelf(560, 700, 330, [[860, 2, 118], [1020, 5, 118]]) + rail(130, 910, 286) + `<g class="t1"${AN ? '' : ' opacity=".55"'}>${g(290, 286, 1, cl('t1i', tag('RM9.90', RED, '#fff', 280, 150, 60, 66)))}</g>` + g(752, 286, 1, (AN ? cl('tq', tag('?', '#8A93A8', '#fff', 310, 190, 60, 110)) : '') + cl('t2', tag('RM10', '#2FA65A', '#fff', 310, 190, 60, 98)))
      + cl('arrow', path('M456 420 H510', 'none', 34) + path('M502 380 L548 420 L502 460 Z', '#fff', 8) + path('M456 420 H510', 'none', 18, '#fff'))
      + shadow(340, 1218, 150) + g(340, 1212 - 222 * 1.06, 1.06, R.aimanStand({ all: true, fx: 12, hx: 4, look: K([.8, -1]), mood: 'grin', brow: [2], tilt: 4, backArm: ['-54 -168', '-114 -92', '-84 -12'], frontArm: ['52 -166', '136 -168', '186 -292'], t1: 1, t2: 1 })) },
  { id: 8, t: '35.5–39s', dialog: 'Nampak murah, tak semestinya berbaloi.', sub: ['Nampak murah, tak', 'semestinya berbaloi.'], col: '#FFE3C2', halo: '#1C2A5A',
    anim: 'Aiman letak balik kotak biskut yang dia tak perlu. Otak angguk setuju.',
    art: () => { let s = bg('#6C83C9') + `<rect width="1080" height="260" fill="#5369B4"/>` + ell(200, 180, 120, 26, '#8C9FDB') + circ(880, 150, 46, '#FFE7B8', 0);
      s += `<rect y="1130" width="1080" height="790" fill="#5C638F"/>` + path('M0 1130 H1080', 'none', 7) + [1270, 1480, 1720].map(y => path(`M0 ${y} H1080`, 'none', 4, '#4C5380')).join('') + [150, 520, 890].map((x, i) => path(`M${x} 1134 L${x + (x - 540) * .9} 1920`, 'none', 4, '#4C5380')).join('');
      s += rect(-20, 280, 1120, 850, 0, '#E09A78', 8) + rect(150, 296, 780, 116, 18, '#2F4B8F', 8) + text(540, 380, 'KEDAI RUNCIT', 76, '#FFF1D6');
      const n = 9, q = 800 / n; for (let i = 0; i < n; i++) s += path(`M${140 + i * q} 440 h${q} v84 a${q / 2} 28 0 0 1 ${-q} 0 Z`, i % 2 ? '#fff' : '#E5473C', 6);
      s += rect(150, 600, 220, 530, 6, '#7A4A28', 8) + rect(178, 630, 164, 260, 6, '#FFE6A6', 5) + circ(346, 940, 11, '#FFC94A', 5) + rect(430, 610, 470, 300, 8, '#FFE6A6', 9) + goods(460, 410, 900, 1, 120) + path('M430 902 H900', 'none', 9) + path('M665 610 V900', 'none', 9);
      s += shadow(775, 1206, 160) + path('M668 1010 V1200 M882 1010 V1200', 'none', 16) + rect(650, 990, 250, 30, 8, '#C98B52') + rect(664, 1020, 222, 60, 4, '#E9A468') + text(775, 1066, 'RM9.90', 42) + g(840, 990, .56, biscuit()) + cl('box', g(730, 936, .56, biscuit()));
      return s + shadow(242, 1218, 105) + g(242, 1212, .66, cl('ot', R.brain({ all: true, fx: 12, look: K([1, -.2]), happy: true, mood: 'smile', back: [['-136 -180', '-166 -150', '-150 -110'], ['134 -180', '166 -150', '150 -110']] })))
        + shadow(500, 1218, 140) + g(500, 1212 - 222 * .96, .96, cl('ai', R.aimanStand({ all: true, fx: 14, hx: 6, look: K([1, .8]), mood: 'calm', brow: [2], tilt: 5, backArm: ['-54 -168', '-114 -92', '-84 -12'], frontArm: ['50 -165', '118 -80', '190 -120'], t1: 1, t2: 1 }))); } },
  { id: 9, t: '39–45s', dialog: 'Pada kau, harga hujung .90 ni bijak atau tipu mata? Aku nak baca pendapat kau kat komen.', sub: ['bijak atau', 'tipu mata?'], col: '#FFD3F0', halo: '#2B1550',
    anim: 'Aiman angkat papan "Bijak", Otak angkat papan "Tipu mata". Buih komen muncul satu-satu.',
    art: () => { let s = bg('#3A2470') + [[90, 330], [500, 120], [980, 400], [760, 90], [250, 90]].map(([x, y]) => circ(x, y, 5, '#fff', 0)).join('') + `<rect y="1130" width="1080" height="790" fill="#4B3280"/>` + path('M0 1130 H1080', 'none', 7) + ell(515, 1218, 400, 58, '#5D419A');
      const L = (y0) => { let q = path(`M-10 ${y0} Q270 ${y0 + 110} 540 ${y0} T1090 ${y0}`, 'none', 6); return q; };
      s += stall(125, 370, '#E5473C', 0) + stall(535, 370, '#2AA79B', 3) + path('M-10 170 Q270 280 540 190 Q810 280 1090 170', 'none', 6) + [[90, 209], [200, 231], [320, 236], [430, 219], [650, 215], [760, 232], [880, 226], [990, 200]].map(([x, y], i) => rect(x - 7, y - 8, 14, 14, 3, INK, 0) + circ(x, y + 18, 14, ['#FFE27A', '#FF9FB6', '#9BE3F2'][i % 3], 4)).join('');
      const hd = (x, y, r0, f) => `<g class="hand" transform="translate(${x} ${y})">${circ(0, 0, r0, f)}</g>`;
      const bd = (k, y, sc, l, w, f) => g(0, y, sc, cl(k, rect(-w / 2, -112, w, 112, 16, '#fff', 8) + rect(-w / 2 + 13, -99, w - 26, 86, 9, f, 0) + cl('lb', text(0, -38, l, 52, '#fff'))));
      s += g(540, 190, 1, cl('tag', tag('RM9.90', '#E5473C', '#fff', 220, 124, 96, 52)));
      s += [[256, 292, 244, '#9BE3F2', smiley, 1], [794, 300, 236, '#FFB4C6', wow, -1], [560, 442, 240, '#FFE27A', smiley, 1]].map((a, i) => cl('bu' + i, bubble(...a))).join('');
      return s + shadow(300, 1218, 130) + g(300, 1212 - 222 * .88, .88, cl('ai', R.aimanStand({ all: true, look: K([.6, 0]), mood: 'grin', brow: [2] }) + bd('bd1', -418, 1.1, 'Bijak', 260, '#2FA65A')
          + cl('ab', R.bent(['-56 -168', '-138 -230', '-116 -422'], 40, '#2AA79B') + hd(-116, -422, 21, '#F3BE93')) + cl('af', R.bent(['56 -168', '138 -230', '116 -422'], 40, '#2AA79B') + hd(116, -422, 21, '#F3BE93'))))
        + shadow(715, 1218, 140) + g(715, 1212, 1, cl('ot', R.brain({ all: true, look: K([-.6, 0]), mood: 'grin' }) + bd('bd2', -336, 1, 'Tipu mata', 310, '#E5473C')
          + [-1, 1].map((d, i) => cl('hg' + i, R.limb([`${d * 138} -200`, `${d * 190} -250`, `${d * 128} -342`], 22, '#E07A9B') + hd(d * 128, -342, 17, '#F591AE'))).join(''))); } },
];
const subtitle = s => s.sub.map((l, i) => text(515, 1332 + i * 76, l, 64, s.col, `stroke="${s.halo}" stroke-width="16" paint-order="stroke" stroke-linejoin="round"`)).join('');
module.exports = { scenes, subtitle, room, FLOOR, setAnim: v => { AN = v; } };
