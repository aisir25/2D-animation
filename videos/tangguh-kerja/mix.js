// Campur muzik + bunyi kesan jadi assets/audio/muzik-bunyi.wav (suara diasingkan). node mix.js
const { execFileSync } = require('child_process'); const D = __dirname + '/assets/audio/';
const LEN = 42.5, MUZIK_DB = process.env.MUZIK_DB || -12.7;
// [fail, mula dalam video, langkau awal fail, panjang, dB, kelajuan]
const E = [
  ...[[5.72, 1], [10.02, .92], [13.7, .85], [18.3, 1.08], [23.8, .95], [27.58, 1.04], [31.8, .9], [37.25, 1]].map(([t, r]) => ['whoosh', t - .04, 0, .57, -13, r]),
  ['kertas', 3.3, .58, .4, 4, 1], ['kertas', 4.35, .58, .4, 4, 1.1],
  ['jam', 10.15, .3, 1.5, 21, 1], ['click-soft', 11.68, .04, .3, -4, .8],
  ['pop', 16.88, .09, .4, -13, 1], ['sparkle', 17.12, 0, 1.5, -17, 1],
  ['jam', 28.25, 2, .72, 20, 1.3], ['chime', 29.0, .39, 2, -4, 1],
  ['typing', 34.45, .4, .45, 8, 1], ['typing', 35.15, .4, 1.1, 10, 1], ['typing', 36.25, .4, .95, 10, 1.05],
  ['pop', 35.62, .09, .4, -15, 1], ['pop', 36.12, .09, .4, -15, 1.12], ['pop', 36.62, .09, .4, -15, 1.25],
];
const files = [...new Set(E.map(e => e[0]))], args = ['-v', 'error', '-y', '-i', D + 'muzik.mp3', '-i', D + 'suara-B.mp3'];
E.forEach(e => args.push('-i', D + `sfx/${e[0]}.mp3`));
let f = `[0:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:${LEN},volume=${MUZIK_DB}dB,afade=t=out:st=${LEN - 1.4}:d=1.4[m];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[v];[m][v]sidechaincompress=threshold=0.05:ratio=2.5:attack=60:release=450[md];`;
E.forEach(([, t, ss, d, db, r], i) => { f += `[${i + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=${ss}:${ss + d},asetpts=PTS-STARTPTS,asetrate=${Math.round(48000 * r)},aresample=48000,afade=t=in:d=0.005,areverse,afade=t=in:d=0.06,areverse,volume=${db}dB,adelay=${Math.round(t * 1000)}:all=1[e${i}];`; });
f += `[md]${E.map((_, i) => `[e${i}]`).join('')}amix=inputs=${E.length + 1}:normalize=0:duration=longest,atrim=0:${LEN},alimiter=limit=0.6:level=false[o]`;
execFileSync('ffmpeg', [...args, '-filter_complex', f, '-map', '[o]', '-c:a', 'pcm_s16le', D + 'muzik-bunyi.wav'], { stdio: 'inherit' });
