// Campur muzik + bunyi kesan jadi assets/audio/muzik-bunyi.wav (suara diasingkan). node mix.js
const { execFileSync } = require('child_process'); const D = __dirname + '/assets/audio/';
const LEN = 45, MUZIK_DB = process.env.MUZIK_DB || -12.7;
// [fail, mula dalam video, langkau awal fail, panjang, dB, kelajuan]
const E = [
  ...[[6.5, 1], [10.68, .9], [16.72, .85], [20.95, 1.06], [25.1, .95], [30, 1.04], [35.4, .92], [37.9, 1]].map(([t, r]) => ['whoosh', t - .04, 0, .57, -13, r]),
  ['click-soft', .41, .04, .3, -2, .8], ['click-soft', .81, .04, .3, -2, .9], ['pop', 5.14, .09, .4, -15, .9],
  ['pop', 9.77, .09, .4, -14, .85],
  ['pop', 12.82, .09, .4, -17, .9], ['pop', 13.22, .09, .4, -17, 1], ['pop', 13.77, .09, .4, -17, 1.12],
  ['pop', 14.8, .09, .4, -12, .75], ['sparkle', 15.0, 0, 1.4, -19, 1],
  ['kertas', 18.52, .58, .4, 2, 1], ['click-soft', 19.08, .04, .3, 0, .7],
  ['sparkle', 22.24, 0, 1.4, -19, 1.1],
  ['pop', 27.62, .09, .4, -15, 1.1], ['chime', 28.85, .39, 1.6, -4, 1.2],
  ['pop', 32.62, .09, .4, -15, 1], ['pop', 34.32, .09, .4, -11, .85], ['sparkle', 34.4, 0, 1.2, -21, 1],
  ['click-soft', 36.76, .04, .3, 0, .75],
  ['pop', 40.7, .09, .4, -12, .95], ['pop', 41.6, .09, .4, -12, .8],
  ['pop', 42.78, .09, .4, -15, 1], ['pop', 43.13, .09, .4, -15, 1.12], ['pop', 43.53, .09, .4, -15, 1.25],
];
const files = [...new Set(E.map(e => e[0]))], args = ['-v', 'error', '-y', '-i', D + 'muzik.mp3', '-i', D + 'suara.mp3'];
E.forEach(e => args.push('-i', D + `sfx/${e[0]}.mp3`));
let f = `[0:a]aformat=sample_rates=48000:channel_layouts=stereo,atempo=0.9556,apad,atrim=0:${LEN},volume=${MUZIK_DB}dB,afade=t=out:st=${LEN - 1.4}:d=1.4[m];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:${LEN}[v];[m][v]sidechaincompress=threshold=0.05:ratio=2.5:attack=60:release=450[md];`;
E.forEach(([, t, ss, d, db, r], i) => { f += `[${i + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=${ss}:${ss + d},asetpts=PTS-STARTPTS,asetrate=${Math.round(48000 * r)},aresample=48000,afade=t=in:d=0.005,areverse,afade=t=in:d=0.06,areverse,volume=${db}dB,adelay=${Math.round(t * 1000)}:all=1[e${i}];`; });
f += `[md]${E.map((_, i) => `[e${i}]`).join('')}amix=inputs=${E.length + 1}:normalize=0:duration=longest,atrim=0:${LEN},alimiter=limit=0.6:level=false[o]`;
execFileSync('ffmpeg', [...args, '-filter_complex', f, '-map', '[o]', '-c:a', 'pcm_s16le', D + 'muzik-bunyi.wav'], { stdio: 'inherit' });
