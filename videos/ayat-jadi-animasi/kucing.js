// Watak Kucing, roket, bulan. Tapak kaki Kucing di (0,0), tinggi sekitar 360.
const R = require('./rig.js'); const { INK, rect, circ, ell, path, limb, bent } = R;
const OR = '#F79A3E', OR2 = '#D9772A', SUIT = '#F4F6FB', SUIT2 = '#C9D3EA';
const cl = (k, x) => `<g class="${k}">${x}</g>`;
function catFace({ look = [0, 0], mood = 'grin', happy = false }) {
  const eye = x => ell(x, -4, 17, 21, '#fff', 4) + `<g class="pup">${circ(x + look[0] * 6, -3 + look[1] * 8, 10, INK, 0)}${circ(x + look[0] * 6 + 3.5, -8 + look[1] * 8, 3.4, '#fff', 0)}</g>`;
  const v = (c, on, x) => `<g class="${c}" opacity="${on ? 1 : 0}">${x}</g>`;
  const M = { grin: path('M-22 30 Q0 36 22 30 Q18 54 0 54 Q-18 54 -22 30 Z', '#8C2F3B', 5), smile: path('M-18 30 Q-9 42 0 31 Q9 42 18 30', 'none', 5), wow: ell(0, 40, 10, 13, '#8C2F3B', 5) };
  return v('eyes eo', !happy, eye(-34) + eye(34)) + v('eyes eh', happy, path('M-50 0 Q-34 -22 -18 0 M18 0 Q34 -22 50 0', 'none', 7))
    + path('M-8 16 H8 L0 25 Z', '#E9577F', 4) + ell(-56, 22, 11, 7, '#F6C08A') + ell(56, 22, 11, 7, '#F6C08A')
    + path('M-66 12 L-104 4 M-66 26 L-104 30 M66 12 L104 4 M66 26 L104 30', 'none', 4) + Object.entries(M).map(([k, x]) => v(`m m-${k}`, k === mood, x)).join('');
}
function cat(o = {}) {
  const arm = (k, p) => cl(k, limb(p, 30, SUIT) + `<g class="hand" transform="translate(${p[2]})">${circ(0, 0, 18, OR)}</g>`);
  const legs = o.legs || [['-30 -112', '-34 -60', '-34 -20'], ['30 -112', '34 -60', '34 -20']];
  const foot = (p, d) => { const [x, y] = p[2].split(' ').map(Number); return `<g class="hand" transform="translate(${x} ${y})">${ell(d * 8, 10, 30, 16, OR2, 6)}</g>`; };
  const al = arm('cal', o.al || ['-54 -186', '-104 -150', '-92 -104']), ar = arm('car', o.ar || ['54 -186', '104 -150', '92 -104']);
  return cl('tail', path('M40 -112 C120 -96 134 -150 112 -196', 'none', 34) + path('M40 -112 C120 -96 134 -150 112 -196', 'none', 22, OR) + path('M116 -180 Q118 -190 112 -196', 'none', 22, '#FFF1DC'))
    + cl('cll', bent(legs[0], 36, SUIT) + foot(legs[0], -1)) + cl('clr', bent(legs[1], 36, SUIT) + foot(legs[1], 1)) + (o.armsFront ? '' : al + ar)
    + cl('cbody', path('M-52 -212 C-74 -170 -70 -110 -58 -92 C-30 -82 30 -82 58 -92 C70 -110 74 -170 52 -212 Z', SUIT) + path('M-64 -120 H64', 'none', 12, OR) + rect(-28, -182, 56, 40, 8, SUIT2, 5) + circ(-12, -162, 6, '#F0564A', 0) + circ(8, -162, 6, '#2FA65A', 0))
    + cl('chead', `<g transform="translate(0 -278)">` + path('M-78 -30 L-84 -104 L-28 -66 Z', OR) + path('M78 -30 L84 -104 L28 -66 Z', OR) + path('M-70 -46 L-73 -82 L-46 -64 Z', '#F9B7C4', 0) + path('M70 -46 L73 -82 L46 -64 Z', '#F9B7C4', 0)
      + ell(0, 0, 90, 74, OR, 6) + ell(0, 34, 46, 32, '#FFE3C2') + path('M0 -70 V-44 M-22 -66 L-17 -46 M22 -66 L17 -46', 'none', 8, OR2) + catFace(o) + '</g>')
    + (o.helmet ? cl('helm', `<circle cx="0" cy="-292" r="126" fill="#CFEFFF" fill-opacity=".09" ${R.st(6)}/>` + path('M-82 -350 Q-62 -386 -30 -396', 'none', 10, '#fff') + rect(-60, -222, 120, 24, 12, SUIT2)) : cl('cbody', ell(0, -210, 48, 11, SUIT2, 5)))
    + (o.armsFront ? al + ar : '');
}
// roket menghadap atas; dasar kaki di (0,0), tinggi sekitar 470
const flame = () => cl('flame', path('M-34 -40 C-46 20 -14 50 0 96 C14 50 46 20 34 -40 Z', '#FF9F3E') + path('M-16 -40 C-22 0 -6 20 0 46 C6 20 22 0 16 -40 Z', '#FFE27A', 0));
const rocket = ({ fire = false } = {}) => (fire ? flame() : '') + path('M-62 -170 C-120 -130 -124 -60 -116 0 L-60 -56 Z', '#F0564A') + path('M62 -170 C120 -130 124 -60 116 0 L60 -56 Z', '#F0564A') + rect(-38, -62, 76, 26, 6, '#8A93A8')
  + path('M0 -470 C-70 -400 -92 -250 -64 -58 H64 C92 -250 70 -400 0 -470 Z', '#F4F6FB') + path('M0 -470 C-36 -434 -58 -386 -70 -330 H70 C58 -386 36 -434 0 -470 Z', '#F0564A') + circ(0, -250, 40, '#8A93A8') + circ(0, -250, 27, '#8FE3F5', 5) + path('M-14 -262 Q-8 -270 2 -270', 'none', 6, '#fff') + path('M-70 -120 H70', 'none', 10, '#F0564A') + path('M0 -120 V-20', 'none', 20) + path('M0 -118 V-22', 'none', 9, '#F0564A');
const moon = r => circ(0, 0, r, '#FFF1B8') + [[-.35, -.3, .2], [.3, .1, .26], [-.2, .42, .15], [.36, -.48, .12]].map(([a, b, c]) => circ(a * r, b * r, c * r, '#F0DC94', 0)).join('');
const earth = r => circ(0, 0, r, '#5BB6EE') + path(`M${-r * .7} ${-r * .3} q${r * .3} ${-r * .5} ${r * .6} ${-r * .2} q${r * .2} ${r * .3} ${-r * .2} ${r * .4} q${-r * .3} ${r * .1} ${-r * .4} ${-r * .2} Z M${r * .1} ${r * .25} q${r * .4} ${-r * .2} ${r * .6} ${r * .05} q${-r * .1} ${r * .5} ${-r * .5} ${r * .4} Z`, '#63BE72', 4);
// jadikan apa-apa lukisan sebagai lakaran pensel
const sketch = s => s.replace(/fill="#[0-9A-Fa-f]{3,6}"/g, m => m.includes(INK) ? m : 'fill="#FFFDF4"').replace(/stroke="#[0-9A-Fa-f]{3,6}"/g, m => m.includes(INK) ? 'stroke="#56617E"' : 'stroke="#FFFDF4"');
module.exports = { cat, rocket, moon, earth, sketch, cl, flame };
