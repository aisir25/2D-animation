// Bina index.html (HyperFrames) daripada scenes.js: node build.js
const fs = require('fs'), S = require('./scenes.js'); S.setAnim(true);
const DUR = 45, START = [0, 6.5, 10.75, 16.7, 20.95, 25.1, 30, 35.4, 37.9];
const SUB = [ // [babak, mula, tamat, baris...] ikut suara
  [1, 0, 1.8, 'Beza cuma', '10 sen.'], [1, 1.8, 3.6, 'Tapi kenapa', 'otak kita rasa'], [1, 3.6, 6.5, 'harga RM9.90', 'jauh lebih murah?'],
  [2, 6.7, 7.95, 'Dua barang', 'sama.'], [2, 7.95, 10.75, 'Tapi tangan terus', 'capai yang RM9.90.'],
  [3, 10.98, 11.88, 'Sebabnya,'], [3, 11.88, 14.5, 'kita baca harga', 'dari kiri ke kanan.'], [3, 14.5, 16.7, 'Nombor pertama kita', 'nampak, sembilan.'],
  [4, 16.9, 18.5, 'Otak pun cepat-cepat', 'simpan:'], [4, 18.5, 19.72, 'sembilan ringgit', 'lebih.'], [4, 19.72, 20.95, 'Bukan hampir', 'sepuluh.'],
  [5, 21.15, 23.4, 'Ini dipanggil', 'left-digit effect,'], [5, 23.4, 25.1, 'atau kesan', 'digit kiri.'],
  [6, 25.3, 27.48, 'Sebab tu ia rasa', 'jauh lebih murah,'], [6, 27.48, 30, 'walaupun bezanya cuma', 'satu syiling 10 sen.'],
  [7, 30.2, 32.55, 'Lain kali, bundarkan', 'harga dulu.'], [7, 32.55, 34.05, 'RM9.90?'], [7, 34.05, 35.4, 'Anggap saja', 'RM10.'],
  [8, 35.57, 37.9, 'Nampak murah, tak', 'semestinya berbaloi.'],
  [9, 38.1, 40.55, 'Pada kau, harga', 'hujung .90 ni'], [9, 40.55, 42.38, 'bijak atau', 'tipu mata?'], [9, 42.38, DUR, 'Aku nak baca pendapat', 'kau kat komen.'],
];
const r3 = x => +x.toFixed(3);
const sceneHTML = START.map((s, i) => { const e = i < 8 ? START[i + 1] + .45 : DUR; return `<div id="scene${i + 1}" class="clip scene" data-start="${s}" data-duration="${r3(e - s)}" data-track-index="${i % 2}" style="z-index:${i + 1}"><div class="in" id="s${i + 1}"><svg width="1080" height="1920" viewBox="0 0 1080 1920">${S.scenes[i].art()}</svg></div></div>`; }).join('\n');
const subHTML = SUB.map(([b, s, e, ...l], i) => `<div id="sub${i + 1}" class="clip sub" data-start="${s}" data-duration="${r3(e - s)}" data-track-index="2"><div class="sl" style="color:${S.scenes[b - 1].col};-webkit-text-stroke:16px ${S.scenes[b - 1].halo}">${l.join('<br>')}</div></div>`).join('\n');
fs.writeFileSync(__dirname + '/index.html', `<!doctype html>
<html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=1080, height=1920"><title>Kenapa RM9.90 nampak lebih murah daripada RM10</title>
<script src="assets/gsap.min.js"></script>
<style>
@font-face{font-family:Nunito;font-weight:900;src:url("assets/fonts/nunito-latin-900-normal.woff2") format("woff2")}
body{margin:0}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;background:#E6F2CF;font-family:Nunito,sans-serif}
.scene,.in{position:absolute;inset:0;overflow:hidden}
svg{display:block}
.sub{position:absolute;z-index:50;left:120px;top:1262px;width:790px;height:176px}
.sl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:64px;line-height:76px;paint-order:stroke fill;-webkit-text-stroke-linejoin:round;stroke-linejoin:round}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
${sceneHTML}
${subHTML}
<audio id="suara" src="assets/audio/suara.mp3" data-start="0" data-duration="44.8" data-track-index="5" data-volume="1"></audio>
<audio id="muzik-bunyi" src="assets/audio/muzik-bunyi.wav" data-start="0" data-duration="${DUR}" data-track-index="6" data-volume="1"></audio>
</div>
<script src="anim.js"></script>
</body></html>`);
