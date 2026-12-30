// Bina index.html dan anim.js daripada shot.js: node build.js
const fs = require('fs'), path = require('path'), { DUR, SHOT, SUB } = require('./shot.js'), r3 = x => +x.toFixed(3);
const ada = f => fs.existsSync(path.join(__dirname, f));
const shots = SHOT.map(([a, b, f, cam, x = ''], i) => {
  const n = i + 1, t = `data-start="${a}" data-duration="${r3(b - a)}" data-track-index="${i % 2}"`, k = f.split(':');
  // klip video AI duduk terus dalam pembalut kamera; kalau belum ada, guna gambar
  if (k[0] === 'klip' && ada(`klip/${k[1]}.mp4`)) return `<div class="cam" id="c${n}"><video id="v${n}" class="clip m" src="klip/${k[1]}.mp4" muted playsinline ${t}></video></div>`;
  return `<div id="shot${n}" class="clip shot" ${t}><div class="cam" id="c${n}"><img class="m" src="gambar/${k[2] || f}.png">${x}</div></div>`;
}).join('\n');
const subs = SUB.map(([a, b, k, s, y], i) => `<div id="sub${i + 1}" class="clip sub"${y ? ` style="top:${y}px"` : ''} data-start="${a}" data-duration="${r3(b - a)}" data-track-index="2"><div class="sl" id="l${i + 1}"><span>${s.replace(/\*(.+?)\*/g, `<b style="color:${k}">$1</b>`)}</span></div></div>`).join('\n');
const mix = ada('assets/audio/muzik-bunyi.wav') ? `<audio id="muzik-bunyi" src="assets/audio/muzik-bunyi.wav" data-start="0" data-duration="${DUR}" data-track-index="6" data-volume="1"></audio>` : '';
fs.writeFileSync(__dirname + '/index.html', `<!doctype html>
<html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=1080, height=1920"><title>Bos tanya: siapa pandai buat animasi</title>
<script src="assets/gsap.min.js"></script>
<style>
@font-face{font-family:Nunito;font-weight:900;src:url("assets/fonts/nunito-latin-900-normal.woff2") format("woff2")}
body{margin:0}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;background:#14182b;font-family:Nunito,sans-serif;font-weight:900}
.shot,#fx,.ov{position:absolute;left:0;top:0;width:1080px;height:1920px}
.shot{overflow:hidden}
.cam{position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0}
.m{position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover}
.t span{display:inline-block}
.t{position:absolute;width:1200px;display:flex;align-items:center;justify-content:center;white-space:nowrap;line-height:1}
.skrin{position:absolute;left:100px;top:440px;width:896px;height:590px;overflow:hidden}
.skrin img{position:absolute;left:0;top:-230px;width:896px}
#fx{z-index:20;overflow:hidden}.k{position:absolute;left:0;top:0;opacity:0}
#kilat{position:absolute;inset:0;background:#fff;opacity:0}
#kira{position:absolute;left:740px;top:300px;width:200px;height:200px;border-radius:100px;background:#1F2A44;color:#FFC04D;font-size:140px;line-height:196px;text-align:center;opacity:0}
.sub{position:absolute;z-index:50;left:120px;top:1262px;width:790px;height:176px}
.sl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:72px;line-height:82px;color:#fff;-webkit-text-stroke:14px #14182b;paint-order:stroke fill;stroke-linejoin:round}
.sl b{font-weight:900}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
${shots}
<div id="fx"><div id="kira">1</div><div id="kilat"></div></div>
${subs}
<audio id="suara" src="assets/audio/suara.mp3" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="1"></audio>
${mix}
</div>
<script src="anim.js"></script>
</body></html>`);
fs.writeFileSync(__dirname + '/anim.js', `// Dijana oleh build.js. Ubah shot.js atau gerak.js, bukan fail ini.
const KAMERA = ${JSON.stringify(SHOT.map(s => [s[0], s[3]]))};
const SUBS = ${JSON.stringify(SUB.map(s => s[0]))};
` + fs.readFileSync(__dirname + '/gerak.js', 'utf8'));
