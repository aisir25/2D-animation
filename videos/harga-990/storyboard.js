// Jana gambar storyboard: node storyboard.js [--guide <folder>]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const { scenes, subtitle } = require('./scenes.js');
const gi = process.argv.indexOf('--guide'), guide = gi > 0, out = guide ? process.argv[gi + 1] : path.join(__dirname, 'storyboard');
const font = w => `data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, `assets/fonts/nunito-latin-${w}-normal.woff2`)).toString('base64')}`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 2300 } });
  const css = `<style>@font-face{font-family:Nunito;font-weight:900;src:url(${font(900)})}@font-face{font-family:Nunito;font-weight:700;src:url(${font(700)})}body{margin:0;background:#fff;font-family:Nunito}svg{display:block}.c{box-sizing:border-box;height:380px;padding:34px 56px;color:#1F2A44}.h{font-size:40px;font-weight:900}.d{font-size:40px;font-weight:700;line-height:1.25;margin:12px 0}.a{font-size:32px;font-weight:700;color:#5B6680;line-height:1.25}</style>`;
  for (const s of scenes) {
    const G = guide ? '<path d="M120 250H960V960H910V1440H120Z" fill="none" stroke="red" stroke-width="4"/>' : '';
    await p.setContent(`${css}<svg width="1080" height="1920" viewBox="0 0 1080 1920">${s.art()}${subtitle(s)}${G}</svg><div class="c"><div class="h">Babak ${s.id} · ${s.t}</div><div class="d">“${s.dialog}”</div><div class="a">Animasi: ${s.anim}</div></div>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, `babak-${s.id}.png`) });
  }
  await b.close();
})();
