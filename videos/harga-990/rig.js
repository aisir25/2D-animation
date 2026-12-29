// Watak dan prop (SVG). Dipakai untuk storyboard dan kemudian untuk video.
const INK = '#1F2A44';
const st = (w = 6, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const g = (x, y, s, inner, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})" ${extra}>${inner}</g>`;
const rect = (x, y, w, h, r, f, sw = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${sw ? st(sw) : ''}/>`;
const circ = (x, y, r, f, sw = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${sw ? st(sw) : ''}/>`;
const ell = (x, y, a, b, f, sw = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${sw ? st(sw) : ''}/>`;
const path = (d, f = 'none', sw = 6, c = INK) => `<path d="${d}" fill="${f}" ${sw ? st(sw, c) : ''}/>`;
const text = (x, y, s, size, f = INK, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" text-anchor="middle" font-family="Nunito" font-weight="900" ${extra}>${s}</text>`;
const shadow = (x, y, a, o = .18) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${a * .11}" fill="${INK}" opacity="${o}"/>`;

// anggota badan: titik sendi, garisan luar tebal + isi
function limb(p, w, color) {
  const d = p.length === 3 ? `M${p[0]} Q${p[1]} ${p[2]}` : `M${p.join(' L')}`;
  return path(d, 'none', w + 12) + path(d, 'none', w, color);
}
const bent = (p, w, color) => { const d = `M${p.join(' L')}`; return path(d, 'none', w + 12) + path(d, 'none', w, color); };

const SKIN = '#F3BE93', SKIN2 = '#E5A477', HOOD = '#2AA79B', HOOD2 = '#1E8A80', PANTS = '#6C7488', HAIR = '#2A2536';

function hand(x, y, thumb = -1) {
  return circ(x, y, 21, SKIN) + path(`M${x + thumb * 10} ${y - 12} q${thumb * 16} -10 ${thumb * 14} -20`, 'none', 20) + path(`M${x + thumb * 10} ${y - 12} q${thumb * 16} -10 ${thumb * 14} -20`, 'none', 9, SKIN) + circ(x, y, 18, SKIN, 0);
}

function face({ fx = 0, look = [0, 0], mood = 'smile', brow = [0, 0], lid = 0, all = false }) {
  const eye = (x) => ell(x, -8, 17, 21, '#fff', 4) + `<g class="pup">${circ(x + look[0] * 7, -7 + look[1] * 9, 9.5, INK, 0) + circ(x + look[0] * 7 + 3, -11 + look[1] * 9, 3.2, '#fff', 0)}</g>`
    + (lid ? `<path d="M${x - 19} -8 a19 23 0 0 1 38 0 z" fill="${SKIN}" ${st(4)}/>` : '');
  const br = (x, t) => path(`M${x - 17} ${-42 + t} Q${x} ${-52 - Math.abs(t) / 3} ${x + 17} ${-42 - t}`, 'none', 7, HAIR);
  const M = {
    smile: path('M-20 34 Q0 54 20 34', 'none', 6),
    grin: path('M-25 28 Q0 34 25 28 Q20 60 0 60 Q-20 60 -25 28 Z', '#8C2F3B', 5) + path('M-19 33 Q0 38 19 33 L17 40 Q0 44 -17 40 Z', '#fff', 0),
    worry: path('M-18 44 Q-6 32 4 40 T20 40', 'none', 6),
    shock: ell(0, 44, 13, 18, '#8C2F3B', 5),
    calm: path('M-14 38 Q0 47 16 36', 'none', 6),
  };
  const m = all ? Object.entries(M).map(([k, v]) => `<g class="m m-${k}" opacity="${k === mood ? 1 : 0}">${v}</g>`).join('') : M[mood];
  return `<g transform="translate(${fx} 0)"><g class="eyes">${eye(-31)}${eye(31)}</g><g class="brows">${br(-31, brow[0])}${br(31, -brow[0])}</g>${path(`M${fx / 5} 8 q9 9 -2 14`, 'none', 5, '#C47F55')}${ell(-48, 24, 11, 7, '#F09A86')}${ell(48, 24, 11, 7, '#F09A86')}${m}</g>`;
}

function head(o) {
  const fx = o.fx || 0;
  const ears = circ(-80 + fx * .3, 4, 17, SKIN2) + (fx > 12 ? '' : circ(80 + fx * .3, 4, 17, SKIN2));
  return `<g class="head"><g transform="translate(${o.hx || 0} ${-292 + (o.hy || 0)}) rotate(${o.tilt || 0})">
    ${path('M-84 -10 C-100 -96 -40 -118 6 -112 C62 -114 98 -76 84 -4 L70 20 L-72 20 Z', HAIR)}${ears}
    ${path('M-76 -22 C-80 58 -44 84 0 84 C44 84 80 58 76 -22 C74 -62 -74 -62 -76 -22 Z', SKIN)}
    ${face(o)}
    ${path('M-82 -18 C-92 -92 -44 -116 4 -110 C66 -112 94 -74 82 -18 C74 -40 62 -54 46 -62 C24 -44 -14 -46 -34 -66 C-46 -52 -70 -50 -82 -18 Z', HAIR)}
    ${path('M-2 -108 C6 -132 28 -132 34 -122 C26 -120 24 -112 26 -106 Z', HAIR)}</g></g>`;
}

function torso(hx = 0) {
  return limb([`${hx * .5} -205`, `${hx * .5} -222`, `${hx * .7} -232`], 34, SKIN2)
    + path('M-66 -196 C-50 -214 50 -214 66 -196 C80 -150 76 -60 72 14 C40 24 -40 24 -72 14 C-76 -60 -80 -150 -66 -196 Z', HOOD)
    + path('M-50 -204 C-34 -168 34 -168 50 -204 C30 -220 -30 -220 -50 -204 Z', HOOD2)
    + path('M-40 -50 L40 -50 L52 -2 L-52 -2 Z', HOOD2, 5)
    + path('M-15 -178 v34 M15 -178 v28', 'none', 5, '#fff');
}
const shoe = (x, y, d = 1) => path(`M${x - 24 * d} ${y - 22} L${x + 14 * d} ${y - 22} C${x + 30 * d} ${y - 14} ${x + 54 * d} ${y - 12} ${x + 54 * d} ${y + 10} L${x - 26 * d} ${y + 10} Z`, '#fff') + path(`M${x - 26 * d} ${y + 4} H${x + 54 * d}`, 'none', 5, '#9AA3B8');
const arm = (p, thumb, held = '', cls = 'arm') => `<g class="${cls}">${bent(p, 40, HOOD)}${held}<g class="hand" transform="translate(${p[p.length - 1]})">${hand(0, 0, thumb)}</g></g>`;

// pinggul = (0,0); tapak kasut di y=+222 (berdiri) atau y=+190 (duduk)
function aimanStand(o = {}) {
  return bent(['-34 6', '-36 110', '-38 195'], 50, PANTS) + bent(['34 6', '36 110', '38 195'], 50, PANTS)
    + shoe(-40, 212, -1) + shoe(40, 212, 1) + (o.backArm ? arm(o.backArm, o.t1 ?? 1, '', 'ab') : '') + torso(o.hx) + head(o) + (o.frontArm ? arm(o.frontArm, o.t2 ?? 1, '', 'af') : '');
}
const chair = () => path('M-96 40 L-122 -190', 'none', 34) + path('M-96 40 L-122 -190', 'none', 22, '#F0A23B') + rect(-108, 34, 170, 26, 12, '#F0A23B')
  + rect(-36, 60, 18, 88, 4, '#8A93A8', 5) + path('M-92 178 L-27 146 L38 178', 'none', 22) + path('M-92 178 L-27 146 L38 178', 'none', 10, '#8A93A8') + circ(-92, 180, 10, INK, 0) + circ(38, 180, 10, INK, 0);
// parts: belakang meja / depan meja (tangan)
function aimanSit(o = {}) {
  return {
    back: chair() + (o.backArm ? arm(o.backArm, o.t1 ?? 1, '', 'ab') : '') + bent(['20 0', '150 -4', '162 160'], 50, '#5A6276') + shoe(162, 180, 1)
      + torso(o.hx) + bent(['-14 4', '118 8', '126 160'], 52, PANTS) + shoe(126, 180, 1) + head(o),
    front: o.frontArm ? arm(o.frontArm, o.t2 ?? 1, o.held || '', 'af') : '',
  };
}

// meja: permukaan atas di y=-86 relatif pinggul, lantai di y=190
function desk(x, w, { drawer = false } = {}) {
  let s = rect(x + 18, -62, 20, 252, 4, '#B9743F') + rect(x + w - 150, -62, 132, 252, 8, '#D58F54');
  s += rect(x + w - 138, 42, 108, 60, 8, '#E3A56C', 5) + circ(x + w - 84, 72, 7, INK, 0) + rect(x + w - 138, 112, 108, 60, 8, '#E3A56C', 5) + circ(x + w - 84, 142, 7, INK, 0);
  if (drawer) {
    s += rect(x + w - 138, -46, 108, 78, 6, '#7A4A28', 5)
      + `<g transform="rotate(-8 ${x + w - 84} -10)">${rect(x + w - 104, -44, 40, 66, 8, INK, 4)}${rect(x + w - 99, -38, 30, 50, 4, '#6FD0E8', 0)}</g>`
      + rect(x + w - 146, -6, 124, 48, 8, '#F0B881') + circ(x + w - 84, 18, 7, INK, 0);
  } else s += rect(x + w - 138, -38, 108, 70, 8, '#E3A56C', 5) + circ(x + w - 84, -3, 7, INK, 0);
  return s + rect(x, -86, w, 26, 10, '#E9A468');
}
function laptop(x, y, screen) { // engsel di (x,y); skrin menghadap penonton sedikit
  return path(`M${x} ${y - 8} L${x + 34} ${y - 150} L${x + 196} ${y - 150} L${x + 162} ${y - 8} Z`, '#4A556F')
    + path(`M${x + 14} ${y - 18} L${x + 42} ${y - 139} L${x + 182} ${y - 139} L${x + 153} ${y - 18} Z`, screen, 0)
    + path(`M${x - 40} ${y} L${x + 164} ${y} L${x + 164} ${y - 13} L${x - 30} ${y - 13} Z`, '#AEB8CC', 5);
}
const docLines = (x, y, n, c = '#6E86B8') => Array.from({ length: n }, (_, i) => path(`M${x + 62 - i * 5} ${y - 120 + i * 21} h${[86, 100, 70, 94][i % 4]}`, 'none', 7, c)).join('');
const docAnim = (x, y, n, c) => Array.from({ length: n }, (_, i) => `<g class="ln n${i}">${path(`M${x + 62 - i * 5} ${y - 120 + i * 21} h${[86, 100, 70, 94][i % 4]}`, 'none', 7, c)}</g>`).join('');
const phone = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${rect(-25, -48, 50, 92, 10, INK, 4)}${rect(-19, -40, 38, 74, 5, '#8FE3F5', 0)}${rect(-14, -34, 28, 22, 3, '#FF8FA3', 0)}${rect(-14, -6, 28, 6, 3, '#fff', 0)}${rect(-14, 6, 20, 6, 3, '#fff', 0)}</g>`;

function brain(o = {}) { // tapak kaki di (0,0)
  const A = '#F591AE', B = '#D9688C', L = '#E07A9B';
  const bArm = (k) => (p, i) => `<g class="${k}${i}">${limb(p, 22, L)}<g class="hand" transform="translate(${p[2]})">${circ(0, 0, 17, A)}</g></g>`;
  return `<g class="l0">${bent(['-42 -110', '-46 -60', '-46 -14'], 22, L)}${ell(-56, -10, 32, 15, '#5B4BB5', 6)}</g><g class="l1">${bent(['42 -110', '46 -60', '46 -14'], 22, L)}${ell(56, -10, 32, 15, '#5B4BB5', 6)}</g><g class="bb">`
    + (o.back || []).map(bArm('ba')).join('')
    + path('M-8 -300 C-40 -332 -96 -318 -106 -284 C-150 -276 -164 -232 -146 -204 C-164 -168 -140 -124 -100 -122 C-76 -92 -28 -92 0 -108 C28 -92 76 -92 100 -122 C140 -124 164 -168 146 -204 C164 -232 150 -276 106 -284 C96 -318 40 -332 -8 -300 Z', A, 7)
    + path('M0 -302 C-10 -286 8 -278 0 -262 M-104 -282 C-84 -290 -66 -276 -70 -262 M-144 -204 C-128 -214 -112 -204 -112 -192 M104 -282 C84 -290 66 -276 70 -262 M144 -204 C128 -214 112 -204 112 -192 M-46 -300 C-38 -290 -42 -280 -48 -276 M50 -300 C42 -290 46 -280 52 -276 M-98 -124 C-100 -138 -88 -146 -78 -142 M98 -124 C100 -138 88 -146 78 -142', 'none', 7, B)
    + `<g transform="translate(${o.fx || 0} -204) scale(1.12)">${brainFace(o)}</g>`
    + (o.front || []).map(bArm('fa')).join('') + (o.hold || '') + (o.hug || []).map(bArm('hg')).join('') + '</g>';
}
function brainFace({ look = [0, 0], mood = 'grin', star = false, happy = false, all = false }) {
  const e = (x, star, happy) => happy ? path(`M${x - 17} 0 Q${x} -24 ${x + 17} 0`, 'none', 7)
    : ell(x, -6, 20, 25, '#fff', 4) + (star ? starS(x, -5, 15, '#F7B52C', 0) : `<g class="pup">${circ(x + look[0] * 8, -5 + look[1] * 9, 11, INK, 0) + circ(x + look[0] * 8 + 4, -10 + look[1] * 9, 3.5, '#fff', 0)}</g>`);
  const M = { grin: path('M-24 30 Q0 36 24 30 Q20 58 0 58 Q-20 58 -24 30 Z', '#8C2F3B', 5), think: path('M-14 42 Q2 32 18 40', 'none', 6), smile: path('M-18 32 Q0 50 18 32', 'none', 6) };
  const two = (a, b) => e(-34, a, b) + e(34, a, b), v = (c, on, x) => `<g class="${c}" opacity="${on ? 1 : 0}">${x}</g>`;
  const m = all ? Object.entries(M).map(([k, x]) => v(`m m-${k}`, k === mood, x)).join('') : M[mood];
  return (all ? v('eyes eo', !star && !happy, two(false, false)) + v('eyes es', star, two(true, false)) + v('eyes eh', happy, two(false, true)) : two(star, happy)) + ell(-58, 24, 12, 7, '#E9577F') + ell(58, 24, 12, 7, '#E9577F') + m;
}
function starS(x, y, r, f, sw = 5) { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; d += `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)} `; } return path(d + 'Z', f, sw); }

const gift = (w = 130, c = '#FF6B6B') => { const h = w * .72; return rect(-w / 2, -h, w, h, 8, c) + rect(-w * .1, -h, w * .2, h, 0, '#FFD65C', 5) + rect(-w * .57, -h - w * .2, w * 1.14, w * .24, 8, c) + rect(-w * .1, -h - w * .2, w * .2, w * .24, 0, '#FFD65C', 5) + path(`M0 ${-h - w * .2} C${-w * .1} ${-h - w * .55} ${-w * .42} ${-h - w * .5} ${-w * .34} ${-h - w * .28} C${-w * .28} ${-h - w * .2} ${-w * .1} ${-h - w * .2} 0 ${-h - w * .2} C${w * .1} ${-h - w * .55} ${w * .42} ${-h - w * .5} ${w * .34} ${-h - w * .28} C${w * .28} ${-h - w * .2} ${w * .1} ${-h - w * .2} 0 ${-h - w * .2} Z`, '#FFD65C'); };
const trophy = () => path('M-58 -190 C-110 -190 -104 -110 -40 -112 M58 -190 C110 -190 104 -110 40 -112', 'none', 26) + path('M-58 -190 C-110 -190 -104 -110 -40 -112 M58 -190 C110 -190 104 -110 40 -112', 'none', 13, '#F7B52C') + path('M-64 -214 H64 C64 -130 42 -92 0 -88 C-42 -92 -64 -130 -64 -214 Z', '#FFCB45') + starS(0, -158, 27, '#fff', 4) + rect(-13, -92, 26, 40, 2, '#F7B52C') + rect(-50, -54, 100, 54, 8, '#7B5BD6');
const sign = (label, c, w = 220, h = 150) => rect(-10, -h - 20, 20, h + 20, 4, '#A66A3A') + rect(-w / 2, -h - 78, w, 78, 14, c) + text(0, -h - 25, label, 35, '#fff');
const timer = (s = 1, t = '5:00') => `<g transform="scale(${s})">${rect(-14, -136, 28, 22, 6, '#C93E35', 5)}${circ(0, -62, 60, '#F0564A')}${circ(0, -62, 44, '#fff', 5)}${(Array.isArray(t) ? t.map((k, i) => `<g class="dg d${i}" opacity="${i ? 0 : 1}">${text(0, -50, k, 34)}</g>`).join('') : text(0, -50, t, 34))}${rect(-46, -12, 92, 14, 6, '#C93E35', 5)}</g>`;
const clock = (r, h, m, f = '#fff') => { let t = ''; for (let i = 0; i < 12; i++) t += `<rect x="-3" y="${-r + 14}" width="6" height="${i % 3 ? 10 : 18}" fill="${INK}" transform="rotate(${i * 30})"/>`; return circ(0, 0, r, f, 10) + t + `<g class="hh" transform="rotate(${h})">${path(`M0 0 V${-r * .48}`, 'none', 11)}</g><g class="mh" transform="rotate(${m})">${path(`M0 0 V${-r * .7}`, 'none', 8)}</g>` + circ(0, 0, 9, '#F0564A', 4); };
let winId = 0; // id unik: id sama antara babak buat pemandangan tingkap hilang
function win(x, y, w, h, mode) {
  const sky = { pagi: '#BFE8F7', cerah: '#A5E1FA', malam: '#17204A' }[mode], id = `w${++winId}`;
  const inside = mode === 'malam' ? circ(x + w * .68, y + h * .3, 30, '#FFF1B8', 0) + circ(x + w * .68 - 13, y + h * .27, 26, sky, 0) + [[.2, .2], [.35, .42], [.85, .62], [.18, .66], [.5, .15]].map(([a, b]) => circ(x + w * a, y + h * b, 4, '#fff', 0)).join('') + path(`M${x} ${y + h} v-50 h50 v-40 h50 v60 h50 v-36 h70 v66 Z`, '#26356B', 0)
    : circ(x + w * .7, y + h * .32, 32, '#FFC94A', 0) + ell(x + w * .3, y + h * .32, 40, 16, '#fff') + ell(x + w * .4, y + h * .26, 26, 18, '#fff') + ell(x + w * .2, y + h, w * .5, 60, '#8FCF7F') + ell(x + w * .9, y + h, w * .5, 44, '#74BD69');
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/>${inside}</g>` + rect(x, y, w, h, 10, 'none', 22) + rect(x, y, w, h, 10, 'none', 0) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="#fff" stroke-width="11"/>` + path(`M${x + w / 2} ${y} v${h} M${x} ${y + h / 2} h${w}`, 'none', 9, '#fff') + rect(x - 20, y + h + 4, w + 40, 20, 6, '#fff', 5);
}
function list(x, y, w, ticks, title = 'KERJA') { // kertas ditampal dengan pita pelekat
  const n = 4, h = 76 + n * 46;
  let s = rect(x, y, w, h, 6, '#FFFDF4') + text(x + w / 2, y + 48, title, 36);
  for (let i = 0; i < n; i++) { const yy = y + 72 + i * 46; s += rect(x + 22, yy, 28, 28, 6, '#fff', 5) + path(`M${x + 68} ${yy + 15} h${[100, 78, 108, 88][i] * w / 210}`, 'none', 8, '#A9B2C6'); if (i < ticks) s += `<g class="tick t${i}">${path(`M${x + 25} ${yy + 12} l10 12 l20 -28`, 'none', 8, '#2FA65A')}</g>`; }
  return s + `<rect x="${x + w / 2 - 38}" y="${y - 14}" width="76" height="26" fill="#F7C873" opacity=".9"/>`;
}
function calendar(x, y, w, day) { const days = [].concat(day); return rect(x, y, w, 210, 10, '#fff') + path(`M${x + 6} ${y + 208} l18 -12 l20 12 l22 -13 l24 13 l22 -12 l24 12 l20 -12 l${w - 162} 12`, '#fff', 5) + rect(x, y, w, 58, 10, '#F0564A') + circ(x + w * .28, y + 2, 9, '#fff', 5) + circ(x + w * .72, y + 2, 9, '#fff', 5) + text(x + w / 2, y + 43, 'HARI', 32, '#fff') + days.map((d, i) => `<g class="day y${i}" opacity="${i ? 0 : 1}">${text(x + w / 2, y + 146, d, d.length > 5 ? 44 : 52)}</g>`).join(''); }
const torn = (x, y, r, day) => `<g transform="translate(${x} ${y}) skewX(-24) scale(1 .5) rotate(${r})">${path('M-68 -44 H68 V36 l-22 12 l-24 -12 l-22 12 l-24 -12 l-22 12 l-22 -12 Z', '#fff')}${text(0, 10, day, 29)}</g>`;
const plant = () => path('M0 -60 C-14 -120 -60 -130 -70 -170 C-20 -170 0 -130 0 -60 C-6 -140 10 -190 40 -206 C54 -160 30 -110 0 -60 C20 -110 50 -128 82 -124 C78 -84 40 -66 0 -60', '#4FAE6A') + path('M-40 -64 H40 L30 0 H-30 Z', '#E58A5C');
const lamp = () => rect(-38, -12, 76, 14, 6, '#F0564A', 5) + path('M0 -12 L-26 -84 L22 -138', 'none', 9) + path('M-6 -164 L52 -134 L16 -84 L-44 -118 Z', '#F0564A') ;
module.exports = { INK, st, g, rect, circ, ell, path, text, shadow, limb, bent, aimanStand, aimanSit, desk, laptop, docLines, docAnim, phone, brain, gift, trophy, sign, timer, clock, win, list, calendar, torn, plant, lamp, starS };
