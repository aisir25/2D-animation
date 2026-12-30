// Campur muzik + bunyi kesan jadi assets/audio/muzik-bunyi.wav (suara diasingkan). node mix.js
const { execFileSync } = require('child_process'); const D = __dirname + '/assets/audio/';
const LEN = 52, MUZIK_DB = process.env.MUZIK_DB || -12.7;
// [fail, mula dalam video, langkau awal fail, panjang, dB, kelajuan]
const W = (t, r = 1, db = -14) => ['whoosh', t - .04, 0, .57, db, r];
const E = [
  W(.92, 1.1), W(2.5, .9), W(4.3, .8, -19), W(6.95, 1), W(8.05, 1.2, -18), W(11.2, .85), W(14.98, 1), W(16.12, 1.25, -18), W(16.95, .9), W(17.9, 1.15, -19), W(19.08, .95), W(24.3, .8, -16), W(27.72, 1.2), W(29.35, .9), W(36.75, 1.05), W(38.45, .9), W(41.27, 1), W(44.1, .8, -18), W(46.12, .95), W(49.08, .85), W(50.85, 1.1, -17),
  ['pop', 1.0, .09, .4, -9, .55], // bos
  ['pop', 5.55, .09, .4, -16, 1.4], ['pop', 6.2, .09, .4, -17, 1.55], // titis air
  ['sparkle', 8.25, 0, 1.0, -16, 1.1], ['pop', 8.25, .09, .4, -12, .9], ['pop', 8.45, .09, .4, -13, 1.1], ['pop', 8.65, .09, .4, -14, 1.25],
  ['pop', 10.42, .09, .4, -6, .5], ['kertas', 9.3, .5, .5, -1, 1],
  ['typing', 13.28, .1, 1.4, 8, 1], ['chime', 15.1, .39, 1.4, -12, 1.1], ['pop', 16.16, .09, .4, -8, .7],
  ...[0, 1, 2, 3, 4, 5].map(i => ['pop', 17.0 + i * .13, .09, .25, -13, .85 + i * .13]), ['pop', 18.0, .09, .4, -11, .8],
  ['click-soft', 20.1, .04, .3, -3, 1.1], ['jam', 21.55, .3, 2.2, 19, 1.1],
  ['sparkle', 23.85, 0, 1.6, -14, 1], ['pop', 27.76, .09, .4, -8, .6],
  ...[29.42, 31.2, 33.1].map((t, i) => ['pop', t, .09, .4, -11, .9 + i * .12]), ['kertas', 30.1, .4, .6, -1, 1.1], ['kertas', 32.0, .5, .5, -1, .95],
  ['pop', 34.6, .09, .4, -10, .6], ['sparkle', 35.36, 0, 1.4, -14, 1.15], ['chime', 35.38, .39, 1.2, -11, 1.25],
  ['chime', 38.6, .39, 1.6, -10, 1], ['sparkle', 42.05, 0, 1.6, -14, 1], ['pop', 42.1, .09, .4, -8, .8],
  ['pop', 43.6, .09, .3, -14, 1.5], ['pop', 44.9, .09, .3, -14, 1.5], ['pop', 45.4, .09, .3, -14, 1.6], ['pop', 45.85, .09, .3, -14, 1.45],
  ['pop', 46.4, .09, .4, -11, .8], ['pop', 47.3, .09, .4, -13, 1], ['chime', 47.95, .39, 1.5, -10, 1.2], ['pop', 49.2, .09, .4, -9, .55], ['pop', 51.0, .09, .4, -12, 1],
];
const args = ['-v', 'error', '-y', '-i', D + 'muzik.mp3', '-i', D + 'suara.mp3'];
E.forEach(e => args.push('-i', D + `sfx/${e[0]}.mp3`));
// muzik senyap waktu "Bos diam. Lama." dan "Aircond? Masih bocor." supaya jenaka menjadi
let f = `[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit[ma][mb];[ma]apad,atrim=0:${LEN},volume='1-clip((t-20.3)/0.15,0,1)*clip((23.8-t)/0.15,0,1)':eval=frame,afade=t=out:st=43.0:d=0.25[m1];[mb]atrim=0:${LEN - 46.12},adelay=46120:all=1,afade=t=out:st=${LEN - 1.4}:d=1.4[m2];[m1][m2]amix=inputs=2:normalize=0,volume=${MUZIK_DB}dB[m];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:${LEN}[v];[m][v]sidechaincompress=threshold=0.05:ratio=2.5:attack=60:release=450[md];`;
E.forEach(([, t, ss, d, db, r], i) => { f += `[${i + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=${ss}:${ss + d},asetpts=PTS-STARTPTS,asetrate=${Math.round(48000 * r)},aresample=48000,afade=t=in:d=0.005,areverse,afade=t=in:d=0.06,areverse,volume=${db}dB,adelay=${Math.round(t * 1000)}:all=1[e${i}];`; });
f += `[md]${E.map((_, i) => `[e${i}]`).join('')}amix=inputs=${E.length + 1}:normalize=0:duration=longest,atrim=0:${LEN},alimiter=limit=0.6:level=false[o]`;
execFileSync('ffmpeg', [...args, '-filter_complex', f, '-map', '[o]', '-c:a', 'pcm_s16le', D + 'muzik-bunyi.wav'], { stdio: 'inherit' });
