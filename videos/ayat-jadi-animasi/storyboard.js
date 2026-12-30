// Jana gambar storyboard: node storyboard.js [--guide <folder>]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const { scenes, subtitle } = require('./scenes.js');
const gi = process.argv.indexOf('--guide'), guide = gi > 0, out = guide ? process.argv[gi + 1] : path.join(__dirname, 'storyboard');
const font = w => `data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, `assets/fonts/nunito-latin-${w}-normal.woff2`)).toString('base64')}`;
// ikon arah kamera
const A = { out: 'M44 44 L20 20 M20 34 V20 H34 M96 44 L120 20 M106 20 H120 V34 M44 76 L20 100 M20 86 V100 H34 M96 76 L120 100 M106 100 H120 V86', in: 'M20 20 L46 46 M46 32 V46 H32 M120 20 L94 46 M94 32 V46 H108 M20 100 L46 74 M46 88 V74 H32 M120 100 L94 74 M94 88 V74 H108', right: 'M24 60 H114 M90 36 L116 60 L90 84', down: 'M70 16 V102 M46 78 L70 104 L94 78', up: 'M70 104 V18 M46 42 L70 16 L94 42', follow: 'M22 98 Q60 90 104 34 M76 30 H108 V62', shake: 'M20 60 L36 34 L54 86 L72 34 L90 86 L106 34 L120 60' };
const icon = k => `<svg width="140" height="120" style="flex:none"><rect x="4" y="4" width="132" height="112" rx="18" fill="#1F2A44"/><path d="${A[k]}" fill="none" stroke="#FFD65C" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 2380 } });
  const css = `<style>@font-face{font-family:Nunito;font-weight:900;src:url(${font(900)})}@font-face{font-family:Nunito;font-weight:700;src:url(${font(700)})}body{margin:0;background:#fff;font-family:Nunito}svg{display:block}.c{box-sizing:border-box;height:460px;padding:34px 56px;color:#1F2A44}.h{font-size:40px;font-weight:900}.d{font-size:40px;font-weight:700;line-height:1.25;margin:12px 0}.a{font-size:32px;font-weight:700;color:#5B6680;line-height:1.25}</style>`;
  for (const s of scenes) {
    const G = guide ? '<path d="M120 250H960V960H910V1440H120Z" fill="none" stroke="red" stroke-width="4"/>' : '';
    await p.setContent(`${css}<svg width="1080" height="1920" viewBox="0 0 1080 1920">${s.art()}${subtitle(s)}${G}</svg><div class="c"><div class="h">Babak ${s.id} · ${s.t}</div><div class="d">“${s.dialog}”</div><div class="a">Animasi: ${s.anim}</div><div style="display:flex;gap:24px;align-items:center;margin-top:16px">${icon(s.cam[0])}<div class="a" style="color:#1F2A44">Kamera: ${s.cam[1]}</div></div></div>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, `babak-${s.id}.png`) });
  }
  await b.close();
})();
