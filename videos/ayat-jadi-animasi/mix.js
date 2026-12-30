// Campur muzik + bunyi kesan jadi assets/audio/muzik-bunyi.wav (suara diasingkan). node mix.js
const { execFileSync } = require('child_process'); const D = __dirname + '/assets/audio/';
const LEN = 42, MUZIK_DB = process.env.MUZIK_DB || -12.7;
// [fail, mula dalam video, langkau awal fail, panjang, dB, kelajuan]
const E = [
  // pertukaran dan zoom besar
  ...[[5.0, .85], [9.12, .95], [13.75, .9], [19.8, 1], [25.05, .8], [28.45, .9], [30.85, .85], [33.45, .95], [36.35, 1]].map(([t, r]) => ['whoosh', t - .04, 0, .57, -13, r]),
  ...[1.65, 11.95, 18.8, 23.02].map((t, i) => ['whoosh', t, 0, .57, -20, 1.15 + i * .04]), // zoom out kecil
  ...Array.from({ length: 9 }, (_, i) => ['click-soft', .12 + i * .22, .04, .12, -9, 1.1 + (i % 3) * .12]), // menaip
  ['sparkle', 2.3, 0, 1.6, -17, 1], ['pop', 2.5, .09, .4, -17, 1], ['pop', 2.75, .09, .4, -17, .85],
  ['pop', 6.9, .09, .4, -14, .9], ['pop', 7.7, .09, .4, -14, 1.05], ['pop', 8.34, .09, .4, -14, 1.2],
  ['kertas', 9.52, .58, .4, 0, 1], ['kertas', 10.86, .58, .4, 0, 1.08], ['kertas', 11.76, .58, .4, 0, .95],
  ['pop', 16.42, .09, .4, -16, .85], ['pop', 17.2, .09, .4, -16, .95], ['pop', 17.84, .09, .4, -16, 1.05], ['pop', 18.38, .09, .4, -16, 1.15], ['sparkle', 18.95, 0, 1.3, -18, 1.1],
  ['click-soft', 22.62, .04, .3, -3, 1.2], ['click-soft', 22.94, .04, .3, -3, 1.3], ['pop', 24.18, .09, .4, -13, 1.3], ['pop', 24.8, .09, .4, -9, .55],
  ['kertas', 25.6, .4, .6, 0, .7], ['pop', 26.25, .09, .4, -14, .8], ['pop', 26.8, .09, .4, -13, .65],
  ['sparkle', 28.95, 0, 1.6, -18, 1], ['pop', 32.14, .09, .4, -7, .5], ['pop', 32.32, .09, .4, -13, 1.2], ['pop', 32.76, .09, .4, -13, .8], ['chime', 32.85, .39, 1.6, -7, 1.1],
  ['pop', 34.97, .09, .4, -15, 1], ['pop', 37.3, .09, .4, -11, .7], ['pop', 39.55, .09, .4, -11, .9], ['chime', 39.62, .39, 1.6, -9, 1.2],
];
const files = [...new Set(E.map(e => e[0]))], args = ['-v', 'error', '-y', '-i', D + 'muzik.mp3', '-i', D + 'suara.mp3'];
E.forEach(e => args.push('-i', D + `sfx/${e[0]}.mp3`));
let f = `[0:a]aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:${LEN},volume=${MUZIK_DB}dB,volume='1+0.75*clip((t-30.4)/0.5,0,1)*clip((33.8-t)/0.6,0,1)':eval=frame,afade=t=out:st=${LEN - 1.4}:d=1.4[m];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:${LEN}[v];[m][v]sidechaincompress=threshold=0.05:ratio=2.5:attack=60:release=450[md];`;
E.forEach(([, t, ss, d, db, r], i) => { f += `[${i + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=${ss}:${ss + d},asetpts=PTS-STARTPTS,asetrate=${Math.round(48000 * r)},aresample=48000,afade=t=in:d=0.005,areverse,afade=t=in:d=0.06,areverse,volume=${db}dB,adelay=${Math.round(t * 1000)}:all=1[e${i}];`; });
// enjin roket: bunyi bising rendah dijana FFmpeg
[[28.8, 2.45, .5, .9], [31.35, .85, .1, .12]].forEach(([t, d, a, b], i) => { f += `anoisesrc=color=brown:r=48000:d=${d}:a=0.5:seed=${7 + i},lowpass=f=420,highpass=f=60,volume=-15dB,afade=t=in:d=${a},afade=t=out:st=${d - b}:d=${b},aformat=channel_layouts=stereo,adelay=${t * 1000}:all=1[r${i}];`; });
f += `[md][r0][r1]${E.map((_, i) => `[e${i}]`).join('')}amix=inputs=${E.length + 3}:normalize=0:duration=longest,atrim=0:${LEN},alimiter=limit=0.6:level=false[o]`;
execFileSync('ffmpeg', [...args, '-filter_complex', f, '-map', '[o]', '-c:a', 'pcm_s16le', D + 'muzik-bunyi.wav'], { stdio: 'inherit' });
