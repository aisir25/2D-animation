// Bina index.html (HyperFrames) daripada scenes.js: node build.js
const fs = require('fs'), S = require('./scenes.js'); S.setAnim(true);
const DUR = 42, START = [0, 5.3, 9.1, 14, 20.15, 25, 28.7, 31.3, 33.4, 36.3], Z = [1, 4, 3, 5, 6, 7, 8, 10, 9, 11];
const SUB = [ // [babak dalam scenes.js, mula, tamat, baris...] ikut suara
  [1, 0, 2.12, 'Bayangkan awak', 'tulis satu ayat,'], [1, 2.12, 3.18, 'kemudian', 'ayat itu'], [1, 3.18, 5.4, 'menjadi satu', 'dunia animasi.'],
  [2, 5.5, 6.42, 'Contohnya:'], [2, 6.42, 9.1, 'seekor kucing naik', 'roket ke bulan.'],
  [3, 9.25, 10.52, 'Mula-mula,', 'ayat ini'], [3, 10.52, 12.28, 'dipecahkan jadi', 'storyboard.'], [3, 12.28, 14.1, 'Satu kotak,', 'satu babak.'],
  [4, 14.28, 16.43, 'Lepas tu,', 'watak dilukis.'], [4, 16.43, 19.0, 'Kepala, badan,', 'tangan dan kaki,'], [4, 19.0, 20.12, 'semua lengkap.'],
  [5, 20.12, 22.36, 'Kemudian, watak', 'diberi gerakan.'], [5, 22.36, 23.26, 'Dia berkelip,'], [5, 23.26, 25.1, 'melambai', 'dan melompat.'],
  [6, 25.2, 27.42, 'Tambah latar,', 'suara dan muzik,'], [6, 27.42, 28.85, 'ceritanya', 'jadi hidup.'],
  [7, 28.9, 31.0, 'Dan inilah', 'hasilnya!'], [9, 33.75, 36.3, 'Semuanya bermula', 'dengan satu ayat.'],
  [10, 36.55, 37.7, 'Kalau nak belajar', 'workflow'], [10, 37.7, 39.5, 'menghasilkan animasi', 'macam ni,'], [10, 39.5, DUR, 'link ada', 'dekat bio.'],
];
const r3 = x => +x.toFixed(3);
const sceneHTML = START.map((s, i) => { const e = i < 9 ? START[i + 1] + .6 : DUR; return `<div id="scene${i + 1}" class="clip scene" data-start="${s}" data-duration="${r3(e - s)}" data-track-index="${i % 2}" style="z-index:${Z[i]}"><div class="in" id="s${i + 1}"><svg width="1080" height="1920" viewBox="0 0 1080 1920">${S.scenes[i].art()}</svg></div></div>`; }).join('\n');
const subHTML = SUB.map(([b, s, e, ...l], i) => { return `<div id="sub${i + 1}" class="clip sub" data-start="${s}" data-duration="${r3(e - s)}" data-track-index="2"><div class="sl" style="color:${S.scenes[b - 1].col};-webkit-text-stroke:16px ${S.scenes[b - 1].halo}">${l.join('<br>')}</div></div>`; }).join('\n');
const mix = fs.existsSync(__dirname + '/assets/audio/muzik-bunyi.wav') ? `<audio id="muzik-bunyi" src="assets/audio/muzik-bunyi.wav" data-start="0" data-duration="${DUR}" data-track-index="6" data-volume="1"></audio>` : '';
fs.writeFileSync(__dirname + '/index.html', `<!doctype html>
<html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=1080, height=1920"><title>Macam mana satu ayat boleh menjadi animasi 2D</title>
<script src="assets/gsap.min.js"></script>
<style>
@font-face{font-family:Nunito;font-weight:900;src:url("assets/fonts/nunito-latin-900-normal.woff2") format("woff2")}
body{margin:0}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;background:#241C60;font-family:Nunito,sans-serif}
.scene,.in{position:absolute;inset:0;overflow:hidden}
svg{display:block}
.sub{position:absolute;z-index:50;left:120px;top:1262px;width:790px;height:176px}
.sl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:64px;line-height:76px;paint-order:stroke fill;stroke-linejoin:round}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
${sceneHTML}
${subHTML}
<audio id="suara" src="assets/audio/suara.mp3" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="1"></audio>
${mix}
</div>
<script src="anim.js"></script>
</body></html>`);
